import { Route, Routes } from 'react-router-dom'
import { SiteProvider, useSite } from './lib/site'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Mark } from './components/Brand'
import { Footer } from './sections/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import NotFound from './pages/NotFound'
import ServicePage from './pages/ServicePage'
import LandingPage from './pages/LandingPage'

function Curtain() {
  const { curtain } = useSite()
  return (
    <div ref={curtain} className="curtain" aria-hidden="true">
      <Mark color="var(--on-signal)" />
    </div>
  )
}

export default function App() {
  return (
    <SiteProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <Curtain />
      <Cursor />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<LandingPage kind="about" />} />
        <Route path="/services" element={<LandingPage kind="services" />} />
        <Route path="/work" element={<LandingPage kind="work" />} />
        <Route path="/contact" element={<LandingPage kind="contact" />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </SiteProvider>
  )
}
