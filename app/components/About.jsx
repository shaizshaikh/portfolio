'use client'
import { useEffect, useRef } from 'react'

export default function About() {
  const refs = useRef([])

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

  return (
    <section id="about">
      <div className="section-wrap">
        <div className="section-label">01 — Profile</div>
        <h2 className="section-title">About <em>Me</em></h2>
        <div className="about-grid">

          <div className="about-text fade-up" ref={addRef}>
            <p>
              I&apos;m a cloud enthusiast actively building and experimenting with real infrastructure
              projects to deepen my understanding of modern DevOps practices.
            </p>
            <p>
              All of my work so far has been <strong>self-driven</strong> — designed, deployed, and
              maintained independently. Through hands-on labs and full-stack projects, I&apos;ve explored
              containerization, CI/CD automation, Kubernetes deployments, authentication systems,
              and event-driven architectures.
            </p>
            <p>
              I don&apos;t come from a traditional engineering background. My journey into cloud and DevOps
              has been <strong>practical and curiosity-driven</strong> — learning by building, breaking,
              and rebuilding systems from scratch.
            </p>
            <p>
              Currently focused on strengthening my <strong>Kubernetes fundamentals</strong> and
              expanding my multi-cloud knowledge.
            </p>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-num">3+</div>
                <div className="stat-label">Independent Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">10+</div>
                <div className="stat-label">Cloud Services Explored</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">2yr</div>
                <div className="stat-label">Self-Learning & Training</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">GitOps</div>
                <div className="stat-label">CI/CD Workflows Built</div>
              </div>
            </div>
          </div>

          <div className="about-info fade-up" ref={addRef}>
            {[
              { label: 'Name', val: 'Shaiz Ali Shaikh' },
              { label: 'Location', val: 'Mumbai, Maharashtra, India' },
              { label: 'Email', val: 'shaizalishaikh123@gmail.com' },
              { label: 'Phone', val: '+91 8108129087' },
              { label: 'Education', val: 'BA History — Wilson College, Mumbai University (2023)' },
              { label: 'Training', val: 'Pune Blind Men\'s Association — Python, JS, Java, Azure (2023–2025)' },
              { label: 'Currently', val: 'Deepening knowledge in Kubernetes & multi-cloud' },
            ].map(({ label, val }) => (
              <div className="info-row" key={label}>
                <div className="info-label">{label}</div>
                <div className="info-val">{val}</div>
              </div>
            ))}
            <div className="info-row">
              <div className="info-label">Target</div>
              <div className="info-val" style={{ color: 'var(--accent3)' }}>+ Internship or Junior DevOps Role</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
