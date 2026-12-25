// Records the learner's voice for comparing with the model. The recording stays in memory
// on the phone and is thrown away when the learner moves on; nothing is sent or saved.
let recorder = null;
let url = null;

export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

// Resolves once recording has started; onReady gets the address of the finished recording.
export async function startRecording(onReady) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const chunks = [];
  const rec = new MediaRecorder(stream);
  recorder = rec;
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach((track) => track.stop());
    if (recorder !== rec) return; // the learner has left the screen
    dropRecording();
    url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
    onReady(url);
  };
  rec.start();
}
export function stopRecording() { if (recorder?.state === 'recording') recorder.stop(); }
function dropRecording() { if (url) URL.revokeObjectURL(url); url = null; recorder = null; }
export function discardRecording() {
  const rec = recorder;
  dropRecording();
  if (rec?.state === 'recording') rec.stop();
}
