// src/components/About.jsx

const skills = ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'C++', 'Git','Python', 'Machine Learning']

function About() {
  return (
    <section style={styles.section} id="about">
      <h2 style={styles.heading}>About Me</h2>
      <p style={styles.bio}>
        Engineering student from Kanpur, passionate about building full-stack
        web apps and creating ML models. Currently learning MERN stack and exploring ML.
      </p>
      <div style={styles.skillsGrid}>
        {skills.map(skill => (
          <span key={skill} style={styles.skillBadge}>{skill}</span>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '80px 20px',
    background: '#141414',
    color: '#fff',
    textAlign: 'center'
  },
  heading: { fontSize: '2rem', fontWeight: '600', marginBottom: '20px' },
  bio: { maxWidth: '600px', margin: '0 auto 40px', color: '#a0a0a0', lineHeight: '1.8' },
  skillsGrid: { display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' },
  skillBadge: {
    padding: '8px 18px', background: '#1e1e2e', color: '#a78bfa',
    borderRadius: '20px', fontSize: '0.9rem', border: '1px solid #2d2d3d'
  }
}
export default About