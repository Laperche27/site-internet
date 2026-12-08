import { useState } from 'react'
import { BriefcaseBusiness, CalendarDays, Calculator, CheckCircle2, Download, MessagesSquare, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProgress } from '../components/ProgressProvider'
import { ArrowLink, EmptyState, PageHeading } from '../components/ui'
import { caseStudies } from '../data/cases'
import { fitQuestions } from '../data/fit'
import { getPlan } from '../data/planning'
import type { WeekCount } from '../data/planning'
import { getStats } from '../lib/progress'
import { exportProgress, importProgress } from '../lib/storage'
import type { Profile as UserProfile } from '../lib/storage'
import { formatTime } from '../lib/time'

const profileFields: { key: keyof UserProfile; label: string; placeholder: string; multiline?: boolean }[] = [
  { key: 'name', label: 'Prénom ou nom affiché', placeholder: 'Camille' },
  { key: 'education', label: 'Formation', placeholder: 'École, spécialité, année…' },
  { key: 'firms', label: 'Cabinets visés', placeholder: 'Ex. Deloitte, Wavestone…' },
  { key: 'practice', label: 'Practices ou offres visées', placeholder: 'Ex. Transformation finance, conduite du changement…' },
  { key: 'experience', label: 'Expériences marquantes', placeholder: 'Stages, alternance, projets et résultats…', multiline: true },
  { key: 'skills', label: 'Compétences', placeholder: 'Ex. Analyse de données, animation d’atelier, gestion de projet…', multiline: true },
]

export function Profile() {
  const { progress, update } = useProgress()
  const [importStatus, setImportStatus] = useState<{ text: string; error: boolean } | null>(null)
  const { profile } = progress
  const completed = profileFields.filter(({ key }) => profile[key].trim()).length
  function save(key: keyof UserProfile, value: string) {
    update((state) => ({ ...state, profile: { ...state.profile, [key]: value } }))
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportProgress(progress)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'cap-conseil-progression.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  async function importFile(file?: File) {
    if (!file) return
    try {
      const incoming = importProgress(await file.text())
      const persisted = update(() => incoming, 'Progression importée')
      setImportStatus({ error: false, text: persisted ? 'Votre progression a été importée et enregistrée.' : 'Votre progression a été importée dans cet onglet. Exportez-la avant de fermer la page.' })
    } catch {
      setImportStatus({ error: true, text: 'Fichier JSON invalide ou incompatible. Votre progression actuelle a été conservée.' })
    }
  }

  return <>
    <PageHeading section="MON ESPACE" title="Mon profil" description="Vos expériences et vos cibles servent à préremplir les trames de fit. Tous les champs sont facultatifs." />
    <div className="split-layout"><section className="panel"><div className="case-card-meta"><h2>Mon parcours</h2><span className="badge">{completed === 0 ? 'Profil vide' : completed < profileFields.length ? 'Profil partiel' : 'Profil renseigné'}</span></div>
      {completed === 0 && <p>Commencez par votre formation et une expérience dont vous pouvez décrire le résultat.</p>}
      {completed > 0 && completed < profileFields.length && <p>Complétez votre profil quand vous avez une nouvelle expérience ou une cible plus précise.</p>}
      <div className="profile-fields">{profileFields.map(({ key, label, placeholder, multiline }) => <label key={key} className={'field' + (multiline ? ' full-width' : '')}>
        <span>{label}</span>{multiline ? <textarea rows={4} value={profile[key]} placeholder={placeholder} onChange={(event) => save(key, event.target.value)} />
          : <input value={profile[key]} placeholder={placeholder} onChange={(event) => save(key, event.target.value)} />}
      </label>)}</div>
      <ArrowLink to="/fit/pitch">Utiliser mon profil pour le pitch</ArrowLink>
    </section>
      <aside className="panel backup"><h2>Sauvegarde JSON</h2><p>Exportez votre progression pour la conserver ou la transférer vers un autre navigateur. Le fichier contient vos notes et votre profil.</p>
        <button className="button secondary" onClick={download}><Download size={17} aria-hidden="true" />Exporter ma progression</button>
        <p id="import-help">L’import d’une sauvegarde valide remplace votre progression actuelle.</p>
        <label className="field"><span><Upload size={16} aria-hidden="true" /> Importer une sauvegarde JSON</span><input type="file" accept=".json,application/json" aria-describedby="import-help" onChange={(event) => {
          void importFile(event.target.files?.[0])
          event.target.value = ''
        }} /></label>
        {importStatus && <p className={importStatus.error ? 'error-text' : 'success-text'} role={importStatus.error ? 'alert' : 'status'}>{importStatus.text}</p>}
      </aside></div>
  </>
}

