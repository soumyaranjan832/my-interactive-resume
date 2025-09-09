import React from 'react'

export default function Projects() {
  const projects = [
    { title: 'AI-Powered Online Exam System', desc: 'Web platform with MCQ exams, AI monitoring and analytics.', link: 'https://github.com/soumyaranjan832/online-GK-exam' },
    { title: 'AI-Based Ticketing System', desc: 'Smart ticket distribution and assignment using AI.', link: 'https://github.com/soumyaranjan832/ticket_dist' },
    { title: 'AI Resume Screening Tool', desc: 'Automated resume parsing and ranking using NLP.', link: 'https://github.com/soumyaranjan832/resume_screening_system' }
  ]

  return (
    <section id="projects" className="container">
      <h2 className="fade-in">Projects</h2>
      <div className="grid grid-3 slide-up">
        {projects.map((p, i) => (
          <div key={i} className="card">
            <h3 style={{marginBottom:'.4rem'}}>{p.title}</h3>
            <p className="small" style={{marginBottom:'1rem'}}>{p.desc}</p>
            <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  )
}