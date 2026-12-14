import React, { useEffect, useState, useRef } from 'react';
import './Projects.css';

const projectsList = [
  {
    title: 'Nom du Projet 1',
    tags: ['Techno 1', 'Techno 2', 'Techno 3'],
    link: '#'
  },
  {
    title: 'Nom du Projet 2',
    tags: ['Techno 1', 'Techno 2', 'Techno 3'],
    link: '#'
  },
  {
    title: 'Nom du Projet 3',
    tags: ['Techno 1', 'Techno 2', 'Techno 3'],
    link: '#'
  },
  {
    title: 'Nom du Projet 4',
    tags: ['Techno 1', 'Techno 2', 'Techno 3'],
    link: '#'
  }
];

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Duplique la liste pour avoir 8 éléments dans le cercle 3D
  const carouselItems = [...projectsList, ...projectsList];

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
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="projects__header-wrapper">
        <div className={`projects__header ${isVisible ? 'projects__header--visible' : ''}`}>
          <h2 className="projects__title">Mes Projets</h2>
          <div className="projects__title-line"></div>
        </div>
      </div>

      <div className={`projects__carousel-container ${isVisible ? 'projects__carousel-container--visible' : ''}`}>
        <div className="projects__carousel">
          {carouselItems.map((project, idx) => {
            const angle = idx * 45; // 360 / 8 = 45 degrés par carte
            return (
              <a 
                href={project.link} 
                key={idx} 
                className="project-slide"
                target="_blank" 
                rel="noopener noreferrer"
                style={{ '--angle': `${angle}deg` }}
              >
                {/* Image Placeholder */}
                <div className="project-slide__img-placeholder"></div>

                {/* Default State (Rest) */}
                <div className="project-slide__info-default">
                  <h3 className="project-slide__title">{project.title}</h3>
                  <div className="project-slide__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>

                {/* Hover State Overlay */}
                <div className="project-slide__overlay">
                  <div className="project-slide__overlay-content">
                    <h3 className="project-slide__overlay-title">{project.title}</h3>
                    <div className="project-slide__tags">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="project-slide__tag">{tag}</span>
                      ))}
                    </div>
                    <span className="project-slide__btn">
                      Voir le projet 
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
