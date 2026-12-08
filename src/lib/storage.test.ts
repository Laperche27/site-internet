import { describe, expect, it, vi } from 'vitest'
import { emptyCase, emptyProgress, exportProgress, importProgress, loadProgress, saveProgress, storageKey } from './storage'

describe('progress storage', () => {
  it('initializes an empty first visit', () => {
    expect(loadProgress({ getItem: () => null })).toEqual({ progress: emptyProgress(), issue: null })
  })

  it('round-trips edits, scores, case timer, math and planning', () => {
    const progress = emptyProgress()
    progress.pitch = 'Je prépare un entretien.'
    progress.profile.education = 'Master'
    progress.cases.sirh = { ...emptyCase(), status: 'En cours', revealed: 3, deadline: 1800000000000, scores: { Cadrage: 4 } }
    progress.fitScores['lead-1'] = 5
    progress.math = [{ date: '2026-12-08T10:00:00Z', topic: 'ROI', correct: 4, total: 5, elapsed: 63 }]
    progress.plan = { weeks: 4, completed: { '0-0': true } }
    progress.resume = { path: '/cases/transfo-rh-sirh', label: 'SIRH' }
    const setItem = vi.fn()
    expect(saveProgress(progress, { setItem })).toBe(true)
    expect(setItem).toHaveBeenCalledWith(storageKey, exportProgress(progress))
    const getItem = vi.fn(() => setItem.mock.calls[0][1] as string)
    expect(loadProgress({ getItem })).toEqual({ progress, issue: null })
    expect(getItem).toHaveBeenCalledWith(storageKey)
  })

  it('keeps the session usable when reading or writing throws', () => {
    const fail = () => { throw new Error('Storage unavailable') }
    expect(loadProgress({ getItem: fail })).toEqual({ progress: emptyProgress(), issue: 'unavailable' })
    expect(saveProgress(emptyProgress(), { setItem: fail })).toBe(false)
  })

  it('detects malformed and incompatible data without writing over it', () => {
    const before = emptyProgress()
    before.pitch = 'À préserver'
    for (const raw of [
      '{', '[]', '{}',
      JSON.stringify({ ...before, version: 2 }),
      JSON.stringify({ ...before, fitScores: { example: 6 } }),
      JSON.stringify({ ...before, cases: { example: { ...emptyCase(), revealed: 10 } } }),
      JSON.stringify({ ...before, resume: { path: '//example.com', label: 'Example' } }),
      JSON.stringify({ ...before, answers: JSON.parse('{"__proto__":"bad"}') }),
    ]) {
      expect(() => importProgress(raw)).toThrow()
      expect(loadProgress({ getItem: () => raw }).issue).toBe('corrupted')
    }
    expect(before.pitch).toBe('À préserver')
  })
})
