import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus, Trash2, Printer, User, FileText, Calendar,
  Hash, ArrowLeft
} from 'lucide-react'
import Navbar from '../components/Navbar'

interface LineItem {
  id: number
  description: string
  quantity: number
  rate: number
}

const today = new Date()
const dueDate = new Date(today)
dueDate.setDate(dueDate.getDate() + 30)

function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function formatCurrency(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export default function InvoiceGenerator() {
  const [businessName, setBusinessName] = useState('Your Business')
  const [businessEmail, setBusinessEmail] = useState('hello@yourbusiness.com')
  const [businessAddress, setBusinessAddress] = useState('123 Main St, Suite 100\nSan Francisco, CA 94105')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [clientAddress, setClientAddress] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-${String(Math.floor(Math.random() * 9000) + 1000)}`)
  const [issueDate, setIssueDate] = useState(today.toISOString().split('T')[0])
  const [dueDateStr, setDueDateStr] = useState(dueDate.toISOString().split('T')[0])
  const [currency, setCurrency] = useState('USD')
  const [taxRate, setTaxRate] = useState(0)
  const [notes, setNotes] = useState('Thank you for your business! Payment is due within 30 days.')
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: '', quantity: 1, rate: 0 },
  ])

  let nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1

  const addItem = () => {
    setItems([...items, { id: nextId, description: '', quantity: 1, rate: 0 }])
  }

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(i => i.id !== id))
    }
  }

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const subtotal = useMemo(() =>
    items.reduce((sum, item) => sum + item.quantity * item.rate, 0), [items])

  const taxAmount = useMemo(() => subtotal * (taxRate / 100), [subtotal, taxRate])
  const total = useMemo(() => subtotal + taxAmount, [subtotal, taxAmount])

  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      <Navbar />
      <div className="invoice-page">
        <div className="container">
          <div className="invoice-page-header">
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', fontSize: '0.9rem', marginBottom: '16px' }}>
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <h1>Invoice <span className="gradient-text">Generator</span></h1>
            <p>Fill in the details below and watch your invoice come to life. Print or save as PDF when ready.</p>
          </div>

          <div className="invoice-builder">
            {/* ===== FORM ===== */}
            <div className="invoice-form">
              <div className="form-section">
                <h3><User size={18} /> Your Business</h3>
                <div className="form-group">
                  <label>Business Name</label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={e => setBusinessName(e.target.value)}
                    placeholder="Your Company LLC"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={businessEmail}
                      onChange={e => setBusinessEmail(e.target.value)}
                      placeholder="hello@company.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Currency</label>
                    <select value={currency} onChange={e => setCurrency(e.target.value)}>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CAD">CAD (C$)</option>
                      <option value="AUD">AUD (A$)</option>
                      <option value="JPY">JPY (¥)</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    rows={2}
                    value={businessAddress}
                    onChange={e => setBusinessAddress(e.target.value)}
                    placeholder="123 Main St, City, State"
                  />
                </div>
              </div>

              <div className="form-section">
                <h3><User size={18} /> Client Details</h3>
                <div className="form-group">
                  <label>Client Name</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={e => setClientName(e.target.value)}
                    placeholder="Acme Corporation"
                  />
                </div>
                <div className="form-group">
                  <label>Client Email</label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={e => setClientEmail(e.target.value)}
                    placeholder="billing@acme.com"
                  />
                </div>
                <div className="form-group">
                  <label>Client Address</label>
                  <textarea
                    rows={2}
                    value={clientAddress}
                    onChange={e => setClientAddress(e.target.value)}
                    placeholder="456 Oak Ave, Suite 200, New York, NY"
                  />
                </div>
              </div>

              <div className="form-section">
                <h3><Calendar size={18} /> Invoice Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Invoice Number</label>
                    <input
                      type="text"
                      value={invoiceNumber}
                      onChange={e => setInvoiceNumber(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Tax Rate (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={taxRate}
                      onChange={e => setTaxRate(parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Issue Date</label>
                    <input
                      type="date"
                      value={issueDate}
                      onChange={e => setIssueDate(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Due Date</label>
                    <input
                      type="date"
                      value={dueDateStr}
                      onChange={e => setDueDateStr(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3><Hash size={18} /> Line Items</h3>
                <div className="line-items">
                  <div className="line-item-header">
                    <span>Description</span>
                    <span>Qty</span>
                    <span>Rate</span>
                    <span>Total</span>
                    <span></span>
                  </div>
                  {items.map(item => (
                    <div className="line-item" key={item.id}>
                      <input
                        type="text"
                        placeholder="Web design services"
                        value={item.description}
                        onChange={e => updateItem(item.id, 'description', e.target.value)}
                      />
                      <input
                        type="number"
                        min={0}
                        value={item.quantity}
                        onChange={e => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      />
                      <input
                        type="number"
                        min={0}
                        step={0.01}
                        value={item.rate}
                        onChange={e => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      />
                      <div className="total-col">
                        {formatCurrency(item.quantity * item.rate, currency)}
                      </div>
                      <button
                        className="remove-item-btn"
                        onClick={() => removeItem(item.id)}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <button className="add-item-btn" onClick={addItem}>
                    <Plus size={16} /> Add Line Item
                  </button>
                </div>
              </div>

              <div className="form-section">
                <h3><FileText size={18} /> Notes</h3>
                <div className="form-group">
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Payment terms, bank details, or thank-you message..."
                  />
                </div>
              </div>

              <div className="invoice-actions">
                <button className="btn btn-primary btn-lg" onClick={handlePrint} style={{ flex: 1 }}>
                  <Printer size={18} /> Print / Save PDF
                </button>
              </div>
            </div>

            {/* ===== PREVIEW ===== */}
            <div className="invoice-preview-wrapper">
              <div className="invoice-preview">
                <div className="invoice-header">
                  <div>
                    <div className="invoice-logo">
                      {businessName || 'Your Business'}
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '4px' }}>
                      {businessEmail}
                    </p>
                  </div>
                  <div className="invoice-title">
                    <h2>INVOICE</h2>
                    <div className="invoice-number">{invoiceNumber}</div>
                  </div>
                </div>

                <div className="invoice-details">
                  <div className="detail-group">
                    <h4>Bill To</h4>
                    <p>
                      <strong>{clientName || 'Client Name'}</strong><br />
                      {clientEmail && <>{clientEmail}<br /></>}
                      {clientAddress ? clientAddress.split('\n').map((line, i) => (
                        <span key={i}>{line}<br /></span>
                      )) : 'Client Address'}
                    </p>
                  </div>
                  <div className="detail-group" style={{ textAlign: 'right' }}>
                    <h4>From</h4>
                    <p>
                      <strong>{businessName || 'Your Business'}</strong><br />
                      {businessAddress ? businessAddress.split('\n').map((line, i) => (
                        <span key={i}>{line}<br /></span>
                      )) : 'Your Address'}
                    </p>
                    <div style={{ marginTop: '16px' }}>
                      <h4>Dates</h4>
                      <p>
                        Issued: {formatDate(new Date(issueDate))}<br />
                        Due: {formatDate(new Date(dueDateStr))}
                      </p>
                    </div>
                  </div>
                </div>

                <table className="invoice-table">
                  <thead>
                    <tr>
                      <th>Description</th>
                      <th>Qty</th>
                      <th>Rate</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(item => (
                      <tr key={item.id}>
                        <td>{item.description || '—'}</td>
                        <td>{item.quantity}</td>
                        <td>{formatCurrency(item.rate, currency)}</td>
                        <td>{formatCurrency(item.quantity * item.rate, currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="invoice-totals">
                  <div className="invoice-total-row">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal, currency)}</span>
                  </div>
                  {taxRate > 0 && (
                    <div className="invoice-total-row">
                      <span>Tax ({taxRate}%)</span>
                      <span>{formatCurrency(taxAmount, currency)}</span>
                    </div>
                  )}
                  <div className="invoice-total-row grand-total">
                    <span>Total Due</span>
                    <span>{formatCurrency(total, currency)}</span>
                  </div>
                </div>

                {notes && (
                  <div className="invoice-footer-note">
                    {notes}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
