export type FirmType = 'Big Four' | 'Transformation'
export type Difficulty = 1 | 2 | 3

export interface CaseStudy {
  id: string
  titre: string
  typeCabinet: readonly FirmType[]
  theme: string
  difficulte: Difficulty
  duree: number
  enonce: string
  questionsClarification: readonly string[]
  structureAttendue: readonly string[]
  donnees: readonly { label: string; valeur: string }[]
  calcul: string
  recommandation: string
  piegesFrequents: readonly string[]
  criteresEvaluation: readonly string[]
}

export interface FitQuestion {
  id: string
  skill: string
  prompt: string
  example?: string
}

export interface Framework {
  name: string
  definition: string
  when: string
  example: string
}

export interface Firm {
  name: string
  type: FirmType
  positioning: string
  offers: string
  interview: string
  advice: string
  url: string
}
