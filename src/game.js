export const WORD_LENGTH = 5
export const MAX_GUESSES = 6

export const GAME_STATUS = Object.freeze({
  IN_PROGRESS: 'IN_PROGRESS',
  WON: 'WON',
  LOST: 'LOST',
})

export const SOLUTIONS = [
  'APPLE', 'BRICK', 'CLOUD', 'DREAM', 'FLAME', 'GRASS',
  'HOUSE', 'MANGO', 'OCEAN', 'PLANT', 'RIVER', 'SMILE',
]

// First score exact matches. Then score only the remaining, unused solution letters.
export function evaluateGuess(guess, solution) {
  const states = Array(WORD_LENGTH).fill('absent')
  const availableLetters = {}
  const word = guess.toUpperCase()
  const answer = solution.toUpperCase()

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    if (word[index] === answer[index]) {
      states[index] = 'correct'
    } else {
      availableLetters[answer[index]] = (availableLetters[answer[index]] || 0) + 1
    }
  }

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    const letter = word[index]
    const hasUnusedMatch = states[index] !== 'correct' && availableLetters[letter] > 0

    if (hasUnusedMatch) {
      states[index] = 'present'
      availableLetters[letter] -= 1
    }
  }

  return states
}

const statePriority = { absent: 1, present: 2, correct: 3 }

export function getKeyboardStates(pastGuesses) {
  return pastGuesses.reduce((keyboardStates, guess) => {
    guess.word.split('').forEach((letter, index) => {
      const nextState = guess.states[index]
      const currentState = keyboardStates[letter]

      if (!currentState || statePriority[nextState] > statePriority[currentState]) {
        keyboardStates[letter] = nextState
      }
    })

    return keyboardStates
  }, {})
}

export function chooseSolution(previousSolution) {
  return previousSolution === 'APPLE' ? 'BRICK' : 'APPLE'
}
