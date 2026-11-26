import { MAX_GUESSES } from '../game'
import Row from './Row'

function GameBoard({ pastGuesses, currentGuess }) {
  return (
    <div className="gameboard" aria-label="Six by five guess grid">
      {Array.from({ length: MAX_GUESSES }, (_, index) => (
        <Row
          key={index}
          guess={pastGuesses[index]}
          currentGuess={index === pastGuesses.length ? currentGuess : ''}
        />
      ))}
    </div>
  )
}

export default GameBoard
