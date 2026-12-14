import React, { useEffect, useState, useRef } from 'react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Front-end & Mobile',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    skills: [
      { name: 'React', level: 90 },
      { name: 'Flutter', level: 75 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'UI/UX Design', level: 80 }
    ]
  },
  {
    title: 'Back-end',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    skills: [
      { name: 'PHP', level: 85 },
      { name: 'Laravel', level: 80 },
      { name: 'MySQL', level: 90 },
      { name: 'API REST', level: 85 }
    ]
  },
  {
    title: 'Outils & Environnement',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
      </svg>
    ),
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Figma', level: 75 },
      { name: 'Postman', level: 80 },
      { name: 'VS Code', level: 95 }
    ]
  }
];

function Skills() {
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
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills__container">
        <div className={`skills__header ${isVisible ? 'skills__header--visible' : ''}`}>
          <h2 className="skills__title">Mes Compétences</h2>
          <div className="skills__title-line"></div>
          <p className="skills__subtitle">
            Une expertise technique polyvalente pour concevoir des expériences web complètes et performantes.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className={`skills__category ${isVisible ? 'skills__category--visible' : ''}`}
              style={{ animationDelay: `${0.2 * idx}s` }}
            >
              <div className="skills__category-header">
                <div className="skills__category-icon">
                  {category.icon}
                </div>
                <h3 className="skills__category-title">{category.title}</h3>
              </div>
              
              <div className="skills__list">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <div className="skill-item__info">
                      <span className="skill-item__name">{skill.name}</span>
                      <span className="skill-item__percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-item__bar-bg">
                      <div 
                        className="skill-item__bar-fill" 
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${0.4 + (sIdx * 0.1)}s` 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
