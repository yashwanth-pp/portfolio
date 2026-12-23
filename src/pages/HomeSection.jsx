import { PROFILE } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function HomeSection({ onNavigate }) {
  return (
    <section id="home" className="section section--hero" aria-label="Home">
      <div className="hero__background" aria-hidden="true">
        <img src={PROFILE.photo} alt="" />
      </div>

      <div className="container">
        <div className="hero">
          <Reveal className="hero__content" variant="left">
            <span className="eyebrow eyebrow--dot">Computer Science · Bengaluru</span>

            <h1 className="hero__title">
              {PROFILE.firstName}
              <span className="hero__title-accent">{PROFILE.lastInitial}</span>
            </h1>

            <p className="hero__role">{PROFILE.role}</p>
            <p className="hero__bio">{PROFILE.bio}</p>

            <div className="hero__actions">
              <a
                className="btn btn--primary"
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="download" size={17} />
                <span>Download Resume</span>
              </a>

              <a
                className="btn btn--secondary"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <Icon name="arrow-up-right" size={17} />
                <span>View projects</span>
              </a>
            </div>

            <div className="hero__socials">
              <a className="hero__social-link" href={`mailto:${PROFILE.personalEmail}`}>
                <Icon name="mail" size={16} />
                <span>Email</span>
              </a>
              <a
                className="hero__social-link"
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                className="hero__social-link"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
