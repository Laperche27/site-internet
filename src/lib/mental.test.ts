import { describe, expect, it } from 'vitest'
import { checkAnswer, generateExercise, generateSeries, mathTopics, mixedTopic } from './mental'

describe('mental arithmetic generator', () => {
  it('generates correct and explained solutions for all categories', () => {
    const expected = [12, -10, 10, 10, 20, 240]
    mathTopics.forEach((topic, index) => {
      const exercise = generateExercise(topic, () => 0)
      expect(exercise.topic).toBe(topic)
      expect(exercise.answer).toBe(expected[index])
      expect(exercise.question.length).toBeGreaterThan(15)
      expect(exercise.explanation).toBeTruthy()
    })
    expect(generateExercise('Croissance', () => 0.99).answer).toBe(40)
  })

  it('generates five exercises and varies mixed topics', () => {
    const exercises = generateSeries(mixedTopic, () => 0.99)
    expect(exercises).toHaveLength(5)
    expect(new Set(exercises.map(({ topic }) => topic)).size).toBe(5)
    expect(generateSeries('ROI', () => 0).every(({ topic }) => topic === 'ROI')).toBe(true)
  })

  it('accepts French number formatting while rejecting empty or invalid numbers', () => {
    expect(checkAnswer(' 1 200,50 ', 1200.5)).toBe(true)
    expect(checkAnswer('−10', -10)).toBe(true)
    expect(checkAnswer('0', 0)).toBe(true)
    expect(checkAnswer(' ', 0)).toBe(false)
    expect(checkAnswer('1e2', 100)).toBe(false)
    expect(checkAnswer('10abc', 10)).toBe(false)
  })
})
