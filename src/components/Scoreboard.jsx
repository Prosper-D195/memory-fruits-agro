import React from 'react';

function Scoreboard() {
  return (
    <div className="scoreboard">
      <h2>Memory Agro : Les Fruits Tropicaux</h2>
      <div className="scores-display">
        <p>Score actuel : <strong className="current-score">0</strong></p>
        <p>Meilleur score : <strong className="best-score">0</strong></p>
      </div>
    </div>
  );
}

export default Scoreboard;