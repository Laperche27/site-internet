import { useState } from 'react'
import { BookOpen, Clock3, MessagesSquare, Mic, Shuffle, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProgress } from '../components/ProgressProvider'
import { ArrowLink, EmptyState, PageHeading, ScoreSelect } from '../components/ui'
import { fitQuestions, motivations, recruiterQuestions, trickyQuestions } from '../data/fit'
import type { FitQuestion } from '../data/types'
import { formatTime, useClock } from '../lib/time'

const fitParent = { path: '/fit', label: 'Le Fit' }

export function Fit() {
  const { progress } = useProgress()
  const areas = [
    { path: 'pitch', title: 'Pitch de 90 secondes', text: 'Présentez votre parcours et donnez une direction à l’entretien.', icon: Mic, action: progress.pitch.trim() ? 'Reprendre mon pitch' : 'Écrire mon pitch' },
    { path: 'motivation', title: 'Motivation', text: 'Reliez le métier, le cabinet et la practice à des preuves de votre parcours.', icon: Target, action: 'Préparer mes réponses' },
    { path: 'questions', title: 'Questions comportementales', text: 'Construisez une banque d’exemples en utilisant la méthode STAR.', icon: MessagesSquare, action: 'Voir les questions' },
    { path: 'entrainement', title: 'Mode entraînement', text: 'Tirez une question au hasard et entraînez-vous en temps limité.', icon: Shuffle, action: 'M’entraîner' },
    { path: 'recruteur', title: 'Questions pièges et recruteur', text: 'Préparez les échanges délicats et vos propres questions.', icon: BookOpen, action: 'Préparer l’échange' },
  ]
  return <>
    <PageHeading section="PRÉPARATION" title="Le Fit" description="Le fit évalue la cohérence de votre projet, votre façon de travailler et la qualité de vos échanges. Construisez des réponses ancrées dans des situations vécues." />
    {!progress.pitch.trim() && <EmptyState title="Commencez par votre pitch" to="/fit/pitch" action="Écrire mon pitch">Votre présentation ouvre souvent l’échange. Elle vous aidera à choisir les expériences à approfondir ensuite.</EmptyState>}
    <div className="cards-grid">{areas.map(({ path, title, text, icon: Icon, action }) => <article className="panel link-card" key={path}>
      <span className="card-icon"><Icon size={20} aria-hidden="true" /></span><h2>{title}</h2><p>{text}</p><ArrowLink to={'/fit/' + path}>{action}</ArrowLink>
    </article>)}</div>
  </>
}

export function Pitch() {
  const { progress, update } = useProgress()
  const { pitch, profile } = progress
  const words = pitch.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0
  const seconds = Math.round(words / 130 * 60)
  const save = (value: string) => update((state) => ({ ...state, pitch: value, resume: { path: '/fit/pitch', label: 'Pitch de 90 secondes' } }))
  const hasProfile = Object.values(profile).some((value) => value.trim())

  return <>
    <PageHeading parent={fitParent} title="Pitch de 90 secondes" description="Répondez à « Parlez-moi de vous » avec un parcours lisible, une preuve concrète et une transition vers le poste." />
    <div className="split-layout">
      <section className="panel">
        <h2>Mon pitch</h2>
        <p id="pitch-help">Visez environ 195 mots à 130 mots par minute. Répétez à voix haute pour vérifier le rythme.</p>
        <label className="field"><span>Votre texte</span><textarea rows={11} value={pitch} onChange={(event) => save(event.target.value)} aria-describedby="pitch-help" placeholder="J’ai commencé par… Aujourd’hui… Je souhaite rejoindre cette équipe pour…" /></label>
        <div className="editor-meta"><span>{words} mot{words !== 1 ? 's' : ''}</span><span><Clock3 size={15} aria-hidden="true" /> {formatTime(seconds)} estimées</span></div>
        {hasProfile && !pitch.trim() && <button className="button secondary" onClick={() => save([
          ['Passé', profile.education], ['Présent', [profile.experience, profile.skills].filter(Boolean).join(' · ')], ['Futur', [profile.firms, profile.practice].filter(Boolean).join(' · ')],
        ].map(([label, text]) => label + ' — ' + text).join('\n\n'))}>Préremplir à partir de mon profil</button>}
        {!hasProfile && <ArrowLink to="/profil">Renseigner mon profil pour préparer une trame</ArrowLink>}
      </section>
      <aside className="panel"><h2>Passé → Présent → Futur</h2>
        <ol className="compact-list">
          <li><strong>Passé · 25 s</strong><p>Choisissez le fil conducteur de votre formation et une première expérience utile.</p></li>
          <li><strong>Présent · 40 s</strong><p>Décrivez une action dont vous êtes responsable, un résultat et la compétence que vous en tirez.</p></li>
          <li><strong>Futur · 25 s</strong><p>Reliez ce parcours aux missions de l’équipe, puis laissez le recruteur approfondir.</p></li>
        </ol>
        <ArrowLink to="/fit/motivation">Préparer mes motivations</ArrowLink>
      </aside>
    </div>
  </>
}

