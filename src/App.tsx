import './App.css'
import { useState } from 'react'

function App() {
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));
  const [isXNext, setIsXNext] = useState<boolean>(true);

  const calculateWinner = (squares: string[]) => {
    const winingConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (let i = 0; i < winingConditions.length; i++) {
      const [a, b, c] = winingConditions[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: winingConditions[i] };
      }
    }
    if (squares.every(square => square !== "")) {
      return { winner: "Draw", line: null };
    }
    return null;
  };

  const gameStatus = calculateWinner(board);
  const winner = gameStatus?.winner;
  const winningLine = gameStatus?.line || [];

  const handleClick = (index: number) => {
    // If there is already a winner or the square is filled, return
    if (winner || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(""));
    setIsXNext(true);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">Tic Tac Toe</h1>
      <div className="status-message">
        {winner === "Draw" ? (
          <span className="draw-text">It's a Draw!</span>
        ) : winner ? (
          <span className="winner-text">
            Winner: <span className={`player-${winner.toLowerCase()}`}>{winner}</span>
          </span>
        ) : (
          <span>
            Next Player: <span className={`player-${isXNext ? 'x' : 'o'}`}>{isXNext ? 'X' : 'O'}</span>
          </span>
        )}
      </div>

      <div className="board-grid">
        {board.map((value, index) => {
          const isWinningSquare = winningLine.includes(index);
          return (
            <button
              key={index}
              className={`cell ${value ? `filled-${value.toLowerCase()}` : ""} ${isWinningSquare ? "winning-cell" : ""}`}
              onClick={() => handleClick(index)}
              disabled={!!winner}
              aria-label={`Cell ${index + 1}`}
            >
              {value}
            </button>
          );
        })}
      </div>

      <button className="restart-btn" onClick={handleRestart}>
        Restart Game
      </button>
    </div>
  )
}

export default App

