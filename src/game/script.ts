import { ch1 } from "./ch1";
import { ch2 } from "./ch2";
import { ch3 } from "./ch3";
import { ch4 } from "./ch4";
import type { Node } from "./types";

const VIRTUAL = new Set(["c2-judge", "c3-check", "c4-judge"]);

function collect(list: Node[]) {
  const map: Record<string, Node> = {};
  for (const n of list) {
    if (map[n.id]) throw new Error(`duplicate node ${n.id}`);
    map[n.id] = n;
  }
  return map;
}

export const NODES: Record<string, Node> = collect([...ch1, ...ch2, ...ch3, ...ch4]);

export function resolveId(id: string, flags: Record<string, string>) {
  if (id === "c2-judge") return flags.q1 === "card" && flags.q3 === "math" ? "c2-good0" : "c2-bad0";
  if (id === "c3-check") return flags.sword === "1" ? "c3-physics" : "c3-need";
  if (id === "c4-judge") return flags.bank === "sky" ? "c4-broke" : "c4-deposit";
  return id;
}

export function scriptErrors() {
  const missing: string[] = [];
  const ok = (id: string | undefined, from: string) => {
    if (!id || id === "title" || VIRTUAL.has(id)) return;
    if (!NODES[id]) missing.push(`${from} → ${id}`);
  };
  for (const n of Object.values(NODES)) {
    ok(n.next, n.id);
    ok(n.end?.to, n.id + " end");
    n.choices?.forEach((c) => ok(c.to, n.id + " choice"));
  }
  for (const id of ["c2-good0", "c2-bad0", "c3-physics", "c3-need", "c4-broke", "c4-deposit"]) {
    if (!NODES[id]) missing.push(`virtual target ${id}`);
  }
  return missing;
}

export const SCRIPT_ERRORS = scriptErrors();

export const SCENE_NAMES: Record<string, string> = {
  gate: "校门暮色",
  class: "初一的教室",
  night: "夜里的电话",
  bank: "金行",
  street: "秋街",
  cliff: "纯金线",
  books: "老化书店",
  alchemy: "炼丹炉",
  fire: "万华镜",
  mountain: "八中府",
  future: "7824",
  workshop: "时光坤",
  forge: "村好铺",
};

export const PHOTO_NAMES: Record<string, string> = {
  "mei-normal": "梅昊 · 日常",
  "mei-cool": "梅昊 · 冷汗",
  "mei-grin": "梅昊 · 得意",
  "mei-glare": "梅昊 · 瞪",
  "mei-mask": "纯鹿人 / 伪装",
  mei78: "梅柒捌",
  "cg-street": "本来就认识的人",
  "cg-mind": "十位关键人物",
};
