import React, { useEffect, useState, useRef } from 'react';
import './Contact.css';

const contactItems = [
  {
    title: 'TikTok',
    subtitle: 'Voir mes vidéos de projets',
    href: '#',
    external: true,
    iconClass: 'tiktok',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
      </svg>
    ),
  },
  {
    title: 'Instagram',
    subtitle: 'Découvrir mon portfolio',
    href: '#',
    external: true,
    iconClass: 'instagram',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    title: 'LinkedIn',
    subtitle: 'ihssane-chbirgui-7696b242b',
    href: 'https://www.linkedin.com/in/ihssane-chbirgui-7696b242b',
    external: true,
    iconClass: 'linkedin',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    title: 'GitHub',
    subtitle: 'github.com/chbirguiihssane-rgb',
    href: 'https://github.com/chbirguiihssane-rgb',
    external: true,
    iconClass: 'github',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    title: 'Email',
    subtitle: 'chbirguiihssane@gmail.com',
    href: 'mailto:chbirguiihssane@gmail.com',
    external: false,
    iconClass: 'email',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    title: 'Téléphone',
    subtitle: '071620091',
    href: 'tel:071620091',
    external: false,
    iconClass: 'phone',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
];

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
          {contactItems.map((item, idx) => (
            <a
              key={item.title}
              href={item.href}
              className="contact__card"
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
            >
              <div className={`contact__card-icon contact__card-icon--${item.iconClass}`}>
                {item.icon}
              </div>
              <div className="contact__card-content">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              <div className="contact__card-arrow">↗</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
