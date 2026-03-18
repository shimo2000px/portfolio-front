import { motion } from "framer-motion";

const TAPE = {
  red:    { bg: "rgba(252, 165, 165, 0.82)", stripe: "rgba(239,68,68,0.18)" },
  blue:   { bg: "rgba(147, 197, 253, 0.82)", stripe: "rgba(59,130,246,0.18)" },
  yellow: { bg: "rgba(253, 224, 71,  0.82)", stripe: "rgba(234,179,8,0.18)"  },
  green:  { bg: "rgba(110, 231, 183, 0.82)", stripe: "rgba(16,185,129,0.18)" },
  orange: { bg: "rgba(253, 186, 116, 0.82)", stripe: "rgba(249,115,22,0.18)" },
};

// カードごとに少しだけ傾きを変える
const TAPE_ROTATE = {
  red: -1.8, blue: 1.2, yellow: -0.6, green: 2.1, orange: -1.4,
};

export default function Pin({ color = "red", enterDelay = 0 }) {
  const t = TAPE[color] ?? TAPE.red;
  const rotate = TAPE_ROTATE[color] ?? 0;

  return (
    <motion.div
      style={{
        width: 68,
        height: 20,
        borderRadius: 2,
        background: t.bg,
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 4px,
          ${t.stripe} 4px,
          ${t.stripe} 8px
        )`,
        boxShadow: "0 2px 5px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.45)",
        border: "1px solid rgba(0,0,0,0.07)",
        rotate,
        originX: 0.5,
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{
        scaleX: { type: "spring", stiffness: 480, damping: 22, delay: enterDelay + 0.05 },
        opacity: { duration: 0.08, delay: enterDelay + 0.05 },
      }}
    />
  );
}
