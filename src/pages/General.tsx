import { Building2, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLink, PageHeading } from '../components/ui'
import { interviewSteps } from '../data/methods'
import { firms } from '../data/firms'

export function Interviews() {
  return <>
    <PageHeading section="LE GUIDE" title="Comprendre les entretiens" description="Les formats varient selon le cabinet, l’offre et le niveau. Voici un déroulé possible et la compétence que chaque étape permet d’observer." />
    <ol className="steps interview-steps">{interviewSteps.map(({ title, format, evaluation, prep }) => <li key={title}><div><h2>{title}</h2><p>{format}</p><dl className="details-list"><dt>Ce qui est évalué</dt><dd>{evaluation}</dd><dt>Comment vous préparer</dt><dd>{prep}</dd></dl></div></li>)}</ol>
    <div className="cards-grid two"><section className="panel"><h2>Big Four et transformation</h2><p>Le problème débouche souvent sur un livrable de mission : diagnostic, feuille de route, dispositif de contrôle ou synthèse d’arbitrage. Le recruteur peut creuser la faisabilité, la qualité des données, l’adoption et la façon de collaborer avec le client.</p><ArrowLink to="/cases/methode">Apprendre la méthode du case</ArrowLink></section>
      <section className="panel"><h2>Comparaison avec la stratégie pure</h2><p>Un cas de stratégie pure explore souvent une décision de marché, de croissance ou de portefeuille. Ici, préparez-vous surtout à expliquer comment une décision se met en œuvre, qui doit y contribuer et comment vérifier le résultat. Le cadrage, le calcul et la synthèse restent communs.</p><ArrowLink to="/fit/pitch">Préparer ma présentation</ArrowLink></section></div>
  </>
}

export function Firms() {
  const [filter, setFilter] = useState('')
  const visible = filter ? firms.filter(({ type }) => type === filter) : firms
  return <>
    <PageHeading section="CANDIDATURES" title="Les cabinets" description="Comparez les domaines d’intervention et identifiez les éléments à vérifier dans l’offre qui vous intéresse." />
    <label className="field filter-single"><span>Type de cabinet</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="">Tous les cabinets</option><option>Big Four</option><option>Transformation</option></select></label>
    <div className="cards-grid two">{visible.map((firm) => <article className="panel" key={firm.name}>
      <div className="case-card-meta"><span className="card-icon"><Building2 size={20} aria-hidden="true" /></span><span className="badge">{firm.type}</span></div>
      <h2>{firm.name}</h2><p>{firm.positioning}</p>
      <dl className="details-list"><dt>Offres principales</dt><dd>{firm.offers}</dd><dt>Format d’entretien possible</dt><dd>{firm.interview}</dd><dt>Conseil de préparation</dt><dd>{firm.advice}</dd></dl>
      <p className="small">Offres et modalités d’entretien à vérifier sur le site carrières du cabinet.</p>
      <a className="arrow-link" href={firm.url} target="_blank" rel="noreferrer">Site carrières de {firm.name} <ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> (nouvel onglet)</span></a>
    </article>)}</div>
    <ArrowLink to="/profil">Noter mes cabinets visés</ArrowLink>
  </>
}

export function NotFound() {
  return <section className="panel not-found"><p className="eyebrow">ERREUR 404</p><h1>Page introuvable</h1><p>Cette adresse ne correspond à aucune page de préparation.</p><Link className="button primary" to="/">Retour à l’accueil</Link></section>
}
