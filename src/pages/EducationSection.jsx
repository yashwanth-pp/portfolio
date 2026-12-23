import { DEGREE_FOCUS, EDUCATION_ITEMS } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function EducationSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="section-header">
            <div className="section-header__top">
              <span className="eyebrow eyebrow--dot">02 / Academics</span>
            </div>
            <h2 id="education-heading" className="section-title">
              Education
            </h2>
            <p className="section-subtitle">
              My academic path, from school to a degree focused on artificial intelligence and
              machine learning.
            </p>
          </div>
        </Reveal>

        <Reveal variant="fade">
          <div className="subsection-heading">
            <span className="eyebrow">01 / Timeline</span>
            <h3>Academic milestones</h3>
          </div>
        </Reveal>

        <div className="education-layout">
          <div className="timeline-list">
            {EDUCATION_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 80}>
                <article className="card edu-card">
                  <div className="edu-card__badge">{item.badge}</div>
                  <div>
                    <h4 className="edu-card__title">{item.title}</h4>
                    <p className="edu-card__school">{item.institution}</p>
                    <p className="edu-card__meta">{item.meta}</p>
                  </div>
                  <div className="edu-card__score">
                    <div className="edu-card__score-value">{item.score}</div>
                    <div className="edu-card__score-label">{item.scoreLabel}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} variant="right">
            <aside className="focus-card">
              <div className="icon-box">
                <Icon name="graduation" size={20} />
              </div>
              <span className="eyebrow">{DEGREE_FOCUS.label}</span>
              <h4 className="focus-card__title">{DEGREE_FOCUS.title}</h4>
              <p className="focus-card__desc">{DEGREE_FOCUS.description}</p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
