import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  useEffect(() => {
    const onMove = (e) => {
      const letters = document.getElementsByClassName('letter')
      const W = window.innerWidth, H = window.innerHeight
      const x = e.clientX, y = e.clientY
      Array.from(letters).forEach((el, i) => {
        const r = Math.round(((x / W) * 255) + (i * 20) % 255)
        const g = Math.round(((y / H) * 255) + (i * 30) % 255)
        const b = Math.round((((x + y) / (W + H)) * 255) + (i * 40) % 255)
        el.style.color = '#000'
        el.style.textShadow = `0 0 3px rgb(${r}, ${g}, ${b}), 0 0 8px rgb(${r}, ${g}, ${b})`
      })
    }
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  const name = 'SOUMYA RANJAN BINDHANI'

  return (
    <section className="container hero">
      <div className="center" style={{ flexDirection: 'column', gap: '1rem' }}>
        <h1 id="title" className="fade-in">
          {name.split('').map((c, i) => (
            <span key={i} className="letter">{c === ' ' ? '\u00A0' : c}</span>
          ))}
        </h1>
        <p className="subtitle slide-up">MY-Interactive Resume</p>

        <div style={{ display: 'flex', gap: '.8rem' }} className="slide-up">
          <Link to="/projects" className="btn">
            View Projects
          </Link>
          <Link 
            to="/contact" 
            className="btn" 
            style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }}
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  )
}
