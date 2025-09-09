import React from 'react'

export default function Education() {
  const items = [
    { title: 'Master of Computer Applications (MCA)', meta: 'GITA Autonomous College • 2023–2025 • SGPA: 9.0', detail: 'Postgraduate degree focused on advanced computing, AI, ML, software engineering and cloud.' },
    { title: 'Bachelor of Science (Botany)', meta: 'Utkal University • 2019–2022 • 80.10%', detail: 'Strong foundation in science with additional focus on technology and computing.' },
    { title: 'Higher Secondary (CHSE, Odisha)', meta: '2017–2019 • 55.83%', detail: 'Completed senior secondary education with Biology stream.' },
    { title: 'Matriculation (BSE, Odisha)', meta: '2017 • 68.83%', detail: 'Completed secondary education.' },
  ]

  return (
    <section className="container">
      <h2 className="fade-in">Education</h2>
      <div className="timeline slide-up">
        {items.map((it, idx) => (
          <div key={idx} className="ti card">
            <h3 style={{marginBottom:'.25rem'}}>{it.title}</h3>
            <p className="small" style={{marginBottom:'.5rem'}}>{it.meta}</p>
            <p className="small">{it.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}