import React, { useEffect, useState, useRef } from 'react';
import './Experience.css';

const experiences = [
  {
    role: "Développeuse Full Stack",
    company: "Freelance",
    date: "2024 - Présent",
    description: "Création d'applications web sur-mesure pour divers clients. Conception d'interfaces utilisateur modernes et développement de back-ends robustes avec Laravel et PHP."
  },
  {
    role: "Stage Développeuse Web",
    company: "Agence Digitale",
    date: "2023",
    description: "Participation au développement de sites vitrines et e-commerce. Intégration maquettes Figma en HTML/CSS/JS et création de composants React."
  },
  {
    role: "Formation Développement Digital",
    company: "OFPPT",
    date: "2021 - 2023",
    description: "Spécialisation Full Stack. Apprentissage approfondi de l'algorithmique, des bases de données (MySQL), et des frameworks front-end et back-end."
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
          <h2 className="experience__title">Mon Expérience</h2>
          <div className="experience__title-line"></div>
          <p className="experience__subtitle">
            Mon parcours professionnel et ma formation dans le domaine du développement web.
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
