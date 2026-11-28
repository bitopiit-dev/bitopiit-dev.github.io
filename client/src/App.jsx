import { useEffect, useState } from 'react';
import profile from '../../shared/profile.json';
import { hasApi, countVisit } from './api.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import RecruiterPanel from './components/RecruiterPanel.jsx';
import About from './components/About.jsx';
import ProofBadges from './components/ProofBadges.jsx';
import ITLeadership from './components/ITLeadership.jsx';
import Experience from './components/Experience.jsx';
import CaseStudies from './components/CaseStudies.jsx';
import Skills from './components/Skills.jsx';
import Credentials from './components/Credentials.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Mascot from './components/Mascot.jsx';

export default function App() {
  const [visits, setVisits] = useState(null);
  const [recruiterMode, setRecruiterMode] = useState(false);

  useEffect(() => {
    if (!hasApi) return;
    countVisit().then(setVisits).catch(() => setVisits(null));
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = [...document.querySelectorAll('.h2, .panel, .case-card, .cert, .cred, .proof-badge')];
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav name={profile.name} recruiterMode={recruiterMode} onToggleRecruiter={() => setRecruiterMode((v) => !v)} />
      <Hero p={profile} />
      {recruiterMode && <RecruiterPanel p={profile} />}
      <main id="main">
        <About p={profile} />
        <ProofBadges />
        <ITLeadership leadership={profile.leadership} />
        <Experience jobs={profile.experience} />
        <CaseStudies cases={profile.caseStudies} />
        <Skills strengths={profile.strengths} groups={profile.skills} />
        <Credentials p={profile} />
        <Projects projects={profile.projects} />
        <Contact contact={profile.contact} />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <span>© {new Date().getFullYear()} {profile.name}, {profile.location}</span>
          {visits !== null && <span>{visits.toLocaleString()} visits</span>}
        </div>
      </footer>
      <Mascot />
    </>
  );
}
