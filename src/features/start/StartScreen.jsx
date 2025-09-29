import { useState } from "react";

import tibuRojo from "../../img/tibu_rojo.jpg";
import loboAzul from "../../img/lobo_azul.jpg";
import aguilaAmarillo from "../../img/aguila_amarillo.jpg";
import ranaVerde from "../../img/rana_verde.png";

const defaultTokens = [tibuRojo, loboAzul, aguilaAmarillo, ranaVerde];

export default function StartScreen({ onStart }) {
  const [numPlayers, setNumPlayers] = useState(2);
  const [players, setPlayers] = useState(
    Array.from({ length: 2 }, (_, i) => ({
      name: "",
      token: null,
    }))
  );

  const handleNumPlayers = (n) => {
    setNumPlayers(n);
    setPlayers((prev) =>
      Array.from({ length: n }, (_, i) => prev[i] || { name: "", token: null })
    );
  };

  const handleChangeName = (index, value) => {
    setPlayers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, name: value } : p))
    );
  };

  const handleSelectToken = (index, token) => {
    setPlayers((prev) =>
      prev.map((p, i) => (i === index ? { ...p, token } : p))
    );
  };

  const startGame = () => {
    if (players.some((p) => !p.token)) {
      alert("Todos los jugadores deben elegir una ficha.");
      return;
    }
    onStart(players);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🎲 OcaQuiz 🎲</h1>
      <h2>Configura tu partida</h2>

      <div>
        <p>Número de jugadores:</p>
        {[2, 3, 4].map((n) => (
          <button
            key={n}
            onClick={() => handleNumPlayers(n)}
            style={{
              margin: "5px",
              padding: "10px",
              background: n === numPlayers ? "lightblue" : "white",
            }}
          >
            {n}
          </button>
        ))}
      </div>

      {players.map((player, i) => (
        <div key={i} style={{ margin: "20px 0" }}>
          <input
            type="text"
            placeholder={`Jugador ${i + 1}`}
            value={player.name}
            onChange={(e) => handleChangeName(i, e.target.value)}
            style={{ marginBottom: "10px", padding: "5px" }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              marginTop: "10px",
            }}
          >
            {defaultTokens.map((t, idx) => (
              <img
                key={idx}
                src={t}
                alt={`Ficha ${idx + 1}`}
                onClick={() => handleSelectToken(i, t)}
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  border: player.token === t ? "4px solid blue" : "2px solid gray",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={startGame}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "18px",
          background: "green",
          color: "white",
          cursor: "pointer",
        }}
      >
        Empezar
      </button>
    </div>
  );
}
