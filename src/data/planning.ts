export type WeekCount = 2 | 4 | 6

const foundation = [
  ['Lire le déroulé type et renseigner votre profil', 'Rédiger un premier pitch de 90 secondes', 'Écrire deux motivations reliées à votre expérience', 'Rédiger une réponse STAR sur un échec', 'Faire le case factures fournisseurs', 'Faire une série de calcul mental et relire ses erreurs', 'Relire le pitch à voix haute et choisir un axe de progrès'],
  ['Préparer deux questions spécifiques au cabinet', 'Faire un entraînement fit aléatoire et écrire un exemple', 'Faire le case SIRH en temps limité', 'Restituer le SIRH sur une slide', 'Reprendre le critère le plus faible du case', 'Simuler pitch, STAR et synthèse de case à voix haute', 'Vérifier le tableau de bord et planifier une reprise'],
]
const intermediate = [
  ['Écrire une motivation pour la practice choisie', 'Préparer un exemple de conflit et sa résolution', 'Relire chaîne de valeur et faire le case banque', 'Faire une série ratios et pourcentages', 'Reprendre le case banque du point de vue conformité', 'Préparer trois questions pour un manager', 'Comparer vos réponses à vos notes et réécrire une phrase clé'],
  ['Relire PMO et dessiner un chemin critique', 'Faire le case de modernisation en temps limité', 'Écrire une réponse STAR sur la pression', 'Travailler un sizing complet et ses hypothèses', 'Produire une slide de décision sur le PMO', 'Simuler un entretien manager de 30 minutes', 'Repérer les deux points faibles à travailler'],
]
const advanced = [
  ['Préparer deux exemples sur la posture client', 'Faire le case ESG et documenter les hypothèses', 'Comparer Kotter et ADKAR sur l’outil terrain', 'Faire une série de ROI et d’ordres de grandeur', 'Simuler un entretien RH avec questions pièges', 'Faire le case fusion en temps limité', 'Relire les critères d’évaluation de la semaine'],
  ['Comparer vos pitchs initial et final', 'Faire le case ERP et expliquer le retour arrière', 'Rejouer les erreurs de calcul sans notes', 'Préparer les questions pour chaque cabinet visé', 'Simuler un échange associé et une synthèse écrite', 'Reprendre deux réponses où les résultats restent flous', 'Faire le bilan et définir le prochain objectif'],
]

export function getPlan(weeks: WeekCount) {
  return [
    ...foundation,
    ...(weeks >= 4 ? intermediate : []),
    ...(weeks === 6 ? advanced : []),
  ]
}
