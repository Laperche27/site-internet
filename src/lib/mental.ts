export const mathTopics = ['Pourcentages', 'Croissance', 'Marges', 'ROI', 'Règles de trois', 'Ordres de grandeur'] as const
export type MathTopic = typeof mathTopics[number]
export const mixedTopic = 'Toutes catégories'

export interface Exercise {
  topic: MathTopic
  question: string
  answer: number
  explanation: string
  unit: string
}

export function generateExercise(topic: MathTopic, random = Math.random): Exercise {
  const pick = <T>(values: readonly T[]) => values[Math.floor(random() * values.length)]
  const percent = pick([10, 15, 20, 25, 30, 40])
  const base = pick([120, 160, 240, 320, 480, 640])
  const variation = base * percent / 100
  switch (topic) {
    case 'Pourcentages':
      return { topic, question: 'Calculez ' + percent + ' % de ' + base + ' dossiers.', answer: variation, explanation: base + ' × ' + percent + ' / 100 = ' + variation + '.', unit: 'dossiers' }
    case 'Croissance': {
      const rate = percent * pick([-1, 1])
      const end = base * (1 + rate / 100)
      return { topic, question: 'Le volume passe de ' + base + ' à ' + end.toLocaleString('fr-FR') + '. Quel est le taux d’évolution ?', answer: rate, explanation: '(Valeur finale − valeur initiale) / valeur initiale, soit ' + rate + ' %.', unit: '%' }
    }
    case 'Marges':
      return { topic, question: 'Le chiffre d’affaires est de ' + base + ' k€ et les coûts de ' + (base - variation) + ' k€. Quel pourcentage du chiffre d’affaires représente la marge ?', answer: percent, explanation: 'La marge est de ' + variation + ' k€. Divisée par le chiffre d’affaires, elle représente ' + percent + ' %.', unit: '%' }
    case 'ROI':
      return { topic, question: 'Vous investissez ' + base + ' k€ et obtenez ' + (base + variation) + ' k€ de gains cumulés hors investissement. Quel est le ROI simple ?', answer: percent, explanation: 'Déduisez l’investissement des gains, puis divisez par l’investissement : ' + variation + ' / ' + base + ' = ' + percent + ' %.', unit: '%' }
    case 'Règles de trois': {
      const rate = pick([4, 6, 8, 12])
      const hours = pick([5, 6, 8, 10])
      return { topic, question: 'Une équipe traite ' + rate * 3 + ' dossiers en 3 heures. Combien en traite-t-elle en ' + hours + ' heures au même rythme ?', answer: rate * hours, explanation: 'Le rythme est de ' + rate + ' dossiers par heure. Multipliez par ' + hours + '.', unit: 'dossiers' }
    }
    case 'Ordres de grandeur': {
      const factor = pick([2, 3, 4, 5, 6])
      const answer = base * factor
      return { topic, question: (base * 10 - 9).toLocaleString('fr-FR') + ' visites à ' + (factor / 10 + 0.002).toLocaleString('fr-FR') + ' € chacune. Estimez le total en arrondissant le nombre de visites à la centaine et le prix au dixième.', answer, explanation: 'Arrondir à ' + (base * 10) + ' visites et ' + (factor / 10).toLocaleString('fr-FR') + ' € donne environ ' + answer + ' €.', unit: '€' }
    }
  }
}

export function checkAnswer(input: string, answer: number): boolean {
  const normalized = input.trim().replace(/[\s\u202f]/g, '').replace(',', '.').replace('−', '-')
  return /^[-+]?\d+(?:\.\d+)?$/.test(normalized) && Math.abs(Number(normalized) - answer) < 0.00001
}

export function generateSeries(topic: MathTopic | typeof mixedTopic, random = Math.random): Exercise[] {
  const seen = new Set<string>()
  const offset = Math.floor(random() * mathTopics.length)
  return Array.from({ length: 5 }, (_, index) => {
    const currentTopic = topic === mixedTopic ? mathTopics[(index + offset) % mathTopics.length] : topic
    for (let attempt = 0; attempt < 8; attempt++) {
      const exercise = generateExercise(currentTopic, random)
      if (!seen.has(exercise.question)) {
        seen.add(exercise.question)
        return exercise
      }
    }
    return generateExercise(currentTopic, random)
  })
}
