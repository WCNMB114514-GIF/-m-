import { seq, type Node } from "./types";

const Q: Node["quests"] = [
  { k: "main", t: "追回被偷走的 300 亿欢乐豆" },
  { k: "side", t: "找到每个宇宙的贝利亚" },
  { k: "true", t: "陪志豪玩 Minecraft，晚点再说" },
];

export const ch1: Node[] = seq(1, [
  {
    id: "c1-0",
    text: "",
    bg: "gate",
    bgm: "title",
    face: "none",
    intertitle: { kicker: "序章", title: "第三个任务", sub: "三合八中 · 8 月 24 日" },
  },
  {
    id: "c1-child",
    say: "志豪",
    face: "mei-grin",
    text: "你们认识时还不会系鞋带。志豪先学会了，蹲下来帮你系成一个死结。\n“解不开了。”\n“那就不解，你以后跑不掉了。”",
  },
  {
    id: "c1-1",
    bg: "class",
    bgm: "daily",
    face: "none",
    text: "很多年后，梅昊早忘了这句话。志豪没忘。\n你们一起上学、抢饭、开 Minecraft 存档：志豪盖房子，你负责把房子炸掉。他从不抱怨，只在废墟旁插牌子：梅昊到此一炸。",
  },
  {
    id: "c1-school",
    say: "梅昊",
    face: "mei-grin",
    text: "初一那年，你斗地主输光了 300 颗欢乐豆。志豪把自己的“分”给你一半——准确说，是坐旁边帮你出牌。",
    choices: [
      { t: "“我以后要攒三百亿！”", to: "c1-promise" },
      { t: "“攒到了买个永远不关的服务器。”", to: "c1-server" },
    ],
  },
  {
    id: "c1-promise",
    say: "梅昊",
    face: "mei-grin",
    text: "“三百亿！攒到了买个服务器，永远不关那种。”志豪把这句话记在数学书扉页。梅昊说完就忘了。",
  },
  {
    id: "c1-server",
    say: "志豪",
    face: "mei-normal",
    text: "志豪点点头，把“买个永远不关的服务器”记在数学书扉页。梅昊说完就忘了。",
  },
  {
    id: "c1-school2",
    face: "none",
    text: "初二以后，梅昊忙着卖鱼、抽卡、研究为什么卖鱼能卖出欢乐豆。Minecraft 从每天玩，变成周末玩，再变成“下次一定”。\n志豪不催，只是房子越盖越慢，像在等谁来挑刺。",
  },
  {
    id: "c1-msg",
    say: "志豪",
    face: "mei-normal",
    se: "phone",
    text: "8 月 23 日，志豪发来消息：“明天上线吗？我有个东西给你看。”\n梅昊回：“上上上，不上我是狗。”",
  },
  {
    id: "c1-2",
    bg: "night",
    text: "8 月 24 日，梅昊接到一通神秘的 phone。",
  },
  {
    id: "c1-3",
    say: "贝利亚",
    face: "belial",
    se: "phone",
    text: "“你好啊，我是贝利亚。你的 300 亿欢乐豆，我全偷走了。”\n嘟——嘟——嘟——\n这次没有卡号，没有密码，连 114514 都没要。贝利亚消失得无影无踪。",
  },
  {
    id: "c1-balance",
    say: "梅昊",
    face: "mei-cool",
    text: "梅昊颤抖着点开账户。余额：0。\n“我大半辈子啊！”\n“你今年才多大。”志豪蹲下来，替你系好散开的鞋带。还是一个死结。",
  },
  {
    id: "c1-8",
    say: "",
    face: "none",
    quests: Q,
    text: "族谱边角掉下一张油浸的图纸：时光坤组装说明书（第七版）。\n（任务 1：追回 300 亿欢乐豆）\n（任务 2：找到“贝利亚”）\n（任务 3：陪志豪玩 Minecraft，晚点再说）",
  },
  {
    id: "c1-plan",
    say: "梅昊",
    face: "mei-normal",
    text: "图纸需要主脑、躯体、推进器和燃料。志豪正在视频那头搭屋顶。\n“回去以后我请你吃饭。”\n“用什么请？”\n“三百亿欢乐豆。”",
  },
  {
    id: "c1-craft",
    say: "志豪",
    face: "mei-normal",
    bg: "workshop",
    mode: "craft",
    text: "四个部件凑齐了。最后一颗螺丝拧紧，时光坤嗡地亮起。\n“屋顶不急，我陪你。”",
  },
  {
    id: "c1-launch",
    say: "志豪",
    face: "mei-cool",
    bg: "fire",
    text: "8 月 24 日清晨，时光坤只有两个小时的窗口。梅昊一只脚跨进舱里。\n“很快就回来！”\n“多快？”",
    choices: [
      { t: "A. “三分钟！”", to: "c1-three-minutes" },
      { t: "B. “拿回豆就回！”", to: "c1-get-beans" },
      { t: "C. （引擎太吵，没听见）", to: "c1-no-hear" },
    ],
  },
  {
    id: "c1-three-minutes",
    say: "梅昊",
    face: "mei-grin",
    text: "“三分钟！”梅昊喊得很响，志豪还是没听清。",
  },
  {
    id: "c1-get-beans",
    say: "梅昊",
    face: "mei-normal",
    text: "“拿回豆就回！”引擎轰鸣吞掉了后半句话。",
  },
  {
    id: "c1-no-hear",
    face: "none",
    text: "梅昊没听见。或者说，他没有回头确认。",
  },
  {
    id: "c1-launch2",
    say: "",
    face: "none",
    text: "舱盖合上。白光吞掉车库前，你好像看见志豪蹲了下来，对着空气做了一个系鞋带的动作。\n族谱记录仪亮起：第七百八十位梅昊，代号“梅柒捌”。",
  },
  {
    id: "c1-end",
    text: "",
    end: {
      title: "序章　完",
      body: "目的地：未知宇宙。\n任务 1、2 已接取。任务 3：回来再说。",
      to: "c2-0",
    },
  },
]);

const by = Object.fromEntries(ch1.map((n) => [n.id, n]));
for (const id of ["c1-promise", "c1-server"]) by[id].next = "c1-school2";
for (const id of ["c1-three-minutes", "c1-get-beans", "c1-no-hear"]) by[id].next = "c1-launch2";
