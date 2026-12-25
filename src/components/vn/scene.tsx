import { useEffect, useRef } from "react";

const INK = "#1c2433";
const NIGHT = "#121820";
const PARCHMENT = "#f3e6d0";
const DEEP = "#e4d0ae";
const RED = "#a63d3d";
const GOLD = "#c6a15b";
const BRIGHT = "#e6cb8a";
const SAKURA = "#e7a3b0";
const BARK = "#2a2118";

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sky(g: CanvasRenderingContext2D, stops: [number, string][]) {
  const grd = g.createLinearGradient(0, 0, 0, 900);
  stops.forEach(([p, c]) => grd.addColorStop(p, c));
  g.fillStyle = grd;
  g.fillRect(0, 0, 1600, 900);
}

function leaf(g: CanvasRenderingContext2D, x: number, y: number, s: number, color: string, rot: number) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(s, s);
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    g.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
    const b = a + Math.PI / 5;
    g.lineTo(Math.cos(b) * 6, Math.sin(b) * 6);
  }
  g.closePath();
  g.fill();
  g.restore();
}

function trunk(g: CanvasRenderingContext2D, x: number, y: number, h: number) {
  g.fillStyle = BARK;
  g.fillRect(x - 8, y - h, 16, h);
}

function crown(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, color: string) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = RED;
  g.beginPath();
  g.ellipse(x - rx * 0.35, y + 8, rx * 0.45, ry * 0.4, 0, 0, Math.PI * 2);
  g.fill();
}

function roof(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  g.fillStyle = INK;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + w / 2, y - h);
  g.lineTo(x + w, y);
  g.closePath();
  g.fill();
  g.strokeStyle = GOLD;
  g.lineWidth = 3;
  g.stroke();
}

function lantern(g: CanvasRenderingContext2D, x: number, y: number) {
  g.strokeStyle = GOLD;
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(x + 8, y - 16);
  g.lineTo(x + 8, y);
  g.stroke();
  g.fillStyle = RED;
  g.fillRect(x, y, 16, 22);
  g.fillStyle = BRIGHT;
  g.fillRect(x + 4, y + 5, 8, 8);
}

function scatter(g: CanvasRenderingContext2D, seed: number, n: number) {
  const rnd = mulberry(seed);
  for (let i = 0; i < n; i++) {
    leaf(
      g,
      rnd() * 1600,
      rnd() * 860,
      0.45 + rnd() * 0.8,
      rnd() > 0.5 ? RED : SAKURA,
      rnd() * 6,
    );
  }
}

function paintGate(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#243044"],
    [0.45, "#6d4a52"],
    [0.72, "#c48778"],
    [1, "#e6cb8a"],
  ]);
  g.fillStyle = "#2c3a4e";
  g.beginPath();
  g.moveTo(0, 520);
  g.lineTo(280, 400);
  g.lineTo(520, 470);
  g.lineTo(760, 360);
  g.lineTo(1100, 450);
  g.lineTo(1600, 380);
  g.lineTo(1600, 560);
  g.lineTo(0, 560);
  g.fill();
  g.fillStyle = "#3a2a28";
  g.fillRect(0, 560, 1600, 340);
  g.fillStyle = "#4a3b34";
  g.beginPath();
  g.moveTo(700, 900);
  g.lineTo(760, 620);
  g.lineTo(860, 620);
  g.lineTo(980, 900);
  g.fill();
  crown(g, 260, 470, 150, 120, "#7a3034");
  trunk(g, 260, 700, 230);
  crown(g, 1320, 450, 170, 130, "#8a3a3e");
  trunk(g, 1320, 720, 260);
  g.fillStyle = INK;
  g.fillRect(620, 470, 36, 180);
  g.fillRect(960, 470, 36, 180);
  roof(g, 560, 490, 500, 70);
  g.fillStyle = PARCHMENT;
  g.fillRect(700, 540, 220, 110);
  g.fillStyle = RED;
  g.fillRect(790, 575, 40, 75);
  lantern(g, 590, 500);
  lantern(g, 1000, 500);
  scatter(g, 11, 18);
}

