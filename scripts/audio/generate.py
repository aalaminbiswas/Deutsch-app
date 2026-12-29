"""Records the missing texts with Qwen3-TTS (Apache-2.0) and checks each one with speech recognition.

    node scripts/audio/index.mjs --todo > todo.json
    python scripts/audio/generate.py todo.json audio [shard/shards]
    node scripts/audio/index.mjs

The voices in voices/ were invented from a written description; they belong to no real person.
"""
import difflib, json, os, re, subprocess, sys, time
from pathlib import Path

import numpy as np
import torch
from faster_whisper import WhisperModel
from qwen_tts import Qwen3TTSModel

HERE = Path(__file__).parent
MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"
BATCH, TAKES, GOOD, RATE = 12, 4, 0.9, 24000
MINUTES = 35  # then save what is there; the next run records the rest


def pieces(text):
    """Whole sentences of up to about 200 characters; long texts are read piece by piece."""
    out = [""]
    for s in re.split(r"(?<=[.!?:])\s+(?=[A-ZÄÖÜ„])", text):
        if out[-1] and len(out[-1]) + len(s) > 200:
            out.append("")
        out[-1] = f"{out[-1]} {s}".strip()
    return [p if re.search(r"[.!?…:,]$", p) else p + "." for p in out]


def trim(wav):
    """Cuts silence at both ends."""
    n = RATE // 100
    level = np.array([np.sqrt(np.mean(wav[i:i + n] ** 2)) for i in range(0, len(wav), n)])
    loud = np.flatnonzero(level > max(level.max() * 0.02, 1e-4))
    if not len(loud):
        return wav[:0]
    return wav[max(0, (loud[0] - 6) * n):(loud[-1] + 15) * n]


def lighter_decoder(tts, prompts):
    """The model turns the reference voice into sound again before every text. Two seconds of it are
    enough as a lead-in, and one text at a time needs far less memory: GitHub's computers have 16 GB."""
    tokenizer = tts.model.speech_tokenizer
    decode, lead, per_frame = tokenizer.decode, 25, 1920
    state = {}

    def decode_each(items):
        cut = max(0, state["frames"] - lead)
        wavs = []
        for item in items:
            (wav,), rate = decode([{"audio_codes": item["audio_codes"][cut:]}])
            wavs.append(np.concatenate([np.zeros(cut * per_frame, dtype=np.float32), wav]))
        return wavs, rate

    tokenizer.decode = decode_each
    return lambda voice: state.update(frames=len(prompts[voice][0].ref_code))


letters = lambda s: re.sub(r"[^a-zäöüß0-9]", "", s.lower().replace("ß", "ss"))


# Single words are often written down as figures.
FIGURES = {"4": "vier", "8": "acht"}


def score(wav, text, asr, exact=False):
    """How well speech recognition understands the recording, 0 to 1."""
    if len(wav) < RATE * 0.2:
        return 0.0
    seconds, longest = len(wav) / RATE, len(text) / 8 + 1.5
    x = np.interp(np.arange(0, len(wav), RATE / 16000), np.arange(len(wav)), wav).astype(np.float32)
    segments, _ = asr.transcribe(np.pad(x, 4000), language="de", beam_size=5, condition_on_previous_text=False)
    heard = " ".join(s.text for s in segments)
    if exact:  # Mutter or Mütter: one other letter is another word
        found = letters(heard)
        if FIGURES.get(found, found) == letters(text):
            return 1.0
    ratio = difflib.SequenceMatcher(None, letters(text), letters(heard), autojunk=False).ratio()
    ratio *= min(1, longest / seconds)
    return min(ratio, GOOD - 0.01) if exact else ratio


def save(wav, path):
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-",
           "-af", "loudnorm=I=-17:TP=-1.5", "-ar", str(RATE), "-c:a", "libmp3lame", "-b:a", "40k", str(path)]
    subprocess.run(cmd, input=wav.astype(np.float32).tobytes(), check=True)


def main():
    todo, out = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2])
    shard, shards = map(int, (sys.argv[3] if len(sys.argv) > 3 else "1/1").split("/"))
    out.mkdir(exist_ok=True)
    jobs = [{"clip": c["name"], "voice": c["voice"], "n": n, "text": p, "exact": c.get("exact", False)} for c in todo for n, p in enumerate(pieces(c["say"]))]
    clips = {c["name"]: c for c in todo}
    order = {name: i for i, name in enumerate(clips)}
    jobs = [j for j in jobs if order[j["clip"]] % shards == shard - 1]

    torch.set_num_threads(os.cpu_count())
    cpu = Path("/proc/cpuinfo").read_text()
    dtype = torch.bfloat16 if "amx_bf16" in cpu or "avx512_bf16" in cpu else torch.float32  # what this processor is fast at
    tts = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=dtype, low_cpu_mem_usage=True)
    asr = WhisperModel("small", device="cpu", compute_type="int8")
    refs = json.loads((HERE / "voices/voices.json").read_text())
    prompts = {v: tts.create_voice_clone_prompt(ref_audio=str(HERE / f"voices/{v}.flac"), ref_text=t) for v, t in refs.items()}

    use_voice = lighter_decoder(tts, prompts)
    print(f"{dtype}, {len(jobs)} pieces", flush=True)

    start = time.time()
    for take in range(TAKES):
        # Texts of one voice and similar length together, so that no recording waits for a longer one.
        open_jobs = sorted((j for j in jobs if j.get("score", 0) < GOOD), key=lambda j: (j["voice"], len(j["text"])))
        print(f"take {take + 1}: {len(open_jobs)} pieces", flush=True)
        for i in range(0, len(open_jobs), BATCH):
            if time.time() - start > MINUTES * 60:
                break
            batch = open_jobs[i:i + BATCH]
            groups = {}
            for j in batch:
                groups.setdefault(j["voice"], []).append(j)
            for voice, group in groups.items():
                use_voice(voice)
                torch.manual_seed(1000 * take + i)
                wavs, rate = tts.generate_voice_clone(
                    text=[j["text"] for j in group], language=["German"] * len(group), voice_clone_prompt=prompts[voice],
                    max_new_tokens=int(12.5 * (max(len(j["text"]) for j in group) / 6 + 4)))
                assert rate == RATE
                for j, wav in zip(group, wavs):
                    wav = trim(wav)
                    s = score(wav, j["text"], asr, j["exact"])
                    if s > j.get("score", -1):
                        j["score"], j["wav"] = s, wav
            print(f"  {min(i + BATCH, len(open_jobs))}/{len(open_jobs)} after {time.time() - start:.0f} s", flush=True)

    pause = np.zeros(int(RATE * 0.4), dtype=np.float32)
    doubtful, seconds = [], 0
    for name, clip in clips.items():
        parts = sorted((j for j in jobs if j["clip"] == name), key=lambda j: j["n"])
        if not parts or any("wav" not in j for j in parts):
            continue
        wav = np.concatenate([x for j in parts for x in (j["wav"], pause)][:-1])
        seconds += len(wav) / RATE
        save(wav, out / f"{name}.mp3")
        worst = min(j["score"] for j in parts)
        if worst < GOOD:
            doubtful.append((worst, name, clip["text"] if clip.get("exact") else clip["say"]))
    print(f"{seconds:.0f} s of audio in {time.time() - start:.0f} s, {len(doubtful)} doubtful")
    report = "".join(f"doubtful {s:.2f} {name} {text[:120]}\n" for s, name, text in sorted(doubtful))
    print(report)
    (out / f"doubtful-{shard}.txt").write_text(report)


if __name__ == "__main__":
    main()
