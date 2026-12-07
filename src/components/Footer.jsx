import { ArrowUpRight, Link2 } from 'lucide-react'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-container">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><Link2 size={18} strokeWidth={2.5} /></span>
          <span>linkly<span className="brand-period">.</span></span>
        </a>
        <p>Good links make good connections.</p>
        <a className="footer-top-link" href="#home">Back to top <ArrowUpRight size={14} /></a>
        <span className="footer-copyright">© {currentYear} Linkly</span>
      </div>
    </footer>
  )
}

export default Footer
