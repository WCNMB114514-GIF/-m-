import { seq, type Node } from "./types";

const Q: Node["quests"] = [
  { k: "main", t: "保住 300 亿欢乐豆" },
  { k: "side", t: "找到「贝利亚」" },
  { k: "true", t: "玩 Minecraft" },
];

export const ch1: Node[] = seq(1, [
  {
    id: "c1-0",
    text: "",
    bg: "gate",
    bgm: "title",
    face: "none",
    intertitle: { kicker: "第壹章", title: "金行与油门", sub: "三合八中 · 初一（8）班" },
  },
  {
    id: "c1-1",
    say: "",
    face: "none",
    bg: "class",
    bgm: "daily",
    text: "你是梅昊，三合八中初一（8）班的学生。",
  },
  {
    id: "c1-2",
    bg: "night",
    text: "一天，你接到一通神秘的 phone。",
  },
  {
    id: "c1-3",
    se: "phone",
    text: "你接通了。听筒里先笑了两声，笑得不太像人。",
  },
  {
    id: "c1-4",
    say: "？？？",
    face: "belial",
    text: "「你好啊。我把你金行卡里的 300 亿欢乐豆，全部盗走了。」",
  },
  {
    id: "c1-5",
    say: "贝利亚",
    text: "「君若想拿回你的欢乐豆，就请把你的 300 亿欢乐豆打在卡号 xxxxxxxxxxxx 上，密码 114514。」",
  },
  {
    id: "c1-6",
    text: "「不然我就盗走你的 300 亿欢乐豆。哈哈哈！！！」",
  },
  {
    id: "c1-7",
    say: "梅昊",
    face: "mei-cool",
    text: "你听完后，不禁冷汗直冒。这 300 亿欢乐豆可是你卖——你呸，努力了大半辈子好不容易攒的。",
  },
  {
    id: "c1-8",
    say: "",
    face: "none",
    quests: Q,
    text: "你为自己做了些计划。\n（任务 1　主线：保住 300 亿欢乐豆）\n（任务 2　支线：找到「贝利亚」）\n（任务 3　真的很重要的支线：玩 Minecraft）",
  },
  {
    id: "c1-9",
    text: "凭什么？怎么会有这么（基本）奇怪的设定啊？？？",
  },
  {
    id: "c1-10",
    text: "俗话说，人间自有真情在，虽是寒冬暖心田。\n（虽然不知道和这件事有什么关系。）",
  },
  {
    id: "c1-decide",
    say: "梅昊",
    face: "mei-normal",
    text: "所以梅昊决定……",
    choices: [
      { t: "把 300 亿欢乐豆打到那张卡上", to: "c1-send" },
      { t: "先玩 Minecraft（真的很重要）", to: "c1-mc" },
      { t: "这设定太怪了，我拒接", to: "c1-refuse" },
    ],
  },
  {
    id: "c1-mc",
    say: "梅昊",
    face: "mei-grin",
    bg: "night",
    mode: "mc-place",
    mcFlag: "mc1",
    text: "任务栏自己亮了起来。方块比盗豆紧迫。你至少得先放几个。",
  },
  {
    id: "c1-refuse",
    say: "梅昊",
    face: "mei-glare",
    text: "你把电话挂了。三秒后它自己弹了回来，密码还是 114514。拒接无效。",
  },
  {
    id: "c1-send",
    say: "",
    face: "mei-normal",
    bg: "bank",
    text: "所以梅昊决定将 300 亿欢乐豆打在那张金行卡上。",
  },
  {
    id: "c1-math",
    text: "已知梅昊在原点 O（0，0），金行在点 B（3，2），单位米。走过去要 3 秒，骑车 1 秒。那么开车要用几次油门？",
    choices: [
      { t: "0 次", to: "c1-zero" },
      { t: "3 次", to: "c1-thrice" },
      { t: "起步价 7 元", to: "c1-fee" },
    ],
  },
  {
    id: "c1-zero",
    say: "梅昊",
    face: "mei-grin",
    text: "＊0 = 0。答：0 次油门。\n老师傅在后座幽幽补了一句：「起步价 7 元。」",
  },
  {
    id: "c1-thrice",
    say: "梅昊",
    face: "mei-cool",
    text: "你踩了三脚油门。车没动。从（0，0）到（3，2），开车要用的油门次数，是 0。",
  },
  {
    id: "c1-fee",
    text: "你把答案写成起步价 7 元。老师傅收下了 7 元，并告诉你：油门是 0 次。",
  },
  {
    id: "c1-cpu",
    say: "梅昊",
    face: "mei-grin",
    text: "经过梅昊那高达整整 2.5GB 的运行内存，和那产于 2010 年的高性能 CPU 的精密计算，他决定——",
  },
  {
    id: "c1-taxi",
    bg: "street",
    se: "spark",
    text: "打车去金行！！！！！",
  },
  {
    id: "c1-money",
    say: "",
    text: "（梅昊有钱吗就打车？）\n当然有啦。这可是刚刚在「贫少少」4202 年恋爱津贴里领到的 4202 元现金红包。本来只是抱着试一试的心态，没想到真的领到了。",
  },
  {
    id: "c1-gacha",
    say: "贫少少",
    face: "none",
    mode: "gacha",
    text: "不仅如此，还有超多好礼可以抽取。快点击右下角试试吧！",
  },
  {
    id: "c1-atm",
    say: "",
    face: "mei-glare",
    bg: "bank",
    text: "说罢，只见梅昊一把抓住 ATM 机，顷刻炼化。",
  },
  {
    id: "c1-p1",
    face: "none",
    poem: true,
    text: "早岁已知世事煎，仍许飞鸿荡人间。",
  },
  {
    id: "c1-p2",
    poem: true,
    text: "一路三米身如絮，命豆浮尘我独行。",
  },
  {
    id: "c1-p3",
    poem: true,
    text: "千磨万击心铸铁，殚精竭虑攒点豆。",
  },
  {
    id: "c1-p4",
    poem: true,
    say: "梅昊",
    face: "mei-cool",
    text: "今朝未用被人偷，不但嘲讽还坑人。QwQ",
  },
  {
    id: "c1-withdraw",
    say: "",
    face: "mei-grin",
    se: "coin",
    text: "梅昊从 ATM 中取出 300 亿 HLD，并成功在三年后发明出「南斗镹幺微信导行」。",
  },
  {
    id: "c1-morning",
    face: "none",
    text: "俗话说得好，「一年之计在于晨」。\n这件事就和这句话（紧密）关系没有。",
  },
  {
    id: "c1-year",
    bg: "class",
    bgm: "soft",
    text: "时隔多年，梅昊已经初二了。现在他要扬帆起航，寻找属于他的 300 亿欢乐豆。",
  },
  {
    id: "c1-late",
    say: "贝利亚",
    face: "belial",
    bg: "cliff",
    bgm: "tense",
    set: "found=1",
    text: "「哈哈哈，你来晚了！你的欢乐豆已经被我盗走了！！！」",
  },
  {
    id: "c1-force",
    text: "「如果想要拿回你的欢乐豆，你就必须向西方施加一定的力。力不能太大，不然这 999.99k 纯金线就会断裂！！！」",
  },
  {
    id: "c1-burn",
    text: "「哈哈哈哈哈哈哈哈！然后被燚烧掉。」",
  },
  {
    id: "c1-shock",
    say: "梅昊",
    face: "mei-cool",
    text: "什么？？？？我天，这么邪恶。看来只能靠自己了。",
  },
  {
    id: "c1-items",
    say: "",
    face: "mei-normal",
    text: "梅昊看了看身上的物品。",
    choices: [
      { t: "1.（大奋）", to: "c1-no1" },
      { t: "2. 一根木棍", to: "c1-no2" },
      { t: "3. 奇点", to: "c1-no3" },
      { t: "4. 手机（o泡 a5）", to: "c1-no4" },
      { t: "5.（加班）", to: "c1-no5" },
      { t: "6. 你的力量", to: "c1-no6" },
      { t: "7. 你的疾病", to: "c1-sick" },
    ],
  },
  {
    id: "c1-no1",
    say: "梅昊",
    face: "mei-grin",
    text: "大奋振奋了三秒。纯金线毫无感觉。",
  },
  {
    id: "c1-no2",
    text: "木棍轻轻一碰，线更亮了。你把手缩了回来。",
  },
  {
    id: "c1-no3",
    text: "奇点把你的袖口吸走了。豆子还在对面。",
  },
  {
    id: "c1-no4",
    face: "mei-cool",
    text: "手机弹出电量 1%，并询问你要不要升级到 o泡 a6。",
  },
  {
    id: "c1-no5",
    text: "你开始加班。线并不领情，老板也不在场。",
  },
  {
    id: "c1-no6",
    face: "mei-glare",
    text: "你的力量太大，线发出即将断裂的声音。你赶紧收手。",
  },
  {
    id: "c1-sick",
    say: "梅昊",
    face: "mei-grin",
    set: "kept=1",
    se: "spark",
    text: "你用你的（疾病）成功救下来了你的 300 亿欢乐豆。",
  },
  {
    id: "c1-happy",
    bg: "gate",
    bgm: "soft",
    text: "从此梅昊和他的 300 亿欢乐豆过上了幸福美满的生活。",
  },
  {
    id: "c1-k1",
    face: "none",
    bg: "fire",
    bgm: "tense",
    poem: true,
    text: "お前は万華鏡の幻惑から逃げることなどできない。",
  },
  {
    id: "c1-k2",
    poem: true,
    text: "万華鏡の闇に沈め。",
  },
  {
    id: "c1-end",
    text: "",
    end: {
      title: "第壹章　完",
      body: "豆子暂时还在口袋里。万华镜没有关。",
      to: "c2-0",
    },
  },
]);

const by = Object.fromEntries(ch1.map((n) => [n.id, n]));
by["c1-mc"].next = "c1-decide";
by["c1-refuse"].next = "c1-decide";
for (const id of ["c1-zero", "c1-thrice", "c1-fee"]) by[id].next = "c1-cpu";
for (const id of ["c1-no1", "c1-no2", "c1-no3", "c1-no4", "c1-no5", "c1-no6"]) by[id].next = "c1-items";
