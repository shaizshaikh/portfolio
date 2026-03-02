'use client'
import { useEffect, useRef, useState } from 'react'

const phrases = [
  'Cloud Infrastructure Enthusiast',
  'Self-Taught DevOps Learner',
  'GitOps & CI/CD Builder',
  'Kubernetes Explorer',
]

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const ringX = useRef(0)
  const ringY = useRef(0)

  // Typing effect
  useEffect(() => {
    let pi = 0, ci = 0, deleting = false
    let timeout

    function type() {
      const current = phrases[pi]
      if (!deleting) {
        setTypedText(current.slice(0, ci + 1))
        ci++
        if (ci === current.length) {
          deleting = true
          timeout = setTimeout(type, 2000)
          return
        }
      } else {
        setTypedText(current.slice(0, ci - 1))
        ci--
        if (ci === 0) {
          deleting = false
          pi = (pi + 1) % phrases.length
        }
      }
      timeout = setTimeout(type, deleting ? 40 : 80)
    }
    type()
    return () => clearTimeout(timeout)
  }, [])

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current
    const ring = ringRef.current

    const onMouseMove = (e) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY
      if (cursor) {
        cursor.style.left = e.clientX + 'px'
        cursor.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', onMouseMove)

    let raf
    function animateRing() {
      ringX.current += (mouseX.current - ringX.current) * 0.12
      ringY.current += (mouseY.current - ringY.current) * 0.12
      if (ring) {
        ring.style.left = ringX.current + 'px'
        ring.style.top = ringY.current + 'px'
      }
      raf = requestAnimationFrame(animateRing)
    }
    animateRing()

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />

      <section id="hero">
        <div className="hero-glow" />
        <div className="hero-glow2" />
        <div className="hero-content">
          <div className="hero-tag">Open to Internships &amp; Junior Roles</div>
          <h1 className="hero-name">
            <span className="first">Shaiz Ali</span><br />
            <span className="last">Shaikh</span>
          </h1>
          <div className="hero-title">
            <span>{typedText}</span>
            <span className="typing-cursor" />
          </div>
          <p className="hero-desc">
            Self-taught cloud learner building real-world infrastructure projects across{' '}
            <strong>Azure and Google Cloud</strong>. I focus on understanding how modern systems
            are deployed, secured, and automated — from containers to CI/CD pipelines
            and Kubernetes environments.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Get In Touch</a>
          </div>
        </div>

        <div className="hero-terminal">
          <div className="terminal-bar">
            <div className="dot r" /><div className="dot y" /><div className="dot g" />
            <span className="terminal-title">shaiz@cloud:~$</span>
          </div>
          <div className="terminal-body">
            <div className="t-line"><span className="t-prompt">$ </span><span className="t-cmd">whoami</span></div>
            <div className="t-line t-out"><span className="t-acc">Cloud Infrastructure Enthusiast</span></div>
            <br />
            <div className="t-line"><span className="t-prompt">$ </span><span className="t-cmd">cat focus.txt</span></div>
            <div className="t-line t-out"><span className="t-acc">Azure</span> · AKS · Blob · Event Hub</div>
            <div className="t-line t-out"><span className="t-acc2">Docker</span> · Kubernetes · ArgoCD</div>
            <div className="t-line t-out"><span className="t-acc2">GitHub Actions</span> · GitOps · Nginx</div>
            <div className="t-line t-out"><span className="t-green">Keycloak</span> · Okta · JWT · RBAC</div>
            <div className="t-line t-out">Node.js · Next.js · GCP</div>
            <br />
            <div className="t-line"><span className="t-prompt">$ </span><span className="t-cmd">cat status.txt</span></div>
            <div className="t-line t-out"><span className="t-green">+</span> Seeking internship / junior role</div>
            <div className="t-line t-out"><span className="t-green">+</span> 3 independent projects built</div>
            <div className="t-line t-out"><span className="t-green">+</span> Self-taught, building in public</div>
            <br />
            <div className="t-line"><span className="t-prompt">$ </span><span className="t-cmd">_</span></div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          SCROLL TO EXPLORE
        </div>
      </section>
    </>
  )
}
