import { useState } from 'react';
import './App.css';

function Square({ value, onSquareClick, isWinningSquare }) {
  const className = `square ${value ? value.toLowerCase() : ''} ${isWinningSquare ? 'winning-square' : ''}`;
  
  return (
    <button 
      className={className} 
      onClick={onSquareClick}
      disabled={value !== null}
    >
      {value && <span>{value}</span>}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner;
  const winningLine = winnerInfo?.line;
  
  const isDraw = !winner && squares.every((square) => square !== null);

  let status;
  let statusClass = 'status-badge';
  
  if (winner) {
    status = `Winner: ${winner}`;
    statusClass += ' winner';
  } else if (isDraw) {
    status = 'Draw!';
    statusClass += ' draw';
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
    statusClass += xIsNext ? ' turn-x' : ' turn-o';
  }

  return (
    <>
      <div className="header">
        <h1 className="title text-gradient">Tic Tac Toe</h1>
        <div className={statusClass}>{status}</div>
      </div>
      
      <div className="game-board glass-panel">
        {[0, 1, 2].map((row) => (
          <div key={row} style={{ display: 'contents' }}>
            {[0, 1, 2].map((col) => {
              const index = row * 3 + col;
              return (
                <Square
                  key={index}
                  value={squares[index]}
                  onSquareClick={() => handleClick(index)}
                  isWinningSquare={winningLine?.includes(index)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handlePlay(nextSquares) {
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="app-container">
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
      <button className="reset-button glass-panel" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}
