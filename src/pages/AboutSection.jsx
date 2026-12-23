import { ABOUT_PRINCIPLES, ABOUT_STATS, PROFILE } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="section-header">
            <div className="section-header__top">
              <span className="eyebrow eyebrow--dot">00 / About</span>
            </div>
            <h2 id="about-heading" className="section-title">
              About me
            </h2>
            <p className="section-subtitle">
              What I study, the tools I use, and what I’m learning to build.
            </p>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal>
            <div className="card about-lead-card">
              <p>
                I’m <strong>{PROFILE.fullName}</strong>, a B.Tech Computer Science and Engineering
                student specializing in <strong>Artificial Intelligence &amp; Machine Learning</strong>{' '}
                at <strong>{PROFILE.university}</strong>, Bengaluru.
              </p>
              <p>
                My current projects are a shopping trolley billing prototype and a class timetable
                generator. Both started as academic projects, and they’ve helped me learn how to
                turn a problem into a working first version.
              </p>
              <p>
                I’m looking for an <strong>internship</strong> where I can learn from a development
                team and contribute to real software.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} variant="right">
            <div className="about-stats">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <span className="stat-card__value">{stat.value}</span>
                  <span className="stat-card__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="principles-grid">
          {ABOUT_PRINCIPLES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="card principle-card">
                <div className="icon-box">
                  <Icon name={item.icon} size={20} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
