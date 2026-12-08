import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProgressProvider } from './components/ProgressProvider'
import { CaseMethod, CaseRoute, Cases, Frameworks, Written } from './pages/Cases'
import { Fit, FitQuestions, FitTraining, Motivation, Pitch, Recruiter } from './pages/Fit'
import { Firms, Interviews, NotFound } from './pages/General'
import { Home } from './pages/Home'
import { Mental } from './pages/Mental'
import { Dashboard, Planning, Profile } from './pages/Personal'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="comprendre" element={<Interviews />} />
            <Route path="fit">
              <Route index element={<Fit />} />
              <Route path="pitch" element={<Pitch />} />
              <Route path="motivation" element={<Motivation />} />
              <Route path="questions" element={<FitQuestions />} />
              <Route path="entrainement" element={<FitTraining />} />
              <Route path="recruteur" element={<Recruiter />} />
            </Route>
            <Route path="cases">
              <Route index element={<Cases />} />
              <Route path="methode" element={<CaseMethod />} />
              <Route path="frameworks" element={<Frameworks />} />
              <Route path="calcul-mental" element={<Mental />} />
              <Route path="restitution" element={<Written />} />
              <Route path=":id" element={<CaseRoute />} />
            </Route>
            <Route path="cabinets" element={<Firms />} />
            <Route path="profil" element={<Profile />} />
            <Route path="planning" element={<Planning />} />
            <Route path="tableau-de-bord" element={<Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  </StrictMode>,
)
