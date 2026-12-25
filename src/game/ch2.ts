import { seq, type Node } from "./types";

const Q: Node["quests"] = [
  { k: "main", t: "保住 300 亿欢乐豆" },
  { k: "side", t: "找到「贝利亚」" },
  { k: "true", t: "宇宙究极无敌霸王超级重要的支线 Pro Max：玩 Minecraft" },
];

export const ch2: Node[] = seq(2, [
  {
    id: "c2-0",
    text: "",
    bg: "class",
    bgm: "daily",
    face: "none",
    intertitle: { kicker: "第贰章", title: "不长生会死药", sub: "八年级（16）班 · 电话又响了" },
  },
  {
    id: "c2-1",
    bg: "class",
    text: "你是梅昊，三合八中八年级（16）班的学生。一天，你又接到一通神秘的 phone。",
  },
  {
    id: "c2-2",
    bg: "night",
    se: "phone",
    text: "你接通电话。这个开场你已经会背了。",
  },
  {
    id: "c2-3",
    say: "贝利亚",
    face: "belial",
    text: "「你好啊，我是贝利亚。我把你金卡里的 300 亿欢乐豆全部盗走了。卡号 xxxxxxxxxxxx，密码 114514。不然我就盗走你的 300 亿欢乐豆。哈哈哈！！！」",
  },
  {
    id: "c2-4",
    say: "梅昊",
    face: "mei-cool",
    text: "你听完后，不禁汗流夹贝。这 300 亿欢乐豆可是你卖了大半辈子（指的是鱼，fish）好不容易攒的。",
  },
  {
    id: "c2-plan",
    say: "",
    face: "none",
    quests: Q,
    text: "你为自己做了些计划。\n① 找到奶龙并肢解成奶龙尸块，吸引贝利亚\n② 玩迷你世界炸房子（ps：梅昊快点玩 mc）\n③ 去老化书店",
    choices: [
      { t: "① 找奶龙，肢解成尸块", to: "c2-nail" },
      { t: "② 玩迷你世界炸房子", to: "c2-mc" },
      { t: "③ 前往老化书店", to: "c2-name" },
    ],
  },
  {
    id: "c2-nail",
    say: "梅昊",
    face: "mei-glare",
    text: "奶龙本日不在服务区。你只拿到一张画着尸块的便利贴，味道倒是很诚恳。",
  },
  {
    id: "c2-mc",
    say: "梅昊",
    face: "mei-grin",
    mode: "mc-boom",
    mcFlag: "mc2",
    text: "ps：梅昊快点玩 mc。房子就在眼前，它看起来很想被炸。",
  },
  {
    id: "c2-name",
    say: "梅昊",
    face: "mei-glare",
    bg: "street",
    text: "what's your name？\n（我测你吗？）我花 300 亿赎回 300 亿是什么设定？",
  },
  {
    id: "c2-wdn",
    text: "WDNMD（我带你们打）。我今天找不到你，我昊梅就倒过来读！！！",
  },
  {
    id: "c2-so",
    say: "梅昊",
    face: "mei-normal",
    text: "所以梅昊决定找到贝利亚，抢——拿回属于自己的 300 亿欢乐豆。",
  },
  {
    id: "c2-book",
    bg: "books",
    bgm: "soft",
    face: "none",
    text: "梅昊前往老化书店，找到了一本书：《教你三步炼丹》。",
  },
  {
    id: "c2-buy",
    say: "梅昊",
    face: "mei-grin",
    se: "coin",
    text: "wdf？三步炼丹速成版？真是淘到大宝贝了！我现在就要把它 buy 下来。",
  },
  {
    id: "c2-recipe",
    face: "none",
    text: "奶龙尸块 + 青铜 + 金锭 + jy（经验） = 不长生会死药。",
  },
  {
    id: "c2-sg",
    say: "梅昊",
    face: "mei-grin",
    text: "我咧个 sg 啊！居然是传说中的不长生会死药。太牛皮了，我一定要整一个！！！",
  },
  {
    id: "c2-furnace",
    bg: "alchemy",
    grade: "forge",
    text: "梅昊搭建出了炼丹炉 plus。",
  },
  {
    id: "c2-powder",
    say: "",
    face: "mei-normal",
    text: "硝一斤，磺二两，炭三两————梅昊合成出来了黑火药。",
    se: "boom",
  },
  {
    id: "c2-pill",
    text: "奶龙尸块 + 青铜 + 金锭 + 纸巾（就是纸巾里的经验），合成出来了不长生会死药。",
    se: "spark",
  },
  {
    id: "c2-wow",
    say: "梅昊",
    face: "mei-grin",
    text: "wow，好神奇啊。这就是传说中的不长生会死药吗？现在准备工作应该已经充分了。",
  },
  {
    id: "c2-go",
    bg: "street",
    grade: "",
    bgm: "tense",
    text: "梅昊打算动身前去寻找贝利亚。",
  },
  {
    id: "c2-late",
    say: "贝利亚",
    face: "belial",
    bg: "fire",
    set: "found=1",
    text: "「哈哈哈，你来晚了！你的 300 亿欢乐豆已经被我拿走了。你想拿回去是不可能的，哈哈哈 Because 我有世界上最厉害的防火墙，哈哈哈！！！」",
  },
  {
    id: "c2-angry",
    say: "梅昊",
    face: "mei-glare",
    text: "什么？！我的 300 亿欢乐豆补药啊。气死我了，你给我等着，待会干死你！！！",
  },
  {
    id: "c2-q1",
    say: "防火墙",
    face: "none",
    se: "spark",
    text: "滴！防火墙已启用——请回答问题。\n1. 我的卡号是［　　］",
    choices: [
      { t: "xxxxxxxxxxxx", to: "c2-q2", flag: "q1=card" },
      { t: "114514", to: "c2-q2", flag: "q1=pin" },
      { t: "300 亿", to: "c2-q2", flag: "q1=beans" },
      { t: "空白", to: "c2-q2", flag: "q1=blank" },
    ],
  },
  {
    id: "c2-q2",
    say: "防火墙",
    text: "2. 如图（但你们看不到 hhh）。滑块 A、B 质量 mx = 1 kg、mB = 5 kg，与木板动摩擦因数均为 0.5；木板 m = 4 kg，与地面 μ2 = 0.1。二者相向初速度均为 3 m/s，相遇时 A 与木板恰好相对静止。g = 10。求木板速度，以及开始时两者距离。",
    choices: [
      { t: "学识浅薄，跳过", to: "c2-q3", flag: "q2=skip" },
      { t: "把题拍给小猴儿搜题", to: "c2-q3", flag: "q2=monkey" },
      { t: "写：起步价七元", to: "c2-q3", flag: "q2=fee" },
    ],
  },
  {
    id: "c2-q3",
    say: "防火墙",
    text: "3. 已知 ax² − 3x − 4 = 0 的解集为 A。\n（1）若 A 中有两个元素，求 a 的取值范围；\n（2）若 A 中至多有一个元素，求 a 的取值范围。\n（提示：Δ = 9 + 16a。a = 0 时它不再是二次方程。）",
    choices: [
      {
        t: "两个：a＞−9/16 且 a≠0；至多一个：a≤−9/16 或 a=0",
        to: "c2-judge",
        flag: "q3=math",
      },
      { t: "a = 114514", to: "c2-judge", flag: "q3=meme" },
      { t: "我放弃", to: "c2-judge", flag: "q3=give" },
    ],
  },
  {
    id: "c2-good0",
    say: "梅昊",
    face: "mei-grin",
    se: "spark",
    text: "卡号对上了。集合那题也对上了。物理大题写到一半，防火墙自己先蓝了屏——贝利亚只是把作业本拍了上去。",
  },
  {
    id: "c2-good1",
    say: "贝利亚",
    face: "belial-angry",
    text: "「你给我等着。时间分支篇见。」三秒之内，29999999999 颗欢乐豆回到口袋。烤焦的那一颗，算学费。",
  },
  {
    id: "c2-goodend",
    face: "none",
    bg: "gate",
    bgm: "soft",
    text: "",
    end: {
      title: "第贰章　完",
      body: "学霸线。防火墙死机三秒。豆子大体还在。\n\n旁注：按另一种算法，1 亿欢乐豆要 1 万人民币，300 亿大约值 300 万。前面那种 QB 换算，当它没说。",
      to: "c3-0",
    },
  },
  {
    id: "c2-bad0",
    say: "梅昊",
    face: "mei-cool",
    text: "哎不是，你™，这防火墙也太高级了吧，我怎么答啊？",
  },
  {
    id: "c2-bad1",
    face: "mei-cool",
    text: "因为梅昊学识浅薄，只好和他的 300 亿欢乐豆擦边而过。因为失去了高达 300 亿欢乐豆的损失，所以梅昊每天都悲痛不已，无精打采的……",
  },
  {
    id: "c2-bad2",
    face: "none",
    text: "（另一种算法：1 亿欢乐豆需要 1 万人民币，所以 300 亿大约价值 300 万 RMB。至于「1 欢乐豆 = 1 人民币」那种算法，它和「一年之计在于晨」的关系一样紧密。）",
  },
  {
    id: "c2-badend",
    text: "",
    bg: "night",
    end: {
      title: "第贰章　完",
      body: "擦边而过。豆子还在防火墙后面。人先去了时间的另一边。",
      to: "c3-0",
    },
  },
]);

const by = Object.fromEntries(ch2.map((n) => [n.id, n]));
by["c2-nail"].next = "c2-plan";
by["c2-mc"].next = "c2-plan";
