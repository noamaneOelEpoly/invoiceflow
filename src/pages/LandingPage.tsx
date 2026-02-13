import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, Shield, BarChart3, Globe, Check, Star,
  FileText, CreditCard, Clock, Users, Send, PieChart
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function LandingPage() {
  useScrollAnimation()

  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot" />
              Now in public beta — Try it free
            </div>
            <h1>
              Invoicing that<br />
              <span className="gradient-text">gets you paid faster</span>
            </h1>
            <p>
              Create beautiful, professional invoices in seconds. Automate reminders,
              track payments, and manage your cash flow — all from one simple dashboard.
            </p>
            <div className="hero-actions">
              <Link to="/generator" className="btn btn-primary btn-lg">
                Try the Demo <ArrowRight size={18} />
              </Link>
              <a href="#features" className="btn btn-secondary btn-lg">
                See How It Works
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">12K+</div>
                <div className="hero-stat-label">Active Users</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">$48M+</div>
                <div className="hero-stat-label">Invoices Processed</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">2.4 days</div>
                <div className="hero-stat-label">Avg. Payment Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-label animate-on-scroll">
            <Zap size={14} /> Features
          </span>
          <h2 className="section-title animate-on-scroll">
            Everything you need to<br />
            <span className="gradient-text">manage invoicing</span>
          </h2>
          <p className="section-subtitle animate-on-scroll">
            From creating your first invoice to scaling a full billing workflow,
            InvoiceFlow has the tools you need at every stage.
          </p>

          <div className="features-grid">
            <div className="feature-card animate-on-scroll animate-delay-1">
              <div className="feature-icon">
                <FileText size={24} />
              </div>
              <h3>One-Click Invoices</h3>
              <p>Create polished, branded invoices in under 60 seconds. Pick from templates or build your own. Auto-number, auto-calculate, zero friction.</p>
            </div>
            <div className="feature-card animate-on-scroll animate-delay-2">
              <div className="feature-icon">
                <Send size={24} />
              </div>
              <h3>Smart Reminders</h3>
              <p>Set automatic payment reminders on your schedule. Gentle nudges at 3 days, firm follow-ups at 14 — fully customizable sequences.</p>
            </div>
            <div className="feature-card animate-on-scroll animate-delay-3">
              <div className="feature-icon">
                <CreditCard size={24} />
              </div>
              <h3>Instant Payments</h3>
              <p>Accept credit cards, ACH, and bank transfers directly on invoices. Clients pay with one click — funds arrive in 1-2 business days.</p>
            </div>
            <div className="feature-card animate-on-scroll animate-delay-4">
              <div className="feature-icon">
                <BarChart3 size={24} />
              </div>
              <h3>Revenue Analytics</h3>
              <p>Real-time dashboards for revenue, outstanding amounts, and client payment patterns. Exportable reports for your accountant.</p>
            </div>
            <div className="feature-card animate-on-scroll animate-delay-1">
              <div className="feature-icon">
                <Globe size={24} />
              </div>
              <h3>Multi-Currency</h3>
              <p>Invoice in 135+ currencies with automatic exchange rate calculations. Perfect for international freelancers and global teams.</p>
            </div>
            <div className="feature-card animate-on-scroll animate-delay-2">
              <div className="feature-icon">
                <Shield size={24} />
              </div>
              <h3>Bank-Grade Security</h3>
              <p>256-bit encryption, SOC 2 compliance, and GDPR-ready data handling. Your financial data is protected at every layer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DASHBOARD PREVIEW ===== */}
      <section className="section dashboard-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-label animate-on-scroll">
            <PieChart size={14} /> Dashboard
          </span>
          <h2 className="section-title animate-on-scroll">
            Your command center for<br />
            <span className="gradient-text">cash flow</span>
          </h2>
          <p className="section-subtitle animate-on-scroll">
            See every invoice, payment, and client at a glance.
            No more spreadsheets — just clarity.
          </p>

          <div className="dashboard-preview animate-on-scroll">
            <div className="dashboard-topbar">
              <div className="dashboard-dot red" />
              <div className="dashboard-dot yellow" />
              <div className="dashboard-dot green" />
              <div className="dashboard-url">app.invoiceflow.io/dashboard</div>
            </div>
            <div className="dashboard-body">
              <div className="dashboard-sidebar">
                <div className="dashboard-sidebar-item active">
                  <PieChart size={16} /> Dashboard
                </div>
                <div className="dashboard-sidebar-item">
                  <FileText size={16} /> Invoices
                </div>
                <div className="dashboard-sidebar-item">
                  <Users size={16} /> Clients
                </div>
                <div className="dashboard-sidebar-item">
                  <CreditCard size={16} /> Payments
                </div>
                <div className="dashboard-sidebar-item">
                  <BarChart3 size={16} /> Reports
                </div>
                <div className="dashboard-sidebar-item">
                  <Clock size={16} /> Recurring
                </div>
              </div>
              <div className="dashboard-main">
                <div className="dashboard-cards">
                  <div className="dashboard-stat-card">
                    <div className="label">Revenue (MTD)</div>
                    <div className="value">$24,580</div>
                    <div className="change">↑ 12.5% vs last month</div>
                  </div>
                  <div className="dashboard-stat-card">
                    <div className="label">Outstanding</div>
                    <div className="value" style={{ color: '#eab308' }}>$8,340</div>
                    <div className="change">3 invoices pending</div>
                  </div>
                  <div className="dashboard-stat-card">
                    <div className="label">Paid This Week</div>
                    <div className="value" style={{ color: '#22c55e' }}>$6,120</div>
                    <div className="change">↑ 8.2% vs last week</div>
                  </div>
                </div>
                <div className="dashboard-table">
                  <div className="dashboard-table-header">
                    <span>Client</span>
                    <span>Amount</span>
                    <span>Status</span>
                    <span>Due Date</span>
                  </div>
                  <div className="dashboard-table-row">
                    <span>Acme Corp</span>
                    <span>$4,200.00</span>
                    <span><span className="status-badge paid">● Paid</span></span>
                    <span>Feb 10, 2026</span>
                  </div>
                  <div className="dashboard-table-row">
                    <span>TechStart Inc</span>
                    <span>$2,850.00</span>
                    <span><span className="status-badge pending">● Pending</span></span>
                    <span>Feb 15, 2026</span>
                  </div>
                  <div className="dashboard-table-row">
                    <span>DesignLab Co</span>
                    <span>$1,640.00</span>
                    <span><span className="status-badge paid">● Paid</span></span>
                    <span>Feb 08, 2026</span>
                  </div>
                  <div className="dashboard-table-row">
                    <span>Global Ventures</span>
                    <span>$5,490.00</span>
                    <span><span className="status-badge overdue">● Overdue</span></span>
                    <span>Jan 28, 2026</span>
                  </div>
                  <div className="dashboard-table-row">
                    <span>Bloom Agency</span>
                    <span>$3,200.00</span>
                    <span><span className="status-badge pending">● Pending</span></span>
                    <span>Feb 20, 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-label animate-on-scroll">
            <CreditCard size={14} /> Pricing
          </span>
          <h2 className="section-title animate-on-scroll">
            Simple, transparent<br />
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="section-subtitle animate-on-scroll">
            Start free. Upgrade when you're ready. No hidden fees, no surprises.
            Cancel anytime.
          </p>

          <div className="pricing-grid">
            <div className="pricing-card animate-on-scroll animate-delay-1">
              <div className="pricing-name">Starter</div>
              <div className="pricing-price">$0<span>/month</span></div>
              <div className="pricing-desc">Perfect for freelancers just getting started</div>
              <ul className="pricing-features">
                <li><Check size={18} /> 5 invoices per month</li>
                <li><Check size={18} /> 1 brand template</li>
                <li><Check size={18} /> Email delivery</li>
                <li><Check size={18} /> Basic dashboard</li>
                <li><Check size={18} /> PDF export</li>
              </ul>
              <Link to="/generator" className="btn btn-secondary" style={{ width: '100%' }}>
                Get Started Free
              </Link>
            </div>

            <div className="pricing-card popular animate-on-scroll animate-delay-2">
              <div className="pricing-popular-badge">Most Popular</div>
              <div className="pricing-name">Professional</div>
              <div className="pricing-price">$19<span>/month</span></div>
              <div className="pricing-desc">For growing businesses & active freelancers</div>
              <ul className="pricing-features">
                <li><Check size={18} /> Unlimited invoices</li>
                <li><Check size={18} /> 10 brand templates</li>
                <li><Check size={18} /> Auto reminders</li>
                <li><Check size={18} /> Online payments (Stripe)</li>
                <li><Check size={18} /> Revenue analytics</li>
                <li><Check size={18} /> Multi-currency</li>
                <li><Check size={18} /> Priority support</li>
              </ul>
              <Link to="/generator" className="btn btn-primary" style={{ width: '100%' }}>
                Start 14-Day Trial
              </Link>
            </div>

            <div className="pricing-card animate-on-scroll animate-delay-3">
              <div className="pricing-name">Business</div>
              <div className="pricing-price">$49<span>/month</span></div>
              <div className="pricing-desc">For teams and agencies at scale</div>
              <ul className="pricing-features">
                <li><Check size={18} /> Everything in Pro</li>
                <li><Check size={18} /> Up to 10 team members</li>
                <li><Check size={18} /> Custom domain</li>
                <li><Check size={18} /> API access</li>
                <li><Check size={18} /> Accounting integrations</li>
                <li><Check size={18} /> Dedicated account manager</li>
              </ul>
              <a href="#" className="btn btn-secondary" style={{ width: '100%' }}>
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-label animate-on-scroll">
            <Star size={14} /> Testimonials
          </span>
          <h2 className="section-title animate-on-scroll">
            Loved by <span className="gradient-text">12,000+</span> users
          </h2>
          <p className="section-subtitle animate-on-scroll">
            Don't take our word for it — hear from the freelancers and business owners
            who use InvoiceFlow every day.
          </p>

          <div className="testimonials-grid">
            <div className="testimonial-card animate-on-scroll animate-delay-1">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="testimonial-text">
                "InvoiceFlow cut my invoicing time from 30 minutes to under 2.
                The auto-reminders alone have recovered thousands in late payments.
                I can't imagine going back to spreadsheets."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">SM</div>
                <div>
                  <div className="testimonial-name">Sarah Mitchell</div>
                  <div className="testimonial-role">Freelance UX Designer</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card animate-on-scroll animate-delay-2">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="testimonial-text">
                "We switched from QuickBooks for invoicing and haven't looked back.
                The interface is gorgeous, clients actually comment on how professional
                our invoices look. Plus, online payments are a game-changer."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">JR</div>
                <div>
                  <div className="testimonial-name">James Rodriguez</div>
                  <div className="testimonial-role">CEO, BrightPath Agency</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card animate-on-scroll animate-delay-3">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="testimonial-text">
                "As a contractor working with international clients, the multi-currency
                support is essential. InvoiceFlow handles it seamlessly — I just
                pick the currency and everything calculates automatically."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">AK</div>
                <div>
                  <div className="testimonial-name">Aisha Karim</div>
                  <div className="testimonial-role">Independent Consultant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box animate-on-scroll">
            <h2>Ready to get paid faster?</h2>
            <p>Join 12,000+ freelancers and businesses who trust InvoiceFlow.<br />Start free — no credit card required.</p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
              <Link to="/generator" className="btn btn-primary btn-lg">
                Create Your First Invoice <ArrowRight size={18} />
              </Link>
              <a href="#pricing" className="btn btn-secondary btn-lg">
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
