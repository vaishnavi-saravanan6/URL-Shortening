import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Check, Link2, Sparkles } from 'lucide-react'
import Dashboard from './components/Dashboard.jsx'
import Features from './components/Features.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import UrlResult from './components/UrlResult.jsx'

const HISTORY_KEY = 'linkly-url-history'

function readHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function App() {
  const [history, setHistory] = useState(readHistory)
  const [latest, setLatest] = useState(null)
  const [sessionCount, setSessionCount] = useState(0)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  }, [history])

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => setNotice(''), 2600)
    return () => window.clearTimeout(timer)
  }, [notice])

  function handleShortened(entry) {
    setLatest(entry)
    setHistory((items) => [entry, ...items].slice(0, 50))
    setSessionCount((count) => count + 1)
    setNotice('Your new link is ready to share.')
  }

  function handleCopy(message = 'Link copied to clipboard.') {
    setNotice(message)
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero onShortened={handleShortened} />
        {latest && (
          <section className="content-section result-section" aria-label="Shortened URL result">
            <UrlResult result={latest} onCopy={handleCopy} />
          </section>
        )}
        <section className="content-section dashboard-section" id="dashboard">
          <div className="section-heading dashboard-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" /> YOUR WORKSPACE</span>
              <h2>Your links, all in one place.</h2>
              <p>Keep track of the links you’ve created from this browser.</p>
            </div>
            <a className="text-link" href="#shorten">
              Create a link <ArrowRight size={16} />
            </a>
          </div>
          <Dashboard history={history} sessionCount={sessionCount} onCopy={handleCopy} />
        </section>
        <Features />
        <section className="closing-cta">
          <div className="closing-cta-inner">
            <div className="cta-icon"><Sparkles size={20} /></div>
            <div>
              <h2>Make your next link a little shorter.</h2>
              <p>One paste is all it takes to get started.</p>
            </div>
            <a className="button button-light" href="#shorten">
              Shorten a link <ArrowDown size={16} />
            </a>
          </div>
          <div className="cta-mark" aria-hidden="true"><Link2 /></div>
        </section>
      </main>
      <Footer />
      {notice && (
        <div className="toast" role="status">
          <span className="toast-check"><Check size={14} /></span>
          {notice}
        </div>
      )}
    </div>
  )
}

export default App