export function Planning() {
  const { progress, update } = useProgress()
  const { plan } = progress
  const weeks = getPlan(plan.weeks)
  const done = getStats(progress).planningCount
  const total = plan.weeks * 7

  return <>
    <PageHeading section="MON ESPACE" title="Mon planning" description="Choisissez une durée, travaillez un objectif par jour et cochez les activités réalisées. Les jours déjà cochés sont conservés si vous changez de durée." />
    <section className="panel plan-summary"><label className="field"><span>Durée de préparation</span><select value={plan.weeks} onChange={(event) => {
      const chosen = Number(event.target.value) as WeekCount
      update((state) => ({ ...state, plan: { ...state.plan, weeks: chosen } }))
    }}>{[2, 4, 6].map((count) => <option value={count} key={count}>{count} semaines</option>)}</select></label>
      <div><label htmlFor="plan-total">{done}/{total} jours réalisés</label><progress id="plan-total" value={done} max={total} /><p>{done === 0 ? 'Commencez par le premier jour de la semaine 1.' : done === total ? 'Programme terminé. Consultez votre bilan.' : 'Reprenez au prochain jour à cocher.'}</p></div>
      <ArrowLink to={done === 0 ? '/comprendre' : '/tableau-de-bord'}>{done === 0 ? 'Lire le déroulé type' : 'Voir mon bilan'}</ArrowLink>
    </section>
    <div className="cards-grid two">{weeks.map((days, week) => {
      const count = days.filter((_, day) => plan.completed[week + '-' + day]).length
      return <section className="panel plan-week" key={week}>
        <div className="case-card-meta"><h2>Semaine {week + 1}</h2><span className="badge">{count}/7 jours</span></div>
        <ol>{days.map((activity, day) => {
          const key = week + '-' + day
          return <li key={key}><label><input type="checkbox" checked={Boolean(plan.completed[key])} onChange={(event) => {
            const checked = event.target.checked
            update((state) => ({
              ...state, plan: { ...state.plan, completed: { ...state.plan.completed, [key]: checked } },
              resume: { path: '/planning', label: 'Planning · semaine ' + (week + 1) },
            }), checked && done + 1 === total ? 'Programme terminé' : checked && count === 6 ? 'Semaine terminée' : undefined)
          }} /><span><strong>Jour {day + 1}</strong>{activity}</span></label></li>
        })}</ol>
        {count === 7 && <p className="success-text" role="status"><CheckCircle2 size={17} aria-hidden="true" /> Objectif de la semaine atteint</p>}
      </section>
    })}</div>
  </>
}

const scoreFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' })

