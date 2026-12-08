import type { FitQuestion } from './types'

export const fitQuestions: FitQuestion[] = [
  { id: 'lead-1', skill: 'Leadership', prompt: 'Racontez une fois où vous avez fédéré une équipe sans autorité hiérarchique.', example: 'Notre groupe devait livrer une étude alors que personne ne coordonnait les contributions. J’ai clarifié le livrable avec le commanditaire, proposé une répartition choisie par chacun et instauré une revue courte deux fois par semaine. Nous avons remis une version argumentée à temps. J’ai retenu que des rôles explicites débloquent souvent plus qu’une réunion longue.' },
  { id: 'lead-2', skill: 'Leadership', prompt: 'Quand avez-vous fait progresser une personne moins expérimentée ?' },
  { id: 'lead-3', skill: 'Leadership', prompt: 'Décrivez une décision que vous avez prise avec des informations incomplètes.' },
  { id: 'lead-4', skill: 'Leadership', prompt: 'Comment avez-vous mobilisé un groupe après une mauvaise nouvelle ?', example: 'Notre partenaire s’est retiré deux semaines avant une restitution. J’ai réuni l’équipe, distingué les engagements tenables des hypothèses devenues fausses et négocié un périmètre réduit avec le sponsor. Nous avons présenté une analyse exploitable sur le périmètre restant. J’aurais dû signaler la dépendance plus tôt au sponsor.' },
  { id: 'lead-5', skill: 'Leadership', prompt: 'Donnez un exemple de délégation qui vous a appris à lâcher prise.' },
  { id: 'team-1', skill: 'Travail en équipe', prompt: 'Parlez d’un projet avec des collègues aux profils très différents.', example: 'Sur un prototype, les ingénieurs parlaient contraintes techniques et les commerciaux parcours client. Je devais consolider la restitution. J’ai organisé une démonstration autour de trois tâches utilisateur et demandé à chaque métier de préciser ses critères. Nous avons priorisé ensemble deux corrections et livré une démonstration cohérente.' },
  { id: 'team-2', skill: 'Travail en équipe', prompt: 'Comment avez-vous aidé un collègue sans compromettre votre propre échéance ?' },
  { id: 'team-3', skill: 'Travail en équipe', prompt: 'Quand avez-vous demandé de l’aide et comment l’avez-vous fait ?' },
  { id: 'team-4', skill: 'Travail en équipe', prompt: 'Racontez un projet dont la répartition des tâches a dû changer.' },
  { id: 'fail-1', skill: 'Échec & apprentissage', prompt: 'Décrivez un échec et ce que vous faites différemment depuis.', example: 'En stage, j’ai livré une analyse dont les totaux ne correspondaient pas aux exports. J’ai annoncé l’écart à ma tutrice, isolé les doublons avec un contrôle par identifiant et corrigé le fichier le jour suivant. Depuis, je réconcilie les volumes à chaque transformation et je note les contrôles avec le livrable.' },
  { id: 'fail-2', skill: 'Échec & apprentissage', prompt: 'Donnez un exemple de feedback difficile que vous avez mis en pratique.' },
  { id: 'fail-3', skill: 'Échec & apprentissage', prompt: 'Quand avez-vous sous-estimé le temps nécessaire pour produire un livrable ?' },
  { id: 'fail-4', skill: 'Échec & apprentissage', prompt: 'Racontez une fois où votre hypothèse initiale s’est révélée fausse.' },
  { id: 'fail-5', skill: 'Échec & apprentissage', prompt: 'Comment avez-vous annoncé une erreur à quelqu’un qui comptait sur vous ?', example: 'Un responsable s’apprêtait à utiliser un tableau dont j’avais mal calculé le dénominateur. Je l’ai appelé avant sa réunion, précisé les deux chiffres touchés puis livré une correction avec un contrôle croisé. Il a pu maintenir sa décision sur une base corrigée. J’ai ensuite ajouté une validation des unités avant diffusion.' },
  { id: 'conflict-1', skill: 'Conflit', prompt: 'Racontez un désaccord sur la manière de conduire un projet.', example: 'Je défendais un questionnaire, une collègue voulait des entretiens. J’ai reformulé les objectifs communs et proposé trois entretiens exploratoires avant de construire le questionnaire. Les entretiens ont révélé un terme ambigu que nous avons changé. Les deux approches ont servi la décision au bon moment.' },
  { id: 'conflict-2', skill: 'Conflit', prompt: 'Comment avez-vous géré une tension entre deux interlocuteurs ?' },
  { id: 'conflict-3', skill: 'Conflit', prompt: 'Quand avez-vous contesté une décision de façon constructive ?' },
  { id: 'conflict-4', skill: 'Conflit', prompt: 'Racontez un désaccord avec une personne plus senior.' },
  { id: 'initiative-1', skill: 'Initiative', prompt: 'Donnez un exemple d’amélioration lancée de votre propre initiative.', example: 'Dans une association, les demandes arrivaient sur trois canaux et certaines étaient oubliées. J’ai recensé les doublons pendant une semaine et proposé un formulaire unique avec responsable et date cible. Après un essai d’un mois, nous avons gardé le système et le responsable pouvait suivre les demandes ouvertes.' },
  { id: 'initiative-2', skill: 'Initiative', prompt: 'Quand avez-vous mené un sujet qui dépassait votre mission initiale ?' },
  { id: 'initiative-3', skill: 'Initiative', prompt: 'Comment avez-vous testé une idée avant de la proposer à grande échelle ?' },
  { id: 'initiative-4', skill: 'Initiative', prompt: 'Décrivez un moment où vous avez simplifié un processus pour d’autres.' },
  { id: 'initiative-5', skill: 'Initiative', prompt: 'Quand avez-vous identifié un risque avant qu’il ne devienne un problème ?', example: 'Avant une migration de liste, j’ai remarqué que les noms étaient utilisés comme identifiants. J’ai testé les doublons sur un échantillon, présenté le risque puis ajouté une clé stable et un rapprochement des lignes. Le transfert s’est terminé avec les volumes attendus et les exceptions traitées avant diffusion.' },
  { id: 'pressure-1', skill: 'Gestion de la pression', prompt: 'Décrivez deux échéances concurrentes et votre arbitrage.', example: 'Une restitution et un contrôle urgent tombaient le même jour. J’ai demandé l’heure réelle de décision à chacun, isolé les contrôles bloquants et convenu avec mon tuteur de reporter la mise en forme d’une annexe. Le contrôle a été rendu pour l’arbitrage et la restitution est partie avec les pièces utiles.' },
  { id: 'pressure-2', skill: 'Gestion de la pression', prompt: 'Que faites-vous lorsqu’un interlocuteur change le périmètre à la dernière minute ?' },
  { id: 'pressure-3', skill: 'Gestion de la pression', prompt: 'Comment avez-vous gardé un travail fiable dans un contexte de forte charge ?' },
  { id: 'pressure-4', skill: 'Gestion de la pression', prompt: 'Racontez une fois où vous avez dû produire une synthèse dans l’heure.' },
  { id: 'client-1', skill: 'Relation client', prompt: 'Racontez une demande client ambiguë que vous avez clarifiée.', example: 'Un responsable demandait un tableau des retards. J’ai demandé quelle décision il devait prendre lundi et découvert qu’il cherchait les dossiers à escalader. J’ai proposé une liste par responsable, criticité et date d’action. Il l’a utilisée dès son point d’équipe pour répartir les relances.' },
  { id: 'client-2', skill: 'Relation client', prompt: 'Comment avez-vous expliqué un sujet technique à un public non spécialiste ?' },
  { id: 'client-3', skill: 'Relation client', prompt: 'Comment avez-vous géré une demande irréaliste sans détériorer la relation ?' },
  { id: 'client-4', skill: 'Relation client', prompt: 'Quand avez-vous remis en cause une solution déjà choisie par votre interlocuteur ?', example: 'Un commanditaire voulait une nouvelle application pour suivre les incidents. J’ai observé une permanence et constaté que le problème venait surtout des règles d’escalade. J’ai testé un tableau existant avec des délais et responsables explicites. Le pilote a réduit les demandes sans propriétaire et le commanditaire a reporté l’achat.' },
  { id: 'client-5', skill: 'Relation client', prompt: 'Donnez un exemple de retour utilisateur qui vous a fait modifier un livrable.' },
  { id: 'client-6', skill: 'Relation client', prompt: 'Racontez un moment où vous avez dû adapter votre communication à deux publics.' },
]

