import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CalendarDays, ChartNoAxesColumnIncreasing, ChevronRight, Clock3, Layers3, MessageSquareText, Play, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProgress } from '../components/ProgressProvider'
import { caseStudies } from '../data/cases'
import { fitQuestions } from '../data/fit'
import { frameworks } from '../data/methods'
import { getStats } from '../lib/progress'
import { ArrowLink } from '../components/ui'

const quickLinks = [
  { to: '/fit', icon: MessageSquareText, title: 'Travailler le fit', description: 'Affinez votre pitch, votre motivation et vos réponses comportementales.', link: 'Explorer le fit' },
  { to: '/cases', icon: BriefcaseBusiness, title: 'Pratiquer les cases', description: 'Structurez votre analyse et entraînez-vous sur des problématiques de mission.', link: 'Voir les études de cas' },
  { to: '/planning', icon: CalendarDays, title: 'Suivre un planning', description: 'Organisez votre préparation sur 2, 4 ou 6 semaines, à votre rythme.', link: 'Choisir mon planning' },
]

export function Home() {
  const { progress } = useProgress()
  const stats = getStats(progress)
  const pending = caseStudies.find(({ id }) => progress.cases[id]?.status === 'En cours')
  const resume = progress.resume ?? (pending ? { path: '/cases/' + pending.id, label: pending.titre } : null)

  return <div className="home">
    <div className="home-topline"><span><span className="online-dot" /> ESPACE DE PRÉPARATION</span><Link to="/tableau-de-bord"><ChartNoAxesColumnIncreasing size={16} aria-hidden="true" /> Ma progression <ChevronRight size={14} aria-hidden="true" /></Link></div>
    <section className="hero">
      <div className="hero-body">
        <p className="hero-topic"><Target size={15} aria-hidden="true" /> BIG FOUR & TRANSFORMATION</p>
        <h1>Préparez vos entretiens<br className="hero-break" /> de conseil<span>.</span></h1>
        <p>Travaillez votre fit, entraînez-vous sur des études de cas et suivez votre progression, à votre rythme.</p>
        <div className="hero-actions">
          <Link className="button hero-primary" to={resume?.path ?? '/fit/pitch'}><Play size={16} aria-hidden="true" />{resume ? 'Continuer où j’en étais' : 'Commencer ma préparation'}</Link>
          <Link className="button hero-secondary" to="/comprendre">Comprendre les entretiens <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {resume && <p className="hero-resume">Dernière activité · {resume.label}</p>}
      </div>
    </section>
    <section className="home-stats" aria-label="Contenu de la préparation">
      <div><span className="stat-icon"><MessageSquareText size={19} aria-hidden="true" /></span><div><strong>{fitQuestions.length}</strong><span>Questions de fit</span></div></div>
      <div><span className="stat-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></span><div><strong>{caseStudies.length}</strong><span>Études de cas</span></div></div>
      <div><span className="stat-icon"><Layers3 size={19} aria-hidden="true" /></span><div><strong>{frameworks.length}</strong><span>Frameworks de conseil</span></div></div>
      <div><span className="stat-icon"><Clock3 size={19} aria-hidden="true" /></span><div><strong>2–6</strong><span>Semaines de préparation</span></div></div>
    </section>
    <section className="home-start">
      <div className="section-heading"><h2>Par où commencer ?</h2><p>Choisissez le volet que vous souhaitez travailler aujourd’hui.</p></div>
      <div className="home-cards">
        {quickLinks.map(({ to, icon: Icon, title, description, link }) => <article className="home-card" key={to}>
          <div className="home-card-top"><span className="card-icon"><Icon size={22} aria-hidden="true" /></span><ArrowUpRight size={17} aria-hidden="true" /></div>
          <h3>{title}</h3><p>{description}</p><ArrowLink to={to}>{link}</ArrowLink>
        </article>)}
      </div>
    </section>
    <section className="home-tip panel">
      <span className="card-icon"><BookOpen size={22} aria-hidden="true" /></span>
      <div><h2>{pending ? 'Un case est en cours' : stats.fitCount ? 'Reprenez vos points de progrès' : 'Commencez par votre pitch'}</h2>
      <p>{pending ? pending.titre : stats.fitCount ? 'Relisez vos réponses et vos auto-évaluations dans le tableau de bord.' : 'Présentez votre parcours en 90 secondes, puis préparez une étude de cas courte.'}</p></div>
      <ArrowLink to={pending ? '/cases/' + pending.id : stats.fitCount ? '/tableau-de-bord' : '/fit/pitch'}>{pending ? 'Reprendre le case' : stats.fitCount ? 'Voir le bilan' : 'Écrire mon pitch'}</ArrowLink>
    </section>
  </div>
}
