import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluateGuess, getKeyboardStates } from '../src/game.js'

test('scores repeated letters only while solution occurrences remain', () => {
  assert.deepEqual(evaluateGuess('ALLEY', 'APPLE'), ['correct', 'present', 'absent', 'present', 'absent'])
  assert.deepEqual(evaluateGuess('PAPAL', 'APPLE'), ['present', 'present', 'correct', 'absent', 'present'])
})

test('keyboard keeps the strongest feedback across guesses', () => {
  const states = getKeyboardStates([
    { word: 'CRANE', states: ['absent', 'present', 'absent', 'absent', 'absent'] },
    { word: 'MANGO', states: ['absent', 'correct', 'absent', 'absent', 'absent'] },
  ])
  assert.equal(states.A, 'correct')
  assert.equal(states.C, 'absent')
})
