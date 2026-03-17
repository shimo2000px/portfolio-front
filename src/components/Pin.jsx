import styles from "../styles/Pin.module.css";

const GRADIENTS = {
  red:    "radial-gradient(circle at 38% 32%, #ff9999, #cc1111 55%, #880000)",
  blue:   "radial-gradient(circle at 38% 32%, #99bbff, #1144cc 55%, #002288)",
  yellow: "radial-gradient(circle at 38% 32%, #fff099, #ddaa00 55%, #996600)",
  green:  "radial-gradient(circle at 38% 32%, #99ee99, #118811 55%, #005500)",
  orange: "radial-gradient(circle at 38% 32%, #ffc888, #dd6600 55%, #993300)",
};

export default function Pin({ color = "red" }) {
  return (
    <div
      className={styles.pin}
      style={{ background: GRADIENTS[color] ?? GRADIENTS.red }}
    />
  );
}
