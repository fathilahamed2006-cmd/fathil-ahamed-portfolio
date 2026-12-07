import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { profile, skills, projects, timeline, gallery } from "./data";
import { reduced } from "./hooks";
import Contact from "./Contact";

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const items = [["about", "About"], ["skills", "Skills"], ["work", "Work"], ["journey", "Journey"], ["creative", "Creative"], ["contact", "Contact"]];
  return (
    <header className="nav">
      <a href="#/" className="logo" aria-label="Fathil Ahamed, home">FA</a>
      <button className="menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav-links" aria-label="Primary" className={open ? "open" : ""}>
        {items.map(([id, l]) => <a key={id} href={`#/#${id}`} onClick={() => { setOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }), 50); }}>{l}</a>)}
      </nav>
    </header>
  );
};

export function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".ch", { yPercent: 110, duration: 1.1, stagger: 0.04 })
        .from(".hero h2", { y: 24, opacity: 0, duration: 0.9 }, "-=0.5")
        .from(".hero .sub, .hero .cta", { y: 16, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.6");
    }, ref);
    return () => ctx.revert();
  }, []);
  const word = (w) => <span className="word" aria-hidden="true">{[...w].map((c, i) => <span className="mask" key={i}><span className="ch">{c}</span></span>)}</span>;
  return (
    <section className="hero" ref={ref} id="top">
      <div className="glow g1" /><div className="glow g2" />
      <h1 aria-label="Fathil Ahamed">{word("FATHIL")}{word("AHAMED")}</h1>
      <h2>Beyond Code. Beyond Creativity.</h2>
      <p className="sub">Building digital experiences through technology and creativity.</p>
      <div className="cta">
        <a className="btn primary" href="#work" onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>Explore my work</a>
        <a className="btn" href={profile.cv} download>Download CV</a>
      </div>
    </section>
  );
}

export const About = () => (
  <section id="about" className="sec split">
    <p className="lead" data-reveal>Fathil Ahamed is an aspiring Full Stack Developer, Software Developer, and UI/UX enthusiast interested in creating modern websites, applications, and user-friendly digital experiences.</p>
    <dl data-reveal className="facts">
      <div><dt>Studying</dt><dd>B.Tech Information Technology, Hindusthan College of Engineering and Technology, Coimbatore. Expected 2028.</dd></div>
      <div><dt>Based in</dt><dd>{profile.location}</dd></div>
      <div><dt>Internship</dt><dd>Software Development Intern, Cognifyz Technologies (online, completed)</dd></div>
    </dl>
    <a className="btn" href={profile.cv} download data-reveal>Download CV</a>
  </section>
);

export function Skills() {
  const keys = Object.keys(skills); const [k, setK] = useState(keys[0]);
  return (
    <section id="skills" className="sec">
      <h2 className="title" data-reveal>What I work with</h2>
      <div className="tabs" role="tablist" aria-label="Skill categories" data-reveal>
        {keys.map((x) => <button key={x} role="tab" id={"t-" + x} aria-selected={x === k} aria-controls="skill-panel" className={x === k ? "on" : ""} onClick={() => setK(x)}>{x}</button>)}
      </div>
      <div id="skill-panel" role="tabpanel" aria-labelledby={"t-" + k} className="chips">
        <AnimatePresence mode="wait">
          <motion.ul key={k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {skills[k].map((s) => <li key={s}>{s}</li>)}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}

const Visual = ({ p }) => p.image
  ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" data-scale />
  : <div className="ph" aria-hidden="true" data-scale><span>{p.title}</span></div>;

export const Work = () => (
  <section id="work" className="sec">
    <h2 className="title" data-reveal>Selected projects</h2>
    {projects.map((p, i) => (
      <article key={p.slug} className="proj" data-reveal>
        <a className="project-preview" href={`#/project/${p.slug}`} aria-label={`View ${p.title} project details`}>
          <div className="vis"><Visual p={p} /></div>
        </a>
        <div className="meta">
          <span className="tag">{p.tag}</span>
          <h3><a className="project-title" href={`#/project/${p.slug}`}>{p.title}</a></h3>
          {p.subtitle && <p className="project-subtitle">{p.subtitle}</p>}
          <p>{p.description}</p>
          {p.stack.length > 0 && <ul className="project-stack" aria-label={`${p.title} technologies`}>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
          <div className="project-actions">
            <a className="more" href={`#/project/${p.slug}`}>View project</a>
            {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
            {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </div>
        </div>
      </article>
    ))}
  </section>
);

export const ProjectDetail = ({ slug }) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <section className="sec"><h2 className="title">Project not found</h2><a className="btn" href="#/">Back home</a></section>;
  return (
    <section className="sec detail">
      <a href="#/" className="back">Back to work</a>
      <h1 className="title">{p.title}</h1>
      {p.subtitle && <p className="project-subtitle detail-subtitle">{p.subtitle}</p>}
      <p className="lead">{p.details || p.description}</p>
      <div className="vis big"><Visual p={p} /></div>
      <div className="split">
        <div><h3>Key features</h3><ul className="plain">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
        {p.stack.length > 0 && <div><h3>Built with</h3><ul className="chips-i">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></div>}
      </div>
      <div className="cta">
        {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">Open live demo</a>}
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">View on GitHub</a>}
      </div>
    </section>
  );
};

export const Journey = () => (
  <section id="journey" className="sec">
    <h2 className="title" data-reveal>Experience and recognition</h2>
    <ol className="tl">
      {timeline.map((t) => (
        <li key={t.title} data-reveal><span className="when">{t.when}</span>
          <div><h3>{t.title}</h3><p>{t.org}{t.note ? `. ${t.note}` : ""}</p></div></li>
      ))}
    </ol>
  </section>
);

export const Creative = () => (
  <section id="creative" className="sec">
    <h2 className="title" data-reveal>The Creative Side of Fathil</h2>
    <div className="gal">
      {gallery.map((g) => (
        <figure key={g.title} className={g.span} data-reveal>
          {g.src ? <img src={g.src} alt={g.alt || g.title} loading="lazy" data-scale /> : <div className="ph" data-scale><span>{g.title}</span></div>}
          <figcaption>{g.title}</figcaption>
        </figure>
      ))}
    </div>
    <div className="cta" data-reveal>
      <a className="btn primary" href={profile.calligraphy} target="_blank" rel="noopener noreferrer">See more on Instagram</a>
      <a className="btn" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
    </div>
  </section>
);

export const ContactSec = () => (
  <section id="contact" className="sec split">
    <div>
      <h2 className="title" data-reveal>Have an idea? Let's build it.</h2>
      <ul className="plain contact" data-reveal>
        <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
        <li>{profile.location}</li>
        {Object.entries(profile.links).map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
      </ul>
    </div>
    <Contact />
  </section>
);
