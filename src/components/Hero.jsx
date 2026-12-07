import { ArrowDown, ArrowRight, CheckCircle2, MousePointer2, ShieldCheck, Sparkles } from 'lucide-react'
import UrlForm from './UrlForm.jsx'

function Hero({ onShortened }) {
  return (
    <section className="hero-wrap" id="home">
      <div className="hero page-container" id="shorten">
        <div className="hero-copy">
          <div className="hero-label"><Sparkles size={14} /> A simpler way to share</div>
          <h1>Shorten links.<br /><span>Simplify your</span><br />digital world.</h1>
          <p className="hero-description">
            Transform long URLs into short, shareable links in seconds. Less clutter, more connection.
          </p>
          <UrlForm onShortened={onShortened} />
          <div className="hero-trust">
            <span><CheckCircle2 size={15} /> Free to use</span>
            <span className="trust-divider" />
            <span><ShieldCheck size={15} /> Links stay yours</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Linkly link preview">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="preview-card preview-card-main">
            <div className="preview-topline">
              <span className="preview-logo"><span className="preview-logo-icon"><MousePointer2 size={14} /></span> linkly</span>
              <span className="preview-status"><span /> LINK READY</span>
            </div>
            <div className="preview-original-label">YOUR LONG LINK</div>
            <div className="preview-original">https://yourwebsite.com/blog/our-latest-product-launch</div>
            <div className="preview-arrow"><ArrowDown size={16} /></div>
            <div className="preview-short-row">
              <div>
                <div className="preview-short-label">SHORT &amp; SHAREABLE</div>
                <strong>linkly.app/hello</strong>
              </div>
              <span className="preview-open"><ArrowRight size={17} /></span>
            </div>
            <div className="preview-footer"><span /><span /><span /><span />Ready for wherever you share</div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><CheckCircle2 size={17} /></span><span><strong>Link created</strong><small>Just now</small></span></div>
          <div className="floating-note note-bottom"><span className="note-sparkle"><Sparkles size={16} /></span><span><strong>Short &amp; sweet</strong><small>Easy to remember</small></span></div>
          <div className="visual-caption">YOUR NEXT GREAT LINK STARTS HERE</div>
        </div>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={13} /></div>
      </div>
    </section>
  )
}

export default Hero
