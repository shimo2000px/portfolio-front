import { motion } from "framer-motion";

const baseStyle = {
  display: "inline-block",
  background: "rgba(255,245,160,0.85)",
  fontFamily: "'Caveat', cursive",
  fontSize: "15px",
  fontWeight: 600,
  color: "#4a3f1e",
  padding: "2px 14px",
  boxShadow: "1px 1px 3px rgba(0,0,0,0.1)",
  marginBottom: "10px",
  letterSpacing: "0.04em",
  originX: 0.5,
};

function makeTapeVariants(delay = 0) {
  return {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: {
        scaleX: { type: "spring", stiffness: 500, damping: 22, delay },
        opacity: { duration: 0.1, delay },
      },
    },
    cardHovered: {
      rotate: [0, -4, 3, -2, 0],
      scaleY: [1, 1.15, 0.95, 1.05, 1],
      transition: { duration: 0.45, ease: "easeInOut" },
    },
  };
}

export default function TapeLabel({ children, delay = 0 }) {
  const variants = makeTapeVariants(delay);
  return (
    <motion.span
      style={baseStyle}
      variants={variants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.span>
  );
}
