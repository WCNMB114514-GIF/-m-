export type ChapterId = 1 | 2 | 3 | 4;

export type Choice = { t: string; to: string; flag?: string; requiresSeen?: string };

export type Quest = { k: "main" | "side" | "true"; t: string };

export type Bgm = "title" | "daily" | "tense" | "battle" | "soft";

export type Node = {
  id: string;
  ch: ChapterId;
  say?: string;
  face?: string;
  text: string;
  bg?: string;
  bgm?: Bgm;
  grade?: string;
  se?: "phone" | "hit" | "coin" | "boom" | "spark";
  choices?: Choice[];
  next?: string;
  quests?: Quest[];
  hud?: [number, number];
  cg?: string;
  poem?: boolean;
  mode?: "gacha" | "mc-place" | "mc-boom" | "mc-run" | "craft";
  mcFlag?: string;
  set?: string;
  intertitle?: { kicker: string; title: string; sub: string };
  end?: { title: string; body: string; to: string };
  finale?: boolean;
};

export type Play = {
  id: string;
  flags: Record<string, string>;
  quests: Quest[];
  backlog: { say: string; text: string }[];
  face: string;
  bg: string;
  bgm: Bgm;
  grade: string;
};

export const CHAPTERS: {
  id: ChapterId;
  name: string;
  sub: string;
  start: string;
  desc: string;
}[] = [
  { id: 1, name: "第壹章", sub: "金行与油门", start: "c1-0", desc: "冷汗、出租车，和一根不该被拉的纯金线。" },
  { id: 2, name: "第贰章", sub: "不长生会死药", start: "c2-0", desc: "老化书店、炼丹炉，与一块过分认真的防火墙。" },
  { id: 3, name: "第叁章", sub: "时间分支", start: "c3-0", desc: "御剑飞行、梅友剑，以及一次不太体面的棍势。" },
  { id: 4, name: "第肆章", sub: "第七八世", start: "c4-0", desc: "时光机、金行利息，和一通重新响起的电话。" },
];

export function seq(ch: ChapterId, rows: Omit<Node, "ch" | "next">[]): Node[] {
  return rows.map((r, i) => ({
    ...r,
    ch,
    next: rows[i + 1]?.id,
  }));
}

export function blankPlay(id = "c1-0"): Play {
  return {
    id,
    flags: {},
    quests: [],
    backlog: [],
    face: "none",
    bg: "gate",
    bgm: "title",
    grade: "",
  };
}
