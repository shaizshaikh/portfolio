'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const refs = useRef([])
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 100)
      }),
      { threshold: 0.1 }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const addRef = (el) => { if (el && !refs.current.includes(el)) refs.current.push(el) }

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        setError('Something went wrong. Please try emailing me directly.')
      }
    } catch {
      setError('Something went wrong. Please try emailing me directly.')
    }
    setLoading(false)
  }

  return (
    <section id="contact">
      <div className="section-wrap">
        <div className="section-label">05 — Connect</div>
        <h2 className="section-title">Get In <em>Touch</em></h2>
        <div className="contact-grid">

          <div className="contact-info fade-up" ref={addRef}>
            <p>
              I&apos;m actively looking for internships and junior DevOps roles where I can contribute,
              learn from a team, and grow into a strong cloud practitioner. If you&apos;re working on
              something interesting in infrastructure, CI/CD, or cloud — I&apos;d love to connect.
            </p>
            <div className="contact-links">
              <a className="contact-link" href="mailto:shaizalishaikh123@gmail.com">
                <div className="contact-link-icon">@</div>
                <div>
                  <div className="contact-link-label">Email</div>
                  <div className="contact-link-val">shaizalishaikh123@gmail.com</div>
                </div>
              </a>
              <a className="contact-link" href="tel:+918108129087">
                <div className="contact-link-icon">#</div>
                <div>
                  <div className="contact-link-label">Phone</div>
                  <div className="contact-link-val">+91 8108129087</div>
                </div>
              </a>
              {/* Replace # with your actual LinkedIn URL */}
              <a className="contact-link" href="#" target="_blank" rel="noopener noreferrer">
                <div className="contact-link-icon">in</div>
                <div>
                  <div className="contact-link-label">LinkedIn</div>
                  <div className="contact-link-val">Connect with me</div>
                </div>
              </a>
              {/* Replace # with your actual GitHub URL */}
              <a className="contact-link" href="#" target="_blank" rel="noopener noreferrer">
                <div className="contact-link-icon">gh</div>
                <div>
                  <div className="contact-link-label">GitHub</div>
                  <div className="contact-link-val">View my code</div>
                </div>
              </a>
            </div>
          </div>

          <div className="fade-up" ref={addRef}>
            {submitted ? (
              <div style={{ padding: '40px', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '2px solid var(--accent3)', fontFamily: 'var(--mono)', color: 'var(--accent3)' }}>
                + Message received! I&apos;ll get back to you soon.
              </div>
            ) : (
              <div className="contact-form">
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input className="form-input" type="text" placeholder="John Doe"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" type="email" placeholder="john@company.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input className="form-input" type="text" placeholder="Internship / Junior Role / Project"
                    value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Tell me about the opportunity or project..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                {error && (
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.78rem', color: '#ff5f57', padding: '10px 14px', border: '1px solid rgba(255,95,87,0.3)', background: 'rgba(255,95,87,0.05)' }}>
                    {error}
                  </div>
                )}
                <button className="btn-submit" onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
