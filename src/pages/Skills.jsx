import React, { useEffect, useRef, useState } from 'react'

const SKILLS = [
  { name: 'Python', level: 90 },
  { name: 'JavaScript', level: 88 },
  { name: 'HTML5', level: 92 },
  { name: 'CSS3', level: 90 },
  { name: 'React.js', level: 85 },
  { name: 'Node.js', level: 82 },
  { name: 'FastAPI', level: 78 },
  { name: 'REST API', level: 86 },
  { name: 'MongoDB', level: 80 },
  { name: 'SQL', level: 75 },
  { name: 'Git & GitHub', level: 88 },
  { name: 'Postman', level: 84 },
  { name: 'VS Code / Linux', level: 82 },
  { name: 'Figma / Canva', level: 70 },
  { name: 'Communication', level: 85 },
  { name: 'Teamwork', level: 88 },
  { name: 'Critical Thinking', level: 82 },
  { name: 'Time Management', level: 80 },
]

export default function Skills(){
  const containerRef = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setAnimate(true) })
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="container">
      <h2 className="fade-in">Skills</h2>
      <div ref={containerRef} className="grid grid-3 slide-up">
        {SKILLS.map((s, i) => (
          <div key={i} className="card" style={{display:'grid', gap:'.6rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
              <strong>{s.name}</strong>
              <span className="small">{animate ? s.level : 0}%</span>
            </div>
            <div className="bar">
              <span style={{ width: (animate ? s.level : 0) + '%', transition: 'width 1200ms ease' }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}