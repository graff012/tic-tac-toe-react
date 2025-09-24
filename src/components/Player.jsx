import { useState } from "react"

export const Player = ({ name, symbol, isActive, onChangeName }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [playerName, setPlayerName] = useState(name)

  function handleEdit() {
    // to update state function always use function 
    // because this way we are guaranteed to work by the latest react state update
    setIsEditing((e) => !e)
  }

  function handleChange(event) {
    setPlayerName(() => event.target.value)
    if (isEditing) {
      onChangeName(symbol, playerName)
    }
  }

  let inputName = <span className="player-name">{playerName}</span>
  if (isEditing) {
    inputName = <input type="text" required value={playerName} onChange={handleChange} />
  }

  return (
    <li className={isActive && 'active'}>
      <span className="player">
        {inputName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEdit} >{isEditing ? "Save" : "Edit"}</button>
    </li>
  )
}
