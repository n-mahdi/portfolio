'use client';

import { useState, FormEvent, useEffect, useRef } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram, FaPaperPlane, FaArrowRight } from 'react-icons/fa';
import ScrollReveal from '@/components/ScrollReveal';
import { site, activeSocials } from '@/data/site';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      showNotification('Please enter a valid email address', 'error');
      return;
    }

    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.subject}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );
    const mailtoLink = `mailto:${site.email}?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    showNotification('Opening your email client...', 'success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      {/* Background */}
      <div className={styles.background}>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
      </div>

      <div className="container-wide">
        {/* Header */}
        <div className={styles.header}>
          <ScrollReveal direction="up">
            <span className="section-label">Contact</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h2 className={styles.heading}>
              LET&apos;S BUILD
              <span className="text-gradient"> SOMETHING</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className={styles.subtitle}>
              Hiring for a product, analyst or engineering role? I&rsquo;d love to hear about it. I reply within a day.
            </p>
          </ScrollReveal>
        </div>

        {/* Contact Content */}
        <div className={styles.content}>
          {/* Contact Info */}
          <div className={`${styles.info} ${isVisible ? styles.visible : ''}`}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Get in Touch</h3>
              <p className={styles.infoText}>
                I&apos;m looking for internships and graduate roles in product, business
                analysis and engineering. Send me a note, or grab my resume below.
              </p>

              <div className={styles.contactList}>
                <a href={`mailto:${site.email}`} className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FaEnvelope />
                  </div>
                  <div className={styles.contactDetails}>
                    <span className={styles.contactLabel}>Email</span>
                    <span className={styles.contactValue}>{site.email}</span>
                  </div>
                </a>

                <a href={site.phoneHref} className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FaPhone />
                  </div>
                  <div className={styles.contactDetails}>
                    <span className={styles.contactLabel}>Phone</span>
                    <span className={styles.contactValue}>{site.phone}</span>
                  </div>
                </a>

                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FaMapMarkerAlt />
                  </div>
                  <div className={styles.contactDetails}>
                    <span className={styles.contactLabel}>Location</span>
                    <span className={styles.contactValue}>{site.location}</span>
                  </div>
                </div>
              </div>

              <div className={styles.socials}>
                <span className={styles.socialsLabel}>Follow Me</span>
                <div className={styles.socialLinks}>
                  {activeSocials().map((s) => {
                    const Icon = { linkedin: FaLinkedin, github: FaGithub, instagram: FaInstagram }[s.key];
                    return (
                      <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={styles.socialLink}>
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${styles.formWrapper} ${isVisible ? styles.visible : ''}`}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Project Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              
              <button type="submit" className={styles.submitButton}>
                <span>Send Message</span>
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        {/* Large CTA Text */}
        <div className={styles.ctaText}>
          <span>OPEN TO OPPORTUNITIES</span>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.type === 'success' ? '✓' : '✗'}
          <span>{notification.message}</span>
        </div>
      )}
    </section>
  );
}
