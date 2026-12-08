import { caseStudies } from '../data/cases'
import { fitQuestions } from '../data/fit'
import { getPlan } from '../data/planning'
import type { Progress } from './storage'

export function getStats(progress: Progress) {
  const fitCount = fitQuestions.filter(({ id }) => progress.answers[id]?.trim()).length
  const completedCases = caseStudies.filter(({ id }) => progress.cases[id]?.status === 'Fait').length
  const startedCases = caseStudies.filter(({ id }) => progress.cases[id]?.status === 'En cours').length
  const reviewCases = caseStudies.filter(({ id }) => progress.cases[id]?.status === 'À revoir').length
  const planningCount = getPlan(progress.plan.weeks).reduce((count, days, week) =>
    count + days.filter((_, day) => progress.plan.completed[week + '-' + day]).length, 0)
  const groups = new Map<string, number[]>()
  caseStudies.forEach((study) => {
    study.criteresEvaluation.forEach((label) => {
      const value = progress.cases[study.id]?.scores[label]
      if (value) groups.set(label, [...(groups.get(label) ?? []), value])
    })
  })
  const criteria = [...groups].map(([label, scores]) => ({
    label, average: scores.reduce((sum, score) => sum + score, 0) / scores.length, count: scores.length,
  })).sort((a, b) => a.average - b.average || a.label.localeCompare(b.label, 'fr'))
  const fitSkills = [...new Set(fitQuestions.map(({ skill }) => skill))].map((skill) => {
    const questions = fitQuestions.filter((question) => question.skill === skill)
    const scores = questions.map(({ id }) => progress.fitScores[id]).filter(Boolean)
    return {
      skill,
      completed: questions.filter(({ id }) => progress.answers[id]?.trim()).length,
      total: questions.length,
      average: scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null,
    }
  })
  return { fitCount, completedCases, startedCases, reviewCases, planningCount, criteria, fitSkills }
}
