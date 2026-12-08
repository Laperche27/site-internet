import { useRef, useState } from 'react'
import { ArrowRight, BookOpen, Calculator, ChevronDown, Clock3, FileText, Layers3, LockKeyhole, Play } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useProgress } from '../components/ProgressProvider'
import { ArrowLink, EmptyState, PageHeading, ScoreSelect, Steps } from '../components/ui'
import { caseStudies } from '../data/cases'
import { caseMethod, frameworks, writtenAdvice } from '../data/methods'
import type { CaseStudy } from '../data/types'
import { difficultyLabels, filterCases } from '../lib/caseFilters'
import type { CaseFilters } from '../lib/caseFilters'
import { caseStatuses, emptyCase } from '../lib/storage'
import type { CaseProgress, CaseStatus } from '../lib/storage'
import { formatTime, useClock } from '../lib/time'
import { NotFound } from './General'

export const casesParent = { path: '/cases', label: 'Les Cases' }

const resources = [
  { title: 'Méthode', to: '/cases/methode', icon: BookOpen },
  { title: 'Frameworks', to: '/cases/frameworks', icon: Layers3 },
  { title: 'Calcul mental', to: '/cases/calcul-mental', icon: Calculator },
  { title: 'Présentation écrite', to: '/cases/restitution', icon: FileText },
]
const initialFilters: CaseFilters = { theme: '', difficulty: '', firm: '', status: '' }
const themes = [...new Set(caseStudies.map(({ theme }) => theme))].sort((a, b) => a.localeCompare(b, 'fr'))

function CaseBadges({ study }: { study: CaseStudy }) {
  return <div className="badges">
    {study.typeCabinet.map((firm) => <span className="badge" key={firm}>{firm}</span>)}
    <span className="badge neutral">{study.theme}</span>
    <span className="badge neutral">{difficultyLabels[study.difficulte]}</span>
    <span className="badge neutral"><Clock3 size={14} aria-hidden="true" /> {study.duree} min</span>
  </div>
}

export function Cases() {
  const { progress } = useProgress()
  const [filters, setFilters] = useState(initialFilters)
  const filtered = filterCases(caseStudies, filters, progress.cases)
  const pending = caseStudies.find(({ id }) => progress.cases[id]?.status === 'En cours')

  return <>
    <PageHeading section="PRÉPARATION" title="Les Cases" description="Un case est une mise en situation client. Apprenez à cadrer une demande, analyser les données et défendre une décision opérationnelle." />
    <nav className="resource-grid" aria-label="Ressources pour les études de cas">{resources.map(({ title, to, icon: Icon }) => <Link className="panel" key={to} to={to}><Icon size={20} aria-hidden="true" />{title}<ArrowRight size={16} aria-hidden="true" /></Link>)}</nav>
    {pending && <section className="panel callout"><h2>Un case est en cours</h2><p>{pending.titre}</p><ArrowLink to={'/cases/' + pending.id}>Reprendre le case</ArrowLink></section>}
    <section className="library" aria-labelledby="library-title">
      <div className="section-heading"><h2 id="library-title">Bibliothèque de cases</h2><p>Scénarios et données fictifs conçus pour l’entraînement. Le sizing consiste à estimer un ordre de grandeur.</p></div>
      <div className="panel filters">
        <label className="field"><span>Thème</span><select value={filters.theme} onChange={(event) => setFilters({ ...filters, theme: event.target.value })}><option value="">Tous les thèmes</option>{themes.map((theme) => <option key={theme}>{theme}</option>)}</select></label>
        <label className="field"><span>Difficulté</span><select value={filters.difficulty} onChange={(event) => setFilters({ ...filters, difficulty: (Number(event.target.value) || '') as CaseFilters['difficulty'] })}><option value="">Toutes les difficultés</option>{Object.entries(difficultyLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label className="field"><span>Type de cabinet</span><select value={filters.firm} onChange={(event) => setFilters({ ...filters, firm: event.target.value as CaseFilters['firm'] })}><option value="">Tous les cabinets</option><option>Big Four</option><option>Transformation</option></select></label>
        <label className="field"><span>Statut</span><select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value as CaseFilters['status'] })}><option value="">Tous les statuts</option>{caseStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
      </div>
      <div className="filter-results"><span role="status">{filtered.length} étude{filtered.length !== 1 ? 's' : ''} de cas</span>{Object.values(filters).some(Boolean) && <button className="text-button" onClick={() => setFilters(initialFilters)}>Réinitialiser les filtres</button>}</div>
      {filtered.length ? <div className="cards-grid two">{filtered.map((study) => {
        const action = progress.cases[study.id]?.status === 'En cours' ? 'Reprendre' : 'Ouvrir le case'
        return <article className="panel case-card" key={study.id}>
        <div className="case-card-meta"><span className="eyebrow">{study.theme}</span><span className="badge neutral">{progress.cases[study.id]?.status ?? 'À faire'}</span></div>
        <h3>{study.titre}</h3><p>{study.enonce}</p><CaseBadges study={study} /><ArrowLink to={'/cases/' + study.id} label={action + ' : ' + study.titre}>{action}</ArrowLink>
      </article>
      })}</div> : <EmptyState title="Aucun case ne correspond">Modifiez un filtre ou réinitialisez-les pour afficher toute la bibliothèque.</EmptyState>}
    </section>
  </>
}

