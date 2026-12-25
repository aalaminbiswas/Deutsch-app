// Minimal browser stand-ins, so the app's modules load in Node.
const data = new Map();
globalThis.window = globalThis;
globalThis.localStorage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k) };
