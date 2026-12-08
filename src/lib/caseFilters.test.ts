import { describe, expect, it } from 'vitest'
import { caseStudies } from '../data/cases'
import { filterCases } from './caseFilters'
import type { CaseFilters } from './caseFilters'
import { emptyCase } from './storage'

const all: CaseFilters = { theme: '', difficulty: '', firm: '', status: '' }

describe('case library filters', () => {
  it('returns all cases in library order with no filters', () => {
    expect(filterCases(caseStudies, all, {})).toEqual(caseStudies)
  })

  it('combines theme, difficulty, firm and explicit status', () => {
    const progress = { 'sizing-centre-assistance': { ...emptyCase(), status: 'En cours' as const } }
    const filter: CaseFilters = { theme: 'Sizing simple', difficulty: 1, firm: 'Big Four', status: 'En cours' }
    expect(filterCases(caseStudies, filter, progress).map(({ id }) => id)).toEqual(['sizing-centre-assistance'])
    expect(filterCases(caseStudies, { ...filter, difficulty: 3 }, progress)).toEqual([])
  })

  it('uses À faire for a case with no saved entry', () => {
    const progress = { 'sizing-centre-assistance': { ...emptyCase(), status: 'Fait' as const } }
    expect(filterCases(caseStudies, { ...all, theme: 'Sizing simple', status: 'À faire' }, progress).map(({ id }) => id))
      .toEqual(['sizing-bornes'])
  })

  it('keeps case ids unique and cases complete', () => {
    expect(caseStudies.length).toBeGreaterThanOrEqual(15)
    expect(new Set(caseStudies.map(({ id }) => id)).size).toBe(caseStudies.length)
    expect(caseStudies.filter(({ theme }) => theme === 'Sizing simple')).toHaveLength(2)
    for (const study of caseStudies) {
      expect(study.questionsClarification.length).toBeGreaterThan(0)
      expect(study.structureAttendue.length).toBeGreaterThan(0)
      expect(study.donnees.length).toBeGreaterThan(0)
      expect(study.calcul).toBeTruthy()
      expect(study.recommandation).toBeTruthy()
      expect(study.piegesFrequents.length).toBeGreaterThan(0)
      expect(study.criteresEvaluation.length).toBeGreaterThan(0)
    }
  })
})
