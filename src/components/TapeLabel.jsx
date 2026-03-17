const style = {
  display: "inline-block",
  background: "rgba(255,245,160,0.85)",
  fontFamily: "'Caveat', cursive",
  fontSize: "15px",
  fontWeight: 600,
  color: "#4a3f1e",
  transform: "rotate(-0.9deg)",
  padding: "2px 14px",
  boxShadow: "1px 1px 3px rgba(0,0,0,0.1)",
  marginBottom: "10px",
  letterSpacing: "0.04em",
};

export default function TapeLabel({ children }) {
  return <span style={style}>{children}</span>;
}
