'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaArrowRight, FaArrowLeft, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeader from '@/components/SectionHeader';
import styles from './ProjectsNew.module.css';

gsap.registerPlugin(ScrollTrigger);

const filters = [
  { id: 'all', label: 'All' },
  { id: 'real', label: 'Real Project' },
  { id: 'exploration', label: 'Exploration' },
];

const projects = [
  {
    id: 1,
    title: 'CommuteSmart',
    category: 'real',
    categoryLabel: 'AI/IoT Project',
    year: '2023',
    description: 'An AI-powered smart navigation system that integrates with IoT sensors to control traffic lights in real-time. Built to prioritize emergency vehicles and first responders.',
    image: '/images/projects/CommuteSmart_Project.png',
    color: '#3b82f6',
    client: 'University Project',
    timeline: '6 months',
    services: ['Product Design', 'AI Development', 'IoT Integration'],
    tools: ['Python', 'TensorFlow', 'React', 'Node.js'],
    github: null,
    demo: '#',
  },
  {
    id: 2,
    title: 'Wyvern Dodgeball Championship',
    category: 'real',
    categoryLabel: 'Sports Event',
    year: '2024',
    description: 'Flagship dodgeball tournament bringing together 30+ teams from across Malaysia. RM11,000 prize pool with MAD & 100 Plus Malaysia partnership.',
    image: '/images/projects/WDC.jpg',
    color: '#10b981',
    client: 'Wyvern Dodgeball Club',
    timeline: '4 months',
    services: ['Event Management', 'Sponsorship', 'Branding'],
    tools: ['Project Management', 'Marketing', 'Operations'],
    github: null,
    demo: null,
  },
  {
    id: 3,
    title: 'UTP Reach Impact Alliance',
    category: 'real',
    categoryLabel: 'Community Outreach',
    year: '2024',
    description: 'Community outreach initiative to help an orphanage become energy-efficient through corporate sponsorships and crowdfunding.',
    image: '/images/projects/CommunityService.jpg',
    color: '#f59e0b',
    client: 'UTP CSR',
    timeline: '3 months',
    services: ['Project Management', 'Fundraising', 'Team Leadership'],
    tools: ['Stakeholder Management', 'Budgeting', 'Community Engagement'],
    github: null,
    demo: null,
  },
];

export default function ProjectsNew() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  // Scroll reveal animations
  useEffect(() => {
    if (!gridRef.current || selectedProject) return;

    const cards = gridRef.current.querySelectorAll(`.${styles.projectCard}`);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter, selectedProject]);

  // Prevent body scroll when detail view is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project);
  };

  const handleClose = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className="container-wide">
        <SectionHeader 
          label="Portfolio"
          title="SELECTED WORK"
          watermark="WORK"
        />

        {/* Filter Tabs */}
        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`${styles.filterBtn} ${activeFilter === filter.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Masonry Grid */}
        <div ref={gridRef} className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`${styles.projectCard} ${index === 0 ? styles.featured : ''}`}
              onClick={() => handleProjectClick(project)}
              style={{ '--project-color': project.color } as React.CSSProperties}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 968px) 100vw, 50vw"
                />
                <div className={styles.overlay} />
              </div>
              
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.category}>{project.categoryLabel}</span>
                  <span className={styles.year}>{project.year}</span>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDescription}>{project.description}</p>
                <div className={styles.viewProject}>
                  <span>View Project</span>
                  <FaArrowRight />
                </div>
              </div>

              <div className={styles.hoverGlow} style={{ background: project.color }} />
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail View */}
      {selectedProject && (
        <div className={styles.detailOverlay}>
          <div className={styles.detailContainer}>
            {/* Back Button */}
            <button className={styles.backButton} onClick={handleClose}>
              <FaArrowLeft />
              <span>Back to Projects</span>
            </button>

            {/* Detail Content */}
            <div className={styles.detailContent}>
              {/* Main Image */}
              <div className={styles.detailImageWrapper}>
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className={styles.detailImage}
                  priority
                />
              </div>

              {/* Info Grid */}
              <div className={styles.detailInfo}>
                <div className={styles.detailHeader}>
                  <div className={styles.detailMeta}>
                    <span className={styles.detailCategory}>{selectedProject.categoryLabel}</span>
                    <span className={styles.detailType}>/{selectedProject.category === 'real' ? 'Real Project' : 'Exploration'}</span>
                  </div>
                  <h2 className={styles.detailTitle}>{selectedProject.title}</h2>
                </div>

                {/* Sidebar Info */}
                <div className={styles.sidebar}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Client</span>
                    <span className={styles.infoValue}>{selectedProject.client}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Timeline</span>
                    <span className={styles.infoValue}>{selectedProject.timeline}</span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Services</span>
                    <div className={styles.tags}>
                      {selectedProject.services.map((service) => (
                        <span key={service} className={styles.tag}>{service}</span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Tools</span>
                    <div className={styles.toolIcons}>
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className={styles.toolBadge}>{tool}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className={styles.detailDescription}>
                  <p>{selectedProject.description}</p>
                </div>

                {/* Links */}
                <div className={styles.detailLinks}>
                  {selectedProject.demo && (
                    <a 
                      href={selectedProject.demo} 
                      className={styles.linkBtn}
                      style={{ background: selectedProject.color }}
                    >
                      <FaExternalLinkAlt />
                      <span>View Live</span>
                    </a>
                  )}
                  {selectedProject.github && (
                    <a href={selectedProject.github} className={styles.linkBtnSecondary}>
                      <FaGithub />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* More Work Section */}
            <div className={styles.moreWork}>
              <h3 className={styles.moreWorkTitle}>More Work</h3>
              <div className={styles.moreWorkGrid}>
                {projects
                  .filter((p) => p.id !== selectedProject.id)
                  .slice(0, 2)
                  .map((project) => (
                    <article
                      key={project.id}
                      className={styles.moreWorkCard}
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className={styles.moreWorkImage}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className={styles.image}
                        />
                      </div>
                      <h4>{project.title}</h4>
                      <span>{project.categoryLabel}</span>
                    </article>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
