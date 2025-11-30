import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("");
  const [statusClass, setStatusClass] = useState("");
  const [scorePlayer, setScorePlayer] = useState(0);
  const [scoreBot, setScoreBot] = useState(0);

  const [winSound, setWinSound] = useState(null);
  const [loseSound, setLoseSound] = useState(null);
  const [drawSound, setDrawSound] = useState(null);

  // Animación de rebote de botón
  const [clicked, setClicked] = useState("");

  useEffect(() => {
    const win = new Audio(process.env.PUBLIC_URL + "/audios/winner-game-sound-404167.mp3");
    const lose = new Audio(process.env.PUBLIC_URL + "/audios/negative_beeps-6008.mp3");
    const draw = new Audio(process.env.PUBLIC_URL + "/audios/material-level-complete-394521.mp3");

    setWinSound(win);
    setLoseSound(lose);
    setDrawSound(draw);
  }, []);

  const emojis = {
    piedra: "🪨",
    papel: "📄",
    tijera: "✂️",
  };

  const botChoice = () => {
    const opts = ["piedra", "papel", "tijera"];
    return opts[Math.floor(Math.random() * opts.length)];
  };

  const playWin = () => winSound?.play();
  const playLose = () => loseSound?.play();
  const playDraw = () => drawSound?.play();

  const result = (player) => {
    setClicked(player); // activar animación
    setTimeout(() => setClicked(""), 200);

    const bot = botChoice();

    if (player === bot) {
      playDraw();
      setStatus(`Empate 😐 (el oponente eligió ${bot} ${emojis[bot]})`);
      setStatusClass("flash-draw");
      return;
    }

    const win =
      (player === "piedra" && bot === "tijera") ||
      (player === "papel" && bot === "piedra") ||
      (player === "tijera" && bot === "papel");

    if (win) {
      playWin();
      setStatus(`Ganaste 🎉 (el oponente eligió ${bot} ${emojis[bot]})`);
      setStatusClass("flash-win");
      setScorePlayer(scorePlayer + 1);
    } else {
      playLose();
      setStatus(`Perdiste 😢 (el oponente eligió ${bot} ${emojis[bot]})`);
      setStatusClass("flash-lose");
      setScoreBot(scoreBot + 1);
    }
  };

  const clearScore = () => {
    setScorePlayer(0);
    setScoreBot(0);
    setStatus("");
    setStatusClass("");
  };

  return (
    <div className="game-card">
      <p className="autor">
        Autor: <strong>Roberto Yamaguchi</strong>✨
      </p>

      <h1>Piedra Papel o Tijera</h1>

      <div className="choices">
        {Object.keys(emojis).map((key) => (
          <button
            key={key}
            className={`choice ${clicked === key ? "bounce" : ""}`}
            onClick={() => result(key)}
          >
            {emojis[key]}
          </button>
        ))}
      </div>

      <p id="status" className={statusClass}>
        {status}
      </p>

      <div className="score">
        <span className={statusClass.includes("win") ? "score-animate" : ""}>
          Jugador: {scorePlayer}
        </span>
        <span className={statusClass.includes("lose") ? "score-animate" : ""}>
          Oponente: {scoreBot}
        </span>
      </div>

      <button className="clear" onClick={clearScore}>
        Reiniciar
      </button>
    </div>
  );
}

export default App;
