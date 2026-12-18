'use client';

import { useState, FormEvent, useEffect, useRef } from 'react';
import { LuMessageCircle as FaWhatsapp, LuMail as FaEnvelope, LuPhone as FaPhone, LuMapPin as FaMapMarkerAlt, LuLinkedin as FaLinkedin, LuGithub as FaGithub, LuInstagram as FaInstagram, LuSend as FaPaperPlane, LuArrowRight as FaArrowRight } from 'react-icons/lu';
import ScrollReveal from '@/components/ScrollReveal';
import GrainSphere from '@/components/GrainSphere';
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

  const handleSubmit = async (e: FormEvent) => {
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

    if (site.formEndpoint) {
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('failed');
        showNotification('Message sent. Thank you, I will reply soon.', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch {
        showNotification('Could not send. Please email me directly.', 'error');
      }
      return;
    }

    // Fallback: open the visitor's email app with a pre-filled message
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
        <GrainSphere className={styles.grain} />
      </div>

      <div className="container-wide">
        {/* Header */}
        <div className={styles.header}>
          <ScrollReveal direction="up">
            <span className="section-label">Contact</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h2 className={styles.heading}>
              LET&apos;S WORK
              <span className="text-gradient"> TOGETHER</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className={styles.subtitle}>
              Got a project, a role or just a question? Send me a message.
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
                Easiest is a WhatsApp or an email. You can also use the form on the right.
              </p>

              <div className={styles.quickActions}>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.quickBtn}>
                  <FaWhatsapp /> WhatsApp me
                </a>
                <a href={`mailto:${site.email}`} className={styles.quickBtn}>
                  <FaEnvelope /> Email me
                </a>
              </div>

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
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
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
                  placeholder="Hello Nur"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  placeholder="What would you like to talk about?"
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
