import { useState } from 'react';

const choices = ['Rock', 'Paper', 'Scissors'];

function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('Make a move to start!');
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const handlePlay = (userMove) => {
    const computerMove = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(userMove);
    setComputerChoice(computerMove);

    if (userMove === computerMove) {
      setResult('Tie');
    } else if (
      (userMove === 'Rock' && computerMove === 'Scissors') ||
      (userMove === 'Paper' && computerMove === 'Rock') ||
      (userMove === 'Scissors' && computerMove === 'Paper')
    ) {
      setResult('User Wins');
      setUserScore(prev => prev + 1);
    } else {
      setResult('Computer Wins');
      setComputerScore(prev => prev + 1);
    }
  };

  return (
    <div className="container">
      <div className="game-board">
        <h1>Rock Paper Scissors</h1>
        
        <div className="scoreboard">
          <div className="score-box">
            <h2>Computer</h2>
            <p>Score: {computerScore}</p>
            <div className="move-box">
              {computerChoice ? computerChoice : '?'}
            </div>
          </div>

          <div className="score-box">
            <h2>User</h2>
            <p>Score: {userScore}</p>
            <div className="move-box">
              {userChoice ? userChoice : '?'}
            </div>
          </div>
        </div>

        <div className="result-text">
          {result}
        </div>

        <div className="controls">
          <button className="round-btn" onClick={() => handlePlay('Rock')}>R</button>
          <button className="round-btn" onClick={() => handlePlay('Paper')}>P</button>
          <button className="round-btn" onClick={() => handlePlay('Scissors')}>S</button>
        </div>
      </div>
    </div>
  );
}

export default App;
