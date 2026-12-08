import type { CaseStudy, Difficulty, FirmType } from '../data/types'
import type { CaseProgress, CaseStatus } from './storage'

export interface CaseFilters {
  theme: string
  difficulty: Difficulty | ''
  firm: FirmType | ''
  status: CaseStatus | ''
}

export const difficultyLabels = { 1: 'Initiation', 2: 'Intermédiaire', 3: 'Avancé' }

export function filterCases(cases: readonly CaseStudy[], filters: CaseFilters, progress: Record<string, CaseProgress>) {
  return cases.filter((study) =>
    (!filters.theme || study.theme === filters.theme)
    && (!filters.difficulty || study.difficulte === filters.difficulty)
    && (!filters.firm || study.typeCabinet.includes(filters.firm))
    && (!filters.status || (progress[study.id]?.status ?? 'À faire') === filters.status),
  )
}
