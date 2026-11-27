import { useEffect, useRef, useState } from 'react';
import { Mail, LinkedIn, GitHub, Download } from '../icons.jsx';

function CountUp({ value }) {
  const match = String(value).match(/^(\d+)(\D*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [shown, setShown] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / 900, 1);
          setShown(Math.round(target * progress));
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);

  return <strong ref={ref}>{shown}{suffix}</strong>;
}

export default function Hero({ p }) {
  const base = import.meta.env.BASE_URL;
  const kpis = p.facts.filter((f) =>
    ['years in enterprise IT', 'departments trained on ERP', 'downtime during large-scale company events', 'certifications since 2025'].includes(f.label)
  );

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="portrait-glow">
          <div className="portrait">
            <img src={`${base}photo.jpg`} alt={`Portrait of ${p.name}`} width="360" height="500" />
          </div>
        </div>
        <div>
          <p className="status"><i aria-hidden="true" />{p.status}</p>
          <h1 className="name">{p.name}</h1>
          <p className="role">{p.title}</p>
          <p className="org">{p.organisation}</p>
          <p className="tagline">{p.tagline}</p>
          <div className="actions">
            <a className="btn primary" href="#contact"><Mail />Get in touch</a>
            <a className="btn" href={`${base}cv/Khondaker_Arifur_Rahman_CV_Dark.pdf`} download><Download />Download CV</a>
            <a className="btn icon" href={p.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedIn /></a>
            <a className="btn icon" href={p.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GitHub /></a>
          </div>
          <div className="kpi-panel" aria-label="Operations snapshot">
            <p className="kpi-title">Operations snapshot</p>
            <div className="kpi-strip">
              {kpis.map((f) => (
                <div className="kpi" key={f.label}>
                  <CountUp value={f.value} />
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="ticker" aria-label="Core strengths">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <span className="ticker-set" key={copy} aria-hidden={copy === 1}>
              {p.strengths.map((s) => <span className="ticker-item" key={`${copy}-${s}`}>{s}</span>)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
