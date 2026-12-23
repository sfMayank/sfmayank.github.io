import React, { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Github, Linkedin, Phone, Award, Menu, X, Copy, Check } from 'lucide-react';

/* ---------- Content ---------- */
// 18th Dec 2024: Updated the portfolio content to reflect current experience and projects.

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const skillGroups = [
  { group: 'Commerce', items: ['Salesforce B2B Commerce', 'Headless Commerce & API Architecture', 'Order Management (OMS)', 'Checkout, pricing & buyer groups'] },
  { group: 'Platform', items: ['Apex', 'Lightning Web Components (LWC)', 'Lightning Web Runtime (LWR)', 'SOQL', 'Salesforce Flows'] },
  { group: 'Revenue & integration', items: ['Salesforce CPQ & Revenue Cloud', 'REST APIs & system integrations', 'Backend-for-frontend (BFF) layers', 'Payment integrations', 'Loyalty Management'] },
  { group: 'Design', items: ['Solution architecture', 'System design', 'Root-cause analysis'] },
];

const projects = [
  {
    title: 'Headless B2B Commerce & API Integration',
    description: 'Connects Salesforce commerce capabilities to frontend applications through APIs and backend-for-frontend (BFF) layers for an enterprise headless commerce solution.',
    tech: ['Salesforce B2B Commerce', 'Headless Commerce', 'REST APIs', 'Apex', 'BFF Architecture', 'Azure'],
    highlights: ['Salesforce backend integration with frontend applications', 'Commerce API and business-logic enhancements', 'Checkout and order-processing capabilities'],
  },
  {
    title: 'B2B Commerce Storefront Development',
    description: 'Developed and customized Salesforce B2B Commerce experiences, including storefront functionality, product discovery, and commerce business processes.',
    tech: ['Salesforce B2B Commerce', 'LWR', 'LWC', 'Apex', 'Salesforce Flows'],
    highlights: ['Custom storefront experiences', 'Reusable Lightning Web Components', 'Commerce process enhancements'],
  },
  {
    title: 'Salesforce CPQ & Quote-to-Cash',
    description: 'Worked on CPQ implementations and enhancements, including product configuration, pricing logic, and quote lifecycle automation.',
    tech: ['Salesforce CPQ', 'Product Rules', 'Price Rules', 'Apex', 'Salesforce Flows'],
    highlights: ['Configured product and pricing rules', 'Enhanced quote and approval processes', 'Supported Quote-to-Cash business workflows'],
  },
  {
    title: 'Order Management & Commerce Operations',
    description: 'Improved order processing and the flow of information between Salesforce components and integrated systems.',
    tech: ['Salesforce OMS', 'B2B Commerce', 'Apex', 'REST APIs', 'Salesforce Flows'],
    highlights: ['Commerce and order-management enhancements', 'Order-process automation', 'Integration and issue troubleshooting'],
  },
];

const certifications = [
  'Salesforce Certified Administrator',
  'Salesforce Certified Platform Developer I',
  'Introduction to Model Context Protocol',
  'Certificate Masterclass in Machine Learning and Deep Learning',
  'Data Structures and Algorithms',
  'Building Web Applications in PHP',
];

