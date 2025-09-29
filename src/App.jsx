import { useState, useEffect } from "react";
import StartScreen from "./features/start/StartScreen";
import Board from "./features/board/Board";
import Dice from "./components/Dice";
import QuestionModal from "./features/questions/QuestionModal";
import { questions } from "./features/questions/questions";

function App() {
  const [players, setPlayers] = useState(null); // <-- jugadores inicializados desde StartScreen
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0); // para turnos
  const [visualPos, setVisualPos] = useState(1);
  const [showQuestion, setShowQuestion] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [moveSteps, setMoveSteps] = useState([]);
  const [isMoving, setIsMoving] = useState(false);
  const [diceNumber, setDiceNumber] = useState(null);
  const [extraRoll, setExtraRoll] = useState(false);
  const [startPosition, setStartPosition] = useState(1);

  const specialSquares = {
    5: { type: "oca", target: 8 },
    9: { type: "oca", target: 14 },
    18: { type: "oca", target: 23 },
    6: { type: "puente", target: 12 }
  };

  // inicializar jugadores desde StartScreen
  const handleStart = (playersConfig) => {
    setPlayers(playersConfig.map(p => ({ ...p, position: 0 }))); //////eeeeeeeeeeeeeeeeeeeeeee
  };

  // Animación paso a paso
  useEffect(() => {
    if (moveSteps.length === 0) return;
    const next = moveSteps[0];
    const timeout = setTimeout(() => {
      setVisualPos(next);
      setMoveSteps(prev => prev.slice(1));
    }, 300);
    return () => clearTimeout(timeout);
  }, [moveSteps]);

  // Cuando termina movimiento o salto
  useEffect(() => {
    if (moveSteps.length === 0 && isMoving) {
      setIsMoving(false);
      let finalPos = visualPos;
      let special = specialSquares[finalPos];
      let jumped = false;

      while (special) {
        finalPos = special.target;
        jumped = true;
        if (special.type === "oca") {
          setExtraRoll(true);
        }
        special = specialSquares[finalPos];
      }

      // actualizar posición del jugador actual
      setPlayers(prev =>
        prev.map((p, i) =>
          i === currentPlayerIndex ? { ...p, position: finalPos } : p
        )
      );
      setVisualPos(finalPos);

      // Si no hubo salto, mostrar pregunta
      if (!jumped) {
        setTimeout(() => {
          setCurrentQuestion(
            questions[Math.floor(Math.random() * questions.length)]
          );
          setShowQuestion(true);
        }, 500);
      }
    }
  }, [moveSteps, isMoving, visualPos, currentPlayerIndex]);

  const rollDice = (forcedStart = null) => {
    if (isMoving || !players) return;

    const dice = Math.floor(Math.random() * 1) + 1;
    setDiceNumber(dice);

    const start = forcedStart ?? players[currentPlayerIndex].position;
    setStartPosition(start);

    const newTarget = Math.min(start + dice, 30);
    const steps = [];
    for (let i = start + 1; i <= newTarget; i++) steps.push(i);

    setMoveSteps(steps);
    setIsMoving(true);
  };

  const handleAnswer = (correct) => {
    setShowQuestion(false);

    if (correct && extraRoll) {
      setExtraRoll(false);
      setTimeout(() => rollDice(players[currentPlayerIndex].position), 500);
    } else if (!correct) {
      // volver a posición antes de tirar
      setPlayers(prev =>
        prev.map((p, i) =>
          i === currentPlayerIndex ? { ...p, position: startPosition } : p
        )
      );
      setVisualPos(startPosition);
      setExtraRoll(false);
    }

    setDiceNumber(null);

    // Pasar al siguiente jugador si no hay tirada extra
    if (!extraRoll) {
      setCurrentPlayerIndex((prev) =>
        (prev + 1) % players.length
      );
    }
  };

  return (
    <div style={{ textAlign: "center", width: "90vw" }}>
      {!players ? (
        <StartScreen onStart={handleStart} />
      ) : (
        <>
          <Board players={players} />
          <Dice onRoll={() => rollDice()} />
          {diceNumber !== null && <p>Jugador {players[currentPlayerIndex].name} ha sacado: {diceNumber}</p>}
          {showQuestion && currentQuestion && (
            <QuestionModal questionData={currentQuestion} onAnswer={handleAnswer} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
