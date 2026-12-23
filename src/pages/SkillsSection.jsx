import { SKILLS } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import gridSquareAnimation from '../assets/images/toolkit-grid-square.gif';
import gridSquarePoster from '../assets/images/toolkit-grid-square-poster.png';

const animationUrl = 'https://lottiefiles.com/free-animation/grid-square-o9pcgnbm07';
const artistUrl = 'https://lottiefiles.com/vaksk7y8ix';

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="toolkit-heading">
            <div className="subsection-heading">
              <span className="eyebrow">01 / Skills</span>
              <h2 id="skills-heading" className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)' }}>
                Technical toolkit
              </h2>
            </div>
            <figure className="toolkit-animation">
              <a
                className="toolkit-animation__visual"
                href={animationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Grid Square animation on LottieFiles"
              >
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet={gridSquarePoster} />
                  <img
                    src={gridSquareAnimation}
                    alt="Purple squares forming a grid and scattering"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </a>
              <figcaption className="toolkit-animation__credit">
                <a href={animationUrl} target="_blank" rel="noopener noreferrer">
                  Grid Square
                </a>{' '}
                animation by{' '}
                <a href={artistUrl} target="_blank" rel="noopener noreferrer">
                  Ankit Passi
                </a>
                . Free under the Lottie Simple License.
              </figcaption>
            </figure>
          </div>
        </Reveal>

        <div className="skills-grid">
          {SKILLS.map((skill, idx) => (
            <Reveal key={skill.title} delay={idx * 70}>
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
