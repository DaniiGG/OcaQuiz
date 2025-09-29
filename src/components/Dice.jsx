export default function Dice({ onRoll }) {
  return (
    <button onClick={onRoll} style={{ marginTop: "20px", padding: "10px" }}>
      Tirar dado 🎲
    </button>
  );
}
