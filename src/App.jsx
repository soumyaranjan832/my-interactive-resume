import React from 'react'
import { Link } from 'react-router-dom'
import AnimatedRoutes from './components/AnimatedRoutes'

export default function App(){
  return (
    <div style={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand">
            <span>SRB</span>
            <span> Resume</span>
          </Link>
          <nav className="nav-links">
            <Link className="nav-item" to="/">Home</Link>
            <Link className="nav-item" to="/projects">Projects</Link>
            <Link className="nav-item" to="/education">Education</Link>
            <Link className="nav-item" to="/skills">Skills</Link>
            <Link className="nav-item" to="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      <main style={{flex:1}}>
        <AnimatedRoutes />
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Soumya Ranjan Bindhani • Built with React
      </footer>
    </div>
  )
}