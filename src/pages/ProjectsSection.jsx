import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { ProjectModal } from '../components/ProjectModal';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const runwayRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const metricsRef = useRef({ maxX: 0, scrollDistance: 0, offsets: [] });
  const projectCount = PROJECTS.length;

  const scrollToProject = useCallback((index) => {
    const safeIndex = clamp(index, 0, PROJECTS.length - 1);
    const runway = runwayRef.current;
    const isDesktop = window.innerWidth > 900;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop || reducedMotion || !runway) {
      const card = cardRefs.current[safeIndex];
      if (card) {
        card.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
        setActiveIndex(safeIndex);
      }
      return;
    }

    const { maxX, offsets } = metricsRef.current;
    if (maxX <= 0) return;

    const targetX = clamp(offsets[safeIndex] ?? (maxX * safeIndex) / (PROJECTS.length - 1), 0, maxX);
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: runwayTop + targetX,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !runway || !stage || !viewport || !track) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 901px)');

    let rafId = 0;
    let currentX = 0;
    let targetX = 0;
    let currentSkew = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let activeIdx = 0;

    const resetStyles = () => {
      runway.style.height = '';
      track.style.transform = '';
      section.style.setProperty('--hscroll-progress', '0');
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.setProperty('--card-img-x', '0px');
        card.style.setProperty('--card-scale', '1');
        card.style.setProperty('--card-opacity', '1');
      });
    };

    const measure = () => {
      if (motionPreference.matches || !desktopQuery.matches) {
        metricsRef.current = { maxX: 0, scrollDistance: 0, offsets: [] };
        resetStyles();
        return false;
      }

      const viewportWidth = viewport.clientWidth;
      const trackWidth = track.scrollWidth;
      const maxX = Math.max(0, trackWidth - viewportWidth);
      const stageHeight = stage.clientHeight || window.innerHeight;

      // Exact vertical scroll distance matching horizontal travel (1:1 feel)
      runway.style.height = `${stageHeight + maxX}px`;

      const offsets = cardRefs.current.map((card, idx) => {
        if (!card || idx === 0) return 0;
        if (idx === PROJECTS.length - 1) return maxX;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        return clamp(cardCenter - viewportWidth / 2, 0, maxX);
      });

      metricsRef.current = { maxX, scrollDistance: maxX, offsets };
      return true;
    };

    const computeTargets = () => {
      const { maxX } = metricsRef.current;
      if (maxX <= 0) {
        targetProgress = 0;
        targetX = 0;
        return;
      }

      const runwayRect = runway.getBoundingClientRect();
      targetProgress = clamp(-runwayRect.top / maxX, 0, 1);
      targetX = targetProgress * maxX;
    };

    const applyFrame = () => {
      const { maxX } = metricsRef.current;
      const viewportWidth = viewport.clientWidth || 1;
      const viewportCenter = viewportWidth / 2;

      section.style.setProperty('--hscroll-progress', currentProgress.toFixed(4));
      track.style.transform = `translate3d(${(-currentX).toFixed(2)}px, 0, 0) skewX(${currentSkew.toFixed(3)}deg)`;

      let closestIndex = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenterInViewport = card.offsetLeft + card.offsetWidth / 2 - currentX;
        const normalized = clamp((cardCenterInViewport - viewportCenter) / (viewportWidth * 0.72), -1.5, 1.5);
        const absDist = Math.abs(normalized);

        if (absDist < closestDist) {
          closestDist = absDist;
          closestIndex = idx;
        }

        const imgX = normalized * 34;
        const scale = 1 - Math.min(absDist * 0.055, 0.075);
        const opacity = 1 - Math.min(absDist * 0.24, 0.34);

        card.style.setProperty('--card-img-x', `${imgX.toFixed(2)}px`);
        card.style.setProperty('--card-scale', scale.toFixed(4));
        card.style.setProperty('--card-opacity', opacity.toFixed(3));
      });

      if (maxX > 0 && closestIndex !== activeIdx) {
        activeIdx = closestIndex;
        setActiveIndex(closestIndex);
      }
    };

    const tick = () => {
      rafId = 0;
      const ease = 0.12;
      const diffX = targetX - currentX;
      const diffP = targetProgress - currentProgress;

      currentX += diffX * ease;
      currentProgress += diffP * ease;

      // Velocity-reactive subtle skew that gracefully settles back to 0deg
      const targetSkew = clamp(diffX * -0.018, -2.4, 2.4);
      currentSkew += (targetSkew - currentSkew) * 0.16;

      applyFrame();

      if (Math.abs(diffX) > 0.15 || Math.abs(currentSkew) > 0.015 || Math.abs(diffP) > 0.0004) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentProgress = targetProgress;
        currentSkew = 0;
        applyFrame();
      }
    };

    const scheduleUpdate = () => {
      if (motionPreference.matches || !desktopQuery.matches) return;
      computeTargets();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      if (measure()) {
        computeTargets();
        currentX = targetX;
        currentProgress = targetProgress;
        currentSkew = 0;
        applyFrame();
      }
    };

    // Mobile horizontal snap active index sync
    const handleViewportScroll = () => {
      if (desktopQuery.matches) return;
      const vCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let closest = 0;
      let best = Infinity;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - vCenter);
        if (dist < best) {
          best = dist;
          closest = idx;
        }
      });
      if (closest !== activeIdx) {
        activeIdx = closest;
        setActiveIndex(closest);
      }
    };

    // Header entrance reveal
    section.classList.add('is-in-view');

    handleResize();

    const resizeObserver =
      'ResizeObserver' in window
        ? new ResizeObserver(() => {
            handleResize();
          })
        : null;
    if (resizeObserver) {
      resizeObserver.observe(track);
      resizeObserver.observe(viewport);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    viewport.addEventListener('scroll', handleViewportScroll, { passive: true });
    motionPreference.addEventListener('change', handleResize);
    desktopQuery.addEventListener('change', handleResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      viewport.removeEventListener('scroll', handleViewportScroll);
      motionPreference.removeEventListener('change', handleResize);
      desktopQuery.removeEventListener('change', handleResize);
      resetStyles();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section projects-hscroll-section"
      aria-labelledby="projects-heading"
    >
      <div ref={runwayRef} className="projects-hscroll__runway">
        <div ref={stageRef} className="projects-hscroll__stage">
          <div className="container projects-hscroll__header">
            <div className="projects-hscroll__header-left">
              <span className="eyebrow eyebrow--dot">04 / Selected Work</span>
              <h2 id="projects-heading" className="section-title projects-hscroll__title">
                Projects
              </h2>
            </div>

            <div className="projects-hscroll__header-right">
              <div className="projects-hscroll__counter" aria-live="polite">
                <span className="projects-hscroll__counter-current">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="projects-hscroll__counter-sep">/</span>
                <span className="projects-hscroll__counter-total">
                  {String(projectCount).padStart(2, '0')}
                </span>
              </div>

              <div className="projects-hscroll__nav">
                <button
                  type="button"
                  className="project-carousel__control project-carousel__control--previous"
                  aria-label="Previous project"
                  disabled={activeIndex === 0}
                  onClick={() => scrollToProject(activeIndex - 1)}
                >
                  <Icon name="arrow-right" size={18} />
                </button>
                <button
                  type="button"
                  className="project-carousel__control"
                  aria-label="Next project"
                  disabled={activeIndex === projectCount - 1}
                  onClick={() => scrollToProject(activeIndex + 1)}
                >
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            </div>
          </div>

          <div ref={viewportRef} className="projects-hscroll__viewport">
            <div ref={trackRef} className="projects-hscroll__track">
              {PROJECTS.map((project, idx) => {
                const items = project.technologies || project.focusAreas || [];
                const visibleItems = items.slice(0, 5);
                const extraCount = Math.max(0, items.length - visibleItems.length);

                return (
                  <article
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`card hscroll-card ${idx === activeIndex ? 'is-active' : ''}`}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      } else if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        scrollToProject(idx + 1);
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        scrollToProject(idx - 1);
                      }
                    }}
                  >
                    <div className="hscroll-card__media">
                      <img
                        className="hscroll-card__img"
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                      />
                      <span className="hscroll-card__index" aria-hidden="true">
                        {project.label}
                      </span>
                      <span
                        className={`project-status hscroll-card__status ${
                          project.status === 'Completed'
                            ? 'project-status--completed'
                            : project.status === 'In Progress'
                              ? 'project-status--progress'
                              : 'project-status--academic'
                        }`}
                      >
                        {project.status || project.category}
                      </span>
                    </div>

                    <div className="hscroll-card__body">
                      <div className="hscroll-card__copy">
                        <h3 className="hscroll-card__title">{project.title}</h3>
                        <p className="hscroll-card__desc">{project.description}</p>
                      </div>

                      <div className="hscroll-card__footer">
                        <div className="tag-list hscroll-card__tags">
                          {visibleItems.map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="tag hscroll-card__tag-more">+{extraCount}</span>
                          )}
                        </div>

                        <span className="project-card__action hscroll-card__action">
                          View details <Icon name="arrow-up-right" size={16} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="container projects-hscroll__footer">
            <span className="projects-hscroll__hint">
              <span className="projects-hscroll__hint-desktop">Scroll down to glide through projects</span>
              <span className="projects-hscroll__hint-mobile">Swipe to explore projects</span>
              <Icon name="arrow-right" size={14} />
            </span>

            <div className="projects-hscroll__progress-wrap">
              <div className="projects-hscroll__progress-track" aria-hidden="true">
                <div className="projects-hscroll__progress-fill" />
              </div>
              <div className="projects-hscroll__dots" role="tablist" aria-label="Jump to project">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Go to ${project.title}`}
                    className={`projects-hscroll__dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => scrollToProject(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
