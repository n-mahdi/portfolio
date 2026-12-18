'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaPlus, FaMinus } from 'react-icons/fa';
import SectionHeader from '@/components/SectionHeader';
import styles from './Services.module.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'Business Analysis',
    description: 'Transform complex business requirements into actionable insights. I analyze workflows, identify bottlenecks, and recommend data-driven solutions that align with strategic objectives.',
    image: '/images/projects/CommuteSmart_Project.png',
  },
  {
    id: 2,
    title: 'Product Engineering',
    description: 'End-to-end product development from concept to launch. I bridge the gap between technical teams and business stakeholders, ensuring products meet user needs while maintaining technical excellence.',
    image: '/images/projects/WDC.jpg',
  },
  {
    id: 3,
    title: 'Event Management',
    description: 'Full-scale event planning and execution with proven track record. From corporate events to sports tournaments, I handle logistics, sponsorships, and operations to deliver memorable experiences.',
    image: '/images/projects/CommunityService.jpg',
  },
  {
    id: 4,
    title: 'Digital Strategy',
    description: 'Comprehensive digital transformation consulting. I help organizations navigate the digital landscape, implement new technologies, and optimize processes for the modern era.',
    image: '/images/projects/CommuteSmart_Project.png',
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  // Scroll reveal animations
  useEffect(() => {
    if (!accordionRef.current) return;

    const items = accordionRef.current.querySelectorAll(`.${styles.serviceItem}`);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: accordionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggle = (id: number) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section id="services" ref={sectionRef} className={styles.services}>
      <div className="container-wide">
        <SectionHeader 
          label="What I Do"
          title="SERVICES"
          watermark="SKILLS"
        />

        <div className={styles.content}>
          {/* Accordion List */}
          <div ref={accordionRef} className={styles.accordion}>
            {services.map((service) => (
              <div
                key={service.id}
                className={`${styles.serviceItem} ${activeService === service.id ? styles.active : ''}`}
              >
                {/* Header */}
                <button
                  className={styles.serviceHeader}
                  onClick={() => handleToggle(service.id)}
                >
                  <span className={styles.serviceNumber}>
                    {String(service.id).padStart(2, '0')}
                  </span>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <span className={styles.serviceIcon}>
                    {activeService === service.id ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                {/* Expanded Content */}
                <div 
                  className={styles.serviceContent}
                  style={{
                    height: activeService === service.id ? 'auto' : 0,
                    opacity: activeService === service.id ? 1 : 0,
                  }}
                >
                  <div className={styles.serviceInner}>
                    <p className={styles.serviceDescription}>
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Border */}
                <div className={styles.serviceBorder} />
              </div>
            ))}
          </div>

          {/* Floating Device Mockup */}
          <div className={styles.mockupContainer}>
            {services.map((service) => (
              <div
                key={service.id}
                className={`${styles.mockup} ${activeService === service.id ? styles.visible : ''}`}
              >
                <div className={styles.deviceFrame}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className={styles.mockupImage}
                    sizes="400px"
                  />
                </div>
                <div className={styles.mockupGlow} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
