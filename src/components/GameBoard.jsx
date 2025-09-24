export const GameBoard = ({ onSelectSymbol, board }) => {

  // const [gameBoard, setGameBoard] = useState(initialGameBoard)
  //
  // function handleSymbolButton(rowIndex, colIndex) {
  //   setGameBoard((prevGameBoard) => {
  //     const updatedBoard = [...prevGameBoard.map(innerArr => [...innerArr])]
  //     updatedBoard[rowIndex][colIndex] = symbol
  //     return updatedBoard
  //   })
  //
  //   onSelectSymbol()
  // }

  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              < li key={colIndex} >
                {/* disable the button from clicking more than once, the condition is set */}
                <button
                  type="button"
                  onClick={() => onSelectSymbol(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li >
      ))}
    </ol >
  )
}
