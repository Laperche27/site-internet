import type { WeekCount } from '../data/planning'

export const storageKey = 'cap-conseil.progress.v1'
export const caseStatuses = ['À faire', 'En cours', 'Fait', 'À revoir'] as const
export type CaseStatus = typeof caseStatuses[number]

export interface Profile {
  name: string
  education: string
  experience: string
  skills: string
  firms: string
  practice: string
}

export interface CaseProgress {
  status: CaseStatus
  notes: string
  scores: Record<string, number>
  revealed: number
  deadline: number | null
}

export interface MathSession {
  date: string
  topic: string
  correct: number
  total: number
  elapsed: number
}

export interface Progress {
  version: 1
  profile: Profile
  pitch: string
  motivations: Record<string, string>
  answers: Record<string, string>
  fitScores: Record<string, number>
  cases: Record<string, CaseProgress>
  math: MathSession[]
  plan: { weeks: WeekCount; completed: Record<string, boolean> }
  resume: { path: string; label: string } | null
  theme: 'light' | 'dark' | 'system'
}

export function emptyCase(): CaseProgress {
  return { status: 'À faire', notes: '', scores: {}, revealed: 0, deadline: null }
}

export function emptyProgress(): Progress {
  return {
    version: 1,
    profile: { name: '', education: '', experience: '', skills: '', firms: '', practice: '' },
    pitch: '', motivations: {}, answers: {}, fitScores: {}, cases: {}, math: [],
    plan: { weeks: 2, completed: {} }, resume: null, theme: 'system',
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean'
}

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function isScore(value: unknown): value is number {
  return isInteger(value) && value >= 1 && value <= 5
}

function isDictionary<T>(value: unknown, check: (entry: unknown) => entry is T): value is Record<string, T> {
  return isObject(value) && Object.entries(value).every(([key, entry]) =>
    !['__proto__', 'constructor', 'prototype'].includes(key) && check(entry))
}

function isProfile(value: unknown): value is Profile {
  return isObject(value) && Object.keys(emptyProgress().profile).every((key) => isString(value[key]))
}

function isCaseProgress(value: unknown): value is CaseProgress {
  return isObject(value)
    && caseStatuses.some((status) => status === value.status)
    && isString(value.notes) && isDictionary(value.scores, isScore)
    && isInteger(value.revealed) && value.revealed <= 6
    && (value.deadline === null || isInteger(value.deadline))
}

function isMathSession(value: unknown): value is MathSession {
  return isObject(value) && isString(value.date) && Number.isFinite(Date.parse(value.date))
    && isString(value.topic) && isInteger(value.correct) && isInteger(value.total)
    && value.total > 0 && value.correct <= value.total && isInteger(value.elapsed)
}

function isResume(value: unknown): value is Progress['resume'] {
  return value === null || (isObject(value) && isString(value.label) && isString(value.path)
    && /^\/(?:fit(?:\/(?:pitch|motivation|questions|entrainement|recruteur))?|cases(?:\/[a-z0-9-]+)?|comprendre|profil|planning|tableau-de-bord|cabinets)$/.test(value.path))
}

function isProgress(value: unknown): value is Progress {
  return isObject(value) && value.version === 1 && isProfile(value.profile)
    && isString(value.pitch) && isDictionary(value.motivations, isString)
    && isDictionary(value.answers, isString) && isDictionary(value.fitScores, isScore)
    && isDictionary(value.cases, isCaseProgress)
    && Array.isArray(value.math) && value.math.every(isMathSession)
    && isObject(value.plan) && (value.plan.weeks === 2 || value.plan.weeks === 4 || value.plan.weeks === 6)
    && isDictionary(value.plan.completed, isBoolean) && isResume(value.resume)
    && (value.theme === 'light' || value.theme === 'dark' || value.theme === 'system')
}

export function importProgress(json: string): Progress {
  const value: unknown = JSON.parse(json)
  if (!isProgress(value)) throw new Error('Ce fichier ne correspond pas au format de progression Cap Conseil (version 1).')
  return value
}

export function exportProgress(progress: Progress): string {
  return JSON.stringify(progress, null, 2)
}

export function loadProgress(storage?: Pick<Storage, 'getItem'>): { progress: Progress; issue: 'corrupted' | 'unavailable' | null } {
  let raw: string | null
  try {
    raw = (storage ?? window.localStorage).getItem(storageKey)
  } catch {
    return { progress: emptyProgress(), issue: 'unavailable' }
  }
  if (raw === null) return { progress: emptyProgress(), issue: null }
  try {
    return { progress: importProgress(raw), issue: null }
  } catch {
    return { progress: emptyProgress(), issue: 'corrupted' }
  }
}

export function saveProgress(progress: Progress, storage?: Pick<Storage, 'setItem'>): boolean {
  try {
    (storage ?? window.localStorage).setItem(storageKey, exportProgress(progress))
    return true
  } catch {
    return false
  }
}