const experience = [
  {
    title: 'Senior Software Engineer',
    company: 'GSPANN Technologies, Inc.',
    period: 'May 2026 – Present',
    location: 'Gurugram, Haryana, India',
    highlights: [
      'Design, develop, and enhance enterprise commerce solutions using Salesforce technologies.',
      'Build custom business logic and platform functionality using Apex, Lightning Web Components (LWC), and Lightning Web Runtime (LWR).',
      'Contribute to headless commerce architectures, integrating Salesforce backend services with frontend applications through APIs and backend-for-frontend (BFF) layers.',
      'Develop and enhance commerce capabilities, including checkout flows, pricing, promotions, buyer groups, and order processing.',
      'Support production systems through troubleshooting, root-cause analysis, bug fixes, and application enhancements.',
      'Collaborate with cross-functional teams to deliver maintainable, scalable, and reliable commerce solutions.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'RafterOne | An IPG Company',
    period: 'May 2022 – April 2026',
    location: 'Chandigarh, India',
    highlights: [
      'Developed and implemented Salesforce B2B Commerce and Sales Cloud solutions, including CPQ and Revenue Cloud engagements.',
      'Built and customized commerce functionality using Salesforce platform capabilities and supported end-to-end business flows.',
      'Worked on CPQ configurations, quote processes, and automation to support business requirements.',
      'Conducted project walkthroughs and collaborated with cross-functional teams to improve solution functionality, performance, and user experience.',
    ],
  },
  {
    title: 'Salesforce Developer',
    company: 'Docmation',
    period: 'October 2021 – April 2022',
    location: 'Chandigarh, India',
    highlights: [
      'Worked on internal Salesforce projects and development assignments during the training period.',
      'Built foundational knowledge of Salesforce administration and platform development.',
    ],
  },
];

/* ---------- Styles ---------- */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
.pf { --ink:#0B1220; --panel:#111A2C; --line:#24324D; --text:#E7ECF5; --muted:#9BA9C2; --accent:#5CC8FF; --warm:#FFB547;
  background:var(--ink); color:var(--text); font-family:'IBM Plex Sans',system-ui,sans-serif; line-height:1.65; min-height:100vh; }
.pf h1,.pf h2,.pf h3,.pf .display { font-family:'Bricolage Grotesque','IBM Plex Sans',system-ui,sans-serif; letter-spacing:-0.02em; }
.pf a, .pf button { cursor:pointer; }
.pf :focus-visible { outline:2px solid var(--accent); outline-offset:3px; border-radius:4px; }
.pf .muted { color:var(--muted); }
.pf .accent { color:var(--accent); }
.pf .rule { border-top:1px solid var(--line); }
.pf .nav { background:rgba(11,18,32,.85); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.pf .nav-link { color:var(--muted); padding:.25rem 0; border-bottom:2px solid transparent; transition:color .2s,border-color .2s; }
.pf .nav-link:hover { color:var(--text); }
.pf .nav-link[aria-current="true"] { color:var(--text); border-color:var(--accent); }
.pf .btn { display:inline-flex; align-items:center; gap:.6rem; padding:.8rem 1.4rem; border-radius:6px; font-weight:600; transition:background .2s,color .2s,border-color .2s; }
.pf .btn-primary { background:var(--accent); color:#06121F; }
.pf .btn-primary:hover { background:#8ADBFF; }
.pf .btn-ghost { border:1px solid var(--line); color:var(--text); }
.pf .btn-ghost:hover { border-color:var(--accent); color:var(--accent); }
.pf .chip { font-size:.82rem; padding:.2rem .65rem; border:1px solid var(--line); border-radius:999px; color:var(--muted); }
.pf .progress { position:fixed; top:0; left:0; height:3px; background:var(--accent); z-index:60; transform-origin:left; }
.pf .rail { position:relative; padding-left:2rem; border-left:1px solid var(--line); }
.pf .rail::before { content:''; position:absolute; left:-6px; top:.55rem; width:11px; height:11px; border-radius:50%; background:var(--ink); border:2px solid var(--muted); }
.pf .rail.current::before { background:var(--accent); border-color:var(--accent); }
.pf .reveal { opacity:0; transform:translateY(12px); transition:opacity .6s ease, transform .6s ease; }
.pf .reveal.in { opacity:1; transform:none; }
.pf .proj { border-top:1px solid var(--line); padding:2rem 0; }
.pf .proj:hover h3 { color:var(--accent); }
.pf h3 { transition:color .2s; }
@media (prefers-reduced-motion: reduce) {
  .pf .reveal { opacity:1; transform:none; transition:none; }
  .pf * { scroll-behavior:auto !important; }
}
`;

/* ---------- Hooks & helpers ---------- */

function useSectionObserver(ids) {
  const [seen, setSeen] = useState({});
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen((p) => (p[e.target.id] ? p : { ...p, [e.target.id]: true }));
            setActive(e.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    // reveal anything already in view on first paint
    const io2 = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSeen((p) => ({ ...p, [e.target.id]: true }))),
      { threshold: 0.08 }
    );
    els.forEach((el) => io2.observe(el));
    return () => { io.disconnect(); io2.disconnect(); };
  }, [ids]);
  return { seen, active };
}

const SectionTitle = ({ children }) => (
  <h2 className="text-3xl md:text-5xl font-extrabold mb-12">{children}</h2>
);

/* ---------- Component ---------- */

const Portfolio = () => {
  const ids = useRef(NAV.map((n) => n.id)).current;
  const { seen, active } = useSectionObserver(ids);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(window.scrollY / h, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rsmayank25@outlook.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:rsmayank25@outlook.com';
    }
  };

  const rv = (id) => `reveal ${seen[id] ? 'in' : ''}`;

  return (
    <div className="pf">
      <style>{css}</style>
      <div className="progress" style={{ transform: `scaleX(${progress})`, width: '100%' }} aria-hidden="true" />

      {/* Navigation */}
      <header className="nav fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center" aria-label="Primary">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="display text-xl font-extrabold">
            Mayank Srivastava
          </button>
          <div className="hidden md:flex gap-8">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className="nav-link" aria-current={active === n.id}>
                {n.label}
              </button>
            ))}
          </div>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden rule px-6 py-4 flex flex-col gap-4">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className="text-left nav-link" aria-current={active === n.id}>
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="min-h-screen flex items-center px-6 pt-24 pb-16">
          <div className="max-w-6xl mx-auto w-full">
            <p className="muted mb-6 text-lg">Senior Software Engineer at GSPANN · Gurugram, India</p>
            <h1 className="text-5xl md:text-8xl font-extrabold mb-8" style={{ lineHeight: 1.02, maxWidth: '14ch' }}>
              I build Salesforce commerce that scales.
            </h1>
            <p className="text-xl muted mb-4" style={{ maxWidth: '60ch' }}>
              Mayank Srivastava. 4+ years building B2B Commerce, headless storefronts, and Revenue Cloud (CPQ &amp; Billing) solutions for global clients.
            </p>
            <p className="muted mb-10" style={{ maxWidth: '60ch' }}>
              From pricing configuration to checkout and order management, I design the APIs and workflows that keep complex orders moving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => go('projects')} className="btn btn-primary">See my projects</button>
              <button onClick={() => go('contact')} className="btn btn-ghost">Contact me</button>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 py-24 rule">
          <div className={`max-w-6xl mx-auto ${rv('about')}`}>
            <SectionTitle>About</SectionTitle>
            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-5 muted" style={{ maxWidth: '60ch' }}>
                <p>
                  I'm a software developer with 4+ years of experience, specializing in B2B Commerce and Revenue Cloud (CPQ &amp; Billing). I design scalable commerce solutions, integrate complex pricing configurations, and streamline order management workflows.
                </p>
                <p>
                  I work in Apex, LWC, SOQL, Salesforce Flows, and CPQ customization, with hands-on experience in Loyalty Management, OMS, and payment integrations. I'm based in Gurugram, Haryana, and work with global clients.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-6">Certifications &amp; learning</h3>
                <ul className="space-y-3">
                  {certifications.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <Award className="w-5 h-5 mt-1 shrink-0" style={{ color: 'var(--warm)' }} aria-hidden="true" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="px-6 py-24 rule">
          <div className={`max-w-6xl mx-auto ${rv('experience')}`}>
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-14 ml-1.5">
              {experience.map((job, i) => (
                <article key={job.company} className={`rail ${i === 0 ? 'current' : ''}`}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1 mb-5">
                    <div>
                      <h3 className="text-2xl font-bold">{job.title}</h3>
                      <p className="accent text-lg">{job.company}</p>
                    </div>
                    <div className="muted md:text-right">
                      <p>{job.period}</p>
                      <p className="text-sm">{job.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 muted list-disc pl-5" style={{ maxWidth: '75ch' }}>
                    {job.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="px-6 py-24 rule">
          <div className={`max-w-6xl mx-auto ${rv('skills')}`}>
            <SectionTitle>Skills</SectionTitle>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {skillGroups.map((g) => (
                <div key={g.group}>
                  <h3 className="text-xl font-bold mb-4">{g.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="px-6 py-24 rule">
          <div className={`max-w-6xl mx-auto ${rv('projects')}`}>
            <SectionTitle>Projects</SectionTitle>
            <div>
              {projects.map((p) => (
                <article key={p.title} className="proj grid lg:grid-cols-5 gap-8">
                  <div className="lg:col-span-3">
                    <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                    <p className="muted mb-5" style={{ maxWidth: '60ch' }}>{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </div>
                  <ul className="lg:col-span-2 space-y-2 list-disc pl-5 muted">
                    {p.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 py-24 rule">
          <div className={`max-w-6xl mx-auto ${rv('contact')}`}>
            <SectionTitle>Contact</SectionTitle>
            <p className="text-xl muted mb-10" style={{ maxWidth: '55ch' }}>
              Working on a B2B Commerce or CPQ project? Send me a message and I'll reply with how I can help.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10">
              <a href="mailto:rsmayank25@outlook.com" className="btn btn-primary">
                <Mail className="w-5 h-5" aria-hidden="true" /> Email me
              </a>
              <button onClick={copyEmail} className="btn btn-ghost" aria-live="polite">
                {copied ? <Check className="w-5 h-5" aria-hidden="true" /> : <Copy className="w-5 h-5" aria-hidden="true" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <a href="https://www.linkedin.com/in/sfmayank" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Linkedin className="w-5 h-5" aria-hidden="true" /> LinkedIn
              </a>
              <a href="https://github.com/SfMayank" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Github className="w-5 h-5" aria-hidden="true" /> GitHub
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Gurugram, Haryana, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" aria-hidden="true" />
                {showPhone ? (
                  <a href="tel:+917887216127" className="accent">+91 78872 16127</a>
                ) : (
                  <button onClick={() => setShowPhone(true)} className="accent underline">Show phone number</button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rule px-6 py-8">
        <p className="max-w-6xl mx-auto muted text-sm">
          © {new Date().getFullYear()} Mayank Srivastava. Built with React and Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
