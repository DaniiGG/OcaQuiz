import { useState } from "react";

export default function QuestionModal({ questionData, onAnswer }) {
  const [selected, setSelected] = useState("");

  const handleSubmit = () => {
    if (selected) {
      const correct = selected === questionData.answer;
      onAnswer(correct);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex", justifyContent: "center", alignItems: "center"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
        width: "300px"
      }}>
        <h2>{questionData.question}</h2>
        <div style={{ marginTop: "15px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {questionData.options.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelected(opt)}
              style={{
                padding: "8px",
                backgroundColor: selected === opt ? "#0077ff" : "#eee",
                color: selected === opt ? "white" : "black",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              {opt}
            </button>
          ))}
        </div>
        <button
          onClick={handleSubmit}
          style={{ marginTop: "15px", padding: "8px 16px", cursor: "pointer" }}
        >
          Confirmar
        </button>
      </div>
    </div>
  );
}