export const motivations = [
  { id: 'conseil', title: 'Pourquoi le conseil ?', prompts: ['Nommez un aspect concret du métier qui vous attire, comme le cadrage d’un problème ou la restitution au client.', 'Appuyez-le sur une action que vous avez menée et sur ce qu’elle vous a appris.', 'Expliquez quelles missions vous permettraient de développer cette compétence.'] },
  { id: 'famille', title: 'Pourquoi le Big Four ou la transformation ?', prompts: ['Choisissez un type de mission cohérent avec votre expérience.', 'Expliquez votre intérêt pour l’exécution, la maîtrise des risques ou l’accompagnement des équipes, selon l’offre.', 'Reliez cet intérêt à une situation où vous avez dû passer de l’analyse à l’action.'] },
  { id: 'cabinet', title: 'Pourquoi ce cabinet ?', prompts: ['Repérez un signal vérifiable dans l’offre, une publication ou une discussion avec l’équipe.', 'Expliquez ce que cette particularité changerait dans votre quotidien et pourquoi cela vous intéresse.', 'Préparez une question pour vérifier votre compréhension en entretien.'] },
  { id: 'practice', title: 'Pourquoi cette practice ?', prompts: ['Identifiez le domaine d’expertise et un livrable cité dans l’offre.', 'Montrez comment une expérience ou une compétence transférable vous prépare à ce travail.', 'Précisez le type de problème sur lequel vous souhaitez progresser.'] },
]

export const trickyQuestions = [
  { title: 'Quel est votre principal axe de progrès ?', advice: 'Citez un comportement précis, ses conséquences et un dispositif déjà testé. Préférez un progrès observable à une qualité déguisée.' },
  { title: 'Où en êtes-vous dans vos autres candidatures ?', advice: 'Donnez une réponse honnête et courte. Expliquez le fil commun des postes ciblés et le motif propre à cette offre.' },
  { title: 'Pourquoi avez-vous quitté cette expérience ?', advice: 'Donnez le contexte sobrement, puis explicitez ce que vous cherchez dans la suite. Restez factuel sur les personnes.' },
  { title: 'Que faites-vous si un manager vous demande de valider un chiffre incertain ?', advice: 'Revenez à la source, qualifiez l’incertitude et proposez une formulation transparente. Escaladez si le chiffre est déterminant.' },
]

export const recruiterQuestions = [
  'Pouvez-vous me décrire le dernier livrable produit par un junior sur une mission de cette équipe ?',
  'À quels moments le junior travaille-t-il directement avec les équipes du client ?',
  'Comment se passe le feedback entre le démarrage et la fin d’une mission ?',
  'Quels arbitrages reviennent le plus sur vos missions en ce moment ?',
  'À quoi reconnaissez-vous une prise de poste réussie après quelques mois ?',
]