function paintClass(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#d7c4a4"],
    [1, "#efe2cc"],
  ]);
  g.fillStyle = "#c4554e";
  g.fillRect(180, 70, 1240, 520);
  g.fillStyle = "#8fb0c4";
  g.fillRect(220, 110, 560, 300);
  g.fillStyle = "#6d3034";
  g.fillRect(250, 250, 80, 120);
  g.fillRect(400, 220, 110, 150);
  g.fillStyle = BRIGHT;
  g.globalAlpha = 0.35;
  g.beginPath();
  g.moveTo(220, 410);
  g.lineTo(500, 900);
  g.lineTo(900, 900);
  g.lineTo(430, 110);
  g.fill();
  g.globalAlpha = 1;
  g.fillStyle = "#2a211c";
  g.fillRect(860, 150, 500, 220);
  g.strokeStyle = PARCHMENT;
  g.lineWidth = 3;
  for (let i = 0; i < 5; i++) g.strokeRect(890, 180 + i * 34, 440, 2);
  g.fillStyle = BARK;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      g.fillRect(200 + c * 150, 620 + r * 70, 110, 14);
      g.fillRect(248 + c * 150, 634 + r * 70, 10, 40);
    }
  }
  scatter(g, 21, 8);
}

function paintNight(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#121820"],
    [1, "#243044"],
  ]);
  g.fillStyle = "#1a2433";
  g.fillRect(0, 0, 1600, 900);
  g.fillStyle = "#0e141e";
  g.fillRect(140, 80, 420, 520);
  g.fillStyle = "#d8e2ea";
  g.globalAlpha = 0.85;
  g.beginPath();
  g.arc(1180, 150, 54, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 0.15;
  g.fillStyle = PARCHMENT;
  g.fillRect(180, 120, 340, 440);
  g.globalAlpha = 1;
  g.fillStyle = BARK;
  g.fillRect(360, 560, 760, 28);
  g.fillRect(400, 588, 24, 180);
  g.fillRect(1060, 588, 24, 180);
  g.fillStyle = GOLD;
  g.shadowColor = GOLD;
  g.shadowBlur = 24;
  g.fillRect(760, 500, 70, 28);
  g.shadowBlur = 0;
  g.fillStyle = "#3a2a28";
  g.fillRect(80, 700, 200, 200);
  scatter(g, 31, 5);
}

function paintBank(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#2a3548"],
    [0.6, "#8a5a58"],
    [1, "#e6cb8a"],
  ]);
  g.fillStyle = "#3e342c";
  g.fillRect(0, 640, 1600, 260);
  g.fillStyle = "#d9c7a4";
  g.fillRect(360, 300, 880, 360);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = PARCHMENT;
    g.fillRect(430 + i * 150, 340, 46, 250);
    g.fillStyle = GOLD;
    g.fillRect(422 + i * 150, 328, 62, 16);
  }
  roof(g, 330, 310, 940, 90);
  g.fillStyle = RED;
  g.fillRect(740, 470, 120, 190);
  g.fillStyle = GOLD;
  g.fillRect(250, 620, 1100, 18);
  lantern(g, 400, 430);
  lantern(g, 1160, 430);
  crown(g, 160, 560, 120, 90, "#7a3034");
  trunk(g, 160, 760, 180);
  scatter(g, 41, 12);
}

function paintStreet(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#3a4558"],
    [0.55, "#a46a68"],
    [1, "#e4d0ae"],
  ]);
  g.fillStyle = "#4a4038";
  g.fillRect(0, 620, 1600, 280);
  g.fillStyle = "#2c2824";
  g.fillRect(0, 700, 1600, 90);
  g.fillStyle = INK;
  g.fillRect(80, 300, 280, 340);
  roof(g, 60, 310, 320, 60);
  g.fillStyle = BRIGHT;
  g.fillRect(120, 360, 70, 90);
  g.fillRect(220, 360, 70, 90);
  g.fillStyle = PARCHMENT;
  g.fillRect(980, 760, 420, 70);
  g.fillStyle = RED;
  g.fillRect(1040, 700, 300, 70);
  g.fillStyle = GOLD;
  g.beginPath();
  g.arc(1100, 820, 28, 0, Math.PI * 2);
  g.arc(1280, 820, 28, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = INK;
  g.beginPath();
  g.arc(1100, 820, 12, 0, Math.PI * 2);
  g.arc(1280, 820, 12, 0, Math.PI * 2);
  g.fill();
  crown(g, 700, 520, 90, 70, "#7a3034");
  trunk(g, 700, 680, 150);
  lantern(g, 500, 430);
  scatter(g, 51, 10);
}

