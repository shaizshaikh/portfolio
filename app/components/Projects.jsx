'use client'
import { useEffect, useRef } from 'react'

const projects = [
  {
    num: 'Project 001',
    name: 'Prismex',
    subtitle: 'Team & Workforce Management Platform',
    desc: `A production-ready platform with a fully automated GitOps deployment pipeline.
GitHub Actions builds and pushes Docker images to Docker Hub on every commit, then
updates Kubernetes manifests using path-based change detection — ensuring no
unnecessary image builds are triggered. ArgoCD runs on the same cluster with
auto-sync enabled, watching the repo and automatically applying manifest changes
to deploy new versions with zero manual intervention. The platform is secured with
Keycloak OAuth 2.0 / OpenID Connect, full RBAC, JWT validation, real-time
WebSocket collaboration, and comprehensive audit logging.`,
    stack: ['GitHub Actions','ArgoCD','Docker Hub','Kubernetes','Docker','Nginx','Keycloak 23','JWT','RBAC','React 19','Node.js','MySQL 8.0','Socket.IO'],
    outcome: '+ GitOps pipeline · ArgoCD auto-sync · Path-based CI/CD · Zero manual deployments · Full RBAC',
    badges: [{ label: 'Personal Project', cls: 'prod' }, { label: 'v2.0.0', cls: 'azure' }],
  },
  {
    num: 'Project 002',
    name: 'Inventory',
    subtitle: 'Management Event Processor',
    desc: `A full-stack real-time inventory management system powered by Azure Event Hub for
high-throughput event processing. Automatically generates 100x100 thumbnails stored
in Azure Blob Storage and dynamically syncs product quantities in Azure Table Storage
based on cart activity.`,
    stack: ['Node.js','Azure Blob Storage','Azure Table Storage','Azure Event Hub'],
    outcome: '+ Scalable event-driven architecture on Azure',
    badges: [{ label: 'Azure', cls: 'azure' }],
  },
  {
    num: 'Project 003',
    name: 'Secure',
    subtitle: 'File Upload System',
    desc: `A secure web application for authenticated file uploads. Integrated Okta OIDC
with RBAC to restrict access to specific user groups, allowing authenticated users
to upload files directly to Azure Blob Storage. Containerized with Docker and
deployed on Azure App Service.`,
    stack: ['Next.js','Okta OIDC','RBAC','Azure Blob Storage','Docker','Azure App Service'],
    outcome: '+ Secure file upload with fine-grained access control',
    badges: [{ label: 'Azure', cls: 'azure' }],
  },
]

export default function Projects() {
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
    <section id="projects">
      <div className="section-wrap">
        <div className="section-label">03 — Work</div>
        <h2 className="section-title">Personal <em>Projects</em></h2>
        <div className="projects-list">
          {projects.map((p) => (
            <div className="project-card fade-up" key={p.num} ref={addRef}>
              <div className="project-body">
                <div className="project-num">{p.num}</div>
                <h3 className="project-name"><span>{p.name}</span> — {p.subtitle}</h3>
                <p className="project-desc" style={{ whiteSpace: 'pre-line' }}>{p.desc}</p>
                <div className="project-stack">
                  {p.stack.map(t => <span className="stack-tag" key={t}>{t}</span>)}
                </div>
                <div className="project-outcome">{p.outcome}</div>
              </div>
              <div className="project-badge">
                {p.badges.map(b => <span className={`badge ${b.cls}`} key={b.label}>{b.label}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
