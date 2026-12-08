import type { Framework } from './types'

export const interviewSteps = [
  { title: 'CV et candidature', format: 'Le CV et la motivation sont rapprochés de l’offre et du niveau visé.', evaluation: 'Clarté du parcours, réalisations personnelles et intérêt pour la practice, le domaine d’expertise de l’équipe.', prep: 'Préparez un exemple d’impact et vérifiez les termes métier de l’offre.' },
  { title: 'Test éventuel', format: 'Selon l’offre, raisonnement numérique, logique, anglais, mise en situation ou analyse écrite.', evaluation: 'Lire les unités, appliquer une consigne, expliquer un choix sous contrainte de temps.', prep: 'Entraînez-vous à lire un graphique et à vérifier l’ordre de grandeur.' },
  { title: 'Entretien RH', format: 'Échange sur le parcours, la motivation et les conditions du poste.', evaluation: 'Cohérence du projet, capacité à se présenter, écoute et disponibilité.', prep: 'Travaillez un pitch de 90 secondes et une motivation spécifique à l’équipe.' },
  { title: 'Entretien manager', format: 'Questions comportementales, discussion technique ou case, parfois avec support écrit.', evaluation: 'Cadrage, qualité du diagnostic, collaboration avec le client et capacité à produire un livrable.', prep: 'Entraînez-vous à annoncer un plan et à formuler une recommandation avec des critères de succès.' },
  { title: 'Entretien associé ou direction', format: 'Selon l’équipe, discussion de synthèse sur la motivation, les missions et le jugement professionnel.', evaluation: 'Concision, recul, fiabilité et capacité à expliquer un arbitrage.', prep: 'Choisissez deux exemples précis et préparez une question sur les missions de la practice.' },
]

export const caseMethod = [
  { title: 'Écouter et reformuler', text: 'Prenez en note le client, le problème et la décision à prendre. Reformulez en une phrase et demandez confirmation.' },
  { title: 'Clarifier', text: 'Précisez le succès attendu, le périmètre, le calendrier et les contraintes. Faites valider les hypothèses qui changent la décision.' },
  { title: 'Structurer à voix haute', text: 'Prenez un court temps de réflexion. Annoncez des axes distincts et expliquez par lequel vous commencerez.' },
  { title: 'Analyser et calculer', text: 'Demandez les données utiles. Posez les unités, calculez à voix haute et interprétez le résultat pour le client.' },
  { title: 'Synthétiser et recommander', text: 'Ouvrez sur une décision. Donnez deux éléments probants, puis un risque, une prochaine action et un indicateur de succès.' },
]

export const frameworks: Framework[] = [
  { name: 'Diagnostic à 360°', definition: 'Examine le problème sous les angles stratégie, organisation, processus, données et outils.', when: 'Au cadrage d’une transformation aux causes encore incertaines.', example: 'Pour un service en retard, rapprocher la demande, la capacité, les règles de contrôle et la qualité des données.' },
  { name: 'Chaîne de valeur', definition: 'Décompose les activités de bout en bout, de l’entrée jusqu’au résultat livré au client.', when: 'Pour localiser les délais, coûts ou ruptures de responsabilité.', example: 'Tracer une commande depuis sa validation jusqu’à son paiement et mesurer les attentes à chaque passage.' },
  { name: 'People / Process / Technology', definition: 'Distingue les facteurs humains, les règles de travail et les capacités des outils.', when: 'Quand une solution technique est avancée avant le diagnostic.', example: 'Tester compétences, règles de priorisation et ergonomie avant de remplacer un outil de tickets.' },
  { name: 'Parties prenantes', definition: 'Cartographie les acteurs selon leur pouvoir, leur intérêt et l’impact du projet sur leur travail.', when: 'Quand les décisions, l’adhésion ou l’accès au terrain sont incertains.', example: 'Impliquer les managers très touchés dans le pilote et demander au sponsor d’arbitrer la capacité.' },
  { name: 'Roadmap de transformation', definition: 'Ordonne les chantiers, dépendances, jalons, propriétaires et conditions de passage.', when: 'Pour traduire une cible en étapes réalisables.', example: 'Valider les données avant recette, piloter un site, puis déployer par vagues selon les résultats.' },
  { name: 'Business case et ROI', definition: 'Compare coûts, bénéfices, risques et hypothèses d’une décision. Le ROI rapporte le gain net à l’investissement.', when: 'Pour arbitrer un investissement ou comparer deux solutions.', example: 'Pour 200 k€ investis et 300 k€ de gains cumulés nets hors investissement, ROI de 50 % sur la période.' },
  { name: 'Gestion des risques', definition: 'Identifie les événements incertains, leur probabilité, leur impact, leur responsable et leur parade.', when: 'Pour préparer une bascule ou sécuriser un engagement.', example: 'Si la réconciliation des données échoue, reporter la bascule et relancer une migration témoin.' },
  { name: 'ADKAR', definition: 'Cadre individuel en cinq étapes : prise de conscience, désir, connaissance, capacité et renforcement.', when: 'Quand un outil est disponible mais que les usages divergent.', example: 'Si les agents savent utiliser l’outil mais manquent de temps, agir sur la capacité et l’organisation avant de refaire la formation.' },
  { name: 'Kotter', definition: 'Démarche collective qui part d’un sentiment d’urgence, mobilise une coalition et ancre les changements dans la durée.', when: 'Pour un changement transverse qui exige un soutien durable de la direction.', example: 'Former un groupe de sponsors, rendre visible un résultat du pilote puis intégrer le nouveau rituel aux revues mensuelles.' },
  { name: 'PMO', definition: 'Le Project Management Office coordonne jalons, interdépendances, risques, décisions et suivi des bénéfices.', when: 'Quand un programme réunit plusieurs chantiers ou équipes.', example: 'Rapprocher le jalon de recette des dates de livraison des interfaces, puis escalader l’arbitrage au bon comité.' },
  { name: 'Leviers de réduction de coûts', definition: 'Décompose les coûts en volumes, prix, productivité et structure, puis distingue potentiel et économies réalisables.', when: 'Pour réduire une base de coûts tout en protégeant les niveaux de service.', example: 'Réduire les appels évitables, vérifier les heures libérées, puis mesurer l’impact sur le budget et la résolution.' },
]

export const writtenAdvice = [
  { title: 'Un titre qui donne la décision', text: 'Exemple : « Piloter le nouvel ERP sur un site avant le déploiement par vagues ». Indiquez à qui la décision appartient.' },
  { title: 'Deux ou trois faits vérifiables', text: 'Choisissez les chiffres qui changent la décision. Indiquez unité, période, source ou hypothèse. Si vous ajoutez un graphique, donnez-lui un titre et des axes lisibles.' },
  { title: 'Conditions, risques et actions', text: 'Précisez la condition de passage, le risque principal, le responsable et la prochaine échéance. Pour un point encore ouvert, précisez quelle donnée le tranchera.' },
  { title: 'Relire comme le commanditaire', text: 'En une minute, un lecteur doit pouvoir identifier la décision, les raisons et la suite. Relisez totaux et cohérence des unités avant la mise en forme.' },
]
