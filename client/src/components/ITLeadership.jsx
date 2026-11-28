import Section from './Section.jsx';
import { External } from '../icons.jsx';

export default function ITLeadership({ leadership }) {
  if (!leadership) return null;
  return (
    <Section id="leadership" title="IT Department Leadership">
      <div className="leadership-board">
        <div className="leadership-head">
          <p className="leadership-eyebrow">{leadership.eyebrow}</p>
          <p className="leadership-headline">{leadership.headline}</p>
        </div>

        <div className="pillar-grid">
          {leadership.pillars.map((pillar) => (
            <article className="pillar-card" key={pillar.title}>
              <span className="pillar-mark" aria-hidden="true">{pillar.mark}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.detail}</p>
            </article>
          ))}
        </div>

        <div className="roadmap" aria-label="Transformation roadmap">
          {leadership.roadmap.map((step) => (
            <div className="roadmap-step" key={step.step}>
              <span className="roadmap-num">{step.step}</span>
              <strong>{step.title}</strong>
              <p>{step.detail}</p>
            </div>
          ))}
        </div>

        <h3 className="systems-title">Systems built for real operations</h3>
        <div className="systems-grid">
          {leadership.systems.map((system) => (
            <a className="system-card" key={system.name} href={system.url} target="_blank" rel="noopener noreferrer">
              <span className="system-metric">{system.metric}</span>
              <strong>{system.name} <External /></strong>
              <p>{system.detail}</p>
            </a>
          ))}
        </div>

        <div className="builder-strip">
          {leadership.builder.map((item) => (
            <div className="builder-item" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
