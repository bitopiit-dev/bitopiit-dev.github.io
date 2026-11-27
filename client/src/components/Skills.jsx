import Section from './Section.jsx';

const HEATMAP = [
  ['ERP & enterprise systems', 'Core strength', 96],
  ['Infrastructure & networking', 'Core strength', 92],
  ['Security, ISMS & continuity', 'Strong', 88],
  ['Leadership, budget & vendors', 'Strong', 86],
  ['Cloud, Microsoft 365 & AI', 'Growing edge', 78],
];

function SkillIcon({ group }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (group.includes('Operating')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="4" y="5" width="16" height="12" rx="2" /><path d="M8 21h8M12 17v4" /></svg>;
  if (group.includes('Networking')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.5 6h7M7.5 8l3 7.5M16.5 8l-3 7.5" /></svg>;
  if (group.includes('Security')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z" /><path d="M9.5 12l2 2 3.5-4" /></svg>;
  if (group.includes('Servers')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 8.7 4.5 4.5 0 0 0 7 18z" /></svg>;
  if (group.includes('Virtualisation')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>;
  if (group.includes('ERP')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><path d="M13 20v-7M13 16.5h7" /></svg>;
  if (group.includes('AI')) return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M12 3c.9 5.3 3.7 8.1 9 9-5.3.9-8.1 3.7-9 9-.9-5.3-3.7-8.1-9-9 5.3-.9 8.1-3.7 9-9z" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></svg>;
}

export default function Skills({ strengths, groups }) {
  const totalSkills = groups.reduce((sum, g) => sum + g.items.length, 0);
  return (
    <Section id="skills" title="Skills">
      <div className="skills-board">
        <div className="skills-head">
          <div>
            <span className="skills-eyebrow">Executive skill architecture</span>
            <p>ERP, infrastructure, security, cloud and AI in one premium view.</p>
          </div>
          <div className="skills-stats" aria-label="Skills summary">
            <span><strong>{groups.length}</strong> skill groups</span>
            <span><strong>{totalSkills}</strong> listed skills</span>
            <span><strong>{HEATMAP.length}</strong> focus areas</span>
          </div>
        </div>
        <ul className="chips hot" aria-label="Core strengths">
          {strengths.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="panel heatmap premium-heatmap" aria-label="Capability focus map">
          <div className="heat-head">
            <h3>Capability focus map</h3>
            <span>Executive capability view</span>
          </div>
          {HEATMAP.map(([label, level, width], index) => (
            <div className="heat-row" key={label}>
              <span className="heat-label"><i aria-hidden="true">{String(index + 1).padStart(2, '0')}</i>{label}</span>
              <span className="heat-track"><span className="heat-fill" style={{ width: `${width}%` }} /></span>
              <span className="heat-level">{level}</span>
            </div>
          ))}
        </div>
        <div className="skill-grid">
          {groups.map((g, index) => (
            <div className="panel skill-card" key={g.group}>
              <span className="skill-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className="skill-card-head">
                <span className="skill-medallion" aria-hidden="true"><SkillIcon group={g.group} /></span>
                <div>
                  <h3>{g.group}</h3>
                  <span className="skill-count">{g.items.length} skills</span>
                </div>
              </div>
              <ul className="chips">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
