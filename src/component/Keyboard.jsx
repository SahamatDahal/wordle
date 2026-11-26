import { getKeyboardStates } from '../game'

const KEY_ROWS = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']

function Keyboard({ pastGuesses, onInput, disabled, pressedKey }) {
  const keyStates = getKeyboardStates(pastGuesses)

  const renderKey = (key, accessibleName = key) => {
    const feedbackState = keyStates[key] || 'default'
    const widthClass = key.length > 1 ? 'key--wide' : ''
    const pressedClass = pressedKey === key ? 'key--pressed' : ''
    const label = key === 'BACKSPACE' ? '⌫' : key === 'ENTER' ? 'Enter' : key

    return (
      <button
        key={key}
        type="button"
        disabled={disabled}
        className={`key key--${feedbackState} ${widthClass} ${pressedClass}`}
        onClick={() => onInput(key)}
        aria-label={accessibleName}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={row}>
          {rowIndex === 3 && renderKey('ENTER', 'Submit guess')}
          {row.split('').map((letter) => renderKey(letter))}
          {rowIndex === 3 && renderKey('BACKSPACE', 'Delete letter')}
        </div>
      ))}
    </div>
  )
}

export default Keyboard
