export type BgmName = "title" | "daily" | "tense" | "battle" | "soft";

const MOTIF: Record<BgmName, number[]> = {
  title: [392, 440, 494, 523, 494, 440, 392, 349],
  daily: [523, 587, 659, 698, 659, 587, 523, 494],
  soft: [349, 392, 440, 523, 440, 392],
  tense: [311, 330, 349, 311, 294, 311, 349, 392],
  battle: [440, 523, 659, 587, 523, 494, 523, 587],
};

let ctx: AudioContext | null = null;
let timer = 0;
let step = 0;
let mode: BgmName = "daily";
let vol = 0.7;
let playing = false;

function ac() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function ensureAudio() {
  try {
    ac();
  } catch {
    /* ignore */
  }
}

export function setBgmVolume(v: number) {
  vol = Math.max(0, Math.min(1, v));
  if (vol === 0) stopBgm();
  else if (!playing) startBgm();
}

export function setBgm(next: BgmName) {
  mode = next;
  if (vol > 0 && !playing) startBgm();
}

export function stopBgm() {
  playing = false;
  if (timer) window.clearTimeout(timer);
  timer = 0;
}

function startBgm() {
  if (playing || vol <= 0) return;
  playing = true;
  tick();
}

function tick() {
  if (!playing || vol <= 0) return;
  let context: AudioContext;
  try {
    context = ac();
  } catch {
    return;
  }
  const notes = MOTIF[mode];
  const freq = notes[step % notes.length];
  step += 1;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  const now = context.currentTime;
  const peak = 0.018 * vol;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
  osc.connect(gain);
  gain.connect(context.destination);
  osc.start(now);
  osc.stop(now + 0.46);
  const gap = mode === "battle" ? 260 : mode === "tense" ? 380 : 480;
  timer = window.setTimeout(tick, gap);
}

export function playSe(kind: string) {
  if (vol <= 0) return;
  let context: AudioContext;
  try {
    context = ac();
  } catch {
    return;
  }
  const now = context.currentTime;
  const tone = (freq: number, at: number, dur: number, type: OscillatorType, amp: number) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + at);
    gain.gain.setValueAtTime(0.0001, now + at);
    gain.gain.exponentialRampToValueAtTime(amp * vol, now + at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + at + dur);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(now + at);
    osc.stop(now + at + dur + 0.02);
  };
  if (kind === "phone") {
    tone(880, 0, 0.12, "sine", 0.04);
    tone(660, 0.18, 0.16, "sine", 0.04);
  } else if (kind === "hit") {
    tone(140, 0, 0.18, "sawtooth", 0.03);
    tone(90, 0.05, 0.2, "square", 0.02);
  } else if (kind === "coin") {
    tone(880, 0, 0.1, "sine", 0.03);
    tone(1320, 0.08, 0.14, "sine", 0.03);
  } else if (kind === "boom") {
    tone(90, 0, 0.35, "sawtooth", 0.04);
  } else if (kind === "spark") {
    tone(660, 0, 0.08, "sine", 0.025);
    tone(880, 0.07, 0.1, "sine", 0.025);
    tone(1175, 0.14, 0.14, "sine", 0.02);
  }
}