export function Motivation() {
  const { progress, update } = useProgress()
  const { profile } = progress
  return <>
    <PageHeading parent={fitParent} title="Construire sa motivation" description="Préparez un argument concret, une preuve personnelle et une projection dans les missions, pour chacune des questions." />
    <section className="panel callout">
      <h2>Votre profil comme point de départ</h2>
      {Object.values(profile).some((value) => value.trim()) ? <p>{[profile.education, profile.experience, profile.skills, profile.firms, profile.practice].filter((value) => value.trim()).join(' · ') || profile.name}</p> : <p>Renseignez votre profil pour préremplir vos trames avec vos expériences et vos cibles.</p>}
      <ArrowLink to="/profil">Ouvrir mon profil</ArrowLink>
    </section>
    <div className="cards-grid two">{motivations.map(({ id, title, prompts }) => {
      const answer = progress.motivations[id] ?? ''
      const ideas = {
        conseil: [profile.experience, profile.skills],
        famille: [profile.education, profile.experience, profile.firms],
        cabinet: [profile.firms, profile.experience],
        practice: [profile.practice, profile.skills, profile.experience],
      }[id] ?? []
      const save = (value: string) => update((state) => ({ ...state, motivations: { ...state.motivations, [id]: value }, resume: { path: '/fit/motivation', label: title } }))
      return <section className="panel" key={id}><h2>{title}</h2><ol className="compact-list">{prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ol>
        <label className="field"><span>Ma réponse · {title}</span><textarea rows={5} value={answer} onChange={(event) => save(event.target.value)} /></label>
        {!answer.trim() && ideas.some((value) => value.trim()) && <button className="button secondary" onClick={() => save(prompts.map((prompt, index) => prompt + '\n' + (ideas[index] ?? '')).join('\n\n'))}>Préremplir la trame</button>}
      </section>
    })}</div>
  </>
}

const skills = [...new Set(fitQuestions.map(({ skill }) => skill))]

function StarGuide() {
  return <section className="panel callout"><h2>Structurer avec STAR</h2><p><strong>Situation</strong> : le contexte. <strong>Tâche</strong> : votre responsabilité. <strong>Action</strong> : ce que vous avez fait. <strong>Résultat</strong> : l’effet observable et ce que vous en avez appris.</p><p>Consacrez la plus grande partie de la réponse à vos actions. Les modèles proposés sont fictifs et à adapter à vos expériences.</p></section>
}

function QuestionEditor({ question, training = false }: { question: FitQuestion; training?: boolean }) {
  const { progress, update } = useProgress()
  const { id, prompt, example } = question
  const resume = { path: training ? '/fit/entrainement' : '/fit/questions', label: prompt }
  return <div className="question-editor">
    <label className="field"><span>Votre réponse STAR</span><textarea rows={5} value={progress.answers[id] ?? ''} placeholder="Situation… Tâche… Action… Résultat…" onChange={(event) => {
      const value = event.target.value
      update((state) => ({ ...state, answers: { ...state.answers, [id]: value }, resume }))
    }} /></label>
    <ScoreSelect name="Auto-évaluation de votre réponse" value={progress.fitScores[id]} onChange={(value) => update((state) => {
      const fitScores = { ...state.fitScores }
      if (value) fitScores[id] = value
      else delete fitScores[id]
      return { ...state, fitScores, resume }
    })} />
    {example && <details className="example"><summary>Lire un modèle à adapter</summary><p>{example}</p></details>}
  </div>
}

export function FitQuestions() {
  const [skill, setSkill] = useState('')
  const { progress } = useProgress()
  const visible = skill ? [skill] : skills
  return <>
    <PageHeading parent={fitParent} title="Questions comportementales" description="Choisissez une compétence, rédigez un exemple vécu, puis évaluez la précision de votre réponse." />
    <StarGuide />
    <label className="field filter-single"><span>Compétence</span><select value={skill} onChange={(event) => setSkill(event.target.value)}>
      <option value="">Toutes les compétences</option>{skills.map((item) => <option key={item}>{item}</option>)}
    </select></label>
    {visible.map((group) => <section key={group} className="question-group"><h2>{group}</h2>{fitQuestions.filter((question) => question.skill === group).map((question) =>
      <details className="panel accordion" key={question.id}><summary><span>{question.prompt}</span>{progress.answers[question.id]?.trim() && <span className="badge">Réponse rédigée</span>}</summary><QuestionEditor question={question} /></details>)}</section>)}
    <ArrowLink to="/fit/entrainement">Essayer un tirage au hasard</ArrowLink>
  </>
}

export function FitTraining() {
  const [question, setQuestion] = useState<FitQuestion | null>(null)
  const [deadline, setDeadline] = useState<number | null>(null)
  const now = useClock(deadline !== null, deadline)
  const remaining = deadline === null ? 120 : Math.min(120, Math.max(0, Math.ceil((deadline - now) / 1000)))
  const { update, progress } = useProgress()
  const last = fitQuestions.find(({ prompt }) => progress.resume?.path === '/fit/entrainement' && progress.resume.label === prompt)
  function draw() {
    const pool = fitQuestions.filter(({ id }) => id !== (question ?? last)?.id)
    const next = pool[Math.floor(Math.random() * pool.length)]
    setQuestion(next)
    setDeadline(null)
    update((state) => ({ ...state, resume: { path: '/fit/entrainement', label: next.prompt } }), '')
  }
  const current = question ?? last
  return <>
    <PageHeading parent={fitParent} title="Entraînement fit" description="Tirez une question au hasard. Vous avez deux minutes pour proposer une réponse structurée, à l’écrit ou à voix haute." />
    <StarGuide />
    <section className="panel">
      <div className="actions"><button className="button primary" onClick={draw}><Shuffle size={17} aria-hidden="true" />{current ? 'Tirer une autre question' : 'Tirer une question'}</button>
        {current && <button className="button secondary" onClick={() => setDeadline(Date.now() + 120_000)}>{deadline ? 'Relancer le chrono' : 'Démarrer le chrono'}</button>}
        {current && <span className="timer"><Clock3 size={18} aria-hidden="true" /><span role="timer" aria-label="Temps restant">{formatTime(remaining)}</span></span>}
      </div>
      {deadline !== null && remaining === 0 && <p role="status">Temps écoulé. Relisez votre réponse et choisissez un point à améliorer.</p>}
      {current ? <div className="training-question"><span className="badge">{current.skill}</span><h2>{current.prompt}</h2><QuestionEditor key={current.id} question={current} training /></div>
        : <p>Le tirage vous proposera une des {fitQuestions.length} questions de la bibliothèque.</p>}
    </section>
  </>
}

export function Recruiter() {
  return <>
    <PageHeading parent={fitParent} title="Questions pièges et recruteur" description="Préparez des réponses factuelles et des questions qui vous aident à comprendre le poste." />
    <div className="split-layout"><section className="panel"><h2>Questions délicates</h2>{trickyQuestions.map(({ title, advice }) => <details className="example" key={title}><summary>{title}</summary><p>{advice}</p></details>)}</section>
      <section className="panel"><h2>Questions à poser au recruteur</h2><ul className="compact-list">{recruiterQuestions.map((question) => <li key={question}>{question}</li>)}</ul><p>Choisissez deux questions adaptées à l’interlocuteur. Appuyez-vous sur ce qui a déjà été abordé pendant l’échange.</p><Link className="arrow-link" to="/cabinets">Rechercher un cabinet</Link></section></div>
  </>
}
