import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Eye,
  EyeOff,
  FastForward,
  FolderOpen,
  Home,
  Pause,
  Play as PlayIcon,
  Save,
  ScrollText,
  Settings,
} from "lucide-react";
import { ensureAudio, playSe, setBgm, setBgmVolume, stopBgm } from "@/game/audio";
import { CHAPTERS, blankPlay, type Play } from "@/game/types";
import { NODES, PHOTO_NAMES, SCENE_NAMES, SCRIPT_ERRORS, resolveId } from "@/game/script";
import { defaultMeta, loadAuto, loadMeta, loadSlots, saveAuto, saveMeta, writeSlot, type Meta, type Slot } from "@/game/save";
import { assetUrl } from "@/lib/asset-url";
import { Mask } from "./masks";
import { Craft, Gacha, McBoom, McPlace, McRun } from "./mini";
import { SceneCanvas } from "./scene";

function applySet(flags: Record<string, string>, set?: string) {
  if (!set) return flags;
  const [k, v] = set.split("=");
  return { ...flags, [k]: v ?? "1" };
}

function enter(play: Play, raw: string): Play {
  const id = resolveId(raw, play.flags);
  const n = NODES[id];
  if (!n) return play;
  const flags = applySet(play.flags, n.set);
  const backlog = n.text ? [...play.backlog, { say: n.say ?? "", text: n.text }].slice(-80) : play.backlog;
  return {
    ...play,
    id,
    flags,
    backlog,
    face: n.face !== undefined ? n.face : play.face,
    bg: n.bg ?? play.bg,
    bgm: n.bgm ?? play.bgm,
    grade: n.grade !== undefined ? n.grade : n.bg ? "" : play.grade,
    quests: n.quests ?? play.quests,
  };
}

function photoOf(face: string) {
  if (face === "mei78") return assetUrl("art/mei-normal.jpg");
  if (face.startsWith("mei")) return assetUrl(`art/${face}.jpg`);
  return null;
}

function mcCount(flags: Record<string, string>) {
  return ["mc1", "mc2", "mc3"].filter((k) => flags[k] === "1").length;
}

