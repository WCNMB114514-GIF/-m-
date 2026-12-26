import { seq, type Node } from "./types";

const Q: Node["quests"] = [
  { k: "main", t: "走完四个宇宙，找到无名宇宙" },
  { k: "side", t: "查明“你们的存亡”是什么意思" },
  { k: "true", t: "这次真的上线陪志豪玩 Minecraft" },
];

export const ch4: Node[] = seq(4, [
  {
    id: "c4-0",
    text: "",
    bg: "future",
    bgm: "tense",
    face: "none",
    intertitle: { kicker: "终章", title: "三百亿个明天", sub: "第四宇宙 · 档案局与无名平原" },
  },
  {
    id: "c4-1",
    say: "吴x瀚",
    face: "none",
    quests: Q,
    text: "四块坐标碎片指向一片灰色平原。那里有一座盖到一半的房子，门口插着牌子，雨水把字冲得看不清。\n吴x瀚清清嗓子：“列位，这回梅昊终于要……”\n“不许剧透。”梅柒捌把他的书合上。",
  },
  {
    id: "c4-agent",
    say: "梅昊X",
    face: "mystery",
    bg: "class",
    text: "档案局职员梅昊X把你拦在三合八中市国税局门口：“异常样本 047801，你乱穿越，影响多元宇宙秩序。”\n他拿大师球抓过梅柒捌一次，球里还贴着孙背锅的名字。",
  },
  {
    id: "c4-plan",
    say: "特工梅昊",
    face: "mei-normal",
    text: "特工梅昊的 299.9999999999 亿欢乐豆被大史转走了。面试官问他擅长什么，他答：“精通 Word、Excel、PPT 的卸载与安装。”半年后，他差点忘了自己是来查案的。\n行动方案：",
    choices: [
      { t: "Plan A：从基层打到 CEO（预计三十年以上）", to: "c4-ceo" },
      { t: "Plan B：武装夺权", to: "c4-takeover" },
      { t: "Plan C：（灰色，档案显示尚未解锁）", to: "c4-plan-c", requiresSeen: "c4-cycle-3" },
      { t: "Plan D：直接偷", to: "c4-heist" },
    ],
  },
  {
    id: "c4-ceo",
    say: "特工梅昊",
    face: "mei-grin",
    text: "你已经升到部门主管。再升到 CEO 大概只要三十年。梅柒捌提醒他任务期限是今天。",
  },
  {
    id: "c4-takeover",
    say: "特工梅昊",
    face: "mei-glare",
    text: "武装夺权计划刚写完，双曲线就扮成 HR 来收简历。全队被安排去四楼面试。",
  },
  {
    id: "c4-heist",
    say: "梅柒捌",
    face: "mei-cool",
    bg: "night",
    text: "潜行关：箱子、高台、探照灯、污水池，重兵两两一队。梅柒捌躲进污水里，手机震了一下。\n志豪：“房顶用橡木还是石砖？”",
    choices: [
      { t: "先回一句“橡木”", to: "c4-reply" },
      { t: "忙完再回，先去主机房", to: "c4-silent" },
    ],
  },
  {
    id: "c4-reply",
    say: "梅柒捌",
    face: "mei-glare",
    text: "你刚打出“橡木”，探照灯就扫过来。两个人在污水池里憋了十分钟。\n特工梅昊：“什么消息这么急？”\n“房顶。”",
  },
  {
    id: "c4-silent",
    say: "志豪",
    face: "mei-normal",
    text: "梅柒捌把手机收起来，继续往主机房爬。那条消息留在屏幕上，没有再亮。",
  },
  {
    id: "c4-server",
    say: "贝利亚",
    face: "belial",
    text: "主机前真正想卷走税款的是大史。贝利亚突然帮你们按住他，交出最后一块坐标碎片。\n“这件事，事关你们的存亡。”\n“为什么是‘你们’？”贝利亚没有回答。",
  },
  {
    id: "c4-hero",
    say: "勇者梅昊",
    face: "mei-grin",
    bg: "cliff",
    text: "勇者梅昊的家有四面墙，其中三面是透风落地窗；他还有一把圣剑的把手。\n为了买砖和剑身，他去面包店老板家“借”了二十块，又打倒屠夫，被门卫按入室抢劫、持刀伤人、违章建筑逐出村庄。",
  },
  {
    id: "c4-slime",
    say: "勇者梅昊",
    face: "mei-cool",
    text: "出村第一战遇到 Lv.90 史莱姆。勇者梅昊重开了七次，血条还是不太乐观。",
    choices: [
      { t: "单挑到底，勇者不能认输", to: "c4-alone" },
      { t: "先找三个哥布林当队友", to: "c4-goblins" },
    ],
  },
  {
    id: "c4-alone",
    say: "梅柒捌",
    face: "mei-cool",
    text: "重生、重开、再重生。梅柒捌终于弄明白：打不过就先找队友。",
  },
  {
    id: "c4-goblins",
    say: "勇者梅昊",
    face: "mei-grin",
    text: "三个哥布林加入队伍，Lv.90 史莱姆终于不再像最终 Boss。勇者梅昊把一块坐标碎片塞进没封上的墙里。",
  },
  {
    id: "c4-battle",
    say: "贝利亚",
    face: "belial",
    bg: "future",
    bgm: "battle",
    text: "四块碎片齐了。无名平原上，梅柒捌终于追上贝利亚。\n“你来晚了。”\n梅昊使用王炸。贝利亚：要得起。\n梅昊使用炸鸡。贝利亚：不减肥。",
    choices: [
      { t: "使用嘲讽", to: "c4-defeat" },
      { t: "问贝利亚那座房子是谁盖的", to: "c4-house-question" },
    ],
  },
  {
    id: "c4-house-question",
    say: "贝利亚",
    face: "belial-angry",
    text: "贝利亚看了一眼那座房子：“你就只会这些了吗？”梅柒捌没来得及追问，HP 已经归零。",
  },
  {
    id: "c4-defeat",
    say: "吴x瀚",
    face: "none",
    bg: "fire",
    bgm: "soft",
    text: "一周目，梅昊输了。输在哪儿？装备？等级？\n吴x瀚把折扇一合：“嘿，您往下听。”",
  },
  {
    id: "c4-rewind",
    say: "梅柒捌",
    face: "mei-normal",
    bg: "gate",
    bgm: "daily",
    text: "记忆跟着梅柒捌回到起点。志豪还是问：“多快？”\n这次梅柒捌回了头：“很快。”志豪把手里的东西收进口袋。",
  },
  {
    id: "c4-second-firewall",
    say: "防火墙梅昊",
    face: "mei-normal",
    bg: "class",
    text: "二周目，梅柒捌没有拔电源。他陪防火墙宇宙的梅昊把滑块题做完。七个晚上后，答案出来了。\n“原来我不是学识浅薄，只是没人陪我做。”",
  },
  {
    id: "c4-second-sword",
    say: "梅川库茈",
    face: "mei-normal",
    bg: "mountain",
    text: "梅柒捌拉着梅川库茈去退货。双曲线扮成消费者协会，老板秒退八百亿。梅川库茈用零钱买了把真剑，取名“有友剑”。",
  },
  {
    id: "c4-second-agent",
    say: "特工梅昊",
    face: "mei-normal",
    bg: "night",
    text: "这一次，梅柒捌先回了消息：“橡木。”两个人还是被探照灯发现，一起泡在污水池里憋了十分钟。大史落网，特工梅昊升职了——这回是真的高层。",
  },
  {
    id: "c4-second-hero",
    say: "勇者梅昊",
    face: "mei-grin",
    bg: "cliff",
    text: "出发前，梅柒捌先陪勇者把三面墙砌好，还补上圣剑的剑身。门卫撤销驱逐令。勇者梅昊第一次是走正门出的村。",
  },
  {
    id: "c4-victory",
    say: "贝利亚",
    face: "belial",
    bg: "future",
    bgm: "soft",
    text: "二周目决战，四个宇宙的经验都在身上：会做题、有真剑、会潜行、会补墙。贝利亚节节败退，最后单膝跪地。\n“豆还你。”他顿了顿，“你现在可以回家了。”",
  },
  {
    id: "c4-return",
    say: "梅昊",
    face: "mei-normal",
    bg: "class",
    text: "三合八中还在，食堂还在，存档还在。志豪不在。\n同学说不记得这个人，通讯录里那一栏空了。梅昊的 300 亿欢乐豆安安静静地躺在账户里。",
  },
  {
    id: "c4-save",
    say: "",
    face: "none",
    bg: "night",
    text: "梅昊打开 Minecraft。地图中央立着一座完工的房子，门口箱子里有两根史莱姆球做的拴绳，打成一个死结。\n<志豪> 最后登录：8 月 24 日。",
  },
  {
    id: "c4-cycle-3",
    say: "梅昊",
    face: "mei-cool",
    bg: "fire",
    bgm: "tense",
    text: "“300 亿有什么用？”\n三周目，梅昊回到出发前。这次他先问：“你手里拿的什么？”\n志豪愣住了：“……等你回来再看。”",
  },
  {
    id: "c4-ask-worlds",
    say: "梅昊X",
    face: "mystery",
    text: "每个宇宙里，梅昊都多问了一句：“你见过一个叫志豪的吗？”\n防火墙梅昊说，题目答案里有这个名字；梅川库茈说，有个戴面具的人问过同伴几时归；特工梅昊说，有人每天都在查你的定位；勇者梅昊说，有人帮他砌好了墙。",
  },
  {
    id: "c4-final-boss",
    say: "贝利亚",
    face: "belial",
    bg: "future",
    text: "终点，灰色平原。房子只差最后一块屋顶。\n梅昊没有出招，只把一块橡木木板放在贝利亚脚边。\n“屋顶没封。你以前从来不留尾巴。”",
  },
  {
    id: "c4-mask",
    say: "志豪",
    face: "mei-normal",
    se: "hit",
    text: "面具裂开了。是志豪。\n“你说很快。我等了三天、三个月、三年。后来我想，你为了三百亿能跑遍所有宇宙。那我就把三百亿拿走，你总会来找我。”",
  },
  {
    id: "c4-confession",
    say: "梅昊",
    face: "mei-cool",
    text: "“我来了啊。”\n“你来找豆。”\n“8 月 24 号，我在出生点站了一整天。”志豪说，“我给你留了门，怕苦力怕进来，又怕关上了你以为我不在。”",
  },
  {
    id: "c4-chicken",
    say: "志豪",
    face: "mei-glare",
    text: "“我后来给你发消息了。”\n“你发的是‘帮我砍一刀’。”\n梅昊张了张嘴。这个确实没法解释。\n黑气从地面涌起，志豪的 HP 变成问号。梅昊的招式全部显示：对方不想理你。",
  },
  {
    id: "c4-choice",
    say: "吴x瀚",
    face: "none",
    bg: "fire",
    text: "时空开始塌陷。吴x瀚难得放下折扇。\n这一次，梅昊可以——",
    choices: [
      { t: "A. 放弃", to: "c4-again" },
      { t: "B. 读档", to: "c4-again" },
      { t: "C. 走过去，说“对不起，我迟到了”", to: "c4-apology" },
      { t: "Plan C：归零。档案显示仅第三周目开放", to: "c4-plan-c", requiresSeen: "c4-cycle-3" },
    ],
  },
  {
    id: "c4-again",
    say: "梅昊",
    face: "mei-cool",
    text: "梅昊放弃了。读档界面弹出来，最上方那格写着“明天上线吗”。\n这回他没有按下去。他站起来，再试一次。",
  },
  {
    id: "c4-apology",
    say: "梅昊",
    face: "mei-normal",
    text: "“对不起，我迟到了。”\n时空隧道一个接一个打开。四个宇宙的梅昊、梅昊X、子墨、星瑶、静川皓妍、双曲线和吴克土温都来了。吴克土温终于带来了他的书名。",
  },
  {
    id: "c4-friends",
    say: "梅昊X",
    face: "mystery",
    text: "“我们不是来打架的，是来结案的。”\n静川皓妍清了清嗓子：“志豪同学，您的黑化十分地漆黑，建议您适当地不要。”\n志豪没绷住，笑了一下。黑气裂开一条缝。",
  },
  {
    id: "c4-cleanse",
    say: "梅昊",
    face: "mei-grin",
    se: "spark",
    text: "梅昊走进那条缝里：“豆你拿着吧，我不要了。卖鱼可以再卖，你就一个。”\n黑气散去。孙背锅：“所以最后那口锅还是我的？”\n是的。",
  },
  {
    id: "c4-epilogue",
    say: "志豪",
    face: "mei-normal",
    bg: "gate",
    bgm: "soft",
    text: "回去以后，志豪把一张皱巴巴的纸条给他看：两张床，还有一间专门给梅昊炸着玩的小屋。\n第二天，梅昊加入了游戏。",
  },
  {
    id: "c4-end",
    text: "",
    finale: true,
    end: {
      title: "全剧终",
      body: "“这次待多久？”\n“系死结了，跑不掉。”\n\n（任务 3：已升级为主线）",
      to: "title",
    },
  },
  {
    id: "c4-plan-c",
    text: "",
    say: "梅昊X",
    face: "mystery",
    bg: "fire",
    end: {
      title: "隐藏结局：Plan C",
      body: "宇宙归零。梅昊X在档案上写下新编号。\n游戏回到标题，多出一个没人认领的存档。",
      to: "title",
    },
  },
]);

const by = Object.fromEntries(ch4.map((n) => [n.id, n]));
for (const id of ["c4-ceo", "c4-takeover"]) by[id].next = "c4-heist";
for (const id of ["c4-reply", "c4-silent"]) by[id].next = "c4-server";
for (const id of ["c4-alone", "c4-goblins"]) by[id].next = "c4-battle";
by["c4-house-question"].next = "c4-defeat";
for (const id of ["c4-again"]) by[id].next = "c4-choice";
for (const id of ["c4-apology"]) by[id].next = "c4-friends";
for (const id of ["c4-friends"]) by[id].next = "c4-cleanse";
for (const id of ["c4-cleanse"]) by[id].next = "c4-epilogue";
for (const id of ["c4-epilogue"]) by[id].next = "c4-end";
