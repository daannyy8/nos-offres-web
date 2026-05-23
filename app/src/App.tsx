import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { DemoViewer } from './demos/DemoViewer'
import { Legal } from './pages/Legal'
import { Home } from './pages/Home'
import { Maintenance } from './pages/Maintenance'
import { Quote } from './pages/Quote'
import { Realisations } from './pages/Realisations'
import { SiteOffers } from './pages/SiteOffers'

export default function App() {
  const basename =
    import.meta.env.BASE_URL === '/'
      ? undefined
      : import.meta.env.BASE_URL.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/demo/:offerId" element={<DemoViewer />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/site/:siteId" element={<SiteOffers />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/devis" element={<Quote />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/mentions-legales" element={<Legal kind="mentions" />} />
          <Route
            path="/politique-confidentialite"
            element={<Legal kind="privacy" />}
          />
          <Route path="/cgv" element={<Legal kind="cgv" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
