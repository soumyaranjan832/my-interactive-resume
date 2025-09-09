import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="container home">
      <div className="intro fade-in">
        <h1 style={{ color: '#2c3e50' }}>Your Professional Name</h1>
        <p>Welcome to my interactive resume. Explore my projects and skills below.</p>
        <div style={{ margin: '1.5rem 0' }}>
          <button className="btn" onClick={() => navigate('/projects')}>Projects</button>
          <button className="btn" style={{ marginLeft: '1rem' }} onClick={() => navigate('/contact')}>Contact</button>
        </div>
        <div className="photo-placeholder" style={{ width: '150px', height: '150px', borderRadius: '50%', background: '#ddd', margin: '1rem auto' }}>
          <p style={{ textAlign: 'center', lineHeight: '150px' }}>Your Photo</p>
        </div>
      </div>
    </section>
  );
}
