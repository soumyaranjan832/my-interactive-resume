import React from 'react'
export default function NotFound(){
  return (
    <section className="container">
      <div className="card center" style={{minHeight:'180px', flexDirection:'column', gap:'.6rem'}}>
        <h2>404</h2>
        <p className="small">Page not found.</p>
      </div>
    </section>
  )
}