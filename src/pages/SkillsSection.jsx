import { SKILLS } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="subsection-heading">
            <span className="eyebrow">01 / Skills</span>
            <h2 id="skills-heading" className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)' }}>
              Technical toolkit
            </h2>
          </div>
        </Reveal>

        <div className="skills-grid">
          {SKILLS.map((skill, idx) => (
            <Reveal key={skill.title} delay={idx * 90} variant="scale">
              <article className="card skill-card">
                <div className="icon-box">
                  <Icon name={skill.icon} size={20} />
                </div>
                <div>
                  <h3 className="skill-card__title">{skill.title}</h3>
                  <p className="skill-card__items">{skill.items}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