export function GameApp() {
  const [screen, setScreen] = useState<"title" | "game">("title");
  const [play, setPlay] = useState<Play>(blankPlay());
  const [meta, setMeta] = useState<Meta>(defaultMeta());
  const [ready, setReady] = useState(false);
  const [hasAuto, setHasAuto] = useState(false);
  const [modal, setModal] = useState<string | null>(null);
  const [slots, setSlots] = useState<(Slot | null)[]>(Array.from({ length: 8 }, () => null));
  const [shown, setShown] = useState("");
  const [textDone, setTextDone] = useState(false);
  const [auto, setAuto] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [cleared, setCleared] = useState(false);
  const [toast, setToast] = useState(false);
  const metaRef = useRef(meta);
  const playRef = useRef(play);
  metaRef.current = meta;
  playRef.current = play;
  const node = NODES[play.id];

  useEffect(() => {
    const m = loadMeta();
    setMeta(m);
    setHasAuto(!!loadAuto());
    setSlots(loadSlots());
    setReady(true);
    setBgmVolume(m.bgm);
  }, []);

  useEffect(() => {
    const arm = () => ensureAudio();
    window.addEventListener("pointerdown", arm);
    return () => window.removeEventListener("pointerdown", arm);
  }, []);

  useEffect(() => {
    if (screen !== "game" || !node) return;
    setBgm(play.bgm);
    if (node.se) playSe(node.se);
    setCleared(false);
    setHidden(false);
    const keys = new Set<string>([play.bg]);
    if (node.cg?.includes("street")) keys.add("cg-street");
    if (node.cg?.includes("mind")) keys.add("cg-mind");
    const face = node.face ?? play.face;
    if (face.startsWith("mei")) keys.add(face);
    setMeta((m) => {
      const seen = m.seen.includes(node.id) ? m.seen : [...m.seen, node.id];
      const chapters = m.chapters.includes(node.ch) ? m.chapters : [...m.chapters, node.ch];
      if (node.end && node.ch < 4 && !chapters.includes(node.ch + 1)) chapters.push(node.ch + 1);
      const gallery = [...m.gallery];
      let changed = seen !== m.seen || chapters !== m.chapters;
      for (const k of keys) {
        if (!gallery.includes(k)) {
          gallery.push(k);
          changed = true;
        }
      }
      if (!changed && gallery.length === m.gallery.length) return m;
      const next = { ...m, seen, chapters, gallery };
      saveMeta(next);
      return next;
    });
    const slot: Slot = {
      preview: node.text.slice(0, 42) || node.intertitle?.title || "……",
      ch: node.ch,
      at: Date.now(),
      play,
    };
    saveAuto(slot);
    setHasAuto(true);
    if (node.quests) setToast(true);
  }, [play.id, screen]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(false), 2600);
    return () => window.clearTimeout(t);
  }, [toast, play.id]);

  useEffect(() => {
    const full = node?.text ?? "";
    if (!full || meta.textSpeed >= 5) {
      setShown(full);
      setTextDone(true);
      return;
    }
    setShown("");
    setTextDone(false);
    const ms = [72, 48, 30, 16][meta.textSpeed - 1] ?? 30;
    let i = 0;
    let acc = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      acc += t - last;
      last = t;
      while (acc >= ms && i < full.length) {
        acc -= ms;
        i += 1;
      }
      setShown(full.slice(0, i));
      if (i >= full.length) {
        setTextDone(true);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [play.id, meta.textSpeed, node?.text]);

  const go = useCallback((id: string) => {
    ensureAudio();
    if (id === "title") {
      stopBgm();
      setScreen("title");
      setModal(null);
      setAuto(false);
      return;
    }
    setPlay((p) => enter(p, id));
    setModal(null);
  }, []);

  const completeMode = useCallback(() => {
    setPlay((p) => {
      const n = NODES[p.id];
      const flags = n?.mcFlag ? { ...p.flags, [n.mcFlag]: "1" } : p.flags;
      return enter({ ...p, flags }, n?.next || p.id);
    });
    setCleared(false);
  }, []);

  const advance = useCallback(() => {
    const p = playRef.current;
    const n = NODES[p.id];
    if (!n || modal) return;
    if (hidden) {
      setHidden(false);
      return;
    }
    if (n.end) return;
    if (!textDone) {
      setShown(n.text);
      setTextDone(true);
      return;
    }
    if (n.mode && !cleared) return;
    if (n.mode && cleared) {
      completeMode();
      return;
    }
    if (n.choices) return;
    if (n.next) go(n.next);
  }, [modal, hidden, textDone, cleared, completeMode, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("button, input, textarea")) return;
      if (e.key === "Escape") {
        setModal((m) => (m ? null : screen === "game" ? "sys" : null));
        return;
      }
      if ((e.key === " " || e.key === "Enter") && screen === "game") {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, screen]);

  useEffect(() => {
    if (!auto || !textDone || screen !== "game" || !node) return;
    if (node.choices || node.mode || node.end || node.intertitle || modal || hidden) return;
    const t = window.setTimeout(() => advance(), meta.autoDelay);
    return () => window.clearTimeout(t);
  }, [auto, textDone, screen, node, modal, hidden, meta.autoDelay, advance, play.id]);

  function skip() {
    const n = NODES[play.id];
    if (!n) return;
    if (!textDone) {
      setShown(n.text);
      setTextDone(true);
      return;
    }
    const seen = new Set(metaRef.current.seen);
    setPlay((p) => {
      let cur = p;
      for (let i = 0; i < 80; i++) {
        const here = NODES[cur.id];
        if (!here?.next || here.choices || here.mode || here.end) break;
        const nxt = resolveId(here.next, cur.flags);
        if (!meta.skipUnread && !seen.has(nxt)) break;
        cur = enter(cur, nxt);
        if (NODES[cur.id]?.choices || NODES[cur.id]?.mode || NODES[cur.id]?.end || NODES[cur.id]?.intertitle) break;
      }
      return cur;
    });
  }

  function choose(flag: string | undefined, to: string) {
    ensureAudio();
    setPlay((p) => enter({ ...p, flags: applySet(p.flags, flag) }, to));
  }

  function startNew() {
    ensureAudio();
    setPlay(enter(blankPlay(), "c1-0"));
    setScreen("game");
    setModal(null);
    setAuto(false);
  }

  function startChapter(id: string) {
    ensureAudio();
    setPlay(enter(blankPlay(id), id));
    setScreen("game");
    setModal(null);
  }

  function restoreSlot(slot: Slot) {
    if (NODES[slot.play.id]) {
      setPlay(slot.play);
      return false;
    }
    const chapter = CHAPTERS.find((c) => c.id === slot.ch) ?? CHAPTERS[0];
    setPlay(enter({
      ...blankPlay(chapter.start),
      flags: slot.play.flags,
      quests: slot.play.quests,
      backlog: slot.play.backlog,
    }, chapter.start));
    return true;
  }

  function continueGame() {
    const slot = loadAuto();
    if (!slot) return;
    ensureAudio();
    const outdated = restoreSlot(slot);
    setScreen("game");
    setModal(outdated ? "save-updated" : null);
  }

  function saveHere(index: number) {
    if (!node) return;
    const slot: Slot = {
      preview: (node.text || node.intertitle?.title || "存档").slice(0, 42),
      ch: node.ch,
      at: Date.now(),
      play,
    };
    writeSlot(index, slot);
    setSlots(loadSlots());
  }

  function loadHere(index: number) {
    const slot = slots[index];
    if (!slot) return;
    const outdated = restoreSlot(slot);
    setScreen("game");
    setModal(outdated ? "save-updated" : null);
  }

  function patchMeta(partial: Partial<Meta>) {
    setMeta((m) => {
      const next = { ...m, ...partial };
      saveMeta(next);
      if (partial.bgm !== undefined) setBgmVolume(partial.bgm);
      return next;
    });
  }

  const chapter = CHAPTERS.find((c) => c.id === node?.ch);
  const evil = node?.say === "贝利亚" || node?.say === "暗之武帝" || node?.say === "防火墙";
  const mcN = mcCount(play.flags);

  return (
    <main className="vn">
      {SCRIPT_ERRORS.length > 0 && <pre className="script-err">{SCRIPT_ERRORS.join("\n")}</pre>}
      {screen === "title" && (
        <section className="title-screen">
          <SceneCanvas id="gate" />
          <div className="scrim" />
          <div className="leaves" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} className="leaf" />
            ))}
          </div>
          <div className="title-copy">
            <div className="kicker">SANHE * BANDOU</div>
            <h1 className="title-main">三合＊万豆</h1>
            <p className="title-sub">四章视觉小说。梅昊，三合八中，以及三百亿不该被盗的欢乐豆。</p>
          </div>
          <nav className="title-menu">
            <button className="menu-btn" onClick={startNew}>从头开始</button>
            <button className="menu-btn" disabled={!ready || !hasAuto} onClick={continueGame}>继续游戏</button>
            <button className="menu-btn" onClick={() => setModal("chapters")}>章节选择</button>
            <button className="menu-btn" onClick={() => setModal("gallery")}>回想画廊</button>
            <button className="menu-btn" onClick={() => setModal("config")}>环境设定</button>
          </nav>
        </section>
      )}

      {screen === "game" && node && (
        <section className="stage" onClick={advance}>
          <SceneCanvas id={play.bg || "gate"} />
          {node.cg && <img className="cg" src={node.cg} alt="" />}
          <div className="ch-label">{chapter ? `${chapter.name}　${chapter.sub}` : ""}</div>
          {node.hud && (
            <div className="hud">
              <div>
                <div className="hud-row"><span>梅昊</span><span>{Math.max(0, node.hud[0])}</span></div>
                <div className="bar"><span style={{ width: `${Math.max(0, Math.min(100, node.hud[0]))}%` }} /></div>
              </div>
              <div>
                <div className="hud-row"><span>贝利亚</span><span>{node.hud[1]}</span></div>
                <div className="bar foe"><span style={{ width: `${Math.max(0, Math.min(100, node.hud[1]))}%` }} /></div>
              </div>
            </div>
          )}
          {!hidden && !node.cg && play.face && play.face !== "none" && !node.intertitle && (
            <Portrait face={node.face ?? play.face} />
          )}
          <div className="rail" onClick={(e) => e.stopPropagation()}>
            <button className={auto ? "on" : ""} onClick={() => setAuto((v) => !v)}>{auto ? <Pause size={16} /> : <PlayIcon size={16} />}<span>自动</span></button>
            <button onClick={skip}><FastForward size={16} /><span>快进</span></button>
            <button onClick={() => setModal("log")}><ScrollText size={16} /><span>回想</span></button>
            <button onClick={() => setModal("save")}><Save size={16} /><span>存档</span></button>
            <button onClick={() => setModal("load")}><FolderOpen size={16} /><span>读档</span></button>
            <button onClick={() => setModal("quest")}><BookOpen size={16} /><span>任务</span></button>
            <button onClick={() => setModal("config")}><Settings size={16} /><span>设定</span></button>
            <button onClick={() => setHidden((v) => !v)}>{hidden ? <Eye size={16} /> : <EyeOff size={16} />}<span>隐藏</span></button>
            <button onClick={() => setModal("sys")}><Home size={16} /><span>标题</span></button>
          </div>
          {toast && play.quests.length > 0 && (
            <div className="toast">
              <b>任务更新</b>
              <ul>{play.quests.map((q) => <li key={q.t}>{q.t}</li>)}</ul>
            </div>
          )}
          {!hidden && node.intertitle && (
            <div className="intertitle">
              <div className="kicker">{node.intertitle.kicker}</div>
              <h2>{node.intertitle.title}</h2>
              <p>{node.intertitle.sub}</p>
              <p>点击继续</p>
            </div>
          )}
          {!hidden && node.end && (
            <div className="endcard" onClick={(e) => e.stopPropagation()}>
              <h2>{node.end.title}</h2>
              <p>{node.end.body}</p>
              {node.finale && mcN >= 2 && (
                <p>
                  {mcN >= 3
                    ? "真结局碎片：万华镜裂开一条缝。缝里不是豆子，是一张双人联机的邀请。"
                    : "真结局碎片：贝利亚在电话那头沉默了很久。「……你该不会只是想找人一起玩麦块。」梅昊没有否认。"}
                </p>
              )}
              <button onClick={() => go(node.end?.to || "title")}>{node.end.to === "title" ? "回到标题" : "下一章"}</button>
            </div>
          )}
          {!hidden && !node.intertitle && !node.end && (
            <>
              {node.choices && textDone && (
                <div className="choices" onClick={(e) => e.stopPropagation()}>
                  {node.choices.map((c) => {
                    const locked = c.requiresSeen !== undefined && !meta.seen.includes(c.requiresSeen);
                    return (
                      <button
                        key={c.t}
                        className="choice"
                        disabled={locked}
                        onClick={() => choose(c.flag, c.to)}
                      >
                        {c.t}
                      </button>
                    );
                  })}
                </div>
              )}
              {node.mode && (
                <div className="mini" onClick={(e) => e.stopPropagation()}>
                  {!cleared && node.mode === "mc-place" && <McPlace onDone={() => setCleared(true)} />}
                  {!cleared && node.mode === "mc-boom" && <McBoom onDone={() => setCleared(true)} />}
                  {!cleared && node.mode === "mc-run" && <McRun onDone={() => setCleared(true)} />}
                  {!cleared && node.mode === "gacha" && (
                    <Gacha onDone={() => setCleared(true)} />
                  )}
                  {!cleared && node.mode === "craft" && <Craft onDone={() => setCleared(true)} />}
                  {cleared && <button className="mini-go" onClick={completeMode}>继续</button>}
                </div>
              )}
              <div className={`box${node.poem ? " poem" : ""}${node.choices ? " has-choices" : ""}`}>
                {node.say ? <div className={`name${evil ? " evil" : ""}`}>{node.say}</div> : null}
                <p className="text">
                  {shown}
                  {textDone && <i className="caret" />}
                </p>
              </div>
            </>
          )}
        </section>
      )}

      {modal && (
        <div className="modal-back" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            {modal === "sys" && (
              <>
                <h3>回到标题</h3>
                <p>进度已自动保存。</p>
                <button className="primary" onClick={() => go("title")}>确认</button>
              </>
            )}
            {modal === "save-updated" && (
              <>
                <h3>存档已适配新剧情</h3>
                <p>这个章节的剧情位置已更新，已从本章开头继续。任务、回想记录和物品进度都保留了。</p>
                <button className="primary" onClick={() => setModal(null)}>继续</button>
              </>
            )}
            {modal === "chapters" && (
              <>
                <h3>章节选择</h3>
                {CHAPTERS.map((c) => {
                  const open = meta.chapters.includes(c.id);
                  return (
                    <button key={c.id} className="choice" disabled={!open} onClick={() => startChapter(c.start)}>
                      {c.name}　{c.sub}{open ? "" : "（未解锁）"}
                      <small style={{ display: "block" }}>{c.desc}</small>
                    </button>
                  );
                })}
              </>
            )}
            {modal === "gallery" && (
              <>
                <h3>回想画廊</h3>
                <div className="gallery">
                  {Object.entries(SCENE_NAMES).map(([id, name]) => (
                    <div key={id} className={meta.gallery.includes(id) ? "g-item" : "g-item lock"}>
                      <span>{meta.gallery.includes(id) ? name : "未见"}</span>
                    </div>
                  ))}
                  {Object.entries(PHOTO_NAMES).map(([id, name]) => (
                    <div key={id} className={meta.gallery.includes(id) ? "g-item" : "g-item lock"}>
                      {meta.gallery.includes(id) && id.startsWith("mei") ? (
                        <img
                          src={assetUrl(id === "mei78" ? "art/mei-normal.jpg" : `art/${id}.jpg`)}
                          alt=""
                        />
                      ) : meta.gallery.includes(id) ? (
                        <img src={assetUrl(`art/${id}.jpg`)} alt="" />
                      ) : null}
                      <span>{meta.gallery.includes(id) ? name : "未见"}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {(modal === "save" || modal === "load") && (
              <>
                <h3>{modal === "save" ? "存档" : "读档"}</h3>
                <div className="slots">
                  {slots.map((s, i) => (
                    <button key={i} className="slot" onClick={() => (modal === "save" ? saveHere(i) : loadHere(i))}>
                      {s ? (
                        <>
                          <b>第{s.ch}章</b> {s.preview}
                          <small>{new Date(s.at).toLocaleString()}</small>
                        </>
                      ) : (
                        "空存档"
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
            {modal === "log" && (
              <>
                <h3>回想</h3>
                {play.backlog.length === 0 && <p>还没有台词。</p>}
                {play.backlog.map((line, i) => (
                  <div key={i} className="log-line">
                    {line.say ? <b>{line.say}</b> : null}
                    {line.text}
                  </div>
                ))}
              </>
            )}
            {modal === "quest" && (
              <>
                <h3>任务</h3>
                {play.quests.length === 0 && <p>目前没有任务。</p>}
                <ul>
                  {play.quests.map((q) => (
                    <li key={q.t}>{q.k === "main" ? "主线" : q.k === "true" ? "真支线" : "支线"}　{q.t}</li>
                  ))}
                </ul>
              </>
            )}
            {modal === "config" && (
              <>
                <h3>环境设定</h3>
                <div className="speed">
                  <span>文字速度</span>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} className={meta.textSpeed === n ? "on" : ""} onClick={() => patchMeta({ textSpeed: n })}>
                      {n === 5 ? "瞬间" : n}
                    </button>
                  ))}
                </div>
                <div className="speed">
                  <span>自动等待</span>
                  {[900, 1600, 2400].map((n) => (
                    <button key={n} className={meta.autoDelay === n ? "on" : ""} onClick={() => patchMeta({ autoDelay: n })}>
                      {n === 900 ? "短" : n === 1600 ? "中" : "长"}
                    </button>
                  ))}
                </div>
                <div className="speed">
                  <span>音乐</span>
                  {[0, 0.4, 0.7, 1].map((n) => (
                    <button key={n} className={meta.bgm === n ? "on" : ""} onClick={() => patchMeta({ bgm: n })}>
                      {n === 0 ? "关" : n}
                    </button>
                  ))}
                </div>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={meta.skipUnread}
                    onChange={(e) => patchMeta({ skipUnread: e.target.checked })}
                  />
                  快进时连未读一起跳过
                </label>
              </>
            )}
            <div className="row-actions">
              <button onClick={() => setModal(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Portrait({ face }: { face: string }) {
  const src = photoOf(face);
  if (!face || face === "none") return null;
  if (!src) {
    return (
      <div className={`portrait ${face}`}>
        <Mask face={face} />
      </div>
    );
  }
  return (
    <div className={`portrait ${face}`}>
      <img src={src} alt="" />
    </div>
  );
}

