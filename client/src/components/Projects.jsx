// src/components/Projects.jsx
import { useState, useEffect } from 'react'
import axios from 'axios'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:5000/api/projects')
      .then(res => {
        setProjects(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.log('Error fetching projects:', err)
        setLoading(false)
      })
  }, [])

  return (
    <section style={styles.section} id="projects">
      <h2 style={styles.heading}>Projects</h2>

      {loading && <p style={styles.loading}>Loading projects...</p>}

      {!loading && projects.length === 0 && (
        <p style={styles.empty}>No projects yet — add some via Postman!</p>
      )}

      <div style={styles.grid}>
        {projects.map(project => (
          <div key={project._id} style={styles.card}>
            <h3 style={styles.title}>{project.title}</h3>
            <p style={styles.desc}>{project.description}</p>
            <div style={styles.techRow}>
              {project.tech.map(t => (
                <span key={t} style={styles.tech}>{t}</span>
              ))}
            </div>
            <div style={styles.links}>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" style={styles.link}>GitHub →</a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" style={styles.link}>Live →</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: { padding: '80px 20px', background: '#0f0f0f', color: '#fff', textAlign: 'center' },
  heading: { fontSize: '2rem', fontWeight: '600', marginBottom: '40px' },
  loading: { color: '#666' },
  empty: { color: '#666' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  card: {
    background: '#141414',
    border: '1px solid #222',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'left'
  },
  title: { fontSize: '1.2rem', fontWeight: '600', marginBottom: '10px' },
  desc: { color: '#a0a0a0', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '16px' },
  techRow: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' },
  tech: {
    padding: '4px 12px', background: '#1e1e2e',
    color: '#a78bfa', borderRadius: '12px', fontSize: '0.8rem'
  },
  links: { display: 'flex', gap: '16px' },
  link: { color: '#4f46e5', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }
}

export default Projects