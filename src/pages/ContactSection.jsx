import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      setCopiedKey('');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (status) setStatus('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.personalEmail}?subject=${subject}&body=${body}`;
    setStatus('Opening your email client with your message ready to send.');
    setForm(initialForm);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal variant="fade">
          <div className="section-header">
            <div className="section-header__top">
              <span className="eyebrow eyebrow--dot">05 / Get in touch</span>
            </div>
            <h2 id="contact-heading" className="section-title">
              Contact
            </h2>
            <p className="section-subtitle">
              I’m open to internships and project collaborations. Get in touch if you’d like to
              talk.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div className="card contact-card">
              <span className="eyebrow">01 / Direct Contact</span>
              <h3 className="contact-card__title">Find me</h3>

              <div className="contact-list">
                <div className="contact-item">
                  <span className="contact-item__icon">
                    <Icon name="mail" size={18} />
                  </span>
                  <div className="contact-item__content">
                    <div className="contact-item__label">Personal email</div>
                    <a
                      className="contact-item__value"
                      href={`mailto:${PROFILE.personalEmail}`}
                    >
                      {PROFILE.personalEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedKey === 'personal' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('personal', PROFILE.personalEmail)}
                    aria-label="Copy personal email"
                  >
                    <Icon name={copiedKey === 'personal' ? 'check' : 'copy'} size={13} />
                    <span>{copiedKey === 'personal' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <span className="contact-item__icon">
                    <Icon name="mail" size={18} />
                  </span>
                  <div className="contact-item__content">
                    <div className="contact-item__label">University email</div>
                    <a
                      className="contact-item__value"
                      href={`mailto:${PROFILE.universityEmail}`}
                    >
                      {PROFILE.universityEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedKey === 'uni' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('uni', PROFILE.universityEmail)}
                    aria-label="Copy university email"
                  >
                    <Icon name={copiedKey === 'uni' ? 'check' : 'copy'} size={13} />
                    <span>{copiedKey === 'uni' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <span className="contact-item__icon">
                    <Icon name="phone" size={18} />
                  </span>
                  <div className="contact-item__content">
                    <div className="contact-item__label">Phone</div>
                    <a className="contact-item__value" href={`tel:${PROFILE.phoneHref}`}>
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedKey === 'phone' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    aria-label="Copy phone number"
                  >
                    <Icon name={copiedKey === 'phone' ? 'check' : 'copy'} size={13} />
                    <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <span className="contact-item__icon">
                    <Icon name="linkedin" size={18} />
                  </span>
                  <div className="contact-item__content">
                    <div className="contact-item__label">LinkedIn</div>
                    <a
                      className="contact-item__value"
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {PROFILE.linkedinLabel}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedKey === 'linkedin' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
                    aria-label="Copy LinkedIn profile link"
                  >
                    <Icon name={copiedKey === 'linkedin' ? 'check' : 'copy'} size={13} />
                    <span>{copiedKey === 'linkedin' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item">
                  <span className="contact-item__icon">
                    <Icon name="github" size={18} />
                  </span>
                  <div className="contact-item__content">
                    <div className="contact-item__label">GitHub</div>
                    <a
                      className="contact-item__value"
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {PROFILE.githubLabel}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn ${copiedKey === 'github' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('github', PROFILE.githubUrl)}
                    aria-label="Copy GitHub profile link"
                  >
                    <Icon name={copiedKey === 'github' ? 'check' : 'copy'} size={13} />
                    <span>{copiedKey === 'github' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} variant="right">
            <div className="card contact-card">
              <span className="eyebrow">02 / Message</span>
              <h3 className="contact-card__title">Send a message</h3>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What’s on your mind?"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about your opportunity or project…"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && <p className="form-error">{error}</p>}

                <div className="form-actions">
                  <button type="submit" className="btn btn--primary">
                    <Icon name="arrow-right" size={17} />
                    <span>Send message</span>
                  </button>
                  {status && <span className="form-status">{status}</span>}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
