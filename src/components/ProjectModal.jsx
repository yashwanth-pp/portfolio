import { useEffect } from 'react';
import { Icon } from './Icons';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal__close"
          aria-label="Close project details"
          onClick={onClose}
        >
          <Icon name="close" size={18} />
        </button>

        <div className="modal__image-wrap">
          <img className="modal__image" src={project.image} alt={project.imageAlt} />
        </div>

        <div className="modal__body">
          <div className="project-card__meta">
            <span className="project-card__label">{project.label}</span>
            <span
              className={`project-status ${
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

          <h3 id="project-modal-title" className="modal__title">
            {project.title}
          </h3>

          <p className="modal__text">{project.description}</p>

          {project.problem && (
            <div className="modal__section">
              <h4>Problem</h4>
              <p className="modal__text">{project.problem}</p>
            </div>
          )}

          {project.solution && (
            <div className="modal__section">
              <h4>Approach</h4>
              <p className="modal__text">{project.solution}</p>
            </div>
          )}

          {project.highlights && (
            <div className="modal__section">
              <h4>Key Highlights</h4>
              <ul className="modal__list">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal__section">
            <h4>{project.technologies ? 'Technologies' : 'Project focus'}</h4>
            <div className="tag-list">
              {(project.technologies || project.focusAreas).map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
