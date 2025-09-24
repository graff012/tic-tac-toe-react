import { useState } from "react"
import { GameBoard } from "./components/GameBoard"
import { Player } from "./components/Player"
import { Log } from "./components/Log"
import { winningCombinations } from "./winning-combinations"
import { GameOver } from "./components/GameOver"

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
]

function deriveState(gameTurns) {
  let currentPlayer = 'X';
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

// ** // ** //

function App() {

  // const [activePlayer, setActivePlayer] = useState("X")
  const [gameTurns, setGameTurns] = useState([])
  const [players, setPlayers] = useState({
    "X": "Players 1",
    "O": "Player 2"
  })

  let gameBoard = initialGameBoard.map(row => [...row])

  let winner;

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { col, row } = square;
    gameBoard[row][col] = player;
  }

  for (const combination of winningCombinations) {
    const firstSquare = gameBoard[combination[0].row][combination[0].column]
    const secondSquare = gameBoard[combination[1].row][combination[1].column]
    const thirdSquare = gameBoard[combination[2].row][combination[2].column]

    if (firstSquare && firstSquare === secondSquare && firstSquare === thirdSquare) {
      winner = players[firstSquare];
    }
  }

  const hasDraw = gameTurns.length === 9 && !winner;


  const activePlayer = deriveState(gameTurns);

  function restartGame() {
    setGameTurns([])
  }

  function handleSymbol(rowIndex, colIndex) {
    // if current player is 'X'
    // then the next update will be 'O' because we switch between those two
    // setActivePlayer((currSymbol) => currSymbol === 'X' ? 'O' : 'X')
    setGameTurns((prevTurn) => {

      const currentPlayer = deriveState(prevTurn)

      const updatedTurn = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurn
      ]


      return updatedTurn;
    })
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers(prevName => {
      return {
        ...prevName,
        [symbol]: newName,
      }
    })
  }



  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange} />
          <Player name="Player 2" symbol="O" isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={restartGame} />}
        {/* Lifting State Up - is just passing state functions to child components that need that state to update */}
        <GameBoard onSelectSymbol={handleSymbol} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
