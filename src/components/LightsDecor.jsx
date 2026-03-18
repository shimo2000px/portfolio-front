import styles from "../styles/LightsDecor.module.css";

const BULB_COLORS = {
  warm:  { bulb: "#ffe580", glow: "rgba(255,230,80,0.55)"  },
  pink:  { bulb: "#ffcce0", glow: "rgba(255,180,200,0.55)" },
  mint:  { bulb: "#c8f0d0", glow: "rgba(150,230,170,0.55)" },
  blue:  { bulb: "#c8e8ff", glow: "rgba(160,210,255,0.55)" },
  peach: { bulb: "#ffd0a0", glow: "rgba(255,190,120,0.55)" },
};

const COUNT = 18;
const VW = 1000;
const SPACING = VW / (COUNT + 1);

// 定数配列（Math.random不使用）
const COLORS  = ["warm","pink","mint","blue","peach","warm","peach","mint","blue","pink","warm","mint","peach","blue","warm","pink","mint","blue"];
const WIRE_LENS = [10, 8, 12, 9, 11, 7, 13, 8, 10, 12, 7, 11, 9, 13, 8, 10, 12, 9];
const DELAYS  = [0.0, 0.8, 1.6, 0.4, 2.1, 0.9, 1.3, 0.2, 1.7, 0.6, 2.4, 1.1, 0.3, 1.9, 0.7, 2.2, 0.5, 1.4];

// ワイヤーのY座標（sinカーブで垂れ下がり）
const wireYAt = (x) => 24 + Math.sin((x / VW) * Math.PI * 2) * 7;

// SVGパスを生成
function buildWirePath() {
  const pts = [];
  for (let i = 0; i <= COUNT + 1; i++) {
    const x = i * SPACING;
    const y = wireYAt(x);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

const wirePath = buildWirePath();

export default function LightsDecor() {
  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${VW} 80`}
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        aria-hidden="true"
        style={{ display: "block" }}
      >
        <defs>
          <filter id="bulbGlow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* メインワイヤー */}
        <path d={wirePath} stroke="#c0b8a8" strokeWidth="1.6" fill="none" opacity="0.75" />

        {/* 電球 */}
        {Array.from({ length: COUNT }, (_, i) => {
          const x = (i + 1) * SPACING;
          const wy = wireYAt(x);
          const wl = WIRE_LENS[i];
          const by = wy + wl + 7;
          const c = BULB_COLORS[COLORS[i]];
          return (
            <g key={i}>
              {/* ソケット */}
              <rect x={x - 2.5} y={wy + wl - 2} width="5" height="5" fill="#b0a890" rx="1" />
              {/* 電球ワイヤー */}
              <line x1={x} y1={wy} x2={x} y2={wy + wl} stroke="#c0b8a8" strokeWidth="1.2" />
              {/* グロー */}
              <circle
                cx={x} cy={by} r="9"
                fill={c.glow}
                className={styles.bulbGlow}
                style={{ animationDelay: `${DELAYS[i]}s` }}
                filter="url(#bulbGlow)"
              />
              {/* 電球本体 */}
              <ellipse cx={x} cy={by} rx="5.5" ry="6.5" fill={c.bulb} />
              {/* ハイライト */}
              <ellipse cx={x - 1.5} cy={by - 2} rx="1.8" ry="1.2" fill="rgba(255,255,255,0.55)" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
