import { useState } from 'react';
import Section from './Section.jsx';
function IssuerLogo({ c }) {
  if (c.issuer.includes('IBM')) return <span className="logo-mark logo-ibm" aria-hidden="true">IBM</span>;
  if (c.issuer.includes('ADB')) return <span className="logo-mark logo-adb" aria-hidden="true">ADB</span>;
  if (c.name.includes('Gemini Certified')) {
    return (
      <svg className="logo-mark logo-gemini" viewBox="0 0 48 48" aria-hidden="true">
        <defs><linearGradient id="geminiGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4285f4" /><stop offset=".55" stopColor="#9b72cb" /><stop offset="1" stopColor="#d96570" /></linearGradient></defs>
        <path fill="url(#geminiGrad)" d="M24 4c1.8 10.6 7.4 16.2 18 18-10.6 1.8-16.2 7.4-18 18-1.8-10.6-7.4-16.2-18-18C16.6 20.2 22.2 14.6 24 4Z" />
      </svg>
    );
  }
  return <span className="logo-mark logo-google" aria-hidden="true">G</span>;
}

export default function Credentials({ p }) {
  const [copied, setCopied] = useState('');

  async function copyCredential(id) {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(id);
      window.setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied('');
    }
  }

  return (
    <Section id="credentials" title="Certifications, training & education">
      <div className="cert-grid">
        {p.certifications.map((c) => (
          <article className="cert" key={c.credentialId}>
            <span className="cert-logo"><IssuerLogo c={c} /></span>
            <h3>{c.name}</h3>
            <p className="issuer">{c.issuer}</p>
            <p className="meta">Issued {c.issued}{c.expires ? `, valid to ${c.expires}` : ''}</p>
            <p className="cred">Credential ID <span>{c.credentialId}</span></p>
            <div className="cert-actions">
              {c.verifyUrl && <a className="verify-link" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">Verify credential</a>}
              <button className="copy-btn" type="button" onClick={() => copyCredential(c.credentialId)}>
                {copied === c.credentialId ? 'Copied' : 'Copy ID'}
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cols-3">
        <div className="panel">
          <h3>Professional training</h3>
          <dl className="list">
            {p.training.map((t) => (
              <div key={t.name}><dt>{t.name}</dt><dd>{t.detail}</dd><dd>{t.provider}</dd><dd className="meta">{t.when}</dd></div>
            ))}
          </dl>
        </div>
        <div className="panel">
          <h3>Education</h3>
          <dl className="list">
            {p.education.map((e) => (
              <div key={e.degree}><dt>{e.degree}</dt><dd>{e.school}{e.detail ? `, ${e.detail.toLowerCase()}` : ''}</dd><dd className="meta">{e.result ? `${e.result}, ` : ''}{e.year}</dd></div>
            ))}
          </dl>
        </div>
        <div className="panel">
          <h3>Memberships</h3>
          <dl className="list">
            {p.memberships.map((m) => (<div key={m.name}><dt>{m.name}</dt><dd>{m.detail}</dd></div>))}
          </dl>
          <h3 className="mt">Languages</h3>
          <dl className="lang">
            {p.languages.map((l) => (<div key={l.name}><dt>{l.name}</dt><dd>{l.level}</dd></div>))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
