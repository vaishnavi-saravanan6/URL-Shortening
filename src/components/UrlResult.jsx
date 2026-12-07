import { useState } from 'react'
import { Check, Copy, ExternalLink, Link2, Sparkles } from 'lucide-react'

function UrlResult({ result, onCopy }) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(result.shortUrl)
      setCopied(true)
      onCopy()
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      onCopy('Clipboard access was blocked. Select and copy the short link instead.')
    }
  }

  return (
    <article className="result-card">
      <div className="result-badge"><Sparkles size={14} /> YOUR LINK IS READY</div>
      <div className="result-content">
        <div className="result-icon"><Link2 size={20} /></div>
        <div className="result-fields">
          <div className="result-field">
            <span>ORIGINAL LINK</span>
            <p title={result.originalUrl}>{result.originalUrl}</p>
          </div>
          <div className="result-field result-short-field">
            <span>YOUR SHORT LINK</span>
            <a href={result.shortUrl} target="_blank" rel="noreferrer">{result.shortUrl}</a>
          </div>
        </div>
        <div className="result-actions">
          <button className={`button ${copied ? 'button-copied' : 'button-primary'}`} type="button" onClick={copyLink}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
          <a className="button button-outline" href={result.shortUrl} target="_blank" rel="noreferrer">
            Open <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </article>
  )
}

export default UrlResult
