import React from 'react'

export default function Skills() {
  const skills = [
    ['JavaScript / React', 90],
    ['Node.js / Express', 85],
    ['Python', 80],
    ['HTML / CSS', 90],
    ['Tailwind to Pure CSS', 95],
    ['Git & DevOps Basics', 75],
  ]

  const chips = ['REST', 'GraphQL', 'PostgreSQL', 'MongoDB', 'WebSockets', 'JWT', 'Docker']

  return (
    <section className="container">
      <h2 className="fade-in">Skills</h2>
      <div className="grid grid-3 slide-up">
        {skills.map(([name, pct], i) => (
          <div key={i} className="card">
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'.6rem'}}>
              <strong>{name}</strong><span className="small">{pct}%</span>
            </div>
            <div className="bar"><span style={{width: pct + '%'}} /></div>
          </div>
        ))}
      </div>
      <div style={{marginTop:'1.4rem'}} className="chips slide-up">
        {chips.map((c,i)=> <span key={i} className="chip">{c}</span>)}
      </div>
    </section>
  )
}
