import avatar from '../avatar.jpg'

function Hero() {
  return (
    <section style={styles.section}>

      {/* background grid lines */}
      <div style={styles.grid} />

      {/* glowing blob behind photo */}
      <div style={styles.blob} />

      {/* photo */}
      <div style={styles.photoWrapper}>
        <div style={styles.photoRing}>
          <img src={avatar} alt="Ravi Kant" style={styles.photo} />
        </div>
        <div style={styles.statusDot} title="Open to opportunities" />
      </div>

      {/* text */}
      <div style={styles.textBlock}>
        <p style={styles.greeting}>Hey, I'm</p>
        <h1 style={styles.name}>Ravi Kant</h1>
        <div style={styles.titleRow}>
          <span style={styles.titleBadge}>Full Stack Developer</span>
          <span style={styles.dot}>·</span>
          <span style={styles.titleBadge}>Engineering Student</span>
        </div>
        <p style={styles.bio}>
          Building real-world apps with the MERN stack.<br />
          Based in Kanpur · Open to internships & collabs.
        </p>
      </div>

      {/* buttons */}
      <div style={styles.buttons}>
        <a href="#projects" style={styles.btnPrimary}>View Projects</a>
        <a
          href="https://github.com/YOUR_USERNAME"
          target="_blank"
          rel="noreferrer"
          style={styles.btnSecondary}
        >
          GitHub ↗
        </a>
        <a href="mailto:your@email.com" style={styles.btnSecondary}>
          Contact ↗
        </a>
      </div>

      {/* scroll hint */}
      <div style={styles.scrollHint}>
        <div style={styles.scrollLine} />
        <span style={styles.scrollText}>scroll</span>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0px rgba(99,102,241,0.4), 0 0 40px rgba(99,102,241,0.15); }
          50% { box-shadow: 0 0 0 8px rgba(99,102,241,0.1), 0 0 60px rgba(99,102,241,0.25); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.4); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hero-name { animation: fadeUp 0.7s ease both; }
        .hero-title { animation: fadeUp 0.7s 0.15s ease both; }
        .hero-bio { animation: fadeUp 0.7s 0.28s ease both; }
        .hero-btns { animation: fadeUp 0.7s 0.4s ease both; }

        .btn-primary:hover {
          background: #4338ca !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(99,102,241,0.4) !important;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.06) !important;
          border-color: rgba(255,255,255,0.3) !important;
          transform: translateY(-2px);
        }
        .btn-primary, .btn-secondary {
          transition: all 0.2s ease;
        }
      `}</style>
    </section>
  )
}

const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    background: '#080810',
    color: '#ffffff',
    padding: '60px 20px 80px',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'DM Sans', sans-serif",
  },

  // subtle grid background
  grid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
    `,
    backgroundSize: '48px 48px',
    pointerEvents: 'none',
  },

  // glow blob
  blob: {
    position: 'absolute',
    top: '10%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
    borderRadius: '50%',
  },

  // photo
  photoWrapper: {
    position: 'relative',
    marginBottom: '32px',
    animation: 'float 4s ease-in-out infinite',
    zIndex: 1,
  },
  photoRing: {
    width: '148px',
    height: '148px',
    borderRadius: '50%',
    padding: '3px',
    background: 'linear-gradient(135deg, #6366f1, #a78bfa, #6366f1)',
    animation: 'pulse-ring 3s ease-in-out infinite',
  },
  photo: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    objectPosition: 'center top',
    display: 'block',
    border: '3px solid #080810',
  },
  statusDot: {
    position: 'absolute',
    bottom: '8px',
    right: '8px',
    width: '16px',
    height: '16px',
    background: '#22c55e',
    borderRadius: '50%',
    border: '3px solid #080810',
    animation: 'blink 2s ease-in-out infinite',
  },

  // text
  textBlock: { zIndex: 1, marginBottom: '32px' },
  greeting: {
    fontSize: '1rem',
    color: '#6366f1',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    fontWeight: '500',
    marginBottom: '8px',
  },
  name: {
    fontFamily: "'Syne', sans-serif",
    fontSize: 'clamp(2.8rem, 8vw, 5rem)',
    fontWeight: '800',
    margin: '0 0 16px',
    letterSpacing: '-0.02em',
    lineHeight: 1,
    background: 'linear-gradient(135deg, #fff 40%, #a78bfa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  titleBadge: {
    fontSize: '0.85rem',
    color: '#a78bfa',
    background: 'rgba(99,102,241,0.1)',
    border: '1px solid rgba(99,102,241,0.25)',
    padding: '4px 14px',
    borderRadius: '20px',
    letterSpacing: '0.03em',
  },
  dot: { color: '#333', fontSize: '1.2rem' },
  bio: {
    fontSize: '1rem',
    color: '#9ca3af',
    lineHeight: '1.8',
    maxWidth: '420px',
    margin: '0 auto',
  },

  // buttons
  buttons: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    zIndex: 1,
    marginBottom: '60px',
  },
  btnPrimary: {
    padding: '13px 28px',
    background: '#6366f1',
    color: '#fff',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    boxShadow: '0 4px 16px rgba(99,102,241,0.3)',
    className: 'btn-primary',
  },
  btnSecondary: {
    padding: '13px 24px',
    background: 'rgba(255,255,255,0.04)',
    color: '#e5e7eb',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: '400',
    fontSize: '0.95rem',
    border: '1px solid rgba(255,255,255,0.12)',
  },

  // scroll hint
  scrollHint: {
    position: 'absolute',
    bottom: '28px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    zIndex: 1,
  },
  scrollLine: {
    width: '1.5px',
    height: '36px',
    background: 'linear-gradient(to bottom, #6366f1, transparent)',
    animation: 'scrollBounce 1.6s ease-in-out infinite',
    transformOrigin: 'top',
  },
  scrollText: {
    fontSize: '0.65rem',
    color: '#4b5563',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
  },
}

export default Hero