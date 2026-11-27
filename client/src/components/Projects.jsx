import Section from './Section.jsx';
import { External } from '../icons.jsx';

function monogram(name) {
  return name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export default function Projects({ projects }) {
  return (
    <Section id="projects" title="Projects">
      <div className="proj-grid">
        {projects.map((pr, i) => (
          <a className="project" key={pr.name} href={pr.url} target="_blank" rel="noopener noreferrer">
            <span className={`proj-thumb thumb-${i % 4}`} aria-hidden="true">
              <span className="proj-mono">{monogram(pr.name)}</span>
              <span className="proj-repo">{pr.repo}</span>
              {pr.stars > 0 && <span className="proj-stars">★ {pr.stars}</span>}
            </span>
            <span className="proj-body">
              <span className="proj-top"><strong>{pr.name}</strong><External /></span>
              <span className="proj-desc">{pr.description}</span>
              <span className="proj-meta">
                <span className="proj-lang"><i aria-hidden="true" />{pr.language}</span>
                <span className="tags">{pr.tags.map((t) => <span key={t}>{t}</span>)}</span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
