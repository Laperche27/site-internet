import type { ReactNode } from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PageHeading({ section, title, description, parent }: {
  section?: string
  title: string
  description?: string
  parent?: { path: string; label: string }
}) {
  return (
    <header className="page-heading">
      {parent && <nav aria-label="Fil d’Ariane" className="breadcrumbs">
        <Link to="/">Accueil</Link><ChevronRight size={14} aria-hidden="true" />
        <Link to={parent.path}>{parent.label}</Link><ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>}
      {section && <p className="eyebrow">{section}</p>}
      <h1>{title}</h1>
      {description && <p className="lead">{description}</p>}
    </header>
  )
}

export function ArrowLink({ to, children, label }: { to: string; children: ReactNode; label?: string }) {
  return <Link className="arrow-link" to={to} aria-label={label}>{children}<ArrowRight size={16} aria-hidden="true" /></Link>
}

export function EmptyState({ title, children, to, action }: { title: string; children: ReactNode; to?: string; action?: string }) {
  return <section className="panel empty"><h2>{title}</h2><p>{children}</p>{to && action && <ArrowLink to={to}>{action}</ArrowLink>}</section>
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return <ol className="steps">{items.map(({ title, text }) =>
    <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
}

export function ScoreSelect({ name, value, onChange }: { name: string; value?: number; onChange: (value: number) => void }) {
  return <label className="score-select"><span>{name}</span>
    <select value={value ?? 0} onChange={(event) => onChange(Number(event.target.value))}>
      <option value={0}>Non évalué</option>
      <option value={1}>1 — À travailler</option>
      <option value={2}>2 — Fragile</option>
      <option value={3}>3 — En progrès</option>
      <option value={4}>4 — Solide</option>
      <option value={5}>5 — Maîtrisé</option>
    </select>
  </label>
}
