import { ArrowUpRight, Clipboard, Link2, MousePointer2, Settings2, Zap } from 'lucide-react'

const features = [
  {
    icon: Zap,
    number: '01',
    title: 'Instant URL shortening',
    description: 'Turn any long link into a tidy, shareable URL in just a couple of seconds.',
    tone: 'feature-purple',
  },
  {
    icon: Link2,
    number: '02',
    title: 'Easy link sharing',
    description: 'Share cleaner links anywhere — from a quick message to your next big campaign.',
    tone: 'feature-blue',
  },
  {
    icon: Clipboard,
    number: '03',
    title: 'One-click copy',
    description: 'Copy your new link instantly and get straight back to what you were doing.',
    tone: 'feature-coral',
  },
  {
    icon: MousePointer2,
    number: '04',
    title: 'Fast redirection',
    description: 'Your short link takes people directly to the destination they are looking for.',
    tone: 'feature-green',
  },
  {
    icon: Settings2,
    number: '05',
    title: 'Simple management',
    description: 'Find recent links in your local dashboard, ready to copy or open again.',
    tone: 'feature-yellow',
  },
]

function Features() {
  return (
    <section className="content-section features-section" id="features">
      <div className="section-heading features-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> MADE FOR YOUR LINKS</span>
          <h2>Small links. Big convenience.</h2>
          <p>Everything you need to share links, without the extra steps.</p>
        </div>
        <span className="features-index">THE LINKLY WAY <ArrowUpRight size={14} /></span>
      </div>
      <div className="features-grid">
        {features.map(({ icon: Icon, number, title, description, tone }) => (
          <article className="feature-card" key={number}>
            <div className="feature-card-top"><span className={`feature-icon ${tone}`}><Icon size={19} /></span><span>{number}</span></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="feature-card-line" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Features
