import React, { useEffect, useState, useRef } from 'react';
import './Contact.css';

function Contact() {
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
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact__container">
        <div className={`contact__header ${isVisible ? 'contact__header--visible' : ''}`}>
          <h2 className="contact__title">Me Contacter</h2>
          <div className="contact__title-line"></div>
          <p className="contact__subtitle">
            Retrouvez-moi sur mes réseaux pour voir mes projets, ou contactez-moi directement.
          </p>
        </div>

        <div className={`contact__grid ${isVisible ? 'contact__grid--visible' : ''}`}>
          
          {/* TikTok */}
          <a href="#" className="contact__card" target="_blank" rel="noopener noreferrer" style={{ animationDelay: '0.1s' }}>
            <div className="contact__card-icon contact__card-icon--tiktok">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>TikTok</h3>
              <p>Voir mes vidéos de projets</p>
            </div>
            <div className="contact__card-arrow">↗</div>
          </a>

          {/* Instagram */}
          <a href="#" className="contact__card" target="_blank" rel="noopener noreferrer" style={{ animationDelay: '0.2s' }}>
            <div className="contact__card-icon contact__card-icon--instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Instagram</h3>
              <p>Découvrir mon portfolio</p>
            </div>
            <div className="contact__card-arrow">↗</div>
          </a>

          {/* Email */}
          <a href="mailto:chbirguiihssane@gmail.com" className="contact__card" style={{ animationDelay: '0.3s' }}>
            <div className="contact__card-icon contact__card-icon--email">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Email</h3>
              <p>chbirguiihssane@gmail.com</p>
            </div>
            <div className="contact__card-arrow">↗</div>
          </a>

          {/* Phone */}
          <a href="tel:071620091" className="contact__card" style={{ animationDelay: '0.4s' }}>
            <div className="contact__card-icon contact__card-icon--phone">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="contact__card-content">
              <h3>Téléphone</h3>
              <p>071620091</p>
            </div>
            <div className="contact__card-arrow">↗</div>
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;