export function CaseRoute() {
  const { id } = useParams()
  const study = caseStudies.find((item) => item.id === id)
  return study ? <CaseDetail key={study.id} study={study} /> : <NotFound />
}

function CaseDetail({ study }: { study: CaseStudy }) {
  const { progress, update } = useProgress()
  const entry = progress.cases[study.id] ?? emptyCase()
  const duration = study.duree * 60
  const now = useClock(entry.deadline !== null, entry.deadline)
  const revealSummaries = useRef<(HTMLElement | null)[]>([])
  const remaining = entry.deadline === null ? duration : Math.min(duration, Math.max(0, Math.ceil((entry.deadline - now) / 1000)))
  const finishedTimer = entry.deadline !== null && remaining === 0

  function save(apply: (previous: CaseProgress) => CaseProgress, message?: string) {
    update((state) => ({
      ...state,
      cases: { ...state.cases, [study.id]: apply(state.cases[study.id] ?? emptyCase()) },
      resume: { path: '/cases/' + study.id, label: study.titre },
    }), message)
  }

  function setStatus(status: CaseStatus) {
    save((previous) => ({
      ...previous, status, deadline: status === 'En cours' ? previous.deadline : null,
    }), status === 'Fait' ? 'Case terminé et enregistré' : undefined)
  }

  const started = (previous: CaseProgress) => previous.status === 'À faire' ? 'En cours' : previous.status
  const panels = [
    { title: 'Questions de clarification', content: <ul>{study.questionsClarification.map((item) => <li key={item}>{item}</li>)}</ul> },
    { title: 'Structure attendue', content: <ol>{study.structureAttendue.map((item) => <li key={item}>{item}</li>)}</ol> },
    { title: 'Données', content: <dl className="data-list">{study.donnees.map(({ label, valeur }) => <div key={label}><dt>{label}</dt><dd>{valeur}</dd></div>)}</dl> },
    { title: 'Calcul', content: <p>{study.calcul}</p> },
    { title: 'Recommandation', content: <p>{study.recommandation}</p> },
    { title: 'Pièges fréquents', content: <ul>{study.piegesFrequents.map((item) => <li key={item}>{item}</li>)}</ul> },
  ]

  return <>
    <PageHeading parent={casesParent} title={study.titre} />
    <CaseBadges study={study} />
    <div className="split-layout case-workspace">
      <section className="panel">
        <h2>Énoncé</h2><p className="case-prompt">{study.enonce}</p>
        <div className="actions">
          <button className="button primary" onClick={() => save((previous) => ({
            ...previous,
            status: entry.deadline !== null && !finishedTimer ? previous.status : 'En cours',
            deadline: entry.deadline !== null && !finishedTimer ? null : Date.now() + duration * 1000,
          }))}><Play size={16} aria-hidden="true" />{finishedTimer ? 'Relancer le chrono' : entry.deadline === null ? 'Démarrer le chrono' : 'Arrêter le chrono'}</button>
          <span className="timer"><Clock3 size={18} aria-hidden="true" /><span role="timer" aria-label="Temps restant">{formatTime(remaining)}</span></span>
        </div>
        {finishedTimer && <p role="status">Temps écoulé. Terminez votre synthèse et passez à l’auto-évaluation.</p>}
        <label className="field"><span>Notes de travail</span><textarea rows={9} placeholder="Clarifications, hypothèses, calcul et synthèse…" value={entry.notes} onChange={(event) => {
          const notes = event.target.value
          save((previous) => ({ ...previous, notes, status: started(previous) }))
        }} /></label>
      </section>
      <aside className="panel assessment">
        <h2>Auto-évaluation</h2><p>Attribuez une note de 1 à 5 à chaque critère après votre restitution.</p>
        {study.criteresEvaluation.map((criterion) => <ScoreSelect key={criterion} name={criterion} value={entry.scores[criterion]} onChange={(value) => save((previous) => {
          const scores = { ...previous.scores }
          if (value) scores[criterion] = value
          else delete scores[criterion]
          return { ...previous, scores, status: started(previous) }
        })} />)}
        <label className="field"><span>Statut du case</span><select value={entry.status} onChange={(event) => setStatus(event.target.value as CaseStatus)}>{caseStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
        {entry.status === 'Fait' ? <p className="success-text" role="status">Case terminé. Retrouvez vos notes dans le tableau de bord.</p> :
          <><button className="button secondary" onClick={() => setStatus('Fait')}>Marquer comme terminé</button>{entry.status === 'En cours' && <p>En cours · Vous pouvez reprendre vos notes à tout moment.</p>}{entry.status === 'À revoir' && <p>À revoir · Relisez le corrigé et refaites le calcul sans vos notes.</p>}</>}
      </aside>
    </div>
    <section className="case-reveal"><div className="section-heading"><h2>Corrigé progressif</h2><p>Formulez votre démarche, puis révélez les étapes dans l’ordre. Demandez les données seulement quand vous savez lesquelles vous seraient utiles.</p></div>
      {panels.map(({ title, content }, index) => {
        if (index < entry.revealed) return <details className="panel accordion" key={title} open><summary ref={(node) => { revealSummaries.current[index] = node }}>{title}</summary><div className="reveal-content">{content}</div></details>
        if (index === entry.revealed) return <div className="panel accordion reveal-next" key={title}><button onClick={() => {
          save((previous) => ({ ...previous, revealed: index + 1, status: started(previous) }))
          requestAnimationFrame(() => revealSummaries.current[index]?.focus())
        }} aria-label={'Révéler : ' + title}>{title}<ChevronDown size={18} aria-hidden="true" /></button></div>
        return <div className="panel accordion reveal-locked" key={title}><span>{title}</span><LockKeyhole size={16} aria-hidden="true" /><span className="sr-only">Révélez l’étape précédente pour y accéder.</span></div>
      })}
    </section>
  </>
}

export function CaseMethod() {
  return <>
    <PageHeading parent={casesParent} title="Méthode du case" description="Gérez l’échange comme une situation de mission, avec un objectif clair et des décisions explicites." />
    <Steps items={caseMethod} />
    <section className="panel callout"><h2>Vocabulaire de mission</h2><p>Le cadrage fixe les objectifs et le périmètre. L’AMOA (assistance à maîtrise d’ouvrage) aide le métier à traduire ses besoins en exigences. Le run désigne l’exploitation courante après mise en service.</p><ArrowLink to="/cases/transfo-rh-sirh">Appliquer la méthode au case SIRH</ArrowLink></section>
  </>
}

export function Frameworks() {
  return <>
    <PageHeading parent={casesParent} title="Frameworks de transformation" description="Un framework est une grille de lecture. Choisissez les axes qui éclairent la décision et adaptez-les aux contraintes du client." />
    <div className="cards-grid two">{frameworks.map(({ name, definition, when, example }) => <article key={name} className="panel"><h2>{name}</h2><p>{definition}</p><dl className="details-list"><dt>Quand l’utiliser</dt><dd>{when}</dd><dt>Mini-exemple</dt><dd>{example}</dd></dl></article>)}</div>
    <ArrowLink to="/cases">Choisir un case</ArrowLink>
  </>
}

export function Written() {
  return <>
    <PageHeading parent={casesParent} title="Présentation écrite" description="Préparez une slide de décision ou une synthèse courte comme celles qui peuvent servir de support à la restitution d’un case." />
    <Steps items={writtenAdvice} />
    <section className="panel callout"><h2>S’entraîner en 10 minutes</h2><p>Reprenez vos notes du case SIRH. Écrivez un titre décisionnel, deux éléments de preuve, une condition de passage en production et la prochaine action avec son responsable.</p><ArrowLink to="/cases/transfo-rh-sirh">Ouvrir le case SIRH</ArrowLink></section>
  </>
}
