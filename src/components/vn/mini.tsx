import { useEffect, useRef, useState } from "react";

const PRIZES = [
  "黄金树叶 ×1",
  "纸巾（经验 +1）",
  "加班券",
  "谢谢参与（再来亿次）",
  "4202 元红包（已到账，但被盯上了）",
];

export function McPlace({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  return (
    <div className="mini-body">
      <p className="mini-label">放置黄金方块 {n}/4</p>
      <div className="grid16">
        {Array.from({ length: 16 }, (_, i) => (
          <button
            key={i}
            className={i < n ? "block on" : "block"}
            onClick={() => setN((x) => Math.min(16, x + 1))}
            aria-label="放置方块"
          />
        ))}
      </div>
      {n >= 4 && (
        <button className="mini-go" onClick={onDone}>
          收工，回去保豆子
        </button>
      )}
    </div>
  );
}

export function McBoom({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  return (
    <div className="mini-body">
      <p className="mini-label">点击房子 {n}/3</p>
      <button className={n >= 3 ? "house gone" : "house"} onClick={() => setN((x) => Math.min(3, x + 1))}>
        {n >= 3 ? "没了" : "房子"}
      </button>
      {n >= 3 && (
        <button className="mini-go" onClick={onDone}>
          炸完了
        </button>
      )}
    </div>
  );
}

export function McRun({ onDone }: { onDone: () => void }) {
  const [run, setRun] = useState(false);
  const [hours, setHours] = useState(0);
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      const p = Math.min(1, (t - t0) / 2800);
      setHours(25 * p);
      if (p < 1) raf = requestAnimationFrame(loop);
      else if (!done.current) {
        done.current = true;
        onDoneRef.current();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  const label = `${hours.toFixed(2)} 小时`;
  return (
    <div className="mini-body">
      <p className="run-clock">{label}</p>
      {!run && (
        <button className="mini-go" onClick={() => setRun(true)}>
          进入「房主爱夜跑」
        </button>
      )}
    </div>
  );
}

export function Gacha({ onDone }: { onDone: (prize: string) => void }) {
  return (
    <div className="mini-body">
      <button
        className="mini-go gacha"
        onClick={() => onDone(PRIZES[Math.floor(Math.random() * PRIZES.length)])}
      >
        点击右下角抽取
      </button>
    </div>
  );
}

const CRAFT = [
  { key: "cpu", name: "主脑", options: ["先进的 CPU　o泡 a5", "时间宝石"] },
  { key: "body", name: "躯体", options: ["时光机躯体", "星穹列车", "Ⅴ零虹广", "超级帅气的垃圾桶"] },
  { key: "drive", name: "推进器", options: ["航天推进器", "华某士", "法老牌"] },
  { key: "fuel", name: "燃料", options: ["100 号汽油", "黄金树叶（豆汁联名）"] },
];

export function Craft({ onDone }: { onDone: () => void }) {
  const [pick, setPick] = useState<Record<string, string>>({});
  const ready = CRAFT.every((row) => pick[row.key]);
  return (
    <div className="mini-body craft">
      {CRAFT.map((row) => (
        <div key={row.key} className="craft-row">
          <span>{row.name}</span>
          <div className="craft-ops">
            {row.options.map((op) => (
              <button
                key={op}
                className={pick[row.key] === op ? "on" : ""}
                onClick={() => setPick((p) => ({ ...p, [row.key]: op }))}
              >
                {op}
              </button>
            ))}
          </div>
        </div>
      ))}
      {ready && (
        <button className="mini-go" onClick={onDone}>
          组装
        </button>
      )}
    </div>
  );
}
