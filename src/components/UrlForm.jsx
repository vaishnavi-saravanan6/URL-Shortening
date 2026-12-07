import { useState } from 'react'
import { ArrowRight, LoaderCircle, Link2 } from 'lucide-react'
import { createShortUrl } from '../services/api.js'

function normalizeUrl(value) {
  const trimmed = value.trim()
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed)
  const withProtocol = hasScheme ? trimmed : `https://${trimmed}`

  try {
    const parsed = new URL(withProtocol)
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname) {
      return null
    }
    return parsed.href
  } catch {
    return null
  }
}

function UrlForm({ onShortened }) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const originalUrl = normalizeUrl(url)
    if (!originalUrl) {
      setError('Enter a valid website address, like yoursite.com.')
      return
    }

    setLoading(true)
    try {
      const shortUrl = await createShortUrl(originalUrl)
      onShortened({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        originalUrl,
        shortUrl,
        createdAt: new Date().toISOString(),
      })
      setUrl('')
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="url-form" onSubmit={handleSubmit} noValidate>
      <label className="input-label" htmlFor="long-url">PASTE YOUR LONG LINK</label>
      <div className={`url-input-wrap${error ? ' input-error' : ''}`}>
        <Link2 className="input-link-icon" size={19} />
        <input
          id="long-url"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="https://yourwebsite.com/your-long-link"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value)
            if (error) setError('')
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'url-error' : 'url-hint'}
          disabled={loading}
        />
        <button className="button button-primary shorten-button" type="submit" disabled={loading}>
          {loading ? <><LoaderCircle className="spinner" size={17} /> Shortening</> : <>Shorten link <ArrowRight size={16} /></>}
        </button>
      </div>
      {error ? (
        <p className="form-message form-error" id="url-error" role="alert">{error}</p>
      ) : (
        <p className="form-message" id="url-hint">No account needed. Just paste and go.</p>
      )}
    </form>
  )
}

export default UrlForm
