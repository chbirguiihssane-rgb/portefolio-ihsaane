import React, { useEffect, useState, useRef } from 'react';
import './About.css';
import aboutImage from '../assets/about.png';

const infoCards = [
  {
    title: 'Formation',
    desc: 'Licence Web & Mobile – Formation Week-end (ISMAGI) • Diplôme Full Stack (CMC)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      </svg>
    )
  },
  {
    title: 'Spécialité',
    desc: 'Développement Web & Mobile (Front-end & Back-end)',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    )
  },
  {
    title: 'Technologies principales',
    desc: 'React • Flutter • Laravel • PHP • MySQL',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    )
  },
  {
    title: 'Objectif',
    desc: 'Créer des applications web modernes et performantes',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    )
  }
];

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about__container">
        <div className={`about__visual ${isVisible ? 'about__visual--visible' : ''}`}>
          <div className="about__img-wrapper">
            <img src={aboutImage} alt="Illustration Espace de Travail" className="about__img" />
            <div className="about__img-backdrop"></div>
            <div className="about__img-glass"></div>
          </div>
        </div>

        <div className={`about__content ${isVisible ? 'about__content--visible' : ''}`}>
          <h2 className="about__title">À propos de moi</h2>
          <div className="about__title-line"></div>
          
          <p className="about__text">
            Je suis une développeuse Full Stack passionnée par le développement web et mobile et la création de solutions digitales modernes. Après un Baccalauréat Sciences Physiques Internationale (2022) et deux années à la Faculté des Sciences de Rabat, j'ai obtenu mon diplôme en Développement Digital, option Full Stack à CMC, complété par un stage d'un mois chez WINOSOFT. Aujourd'hui, je poursuis une Licence en Développement Digital Web et Mobile les week-ends à ISMAGI. Je travaille principalement avec des technologies telles que React, Flutter, Laravel, PHP, JavaScript et MySQL pour concevoir des applications modernes, fonctionnelles et adaptées aux besoins des utilisateurs.
          </p>

          <div className="about__cards">
            {infoCards.map((card, index) => (
              <div 
                key={index} 
                className="about__card"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="about__card-icon">
                  {card.icon}
                </div>
                <div className="about__card-info">
                  <h3 className="about__card-title">{card.title}</h3>
                  <p className="about__card-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
