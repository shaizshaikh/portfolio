'use client'
import { useEffect, useRef } from 'react'

const items = [
  {
    icon: '[K]',
    title: 'Kubernetes Networking',
    desc: 'Going deeper into cluster networking — Services, Ingress controllers, DNS resolution, and network policies for pod-level security.',
  },
  {
    icon: '[T]',
    title: 'Infrastructure as Code — Terraform',
    desc: 'Learning to provision and manage cloud infrastructure declaratively. Exploring state management, modules, and cloud provider integrations.',
  },
  {
    icon: '[O]',
    title: 'Observability Fundamentals',
    desc: 'Studying the three pillars of observability — metrics, logs, and traces — using Prometheus, Grafana, and distributed tracing concepts.',
  },
  {
    icon: '[C]',
    title: 'Cloud Cost Optimization',
    desc: 'Understanding resource sizing, reserved instances, spot VMs, and cost monitoring tools — building the mindset of a cost-aware cloud practitioner.',
  },
]

export default function Learning() {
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
    <section id="learning">
      <div className="section-wrap">
        <div className="section-label">04 — Growth</div>
        <h2 className="section-title">Currently <em>Learning</em></h2>
        <div className="learning-grid">
          {items.map((item) => (
            <div className="learning-card fade-up" key={item.title} ref={addRef}>
              <div className="learning-icon">{item.icon}</div>
              <div>
                <div className="learning-title">{item.title}</div>
                <div className="learning-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
