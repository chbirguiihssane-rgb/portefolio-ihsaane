import { useState, useEffect } from 'react'
import heroImage from '../assets/ihssane.jpg'
import qrTiktok from '../assets/qr-tiktok.png'
import qrInstagram from '../assets/qr-instagram.png'
import './Hero.css'

const roles = [
  'Développeuse Web',
  'Designer Créative',
  'Passionnée du Digital',
]

function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero" id="accueil">
      {/* Background decorations */}
      <div className="hero__bg-shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
        <div className="hero__dot-grid"></div>
      </div>

      <div className="hero__container">
        {/* Left: Text Content */}
        <div className={`hero__content ${isVisible ? 'hero__content--visible' : ''}`}>
          <div className="hero__greeting">
            <span className="hero__greeting-line"></span>
            <span className="hero__greeting-text">Bonjour, je suis</span>
          </div>

          <h1 className="hero__name">
            <span className="hero__name-first">Ihssane</span>
            <span className="hero__name-last">Chbirgui</span>
          </h1>

          <div className="hero__role-wrapper">
            <span className="hero__role-label">{'< '}</span>
            <span className="hero__role" key={currentRole}>
              {roles[currentRole]}
            </span>
            <span className="hero__role-label">{' />'}</span>
          </div>

          <p className="hero__description">
            Passionnée par la création d'expériences numériques uniques et élégantes. 
            Je transforme vos idées en réalité digitale avec créativité et précision.
          </p>

          <div className="hero__cta">
            <a href="#projets" className="hero__btn hero__btn--primary">
              <span>Voir mes projets</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="hero__btn hero__btn--secondary">
              <span>Me contacter</span>
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">1 mois</span>
              <span className="hero__stat-label">Expérience en entreprise</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">5</span>
              <span className="hero__stat-label">Projets réalisés</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">100%</span>
              <span className="hero__stat-label">Passion</span>
            </div>
          </div>
        </div>

        {/* Right: Snow-shaped image frame */}
        <div className={`hero__visual ${isVisible ? 'hero__visual--visible' : ''}`}>
          {/* Main snow/blob shaped photo */}
          <div className="hero__blob-wrapper">
            <div className="hero__blob-bg"></div>
            <div className="hero__blob">
              <div className="hero__blob-image">
                <img src={heroImage} alt="Ihssane Chbirgui" />
              </div>
            </div>
            {/* Floating snow particles */}
            <div className="hero__snow hero__snow--1"></div>
            <div className="hero__snow hero__snow--2"></div>
            <div className="hero__snow hero__snow--3"></div>
            <div className="hero__snow hero__snow--4"></div>
            <div className="hero__snow hero__snow--5"></div>
          </div>



          <div className="hero__image-dots"></div>

          {/* Social Floating Cards (Sun Design) */}
          <a href="https://www.tiktok.com/@chbihssane" target="_blank" rel="noopener noreferrer" className="hero__sun-card hero__sun-card--tiktok">
            <div className="hero__sun-rays"></div>
            <div className="hero__sun-core">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.24-2.37.59-4.8 2.27-6.5 1.58-1.58 3.86-2.5 6.13-2.37v4.02c-1.44-.08-2.91.43-3.92 1.49-.9.93-1.33 2.29-1.12 3.58.26 1.41 1.48 2.65 2.87 2.98 1.34.33 2.85-.01 3.84-1.02.69-.73 1.05-1.74 1.05-2.75V.02h-.19z"/>
              </svg>
            </div>
          </a>

          <a href="https://www.instagram.com/chbihssane" target="_blank" rel="noopener noreferrer" className="hero__sun-card hero__sun-card--instagram">
            <div className="hero__sun-rays"></div>
            <div className="hero__sun-core">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </div>
          </a>

          {/* LinkedIn Sun Card */}
          <a href="https://www.linkedin.com/in/ihssane-chbirgui-7696b242b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="hero__sun-card">
            <div className="hero__sun-rays"></div>
            <div className="hero__sun-core">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </div>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line"></div>
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  )
}

export default Hero