function paintCliff(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#3a2a38"],
    [0.4, "#a85a48"],
    [0.75, "#e6b07a"],
    [1, "#f3e6d0"],
  ]);
  g.fillStyle = "#4a2e2a";
  g.beginPath();
  g.moveTo(0, 280);
  g.lineTo(620, 360);
  g.lineTo(680, 900);
  g.lineTo(0, 900);
  g.fill();
  g.fillStyle = "#3a2826";
  g.beginPath();
  g.moveTo(1600, 240);
  g.lineTo(980, 340);
  g.lineTo(900, 900);
  g.lineTo(1600, 900);
  g.fill();
  g.strokeStyle = GOLD;
  g.lineWidth = 3;
  g.shadowColor = BRIGHT;
  g.shadowBlur = 12;
  g.beginPath();
  g.moveTo(620, 420);
  g.lineTo(1000, 400);
  g.stroke();
  g.shadowBlur = 0;
  g.fillStyle = RED;
  g.globalAlpha = 0.7;
  g.fillRect(990, 392, 18, 18);
  g.globalAlpha = 1;
  scatter(g, 61, 8);
}

function paintBooks(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#2a2118"],
    [1, "#4a3828"],
  ]);
  const colors = [RED, GOLD, INK, SAKURA, "#6d3034", BRIGHT];
  for (let col = 0; col < 8; col++) {
    const x = 80 + col * 190;
    g.fillStyle = "#1a140f";
    g.fillRect(x, 60, 160, 780);
    const rnd = mulberry(70 + col);
    for (let row = 0; row < 18; row++) {
      const bh = 28 + rnd() * 16;
      const y = 80 + row * 40;
      g.fillStyle = colors[Math.floor(rnd() * colors.length)];
      g.fillRect(x + 14, y, 18 + rnd() * 20, bh);
      g.fillRect(x + 50, y + 4, 16 + rnd() * 18, bh - 4);
      g.fillRect(x + 90, y - 2, 18 + rnd() * 22, bh);
    }
  }
  g.fillStyle = BRIGHT;
  g.globalAlpha = 0.15;
  g.beginPath();
  g.moveTo(760, 0);
  g.lineTo(980, 900);
  g.lineTo(620, 900);
  g.fill();
  g.globalAlpha = 1;
}

