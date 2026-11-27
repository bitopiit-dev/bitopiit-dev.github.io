import Section from './Section.jsx';

const badges = [
  { mark: 'ERP', title: 'ERP Transformation', proof: '4 departments trained' },
  { mark: 'SEC', title: 'Cybersecurity & ISMS', proof: 'Assessments + access control' },
  { mark: 'M365', title: 'Microsoft 365', proof: 'Exchange, AD, workplace IT' },
  { mark: 'NET', title: 'Multi-site Infrastructure', proof: 'LAN/WAN/VPN + Cisco' },
  { mark: 'OPS', title: 'Factory Continuity', proof: 'CCTV, RFID, IP-PABX' },
  { mark: 'AI', title: 'Applied AI', proof: 'IBM + Google/Gemini certs' },
  { mark: 'LEAD', title: 'Team Leadership', proof: 'Training + SOP discipline' },
  { mark: 'BUD', title: 'Budget & Vendors', proof: 'Procurement + ownership' },
];

export default function ProofBadges() {
  return (
    <Section id="proof-badges" title="Proof badges" className="proof-badges-section">
      <div className="proof-badge-board">
        <div className="proof-badge-head">
          <p className="proof-badge-eyebrow">Verified capability</p>
          <p>Capability badges grounded in delivered ERP, infrastructure, security and factory-systems work.</p>
        </div>
        <div className="proof-badge-grid">
          {badges.map((b) => (
            <article className="proof-badge" key={b.title}>
              <span className="proof-badge-mark" aria-hidden="true">{b.mark}</span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.proof}</p>
                <span>Proof badge</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