export function Dashboard() {
  const { progress } = useProgress()
  const stats = getStats(progress)
  const workedCases = caseStudies.filter(({ id }) => {
    const entry = progress.cases[id]
    return entry && (entry.status !== 'À faire' || entry.notes.trim() || entry.revealed > 0 || Object.keys(entry.scores).length)
  })
  const casesInReview = workedCases.filter(({ id }) => ['En cours', 'À revoir'].includes(progress.cases[id].status))
  const anyActivity = Boolean(progress.pitch.trim() || stats.fitCount || workedCases.length || stats.criteria.length || progress.math.length || stats.planningCount)
  const needsWork = stats.criteria.filter(({ average }) => average < 3)
  const fitNeedsWork = stats.fitSkills.filter(({ average }) => average !== null && average < 3)
  const mathNeedsWork = progress.math.filter(({ correct, total }) => correct / total < 0.6).slice(-1)[0]
  const totals = [
    { icon: MessagesSquare, count: stats.fitCount + '/' + fitQuestions.length, label: 'Questions de fit travaillées' },
    { icon: BriefcaseBusiness, count: stats.completedCases + '/' + caseStudies.length, label: 'Cases terminés' },
    { icon: Calculator, count: progress.math.length, label: 'Séries de calcul mental' },
    { icon: CalendarDays, count: stats.planningCount + '/' + progress.plan.weeks * 7, label: 'Jours du planning réalisés' },
  ]
  return <>
    <PageHeading section="MON ESPACE" title="Tableau de bord" description="Suivez les exercices réalisés, repérez les points à retravailler et retrouvez vos activités en cours." />
    <div className="home-stats dashboard-stats">{totals.map(({ icon: Icon, count, label }) => <div key={label}><span className="stat-icon"><Icon size={21} aria-hidden="true" /></span><div><strong>{count}</strong><span>{label}</span></div></div>)}</div>
    {!anyActivity && <EmptyState title="Votre préparation commence ici" to="/fit/pitch" action="Commencez par votre pitch">Vos réponses, vos exercices et vos auto-évaluations apparaîtront ici au fil de votre entraînement.</EmptyState>}
    {anyActivity && <section className="panel callout"><h2>À travailler en priorité</h2>
      {needsWork.length || fitNeedsWork.length || mathNeedsWork ? <ul>
        {needsWork.slice(0, 3).map(({ label, average }) => <li key={label}><Link to="/cases">{label}</Link> · moyenne {scoreFormat.format(average)}/5</li>)}
        {fitNeedsWork.map(({ skill, average }) => <li key={skill}><Link to="/fit/questions">{skill}</Link> · moyenne {scoreFormat.format(average ?? 0)}/5</li>)}
        {mathNeedsWork && <li><Link to="/cases/calcul-mental">{mathNeedsWork.topic}</Link> · reprendre une série de calcul ({mathNeedsWork.correct}/{mathNeedsWork.total})</li>}
      </ul> : <p>{stats.criteria.length || stats.fitSkills.some(({ average }) => average !== null) ? 'Les critères évalués atteignent au moins 3/5. Refaites un exercice avec un objectif précis pour confirmer vos acquis.' : 'Ajoutez une auto-évaluation pour faire apparaître les critères à retravailler.'}</p>}
      {casesInReview.length > 0 && <ul>{casesInReview.map((study) => <li key={study.id}><Link to={'/cases/' + study.id}>{study.titre}</Link> · {progress.cases[study.id].status}</li>)}</ul>}
      {progress.resume && <ArrowLink to={progress.resume.path}>Reprendre la dernière activité</ArrowLink>}
    </section>}
    <div className="cards-grid two">
      <section className="panel"><h2>Fit par compétence</h2><ul className="stat-list">{stats.fitSkills.map(({ skill, completed, total, average }) => <li key={skill}><span>{skill}</span><strong>{completed}/{total}{average !== null ? ' · ' + scoreFormat.format(average) + '/5' : ''}</strong></li>)}</ul><ArrowLink to="/fit/questions">Travailler les questions</ArrowLink></section>
      <section className="panel"><h2>Moyennes par critère de case</h2>{stats.criteria.length ?
        <ul className="stat-list">{stats.criteria.map(({ label, average, count }) => <li key={label}><span>{label}<small>{count} évaluation{count > 1 ? 's' : ''}</small></span><strong>{scoreFormat.format(average)}/5</strong></li>)}</ul> : <p>Évaluez un premier case pour obtenir un bilan par critère.</p>}<ArrowLink to="/cases">Ouvrir la bibliothèque</ArrowLink></section>
    </div>
    {workedCases.length > 0 && <section className="panel math-history"><h2>Cases travaillés</h2><ul className="stat-list">
      {workedCases.map((study) => <li key={study.id}><Link to={'/cases/' + study.id}>{study.titre}</Link><strong>{progress.cases[study.id].status}</strong></li>)}
    </ul></section>}
    <section className="panel math-history"><h2>Séries de calcul mental</h2>{progress.math.length ? <ul className="stat-list">
      {[...progress.math].reverse().map(({ date, topic, correct, total, elapsed }, index) => <li key={date + '-' + index}><span>{topic}<small>{dateFormat.format(new Date(date))}</small></span><strong>{correct}/{total} · {formatTime(elapsed)}</strong></li>)}
    </ul> : <p>Vos séries terminées et leurs scores apparaîtront ici.</p>}<ArrowLink to="/cases/calcul-mental">Faire une série</ArrowLink></section>
  </>
}
