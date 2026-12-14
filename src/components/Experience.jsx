import React, { useEffect, useState, useRef } from 'react';
import './Experience.css';

const experiences = [
  {
    role: "Licence en Développement Digital – Web & Mobile (Formation Week-end)",
    company: "ISMAGI",
    date: "2026 - Présent",
    description: "Licence en Développement Digital Web et Mobile suivie les week-ends à ISMAGI, avec approfondissement du développement web et mobile (dont Flutter)."
  },
  {
    role: "Stage en Entreprise (1 mois)",
    company: "WINOSOFT",
    date: "2026",
    description: "Stage pratique d'un mois en développement digital au sein de l'entreprise WINOSOFT, réalisé durant l'année de formation à CMC."
  },
  {
    role: "Diplôme en Développement Digital – Option Full Stack",
    company: "CMC",
    date: "2024 - 2026",
    description: "Formation en Développement Digital, option Full Stack à CMC. Apprentissage approfondi des bases de données (MySQL) et du développement front-end et back-end (React, Laravel, PHP, JavaScript)."
  },
  {
    role: "Études Universitaires en Sciences (2 ans)",
    company: "Faculté des Sciences de Rabat",
    date: "2022 - 2024",
    description: "Deux années d'études supérieures à la Faculté des Sciences de Rabat."
  },
  {
    role: "Baccalauréat Sciences Physiques – Option Internationale",
    company: "Baccalauréat",
    date: "2022",
    description: "Obtention du Baccalauréat en Sciences Physiques, option internationale."
  }
];

function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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
    <section id="experience" className="experience" ref={sectionRef}>
      <div className="experience__container">
        <div className={`experience__header ${isVisible ? 'experience__header--visible' : ''}`}>
          <h2 className="experience__title">Mon Parcours</h2>
          <div className="experience__title-line"></div>
          <p className="experience__subtitle">
            Mon parcours académique et professionnel dans les sciences et le développement digital.
          </p>
        </div>

        <div className="experience__timeline">
          {experiences.map((exp, idx) => (
            <div 
              key={idx} 
              className={`timeline-item ${isVisible ? 'timeline-item--visible' : ''}`}
              style={{ animationDelay: `${0.2 * idx}s` }}
            >
              <div className="timeline-item__dot"></div>
              <div className="timeline-item__content">
                <div className="timeline-item__date">{exp.date}</div>
                <h3 className="timeline-item__role">{exp.role}</h3>
                <h4 className="timeline-item__company">{exp.company}</h4>
                <p className="timeline-item__desc">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
