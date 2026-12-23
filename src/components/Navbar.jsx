import { useEffect, useState } from 'react';
import { BrandLogo } from '../assets/logo/BrandLogo';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { Icon } from './Icons';

export function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <BrandLogo name={PROFILE.fullName} href="#home" onClick={(e) => handleNavClick(e, 'home')} />

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {isActive && <span className="nav-link__dot" aria-hidden="true" />}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-location">
            <Icon name="pin" size={15} />
            <span>{PROFILE.locationShort}</span>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-menu__link ${isActive ? 'is-active' : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              <span>{item.label}</span>
              {isActive && <span className="nav-link__dot" aria-hidden="true" />}
            </a>
          );
        })}
        <div className="mobile-menu__footer">
          <Icon name="pin" size={14} />
          <span>{PROFILE.locationFull}</span>
        </div>
      </div>
    </>
  );
}