function paintAlchemy(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#1c1814"],
    [1, "#3a2a22"],
  ]);
  g.fillStyle = "#3a2c24";
  g.fillRect(560, 420, 480, 320);
  g.fillStyle = "#2a2018";
  g.beginPath();
  g.moveTo(520, 440);
  g.lineTo(800, 220);
  g.lineTo(1080, 440);
  g.closePath();
  g.fill();
  g.strokeStyle = GOLD;
  g.lineWidth = 4;
  g.stroke();
  const glow = g.createRadialGradient(800, 520, 20, 800, 520, 220);
  glow.addColorStop(0, BRIGHT);
  glow.addColorStop(1, "rgba(198,161,91,0)");
  g.fillStyle = glow;
  g.beginPath();
  g.arc(800, 500, 220, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = GOLD;
  g.fillRect(760, 470, 80, 80);
  g.fillStyle = RED;
  g.beginPath();
  g.arc(800, 500, 18, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = PARCHMENT;
  g.fillRect(180, 200, 180, 24);
  g.fillRect(180, 250, 140, 16);
  g.fillRect(1240, 240, 160, 20);
}

function paintFire(g: CanvasRenderingContext2D) {
  g.fillStyle = NIGHT;
  g.fillRect(0, 0, 1600, 900);
  g.save();
  g.translate(800, 450);
  const colors = [RED, GOLD, SAKURA, BRIGHT, "#6d3034"];
  for (let ring = 6; ring >= 1; ring--) {
    g.save();
    g.rotate((ring * Math.PI) / 12);
    g.strokeStyle = colors[ring % colors.length];
    g.lineWidth = ring === 1 ? 8 : 3;
    g.globalAlpha = 0.85;
    const n = 6 + (ring % 3);
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rad = ring * 62;
      const rr = i % 2 === 0 ? rad : rad * 0.62;
      const x = Math.cos(a) * rr;
      const y = Math.sin(a) * rr;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.stroke();
    g.restore();
  }
  g.globalAlpha = 1;
  g.fillStyle = BRIGHT;
  g.beginPath();
  g.arc(0, 0, 16, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function paintMountain(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#121820"],
    [0.55, "#243044"],
    [1, "#3d4a5c"],
  ]);
  g.fillStyle = "#e8eef2";
  g.beginPath();
  g.arc(1180, 160, 46, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#1a2430";
  g.beginPath();
  g.moveTo(0, 700);
  g.lineTo(300, 380);
  g.lineTo(560, 640);
  g.lineTo(900, 300);
  g.lineTo(1200, 620);
  g.lineTo(1600, 420);
  g.lineTo(1600, 900);
  g.lineTo(0, 900);
  g.fill();
  g.fillStyle = "#2a3544";
  g.beginPath();
  g.moveTo(0, 780);
  g.lineTo(400, 560);
  g.lineTo(800, 760);
  g.lineTo(1100, 500);
  g.lineTo(1500, 720);
  g.lineTo(1600, 680);
  g.lineTo(1600, 900);
  g.lineTo(0, 900);
  g.fill();
  g.fillStyle = BARK;
  g.fillRect(760, 560, 90, 70);
  roof(g, 730, 560, 150, 40);
  g.fillStyle = GOLD;
  g.fillRect(792, 580, 22, 36);
  scatter(g, 81, 9);
}

function paintFuture(g: CanvasRenderingContext2D) {
  paintMountain(g);
  g.strokeStyle = GOLD;
  g.globalAlpha = 0.7;
  g.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.arc(800, 980, 280 + i * 70, Math.PI * 1.15, Math.PI * 1.85);
    g.stroke();
  }
  g.globalAlpha = 1;
  const rnd = mulberry(90);
  g.fillStyle = BRIGHT;
  for (let i = 0; i < 40; i++) g.fillRect(rnd() * 1600, rnd() * 420, 2, 2);
}

function paintWorkshop(g: CanvasRenderingContext2D) {
  sky(g, [
    [0, "#2a241c"],
    [1, "#4a3c30"],
  ]);
  g.fillStyle = "#3a3228";
  g.fillRect(0, 640, 1600, 260);
  g.fillStyle = INK;
  g.fillRect(180, 180, 360, 460);
  g.fillStyle = GOLD;
  g.fillRect(180, 180, 360, 16);
  for (let i = 0; i < 4; i++) g.fillRect(210, 240 + i * 80, 300, 10);
  g.strokeStyle = GOLD;
  g.lineWidth = 6;
  g.beginPath();
  g.arc(980, 430, 90, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(1120, 500, 50, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = "#3a3a40";
  g.fillRect(1240, 360, 180, 280);
  g.strokeStyle = GOLD;
  g.strokeRect(1240, 360, 180, 280);
  g.fillStyle = RED;
  g.fillRect(1300, 400, 60, 16);
  lantern(g, 700, 200);
}

function paintForge(g: CanvasRenderingContext2D) {
  paintAlchemy(g);
  g.fillStyle = BARK;
  g.fillRect(180, 620, 260, 24);
  g.fillStyle = INK;
  g.fillRect(220, 480, 16, 160);
  g.fillRect(250, 450, 8, 190);
  g.strokeStyle = GOLD;
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(300, 500);
  g.lineTo(460, 430);
  g.stroke();
}

export function paintScene(g: CanvasRenderingContext2D, w: number, h: number, id: string) {
  g.clearRect(0, 0, w, h);
  g.fillStyle = INK;
  g.fillRect(0, 0, w, h);
  const s = Math.max(w / 1600, h / 900);
  g.save();
  g.translate((w - 1600 * s) / 2, (h - 900 * s) / 2);
  g.scale(s, s);
  switch (id) {
    case "class":
      paintClass(g);
      break;
    case "night":
      paintNight(g);
      break;
    case "bank":
      paintBank(g);
      break;
    case "street":
      paintStreet(g);
      break;
    case "cliff":
      paintCliff(g);
      break;
    case "books":
      paintBooks(g);
      break;
    case "alchemy":
      paintAlchemy(g);
      break;
    case "fire":
      paintFire(g);
      break;
    case "mountain":
      paintMountain(g);
      break;
    case "future":
      paintFuture(g);
      break;
    case "workshop":
      paintWorkshop(g);
      break;
    case "forge":
      paintForge(g);
      break;
    case "gate":
    default:
      paintGate(g);
      break;
  }
  g.restore();
}

export function SceneCanvas({ id }: { id: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const g = canvas.getContext("2d");
      if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintScene(g, rect.width, rect.height, id);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [id]);
  return <canvas ref={ref} className="bg" aria-hidden />;
}
