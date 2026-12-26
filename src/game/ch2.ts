import { seq, type Node } from "./types";

const Q: Node["quests"] = [
  { k: "main", t: "保住被贝利亚偷走的 300 亿欢乐豆" },
  { k: "side", t: "调查老化书店里的炼丹配方" },
  { k: "true", t: "找时间陪志豪玩 Minecraft" },
];

export const ch2: Node[] = seq(2, [
  {
    id: "c2-0",
    text: "",
    bg: "class",
    bgm: "daily",
    face: "none",
    intertitle: { kicker: "第一宇宙", title: "不长生会死药", sub: "防火墙宇宙 · 八年级（16）班" },
  },
  {
    id: "c2-1",
    bg: "class",
    text: "你是三合八中八年级（16）班的梅昊。每个周末天不亮，你就在菜市场东口卖鱼。三百亿欢乐豆，每一颗都带着鱼腥味。",
  },
  {
    id: "c2-fish",
    say: "志豪",
    face: "mei-normal",
    text: "志豪偶尔来帮忙。他不会杀鱼，只负责收钱，和每一条鱼道歉。\n“你跟它道什么歉？”\n“它帮你挣豆了。”",
  },
  {
    id: "c2-2",
    say: "静川皓妍",
    face: "none",
    bg: "class",
    text: "早读课，静川皓妍吸了吸鼻子：“梅昊同学，您今天的气味，十分地海洋呢。”\n全班笑了半节课。梅昊不在乎，有三百亿的人不需要在乎。",
  },
  {
    id: "c2-3",
    say: "梅昊",
    face: "mei-grin",
    text: "第二节物理课讲滑块。梅昊在底下给欢乐豆账户换密码：114514。\n志豪戳他：“听一下吧，这个你不会。”\n“有三百亿的人不需要会。”",
  },
  {
    id: "c2-plan",
    say: "贝利亚",
    face: "belial",
    bg: "night",
    se: "phone",
    quests: Q,
    text: "一天，你接到一通神秘的 phone。\n“我把你金行卡里的 300 亿欢乐豆全盗走了！想拿回去，就把 300 亿打到卡号 xxxxxxxxxxxx，密码 114514。哈哈哈！”\n梅昊为自己做了计划：① 找奶龙　② 玩迷你世界炸房　③ 去老化书店。",
    choices: [
      { t: "① 蹲守垃圾站找奶龙", to: "c2-nail" },
      { t: "② 玩迷你世界，顺便炸房", to: "c2-mc" },
      { t: "③ 去老化书店查炼丹术", to: "c2-name" },
    ],
  },
  {
    id: "c2-nail",
    say: "梅昊",
    face: "mei-glare",
    text: "你和志豪在垃圾站蹲了两个晚上，只喂饱三代蚊子。奶龙没来，志豪倒是带了风油精。",
  },
  {
    id: "c2-mc",
    say: "梅昊",
    face: "mei-grin",
    mode: "mc-boom",
    mcFlag: "mc2",
    text: "你炸了三栋迷你世界房子，美其名曰战术推演。\n“我那个存档里有现成的。”志豪说。\n“那个是 MC。”\n“嗯，是 MC。”",
  },
  {
    id: "c2-name",
    say: "吴x瀚",
    face: "none",
    bg: "books",
    bgm: "soft",
    text: "老化书店门口同时挂着“图书馆”和“老化书店”两块招牌。老板也说不清到底收不收钱。\n吴x瀚蹲在过道说书，听众是一只猫：“那少年身负鱼腥深仇……”",
  },
  {
    id: "c2-wdn",
    say: "梅昊",
    face: "mei-grin",
    text: "最底层有一本《教你三步炼丹》。配方写着：奶龙尸块 + 青铜 + 金锭 + jy（经验）= 不长生会死药。\n“我咧个 sg 啊！这我一定要整一个！”",
  },
  {
    id: "c2-buy",
    say: "老板",
    face: "none",
    text: "老板说：“最多拿三样。”\n“但是我拒绝，我全都要！”\n老板叹气：“全拿走也行，帮我看一下午店。”看店的是志豪。",
  },
  {
    id: "c2-recipe",
    face: "mei-normal",
    text: "青铜、金锭、硝石和一整包纸巾塞进书包。回家路上书包带断了，金锭滚了一地。志豪脱下校服外套兜住，自己穿着短袖走在晚风里。",
  },
  {
    id: "c2-furnace",
    say: "梅昊",
    face: "mei-cool",
    bg: "alchemy",
    grade: "forge",
    text: "第一炉：硝一斤，磺二两，炭三两。阳台没了。\n第二炉：奶龙尸块、青铜、金锭、纸巾。炼成了不长生会死药。",
    se: "boom",
  },
  {
    id: "c2-pill",
    say: "志豪",
    face: "mei-normal",
    bg: "fire",
    text: "你们坐在只剩半边的阳台上，脸黑、衣服黑，只有牙是白的。\n“拿回来以后呢？”\n“接着攒，攒到六百亿。”\n“不是说要买服务器吗？”\n“什么服务器？”",
  },
  {
    id: "c2-go",
    say: "梅昊",
    face: "mei-glare",
    bg: "street",
    bgm: "tense",
    text: "周六下午，你和志豪从车棚翻进学校机房。走廊的灯一盏接一盏地闪。\n“要是打不过怎么办？”\n“我先喝药。”\n“那药叫会死药。”你把药塞回口袋。",
  },
  {
    id: "c2-late",
    say: "贝利亚",
    face: "belial",
    bg: "night",
    set: "found=1",
    text: "机房尽头只有一台电脑亮着。\n“你来晚了！你的 300 亿欢乐豆已经被我拿走了！我有世界上最厉害的防火墙，哈哈哈！”",
  },
  {
    id: "c2-angry",
    say: "防火墙",
    face: "none",
    se: "spark",
    text: "滴！防火墙已启用，请回答问题。\n1. 梅昊的卡号是什么？\n2. 两个滑块和木板相遇，木板速度是多少、初始距离是多少？\n3. 方程 ax²−3x−4=0 有几个解？\n志豪翻开物理书：“给我一点时间，我能看懂。”右上角倒计时：00:59。",
  },
  {
    id: "c2-q1",
    say: "梅昊",
    face: "mei-cool",
    text: "梅昊试着回忆卡号。账户密码是 114514，不代表卡号也是 114514。",
    choices: [
      { t: "xxxxxxxxxxxx", to: "c2-q2", flag: "q1=card" },
      { t: "114514", to: "c2-q2", flag: "q1=pin" },
      { t: "300 亿", to: "c2-q2", flag: "q1=beans" },
      { t: "志豪", to: "c2-q2", flag: "q1=name" },
    ],
  },
  {
    id: "c2-q2",
    say: "防火墙",
    text: "两个滑块质量分别为 1kg 和 5kg，木板质量 4kg；滑块与木板间 μ₁=0.5，木板与地面间 μ₂=0.1。初速度均为 3m/s，相遇时 A 与木板相对静止。g=10。求木板速度和初始距离。",
    choices: [
      { t: "1m/s，1.9m", to: "c2-q3", flag: "q2=math" },
      { t: "起步价七元", to: "c2-q3", flag: "q2=fee" },
      { t: "先给 A 画眼睛，再和题目对视", to: "c2-q3", flag: "q2=eyes" },
    ],
  },
  {
    id: "c2-q3",
    say: "防火墙",
    text: "已知 ax²−3x−4=0 的解组成集合 A。A 有两个元素时 a 的范围？至多有一个元素呢？\n提示：Δ=9+16a；a=0 时它已不是二次方程。",
    choices: [
      { t: "两个：a>−9/16 且 a≠0；至多一个：a≤−9/16 或 a=0", to: "c2-judge", flag: "q3=math" },
      { t: "a=114514", to: "c2-judge", flag: "q3=meme" },
      { t: "端端正正写一个“解”字", to: "c2-judge", flag: "q3=give" },
    ],
  },
  {
    id: "c2-good0",
    say: "梅昊",
    face: "mei-grin",
    se: "spark",
    text: "七个晚上，两个梅昊互相指责、画反摩擦力，最后终于把题做完。志豪带着夜宵来了：“先分析木板受力。”\n滴！回答正确。防火墙蓝屏，贝利亚交出一块坐标碎片。",
  },
  {
    id: "c2-good1",
    say: "梅昊",
    face: "mei-normal",
    text: "“原来我不是学识浅薄，只是没人陪我做。”\n志豪收着饭盒，手停了一下：“我一直在啊。”",
  },
  {
    id: "c2-goodend",
    text: "",
    bg: "gate",
    bgm: "soft",
    end: {
      title: "坐标碎片：防火墙",
      body: "这一回，梅昊没有一个人把题目跳过去。",
      to: "c3-0",
    },
  },
  {
    id: "c2-bad0",
    say: "梅昊",
    face: "mei-cool",
    text: "倒计时归零。梅昊学识浅薄，只好和 300 亿欢乐豆擦边而过。志豪每天带早饭来，梅昊说吃不下，然后吃了两个包子。",
    choices: [
      { t: "拔电源，先把电脑关了", to: "c2-unplug" },
      { t: "承认不会，和志豪一起重做", to: "c2-good0" },
    ],
  },
  {
    id: "c2-unplug",
    say: "梅昊",
    face: "mei-grin",
    text: "梅柒捌一把拔掉电源。防火墙灭了，机房也黑了。贝利亚撞翻半炉黑火药逃跑，豆子追回一半，另一半赔了电费和阳台。",
  },
  {
    id: "c2-badend",
    text: "",
    bg: "night",
    end: {
      title: "坐标碎片：防火墙",
      body: "擦边而过。豆子还在防火墙后面，人先去了时间的另一边。",
      to: "c3-0",
    },
  },
  {
    id: "c2-three0",
    say: "防火墙",
    face: "none",
    text: "“志豪。”梅柒捌在卡号栏填下这个名字。\n滴！回答错误。\n三秒后，屏幕跳出一行小字：“但你终于想起我了。”防火墙自己开了。",
  },
  {
    id: "c2-three1",
    say: "",
    face: "none",
    text: "里面没有人，只有一块橡木木板。上面刻着一行字，笔迹偏右一点，方便从左边看。\n梅柒捌抱着木板坐了很久，没有去点“领取欢乐豆”。",
  },
  {
    id: "c2-threeend",
    text: "",
    end: {
      title: "坐标碎片：一个名字",
      body: "梅昊终于想起，任务清单里还有一个人。",
      to: "c3-0",
    },
  },
]);

const by = Object.fromEntries(ch2.map((n) => [n.id, n]));
by["c2-nail"].next = "c2-plan";
by["c2-mc"].next = "c2-plan";
for (const id of ["c2-good1"]) by[id].next = "c2-goodend";
by["c2-bad0"].next = undefined;
by["c2-unplug"].next = "c2-badend";
by["c2-three0"].next = "c2-three1";
by["c2-three1"].next = "c2-threeend";
