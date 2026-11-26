import Tile from './Tile'

const WORD_LENGTH = 5

function Row({ guess, currentGuess }) {
  const word = guess?.word || currentGuess
  const letters = word.padEnd(WORD_LENGTH, ' ').split('')

  return (
    <div className="row">
      {letters.map((letter, index) => (
        <Tile
          key={index}
          letter={letter}
          status={guess?.states[index] || (letter.trim() ? 'active' : 'empty')}
        />
      ))}
    </div>
  )
}

export default Row
