import Section from './Section.jsx';

const HEATMAP = [
  ['ERP & enterprise systems', 'Core strength', 96],
  ['Infrastructure & networking', 'Core strength', 92],
  ['Security, ISMS & continuity', 'Strong', 88],
  ['Leadership, budget & vendors', 'Strong', 86],
  ['Cloud, Microsoft 365 & AI', 'Growing edge', 78],
];

export default function Skills({ strengths, groups }) {
  return (
    <Section id="skills" title="Skills">
      <ul className="chips hot" aria-label="Core strengths">
        {strengths.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <div className="panel heatmap" aria-label="Capability focus map">
        <h3>Capability focus map</h3>
        {HEATMAP.map(([label, level, width]) => (
          <div className="heat-row" key={label}>
            <span className="heat-label">{label}</span>
            <span className="heat-track"><span className="heat-fill" style={{ width: `${width}%` }} /></span>
            <span className="heat-level">{level}</span>
          </div>
        ))}
      </div>
      <div className="skill-grid">
        {groups.map((g) => (
          <div className="panel" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="chips">
              {g.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
