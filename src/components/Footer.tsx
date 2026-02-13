import { Link } from 'react-router-dom'
import { Twitter, Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="navbar-logo">
              <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
                <defs>
                  <linearGradient id="fg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1"/>
                    <stop offset="100%" stopColor="#8b5cf6"/>
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="url(#fg)"/>
                <path d="M9 8h14a1 1 0 011 1v14a1 1 0 01-1 1H9a1 1 0 01-1-1V9a1 1 0 011-1zm2 4v2h10v-2H11zm0 4v2h7v-2h-7zm0 4v2h10v-2H11z" fill="white" opacity="0.95"/>
              </svg>
              Invoice<span className="gradient-text">Flow</span>
            </Link>
            <p>The modern invoicing platform trusted by freelancers and growing businesses worldwide. Get paid faster, look professional.</p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><Link to="/generator">Invoice Generator</Link></li>
              <li><a href="#">Integrations</a></li>
              <li><a href="#">API Docs</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press Kit</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">GDPR</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} InvoiceFlow. All rights reserved.</span>
          <div className="footer-social">
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="GitHub"><Github size={18} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
