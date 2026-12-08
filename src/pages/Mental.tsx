import { useRef, useState } from 'react'
import { ArrowRight, Clock3, Play } from 'lucide-react'
import { useProgress } from '../components/ProgressProvider'
import { ArrowLink, PageHeading } from '../components/ui'
import { checkAnswer, generateSeries, mathTopics, mixedTopic } from '../lib/mental'
import type { Exercise, MathTopic } from '../lib/mental'
import { formatTime, useClock } from '../lib/time'

type Topic = MathTopic | typeof mixedTopic

export function Mental() {
  const { update, progress } = useProgress()
  const [topic, setTopic] = useState<Topic>(mixedTopic)
  const [series, setSeries] = useState<Exercise[]>([])
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [correct, setCorrect] = useState(0)
  const [started, setStarted] = useState(0)
  const [finished, setFinished] = useState<number | null>(null)
  const answerField = useRef<HTMLInputElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const summary = useRef<HTMLElement>(null)
  const active = series.length > 0 && finished === null
  const now = useClock(active)
  const elapsed = finished ?? (active ? Math.max(0, Math.floor((now - started) / 1000)) : 0)
  const exercise = series[index]

  function start() {
    setSeries(generateSeries(topic))
    setIndex(0)
    setInput('')
    setFeedback(null)
    setCorrect(0)
    setStarted(Date.now())
    setFinished(null)
    requestAnimationFrame(() => answerField.current?.focus())
  }

  function grade(value: string) {
    if (!active || feedback !== null) return
    const right = checkAnswer(value, exercise.answer)
    const score = correct + Number(right)
    setCorrect(score)
    setFeedback(right)
    if (index + 1 === series.length) {
      const elapsedSeconds = Math.floor((Date.now() - started) / 1000)
      setFinished(elapsedSeconds)
      update((state) => ({
        ...state,
        math: [...state.math, { date: new Date().toISOString(), topic, correct: score, total: series.length, elapsed: elapsedSeconds }],
        resume: { path: '/cases/calcul-mental', label: 'Calcul mental' },
      }), 'Série de calcul terminée')
      requestAnimationFrame(() => summary.current?.focus())
    } else {
      requestAnimationFrame(() => nextButton.current?.focus())
    }
  }

  return <>
    <PageHeading parent={{ path: '/cases', label: 'Les Cases' }} title="Calcul mental" description="Enchaînez cinq exercices chronométrés et vérifiez le raisonnement après chaque réponse." />
    <div className="split-layout"><section className="panel mental-panel">
      <h2>Une série de cinq exercices</h2>
      <label className="field"><span>Catégorie</span><select value={topic} disabled={active} onChange={(event) => setTopic(event.target.value as Topic)}><option>{mixedTopic}</option>{mathTopics.map((item) => <option key={item}>{item}</option>)}</select></label>
      {!active && <button className="button primary" onClick={start}><Play size={16} aria-hidden="true" />{finished === null ? 'Démarrer une série' : 'Démarrer une nouvelle série'}</button>}
      {exercise && <div className="math-exercise">
        <div className="case-card-meta"><span className="badge">{exercise.topic} · {index + 1}/{series.length}</span><span className="timer"><Clock3 size={17} aria-hidden="true" /><span role="timer" aria-label="Temps écoulé">{formatTime(elapsed)}</span></span></div>
        <p className="case-prompt">{exercise.question}</p>
        <form onSubmit={(event) => { event.preventDefault(); if (input.trim()) grade(input) }}>
          <label className="field"><span>Votre réponse ({exercise.unit})</span><input ref={answerField} type="text" inputMode="decimal" autoComplete="off" disabled={feedback !== null} required value={input} onChange={(event) => setInput(event.target.value)} /></label>
          {feedback === null && <div className="actions"><button className="button primary" type="submit">Valider la réponse</button><button type="button" className="button secondary" onClick={() => grade('')}>Passer</button></div>}
        </form>
        {feedback !== null && <div className={'banner ' + (feedback ? 'success' : 'warning')} role="status"><div><strong>{feedback ? 'Réponse correcte.' : 'Réponse attendue : ' + exercise.answer.toLocaleString('fr-FR') + ' ' + exercise.unit + '.'}</strong><p>{exercise.explanation}</p></div></div>}
        {feedback !== null && active && <button ref={nextButton} className="button primary" onClick={() => { setIndex(index + 1); setInput(''); setFeedback(null); requestAnimationFrame(() => answerField.current?.focus()) }}>Exercice suivant <ArrowRight size={16} aria-hidden="true" /></button>}
        {finished !== null && <section className="math-summary" tabIndex={-1} ref={summary}><h3>Série terminée</h3><p>{correct} bonne{correct !== 1 ? 's' : ''} réponse{correct !== 1 ? 's' : ''} sur {series.length} en {formatTime(finished)}.</p><ArrowLink to="/tableau-de-bord">Voir les séries réalisées</ArrowLink></section>}
      </div>}
    </section>
    <aside className="panel"><h2>Réflexes de calcul</h2><ul className="compact-list"><li>Annoncez d’abord l’unité et la formule.</li><li>Pour une évolution, divisez l’écart par la valeur de départ.</li><li>Pour le ROI, explicitez la période des gains et les coûts retenus.</li><li>Contrôlez le sens et l’ordre de grandeur avant de conclure.</li></ul>
      {progress.math.length > 0 && <p>{progress.math.length} série{progress.math.length > 1 ? 's' : ''} réalisée{progress.math.length > 1 ? 's' : ''}.</p>}
    </aside></div>
  </>
}
