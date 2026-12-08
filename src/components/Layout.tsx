import { ArrowUpRight, BookOpen, BriefcaseBusiness, CalendarDays, ChartNoAxesColumnIncreasing, ChevronRight, Compass, House, Menu, Moon, Sun, UserRound, X, MessageSquareText, Building2, CircleAlert, Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useProgress } from './ProgressProvider'

const navigation = [
  { path: '/', label: 'Accueil', icon: House },
  { path: '/comprendre', label: 'Comprendre les entretiens', icon: BookOpen },
  { path: '/fit', label: 'Le Fit', icon: MessageSquareText },
  { path: '/cases', label: 'Les Cases', icon: BriefcaseBusiness },
  { path: '/cabinets', label: 'Cabinets', icon: Building2 },
  { path: '/profil', label: 'Mon profil', icon: UserRound },
  { path: '/planning', label: 'Planning', icon: CalendarDays },
  { path: '/tableau-de-bord', label: 'Tableau de bord', icon: ChartNoAxesColumnIncreasing },
]

export function Layout() {
  const location = useLocation()
  const main = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const previous = useRef(location.pathname)
  const [open, setOpen] = useState(false)
  const { progress, issue, notice, update } = useProgress()
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const dark = progress.theme === 'dark' || (progress.theme === 'system' && systemDark)

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => setSystemDark(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (previous.current === location.pathname) return
    previous.current = location.pathname
    setOpen(false)
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [location.pathname])

  useEffect(() => {
    const title = main.current?.querySelector('h1')?.textContent
    document.title = location.pathname === '/' || !title ? 'Cap Conseil — Préparation aux entretiens' : title + ' | Cap Conseil'
  }, [location.pathname])

  return <div className="app-shell" onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus() }
  }}>
    <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); main.current?.focus() }}>Aller au contenu</a>
    <header className="topbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon"><Compass size={23} strokeWidth={2.2} aria-hidden="true" /></span>
        <span>Cap<span className="brand-accent">Conseil</span></span>
      </Link>
      <div className="top-actions">
        <span className="top-context">Préparation aux entretiens</span>
        <button type="button" className="icon-button" aria-label={dark ? 'Activer le mode clair' : 'Activer le mode sombre'} onClick={() => update((state) => ({ ...state, theme: dark ? 'light' : 'dark' }), '')}>
          {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
        <Link className="avatar" aria-label="Mon profil" to="/profil" onClick={() => setOpen(false)}>
          {progress.profile.name.trim() ? progress.profile.name.trim().slice(0, 2).toLocaleUpperCase('fr-FR') : <UserRound size={17} aria-hidden="true" />}
        </Link>
        <button ref={menuButton} type="button" className="icon-button menu-button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="primary-sidebar" onClick={() => setOpen(!open)}>
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
    </header>
    <aside id="primary-sidebar" className={'sidebar' + (open ? ' is-open' : '')}>
      <nav aria-label="Navigation principale">
        <p className="sidebar-label">PRÉPARATION</p>
        {navigation.slice(0, 5).map(({ path, label, icon: Icon }) =>
          <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}><Icon size={18} aria-hidden="true" /><span>{label}</span>{path === '/fit' || path === '/cases' ? <ChevronRight className="nav-chevron" size={14} aria-hidden="true" /> : null}</NavLink>)}
        <p className="sidebar-label personal">MON ESPACE</p>
        {navigation.slice(5).map(({ path, label, icon: Icon }) =>
          <NavLink key={path} to={path} onClick={() => setOpen(false)}><Icon size={18} aria-hidden="true" /><span>{label}</span></NavLink>)}
      </nav>
      <Link className="sidebar-guide" to="/comprendre" onClick={() => setOpen(false)}>
        <span className="guide-icon"><BookOpen size={17} aria-hidden="true" /></span>
        <span><strong>Le guide des entretiens</strong><small>Les étapes et les attentes</small></span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </aside>
    <main id="main-content" ref={main} tabIndex={-1} className="main-content">
      <div className="page-container">
        {issue && <div className="banner warning" role="alert"><CircleAlert size={20} aria-hidden="true" /><span>{issue === 'corrupted' ? 'La sauvegarde locale est illisible. Vous pouvez continuer dans une session vide ou importer une sauvegarde depuis Mon profil.' : 'La sauvegarde locale est indisponible. Vous pouvez continuer dans cet onglet et exporter votre progression depuis Mon profil.'}</span></div>}
        <Outlet />
        <footer className="footer"><span>Cap Conseil</span><span>Votre progression reste dans votre navigateur.</span></footer>
      </div>
    </main>
    <div className={'toast' + (notice ? ' is-visible' : '')} role="status">{notice && <><Check size={18} aria-hidden="true" />{notice}</>}</div>
  </div>
}
