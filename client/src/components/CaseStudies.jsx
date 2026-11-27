import { useState } from 'react';
import Section from './Section.jsx';

const FILTERS = [
  ['All', () => true],
  ['ERP', (c) => c.tags.includes('ERP')],
  ['Infrastructure', (c) => c.tags.includes('Networking') || c.tags.includes('Infrastructure')],
  ['Security', (c) => c.tags.includes('ISMS')],
  ['Continuity', (c) => c.tags.includes('Business continuity')],
];

export default function CaseStudies({ cases }) {
  const [filter, setFilter] = useState('All');
  const match = FILTERS.find(([label]) => label === filter)[1];
  const shown = cases.filter(match);

  return (
    <Section id="case-studies" title="Case studies">
      <div className="case-filters" role="group" aria-label="Filter case studies">
        {FILTERS.map(([label]) => (
          <button
            key={label}
            type="button"
            className={`case-filter${filter === label ? ' active' : ''}`}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="case-grid">
        {shown.map((c) => (
          <article className="case-card" key={c.title}>
            <p className="case-context">{c.context}</p>
            <h3>{c.title}</h3>
            <div className="case-block">
              <h4>Challenge</h4>
              <p>{c.challenge}</p>
            </div>
            <div className="case-block">
              <h4>What I did</h4>
              <ul className="ticks">
                {c.actions.map((a) => <li key={a.slice(0, 30)}>{a}</li>)}
              </ul>
            </div>
            <div className="case-outcome">
              <h4>Outcome</h4>
              <p>{c.outcome}</p>
            </div>
            <span className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</span>
          </article>
        ))}
      </div>
    </Section>
  );
}
