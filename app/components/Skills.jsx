'use client'
import { useEffect, useRef } from 'react'

export default function Skills() {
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
    <section id="skills">
      <div className="section-wrap">
        <div className="section-label">02 — Expertise</div>
        <h2 className="section-title">Technical <em>Skills</em></h2>
        <div className="skills-grid">

          <div className="skill-category fade-up" ref={addRef}>
            <div className="skill-cat-name">Cloud Platforms</div>
            <div className="skill-cloud-group">
              <div className="skill-cloud-label">Microsoft Azure</div>
              <div className="skill-tags">
                {['Virtual Machines','Blob Storage','Table Storage','Event Hub','Service Bus','AKS','ACR','App Service'].map(t => (
                  <span className="skill-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="skill-cloud-group">
              <div className="skill-cloud-label">Google Cloud</div>
              <div className="skill-tags">
                <span className="skill-tag">Compute Engine</span>
              </div>
            </div>
          </div>

          <div className="skill-category fade-up" ref={addRef}>
            <div className="skill-cat-name">DevOps & Infrastructure</div>
            <div className="skill-tags" style={{ marginTop: '14px' }}>
              {['Docker','Kubernetes','ArgoCD','GitHub Actions','CI/CD Pipelines','Jenkins','Nginx','Linux'].map(t => (
                <span className="skill-tag purple" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className="skill-category fade-up" ref={addRef}>
            <div className="skill-cat-name">Auth & Security</div>
            <div className="skill-tags" style={{ marginTop: '14px' }}>
              {['Keycloak','Okta OIDC','JWT','OAuth 2.0','RBAC','OpenID Connect'].map(t => (
                <span className="skill-tag green" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className="skill-category fade-up" ref={addRef}>
            <div className="skill-cat-name">Languages & Frameworks</div>
            <div className="skill-tags" style={{ marginTop: '14px' }}>
              {['JavaScript','Node.js','Next.js','Core Java','Express.js'].map(t => (
                <span className="skill-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
