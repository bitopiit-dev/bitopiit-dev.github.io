import Section from './Section.jsx';

export default function CaseStudies({ cases }) {
  return (
    <Section id="case-studies" title="Case studies">
      <div className="case-grid">
        {cases.map((c) => (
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
