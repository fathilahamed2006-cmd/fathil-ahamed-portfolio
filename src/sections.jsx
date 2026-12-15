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

const getHost = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
};

function BrowserMockup({ p, isDetail = false }) {
  const [active, setActive] = useState(0);
  const shots = p.screenshots || [];
  const shot = shots[active] || shots[0];
  const mode = p.previewType || "browser";
  const host = getHost(p.live);
  const barText =
    mode === "browser" && host
      ? `${host}${shot.path === "/" ? "" : shot.path}`
      : `${p.previewLabel || p.title}${shot.path ? ` — ${shot.path}` : ""}`;
  const isMobileShot = shot.device === "mobile";
  const isReduced = reduced();

  const imgEl = (
    <motion.img
      key={shot.id}
      src={shot.src}
      alt={shot.alt}
      width={isMobileShot ? 390 : 1440}
      height={isMobileShot ? 844 : mode === "concept" ? 804 : 900}
      decoding="async"
      loading={isDetail || active > 0 ? "eager" : "lazy"}
      initial={{ opacity: isReduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: isReduced ? 1 : 0 }}
      transition={{ duration: isReduced ? 0 : 0.24, ease: "easeOut" }}
    />
  );

  const screen = (
    <div className={`browser-stage${isMobileShot ? " is-mobile" : ""}`}>
      <AnimatePresence mode="wait">
        {isMobileShot ? (
          <div className="browser-phone" key={shot.id}>
            {imgEl}
          </div>
        ) : (
          imgEl
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div
      className={`browser-mockup${mode === "concept" ? " browser-mockup-concept" : ""}${isDetail ? " browser-mockup-detail" : ""}`}
    >
      <div className="browser-chrome">
        <div className="browser-top">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-tabs" role="tablist" aria-label={`${p.title} screen views`}>
            {shots.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                className={idx === active ? "on" : ""}
                onClick={() => setActive(idx)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="browser-bar" title={mode === "browser" && host ? `https://${barText}` : barText}>
          {mode === "browser" ? (
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
              <path
                d="M4.5 7V5a3.5 3.5 0 1 1 7 0v2M3.5 7h9a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
              <rect x="2.5" y="3" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
              <path d="M5.5 6.5h5M5.5 9.5h3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          )}
          <span>{barText}</span>
        </div>
      </div>
      <div className="browser-viewport">
        {isDetail ? (
          screen
        ) : (
          <a
            className="browser-link"
            href={`#/project/${p.slug}`}
            aria-label={`View ${p.title} details — showing ${shot.label} view`}
          >
            {screen}
          </a>
        )}
      </div>
    </div>
  );
}

const Visual = ({ p }) => p.image
  ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" data-scale />
  : <div className="ph" aria-hidden="true" data-scale><span>{p.title}</span></div>;

export const Work = () => (
  <section id="work" className="sec">
    <h2 className="title" data-reveal>Selected projects</h2>
    {projects.map((p) => (
      <article key={p.slug} className={`proj${p.featured ? " featured" : ""}`} data-reveal>
        {p.screenshots?.length ? (
          <div className="project-showcase">
            <BrowserMockup p={p} />
          </div>
        ) : (
          <a className="project-preview" href={`#/project/${p.slug}`} aria-label={`View ${p.title} project details`}>
            <div className="vis"><Visual p={p} /></div>
          </a>
        )}
        <div className="meta">
          {p.featured ? (
            <div className="proj-eyebrow">
              <span className="featured-pill">Featured Project</span>
              <span className="tag">{p.tag}</span>
            </div>
          ) : (
            <span className="tag">{p.tag}</span>
          )}
          <h3><a className="project-title" href={`#/project/${p.slug}`}>{p.title}</a></h3>
          {p.subtitle && <p className="project-subtitle">{p.subtitle}</p>}
          <p>{p.description}</p>
          {p.stack.length > 0 && <ul className="project-stack" aria-label={`${p.title} technologies`}>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
          <div className="project-actions">
            <a className="more" href={`#/project/${p.slug}`}>View project</a>
            {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">{p.liveLabel || "Live demo"}</a>}
            {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">{p.githubLabel || "GitHub"}</a>}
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
      {p.featured && <div className="proj-eyebrow detail-eyebrow"><span className="featured-pill">Featured Project</span><span className="tag">{p.tag}</span></div>}
      <h1 className="title">{p.title}</h1>
      {p.subtitle && <p className="project-subtitle detail-subtitle">{p.subtitle}</p>}
      <p className="lead">{p.details || p.description}</p>
      {p.screenshots?.length ? (
        <div className="detail-browser">
          <BrowserMockup p={p} isDetail />
        </div>
      ) : (
        <div className="vis big"><Visual p={p} /></div>
      )}
      <div className="split">
        <div><h3>Key features</h3><ul className="plain">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
        {p.stack.length > 0 && <div><h3>Built with</h3><ul className="chips-i">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></div>}
      </div>
      <div className="cta">
        {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">{p.liveLabel || "Open live demo"}</a>}
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">{p.githubLabel || "View on GitHub"}</a>}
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
