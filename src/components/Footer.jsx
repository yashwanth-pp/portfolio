import { BrandLogo } from '../assets/logo/BrandLogo';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Footer({ activeSection, onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <BrandLogo
          name={PROFILE.fullName}
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        />

        <div className="footer__meta">{PROFILE.tagline}</div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`footer__nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
