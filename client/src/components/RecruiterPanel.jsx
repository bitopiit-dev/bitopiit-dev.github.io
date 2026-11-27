import { Mail, Download } from '../icons.jsx';

export default function RecruiterPanel({ p }) {
  const base = import.meta.env.BASE_URL;
  const proof = p.facts.filter((f) =>
    ['years in enterprise IT', 'departments trained on ERP', 'downtime during large-scale company events', 'certifications since 2025'].includes(f.label)
  );
  const scope = ['Enterprise IT strategy', 'ERP transformation & adoption', 'Infrastructure, cloud & Microsoft 365', 'Cybersecurity & ISMS', 'Applied AI & automation', 'Budget, vendors & team leadership'];

  return (
    <section className="recruiter-panel" aria-label="Recruiter summary">
      <div className="wrap">
        <div className="recruiter-card">
          <div>
            <p className="recruiter-eyebrow">Recruiter summary</p>
            <h2>{p.status}</h2>
            <p className="recruiter-role">{p.title} · {p.organisation}</p>
            <ul className="recruiter-scope">
              {scope.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="actions">
              <a className="btn primary" href="#contact"><Mail />Discuss a role</a>
              <a className="btn" href={`${base}cv/Khondaker_Arifur_Rahman_CV_Dark.pdf`} download><Download />Download CV</a>
            </div>
          </div>
          <div className="recruiter-proof">
            {proof.map((f) => (
              <div className="proof-item" key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
