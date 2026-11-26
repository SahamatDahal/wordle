import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import GameBoard from './component/GameBoard'
import Keyboard from './component/Keyboard'
import {
  GAME_STATUS,
  MAX_GUESSES,
  WORD_LENGTH,
  chooseSolution,
  evaluateGuess,
} from './game'

const START_MESSAGE = 'Find the hidden word in six tries.'

function App() {
  // Central game state
  const [solutionWord, setSolutionWord] = useState(() => chooseSolution())
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.IN_PROGRESS)
  const [message, setMessage] = useState(START_MESSAGE)
  const [pressedKey, setPressedKey] = useState('')
  const keyHighlightTimer = useRef(null)

  const isFinished = gameStatus !== GAME_STATUS.IN_PROGRESS

  const startNewGame = useCallback(() => {
    // Do not repeat the previous solution when possible.
    setSolutionWord((currentWord) => chooseSolution(currentWord))
    setCurrentGuess('')
    setPastGuesses([])
    setGameStatus(GAME_STATUS.IN_PROGRESS)
    setMessage('Fresh board. Take your first guess!')
  }, [])

  const submitGuess = useCallback(() => {
    if (isFinished) return

    if (currentGuess.length !== WORD_LENGTH) {
      setMessage('Your guess needs five letters.')
      return
    }

    const submittedGuess = {
      word: currentGuess,
      states: evaluateGuess(currentGuess, solutionWord),
    }
    const updatedGuesses = [...pastGuesses, submittedGuess]

    setPastGuesses(updatedGuesses)
    setCurrentGuess('')

    if (currentGuess === solutionWord) {
      setGameStatus(GAME_STATUS.WON)
      setMessage(`Wonderful — ${solutionWord} is correct!`)
      return
    }

    if (updatedGuesses.length === MAX_GUESSES) {
      setGameStatus(GAME_STATUS.LOST)
      setMessage(`Out of tries. The word was ${solutionWord}.`)
      return
    }

    setMessage(`${MAX_GUESSES - updatedGuesses.length} tries remaining.`)
  }, [currentGuess, isFinished, pastGuesses, solutionWord])

  // Both the physical and on-screen keyboards send their keys here.
  const brieflyHighlightKey = useCallback((key) => {
    setPressedKey(key)
    window.clearTimeout(keyHighlightTimer.current)
    keyHighlightTimer.current = window.setTimeout(() => setPressedKey(''), 130)
  }, [])

  const handleInput = useCallback((rawKey) => {
    if (isFinished) return

    const key = rawKey.toUpperCase()
    brieflyHighlightKey(key)

    if (key === 'BACKSPACE') {
      setCurrentGuess((guess) => guess.slice(0, -1))
      return
    }

    if (key === 'ENTER') {
      submitGuess()
      return
    }

    if (/^[A-Z]$/.test(key)) {
      setMessage('')
      setCurrentGuess((guess) => (
        guess.length < WORD_LENGTH ? guess + key : guess
      ))
    }
  }, [brieflyHighlightKey, isFinished, submitGuess])

  useEffect(() => {
    const handlePhysicalKey = (event) => {
      // A focused on-screen button converts Enter into a click itself.
      // Ignoring that keydown avoids a duplicate submission.
      if (event.key === 'Enter' && event.target instanceof HTMLButtonElement) {
        return
      }

      const key = event.key === 'Backspace'
        ? 'BACKSPACE'
        : event.key === 'Enter'
          ? 'ENTER'
          : event.key

      const isSupportedKey = key === 'BACKSPACE'
        || key === 'ENTER'
        || /^[a-z0-9]$/i.test(key)

      if (isSupportedKey) {
        event.preventDefault()
        handleInput(key)
      }
    }

    window.addEventListener('keydown', handlePhysicalKey)
    return () => {
      window.removeEventListener('keydown', handlePhysicalKey)
      window.clearTimeout(keyHighlightTimer.current)
    }
  }, [handleInput])

  const dialogText = useMemo(() => {
    if (gameStatus === GAME_STATUS.WON) return 'You solved the puzzle!'
    return `The hidden word was ${solutionWord}.`
  }, [gameStatus, solutionWord])

  return (
    <main className="app-shell">
      <section className="game-card" aria-label="Sahamat's five-letter word puzzle">
        <header className="topbar">
          <div className="brand" aria-label="Sahamat's Wordle">
            <span className="brand-mark">S</span>
            <span>Sahamat's Wordle</span>
          </div>
          <button className="new-game" type="button" onClick={startNewGame}>
            New puzzle <span aria-hidden="true">↻</span>
          </button>
        </header>

        <div className="game-content">
          <div className="game-intro">
            <p className="eyebrow">A five-letter puzzle</p>
            <h1>Grow the right word.</h1>
            <p className="status-message" aria-live="polite" role="status">
              {message || '\u00a0'}
            </p>
          </div>

          <GameBoard pastGuesses={pastGuesses} currentGuess={currentGuess} />
          <Keyboard
            pastGuesses={pastGuesses}
            onInput={handleInput}
            disabled={isFinished}
            pressedKey={pressedKey}
          />

          <div className="legend" aria-label="Feedback legend">
            <span><i className="legend-tile correct" /> Right spot</span>
            <span><i className="legend-tile present" /> Wrong spot</span>
            <span><i className="legend-tile absent" /> Not in word</span>
          </div>
        </div>
      </section>

      {isFinished && (
        <div className="dialog-backdrop" role="presentation">
          <section
            className="result-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="result-title"
          >
            <p className="eyebrow">
              {gameStatus === GAME_STATUS.WON ? 'Puzzle complete' : 'Round complete'}
            </p>
            <h2 id="result-title">{dialogText}</h2>
            <button className="play-again" type="button" autoFocus onClick={startNewGame}>
              Play again
            </button>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
