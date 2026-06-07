'use client'
import { useState } from 'react'

interface BookingData {
  service: string
  bikeType: string
  bikeBrand: string
  bikeYear: string
  issue: string
  issueDetail: string
  date: string
  time: string
  name: string
  email: string
  phone: string
}

const SERVICES = [
  { id: 'tuneup', name: 'Tune-Up', desc: 'Full service & safety check', price: 'From $65' },
  { id: 'repair', name: 'General Repair', desc: 'Diagnosis & fix any issue', price: 'From $45 + parts' },
]

const BIKE_TYPES = ['Road', 'Mountain', 'Gravel', 'City / Commuter', 'BMX', 'Electric', 'Other']
const ISSUES = ['Flat tyre', 'Brakes not working', 'Gears slipping', 'Chain issue', 'Bent wheel', 'Full tune-up', 'Something else']
const TIMES = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']
const STEPS = ['Service', 'Bike', 'Issue', 'Date & Time', 'Confirm']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const empty: BookingData = { service: '', bikeType: '', bikeBrand: '', bikeYear: '', issue: '', issueDetail: '', date: '', time: '', name: '', email: '', phone: '' }

export default function BookingPage({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<BookingData>(empty)
  const [submitted, setSubmitted] = useState(false)

  const reset = () => { setStep(0); setData(empty); setSubmitted(false) }
  const handleClose = () => { onClose(); setTimeout(reset, 900) }

  const set = (k: keyof BookingData, v: string) => setData(d => ({ ...d, [k]: v }))

  const Progress = () => (
    <div className="bk-progress">
      {STEPS.map((s, i) => (
        <>
          {i > 0 && <div key={`l${i}`} className={`prog-line${i <= step ? ' done' : ''}`} />}
          <div key={`s${i}`} className="prog-step">
            <div className={`prog-dot${i < step ? ' done' : i === step ? ' active' : ''}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <div className={`prog-label${i === step ? ' active' : ''}`}>{s}</div>
          </div>
        </>
      ))}
    </div>
  )

  const NavRow = ({ showBack, nextLabel, disabled, onNext }: { showBack: boolean; nextLabel: string; disabled?: boolean; onNext: () => void }) => (
    <div className="bk-nav">
      {showBack ? <button className="btn-back" onClick={() => setStep(s => s - 1)}>← Back</button> : <span />}
      <button className="btn-next" disabled={disabled} onClick={onNext}>{nextLabel}</button>
    </div>
  )

  const today = new Date()
  const startDow = today.getDay()

  const submit = () => {
    if (!data.name || !data.email) return alert('Please fill in your name and email.')
    // POST to /api/bookings — wire to n8n webhook
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).catch(() => {}) // silent fail in demo
    setSubmitted(true)
    setStep(5)
  }

  const svc = SERVICES.find(s => s.id === data.service)

  return (
    <div className={`booking-page${open ? ' open' : ''}`}>
      <div className="bk-header">
        <span className="bk-logo">Spokesman Cycles</span>
        <button className="bk-close" onClick={handleClose}>✕ Back to site</button>
      </div>
      <div className="bk-body">
        {!submitted && <Progress />}
        <div className="bk-card">
          {/* STEP 0: Service */}
          {step === 0 && (
            <>
              <div className="bk-step-title">Choose a service</div>
              <div className="bk-step-sub">What brings you in today?</div>
              <div className="svc-cards">
                {SERVICES.map(s => (
                  <div key={s.id} className={`svc-card${data.service === s.id ? ' selected' : ''}`} onClick={() => set('service', s.id)}>
                    <div className="svc-card-name">{s.name}</div>
                    <div className="svc-card-desc">{s.desc}</div>
                    <div className="svc-card-price">{s.price}</div>
                  </div>
                ))}
              </div>
              <NavRow showBack={false} nextLabel="Next →" disabled={!data.service} onNext={() => setStep(1)} />
            </>
          )}

          {/* STEP 1: Bike */}
          {step === 1 && (
            <>
              <div className="bk-step-title">About your bike</div>
              <div className="bk-step-sub">Help us prep before you arrive.</div>
              <div className="form-field">
                <label className="form-label">Bike type</label>
                <select className="form-input" value={data.bikeType} onChange={e => set('bikeType', e.target.value)}>
                  <option value="">Select type…</option>
                  {BIKE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label">Brand (optional)</label>
                  <input className="form-input" placeholder="e.g. Trek" value={data.bikeBrand} onChange={e => set('bikeBrand', e.target.value)} />
                </div>
                <div className="form-field">
                  <label className="form-label">Year (optional)</label>
                  <input className="form-input" placeholder="e.g. 2019" value={data.bikeYear} onChange={e => set('bikeYear', e.target.value)} />
                </div>
              </div>
              <NavRow showBack nextLabel="Next →" disabled={!data.bikeType} onNext={() => setStep(2)} />
            </>
          )}

          {/* STEP 2: Issue */}
          {step === 2 && (
            <>
              <div className="bk-step-title">Describe the issue</div>
              <div className="bk-step-sub">The more detail, the faster we can help.</div>
              <div className="form-field">
                <label className="form-label">Main issue</label>
                <select className="form-input" value={data.issue} onChange={e => set('issue', e.target.value)}>
                  <option value="">Select…</option>
                  {ISSUES.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">More detail (optional)</label>
                <textarea className="form-input form-textarea" placeholder="Anything else we should know?" value={data.issueDetail} onChange={e => set('issueDetail', e.target.value)} />
              </div>
              <NavRow showBack nextLabel="Next →" disabled={!data.issue} onNext={() => setStep(3)} />
            </>
          )}

          {/* STEP 3: Date & Time */}
          {step === 3 && (
            <>
              <div className="bk-step-title">Pick a date &amp; time</div>
              <div className="bk-step-sub">We&apos;re open Tue – Sat, 9am – 5pm.</div>
              <div className="form-field">
                <label className="form-label">Date — {today.toLocaleString('default', { month: 'long', year: 'numeric' })}</label>
                <div className="date-grid">
                  {DAYS.map(d => <div key={d} className="date-btn day-label">{d}</div>)}
                  {Array.from({ length: startDow }, (_, i) => <div key={`e${i}`} className="date-btn" style={{ cursor: 'default', opacity: 0 }} />)}
                  {Array.from({ length: 21 }, (_, i) => {
                    const d = new Date(today); d.setDate(today.getDate() + i)
                    const isSun = d.getDay() === 0
                    const ds = d.toDateString()
                    return <button key={ds} className={`date-btn${data.date === ds ? ' selected' : ''}`} disabled={isSun} onClick={() => set('date', ds)}>{d.getDate()}</button>
                  })}
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Time</label>
                <div className="time-grid">
                  {TIMES.map(t => <button key={t} className={`time-btn${data.time === t ? ' selected' : ''}`} onClick={() => set('time', t)}>{t}</button>)}
                </div>
              </div>
              <NavRow showBack nextLabel="Next →" disabled={!data.date || !data.time} onNext={() => setStep(4)} />
            </>
          )}

          {/* STEP 4: Contact + confirm */}
          {step === 4 && (
            <>
              <div className="bk-step-title">Your details</div>
              <div className="bk-step-sub">We&apos;ll send a confirmation to your email.</div>
              <div className="form-field">
                <label className="form-label">Full name</label>
                <input className="form-input" placeholder="Jane Smith" value={data.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="form-field">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="jane@example.com" value={data.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="form-field">
                <label className="form-label">Phone (optional)</label>
                <input className="form-input" type="tel" placeholder="+1 (555) 000-0000" value={data.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div style={{ borderTop: '1px solid #e8e4dc', marginTop: '1.5rem', paddingTop: '1.5rem' }}>
                <div className="confirm-row"><span className="confirm-lbl">Service</span><span className="confirm-val">{svc?.name}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Bike</span><span className="confirm-val">{data.bikeType}{data.bikeBrand ? ` · ${data.bikeBrand}` : ''}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Date</span><span className="confirm-val">{data.date}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Time</span><span className="confirm-val">{data.time}</span></div>
              </div>
              <NavRow showBack nextLabel="Confirm Booking" onNext={submit} />
            </>
          )}

          {/* SUCCESS */}
          {submitted && (
            <div style={{ textAlign: 'center', padding: '1rem 0 2rem' }}>
              <div className="success-check">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="bk-step-title">You&apos;re booked in.</div>
              <p style={{ fontSize: '0.9rem', color: '#6b7280', lineHeight: 1.7, margin: '0.5rem 0 2rem' }}>
                We&apos;ll send a confirmation to <strong>{data.email}</strong>. See you {data.date} at {data.time}.
              </p>
              <div style={{ textAlign: 'left', borderTop: '1px solid #e8e4dc', paddingTop: '1.5rem' }}>
                <div className="confirm-row"><span className="confirm-lbl">Service</span><span className="confirm-val">{svc?.name}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Bike</span><span className="confirm-val">{data.bikeType}{data.bikeBrand ? ` · ${data.bikeBrand}` : ''}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Issue</span><span className="confirm-val">{data.issue}</span></div>
                <div className="confirm-row"><span className="confirm-lbl">Date &amp; Time</span><span className="confirm-val">{data.date} · {data.time}</span></div>
              </div>
              <div className="n8n-note">
                <strong>n8n webhook endpoint</strong>
                This form posts to <code>/api/bookings</code>. Wire that route to an n8n webhook to push bookings into any existing system — email, calendar, spreadsheet, or their shop software. Full JSON payload included.
              </div>
              <button className="btn-p" style={{ marginTop: '1.5rem', width: '100%' }} onClick={handleClose}>Back to site</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
