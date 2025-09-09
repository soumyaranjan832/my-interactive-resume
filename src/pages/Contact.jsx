import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="container">
      <h2 className="fade-in">Contact</h2>
      <div className="card slide-up" style={{display:'grid', gap:'1rem'}}>
        <p className="small">Feel free to reach out through email, WhatsApp, or my socials below.</p>

        <a className="btn" href="mailto:soumyaranjanb758@gmail.com">Email Me</a>
        <a className="btn" href="https://wa.me/918327787917?text=Hello%20Soumya" target="_blank" rel="noopener noreferrer">WhatsApp Me</a>

        <div style={{display:'flex', gap:'1rem', marginTop:'1rem'}}>
          <a className="btn" href="https://github.com/soumyaranjan832" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href="https://www.linkedin.com/in/soumyaranjan832" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  )
}