'use client';

import { useState, FormEvent, useEffect, useRef, useCallback } from 'react';
import { LuLinkedin as FaLinkedin, LuGithub as FaGithub, LuInstagram as FaInstagram, LuMessageCircle as FaWhatsapp, LuMail as FaEnvelope, LuDownload as FaDownload, LuArrowUpRight as FaArrow, LuCopy as FaCopy, LuCheck as FaCheck, LuX as FaClose, LuSend as FaPaperPlane } from 'react-icons/lu';
import PlanetKL from '@/components/PlanetKL';
import { site, activeSocials } from '@/data/site';
import styles from './Contact.module.css';

const socialIcons = { linkedin: FaLinkedin, github: FaGithub, instagram: FaInstagram } as const;

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const firstField = useRef<HTMLInputElement>(null);

  // the local time in Kuala Lumpur, a real clock
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kuala_Lumpur' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const close = useCallback(() => setPanel(false), []);
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    firstField.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [panel, close]);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${site.email}`; }
  };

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
        setPanel(false);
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
    <section id="contact" className={styles.contact}>
      <PlanetKL className={styles.planet} />
      <div className={styles.inner}>
        <h2 className={styles.heading}>Let&apos;s<br />connect</h2>
        <p className={styles.lead}>Got a project, a role or just a question? Send me a message.</p>
        <p className={styles.where}>
          <span className={styles.dot} aria-hidden="true" />
          {site.location}
          {time && <span className={styles.time}>{time} MYT</span>}
        </p>

        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={() => setPanel(true)}>
            <FaPaperPlane aria-hidden="true" /> Message me
          </button>
          <div className={styles.copybox}>
            <a href={`mailto:${site.email}`} className={styles.mail}><FaEnvelope aria-hidden="true" /> {site.email}</a>
            <button type="button" className={styles.copy} onClick={copyEmail} aria-label="Copy email address">
              {copied ? <><FaCheck aria-hidden="true" /> Copied</> : <><FaCopy aria-hidden="true" /> Copy</>}
            </button>
          </div>
        </div>

        <div className={styles.chips}>
          <a className={styles.chip} href={site.whatsappHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
          {activeSocials().map((s) => {
            const Icon = socialIcons[s.key];
            return <a key={s.key} className={styles.chip} href={s.href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" /> {s.label}</a>;
          })}
          <a className={styles.chip} href={site.resume} download={site.resumeDownloadName}><FaDownload aria-hidden="true" /> Resume</a>
          <a className={styles.chip} href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>

      {panel && (
        <div className={styles.overlay} onClick={close} data-lenis-prevent>
          <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Send me a message" onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.closeBtn} onClick={close} aria-label="Close"><FaClose /></button>
            <h3 className={styles.panelTitle}>Send me a message</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.row}>
                <label>Your name<input ref={firstField} type="text" name="name" autoComplete="name" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></label>
                <label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></label>
              </div>
              <label>Subject<input type="text" name="subject" placeholder="Hello Nur" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} /></label>
              <label>Your message<textarea name="message" rows={5} placeholder="What would you like to talk about?" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /></label>
              <button type="submit" className={styles.send}>Send message <FaArrow aria-hidden="true" /></button>
            </form>
          </div>
        </div>
      )}

      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}
    </section>
  );
}
