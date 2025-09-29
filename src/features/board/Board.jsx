import { motion } from "framer-motion";

export default function Board({ players }) {
  const rows = 6;
  const cols = 10;
  let squares = [];
  let counter = 1;

  // fila inferior
  for (let i = 0; i < cols; i++) squares.push({ num: counter++, row: rows - 1, col: i });
  // col derecha
  for (let i = rows - 2; i >= 0; i--) squares.push({ num: counter++, row: i, col: cols - 1 });
  // fila superior
  for (let i = cols - 2; i >= 0; i--) squares.push({ num: counter++, row: 0, col: i });
  // col izquierda
  for (let i = 1; i < rows - 1; i++) squares.push({ num: counter++, row: i, col: 0 });

  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  // posiciones relativas dentro de la casilla
  const cornerOffsets = [
    { x: "0%", y: "0%" },   // top-left
    { x: "50%", y: "0%" },  // top-right
    { x: "0%", y: "50%" },  // bottom-left
    { x: "50%", y: "50%" }, // bottom-right
  ];

  const getCoords = (squareNum, playerIndex) => {
    if (!squareNum || squareNum <= 0) {
      // coordenadas del centro del tablero
      const centerX = 50;
      const centerY = 50;
      const offsets = [
        { x: -25, y: -25 },
        { x: 25, y: -25 },
        { x: -25, y: 25 },
        { x: 25, y: 25 },
      ];
      const offset = offsets[playerIndex % offsets.length];
      return { x: `${centerX + offset.x}%`, y: `${centerY + offset.y}%` };
    }
    const square = squares.find((s) => s.num === squareNum);
    if (!square) return { x: "0%", y: "0%" };
    const offset = cornerOffsets[playerIndex % cornerOffsets.length];
    return {
      x: `${square.col * cellWidth + parseFloat(offset.x) * cellWidth / 100}%`,
      y: `${square.row * cellHeight + parseFloat(offset.y) * cellHeight / 100}%`,
    };
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        width: "100%",
        height: "100vh",
        backgroundColor: "#87cfeb5a",
        position: "relative",
      }}
    >
      {/* tablero */}
      {squares.map(({ num, row, col }) => (
        <div
          key={num}
          style={{
            gridRow: row + 1,
            gridColumn: col + 1,
            border: "2px solid black",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#fff",
            fontWeight: "bold",
            color: "#333",
            position: "relative",
          }}
        >
          {num}
        </div>
      ))}

      {/* fichas */}
      {players.map((p, i) => {
        const { x, y } = getCoords(p.position, i);
        return (
          <motion.img
            key={i}
            src={p.token}
            alt={p.name}
            initial={false}
            animate={{ left: x, top: y }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              width: "50px",
              height: "50px",
              position: "absolute",
              borderRadius: "50%",
              border: "2px solid black",
              backgroundColor: "#fff",
              transform: "translate(15%, 7%)",
            }}
          />
        );
      })}
    </div>
  );
}
