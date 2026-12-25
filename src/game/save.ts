import type { Play } from "./types";

export type Meta = {
  seen: string[];
  gallery: string[];
  chapters: number[];
  textSpeed: number;
  autoDelay: number;
  bgm: number;
  skipUnread: boolean;
};

export type Slot = {
  preview: string;
  ch: number;
  at: number;
  play: Play;
};

const META_KEY = "sanhe-wandou-meta-v1";
const SLOT_KEY = "sanhe-wandou-slots-v1";
const AUTO_KEY = "sanhe-wandou-auto-v1";

export const defaultMeta = (): Meta => ({
  seen: [],
  gallery: [],
  chapters: [1],
  textSpeed: 3,
  autoDelay: 1600,
  bgm: 0.7,
  skipUnread: false,
});

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadMeta(): Meta {
  return { ...defaultMeta(), ...read<Partial<Meta>>(META_KEY, {}) };
}

export function saveMeta(meta: Meta) {
  localStorage.setItem(META_KEY, JSON.stringify(meta));
}

export function loadSlots(): (Slot | null)[] {
  const slots = read<(Slot | null)[]>(SLOT_KEY, []);
  const out = Array.from({ length: 8 }, () => null as Slot | null);
  slots.forEach((s, i) => {
    if (i < 8) out[i] = s;
  });
  return out;
}

export function writeSlot(index: number, slot: Slot) {
  const slots = loadSlots();
  slots[index] = slot;
  localStorage.setItem(SLOT_KEY, JSON.stringify(slots));
}

export function loadAuto(): Slot | null {
  return read<Slot | null>(AUTO_KEY, null);
}

export function saveAuto(slot: Slot) {
  localStorage.setItem(AUTO_KEY, JSON.stringify(slot));
}
