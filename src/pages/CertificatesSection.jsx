import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function CertificatesSection() {
  return (
    <section id="certificates" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="section-header">
            <div className="section-header__top">
              <span className="eyebrow eyebrow--dot">03 / Credentials</span>
            </div>
            <h2 id="certificates-heading" className="section-title">
              Certificates
            </h2>
            <p className="section-subtitle">
              Coursework, cloud fundamentals and applied learning beyond my degree.
            </p>
          </div>
        </Reveal>

        <Reveal variant="fade">
          <div className="subsection-heading">
            <span className="eyebrow">01 / Credentials</span>
            <h3>Certifications</h3>
          </div>
        </Reveal>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 75}>
              <article className="card cert-card">
                <div className="cert-card__top">
                  <div className="icon-box">
                    <Icon name="award" size={20} />
                  </div>
                  <span className="cert-card__num">{cert.number}</span>
                </div>
                <div>
                  <h4 className="cert-card__title">{cert.title}</h4>
                  <p className="cert-card__category">{cert.category}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade">
          <div className="subsection-heading">
            <span className="eyebrow">02 / Highlights</span>
            <h3>Achievements</h3>
          </div>
        </Reveal>

        <div className="highlights-grid">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 80}>
              <article className="card highlight-card">
                <div className="icon-box">
                  <Icon name={item.icon} size={20} />
                </div>
                <div>
                  <h4 className="highlight-card__title">{item.title}</h4>
                  <p className="highlight-card__meta">{item.meta}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
