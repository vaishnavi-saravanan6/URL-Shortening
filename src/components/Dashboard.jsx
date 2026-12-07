import { useState } from 'react'
import { ArrowUpRight, Check, Copy, ExternalLink, Link2, Plus, Sparkles } from 'lucide-react'

function formatDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Recently'
    : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}

function HistoryRow({ item, onCopy }) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(item.shortUrl)
      setCopied(true)
      onCopy()
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      onCopy('Clipboard access was blocked. Select and copy the short link instead.')
    }
  }

  let hostname = item.originalUrl
  try {
    hostname = new URL(item.originalUrl).hostname.replace(/^www\./, '')
  } catch {
    // Keep the saved original URL visible if it is not parseable.
  }

  return (
    <div className="history-row">
      <div className="history-domain-icon"><Link2 size={17} /></div>
      <div className="history-original">
        <strong title={item.originalUrl}>{hostname}</strong>
        <span title={item.originalUrl}>{item.originalUrl}</span>
      </div>
      <a className="history-short" href={item.shortUrl} target="_blank" rel="noreferrer" title={item.shortUrl}>
        {item.shortUrl}
      </a>
      <span className="history-date">{formatDate(item.createdAt)}</span>
      <div className="history-actions">
        <button className="icon-button" type="button" onClick={copyLink} aria-label={`Copy ${item.shortUrl}`}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <a className="icon-button" href={item.shortUrl} target="_blank" rel="noreferrer" aria-label={`Open ${item.shortUrl}`}>
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  )
}

function Dashboard({ history, sessionCount, onCopy }) {
  const recent = history.slice(0, 5)

  return (
    <div className="dashboard-grid">
      <article className="stats-card">
        <div className="stat-topline"><span className="stat-icon"><Link2 size={19} /></span><span className="stat-live"><span /> THIS SESSION</span></div>
        <div className="stat-number">{sessionCount.toString().padStart(2, '0')}</div>
        <div className="stat-title">Links shortened</div>
        <p className="stat-caption">Created during this visit</p>
        <div className="stat-bottom"><span><Sparkles size={13} /> Ready when you are</span></div>
      </article>

      <article className="history-card">
        <div className="history-card-heading">
          <div>
            <h3>Recent links</h3>
            <p>Your latest short &amp; shareable moments.</p>
          </div>
          <a className="new-link-button" href="#shorten"><Plus size={16} /> New link</a>
        </div>
        {recent.length > 0 ? (
          <div className="history-list">
            <div className="history-column-head"><span>ORIGINAL URL</span><span>SHORT LINK</span><span>CREATED</span><span /></div>
            {recent.map((item) => <HistoryRow key={item.id || item.shortUrl} item={item} onCopy={onCopy} />)}
            {history.length > recent.length && <div className="history-more">Showing your 5 most recent links</div>}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><Link2 size={23} /></div>
            <strong>No links just yet</strong>
            <p>Your newly shortened links will show up here.</p>
            <a href="#shorten">Shorten your first link <ArrowUpRight size={14} /></a>
          </div>
        )}
        <div className="local-note"><span className="local-note-dot" /> Browser-local history <span className="local-note-separator">·</span> Saved on this device, not database-wide analytics</div>
      </article>
    </div>
  )
}

export default Dashboard
