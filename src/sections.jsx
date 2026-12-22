import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { profile, skills, projects, experience, certifications, creativeServices } from "./data";
import { reduced } from "./hooks";
import Contact from "./Contact";

const scrollToId = (id) => {
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  }, 60);
};

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const items = [["about", "About"], ["skills", "Skills"], ["work", "Work"], ["journey", "Experience"], ["creative", "Creative"], ["contact", "Contact"]];
  return (
    <header className="nav">
      <a href="#/" className="logo" aria-label="Fathil Ahamed, home">FA</a>
      <button className="menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav-links" aria-label="Primary" className={open ? "open" : ""}>
        {items.map(([id, l]) => <a key={id} href={`#/#${id}`} onClick={() => { setOpen(false); scrollToId(id); }}>{l}</a>)}
      </nav>
    </header>
  );
};

export function Hero({ ready = true }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set(".hero-meta, .hero-identity, .hero-line, .hero .sub, .hero .cta", { autoAlpha: 0 });
        return;
      }
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".hero-meta, .hero-identity", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.68, stagger: 0.06 })
        .fromTo(".hero-line", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.78, stagger: 0.07 }, "-=0.48")
        .fromTo(".hero .sub, .hero .cta", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08 }, "-=0.5");
    }, ref);
    return () => ctx.revert();
  }, [ready]);
  return (
    <section className="hero" ref={ref} id="top">
      <div className="glow g1" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-meta">
          <span className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            Open to Internship Opportunities
          </span>
        </div>
        <div className="hero-identity">
          <p className="hero-name">{profile.name}</p>
          <ul className="hero-roles" aria-label="Professional identity">
            <li>Full Stack Developer</li>
            <li>UI/UX Designer</li>
            <li>B.Tech Information Technology Student</li>
          </ul>
        </div>
        <h1 className="hero-headline" aria-label="Building Digital Experiences Through Code & Design.">
          <span className="hero-line-wrap" aria-hidden="true"><span className="hero-line">Building Digital</span></span>
          <span className="hero-line-wrap" aria-hidden="true"><span className="hero-line">Experiences Through</span></span>
          <span className="hero-line-wrap" aria-hidden="true"><span className="hero-line hero-line-accent">Code &amp; Design.</span></span>
        </h1>
        <p className="sub">
          I&apos;m a B.Tech Information Technology student passionate about developing modern web applications, solving problems and creating meaningful digital experiences through code and design.
        </p>
        <div className="cta">
          <a className="btn primary" href="#work" onClick={(e) => { e.preventDefault(); scrollToId("work"); }}>Explore My Work</a>
          <a className="btn" href={profile.cv} download="Fathil_Ahamed_Resume.pdf">Download Resume</a>
          <a className="btn" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export const About = () => (
  <section id="about" className="band band-white">
    <div className="sec">
      <h2 className="title" data-reveal>About me</h2>
    <div className="split about-grid">
      <div className="about-copy" data-reveal>
        <p className="lead about-lead">
          I&apos;m Fathil Ahamed, a B.Tech Information Technology student with a passion for full-stack development and UI/UX design.
        </p>
        <div className="about-body">
          <p>
            I enjoy transforming ideas into functional, responsive and visually appealing digital experiences. My interests include frontend development, backend engineering, database management and interactive web experiences.
          </p>
          <p>
            Through personal projects, internships and continuous learning, I&apos;m building my technical skills and practical development experience.
          </p>
          <p>
            I&apos;m always interested in learning new technologies, solving real-world problems and collaborating on meaningful projects.
          </p>
        </div>
        <div className="cta">
          <a className="btn" href={profile.cv} download="Fathil_Ahamed_Resume.pdf">Download Resume</a>
          <a className="btn" href="#/#work" onClick={() => scrollToId("work")}>Explore Projects</a>
        </div>
      </div>
      <div className="about-aside" data-reveal>
        <div className="about-card">
          <h3 className="about-card-label">Education</h3>
          <dl className="facts about-facts">
            <div>
              <dt>Degree</dt>
              <dd>B.Tech Information Technology</dd>
            </div>
            <div>
              <dt>Institution</dt>
              <dd>Hindusthan College of Engineering and Technology</dd>
            </div>
            <div>
              <dt>Expected Graduation</dt>
              <dd>2028</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
        <div className="about-card">
          <h3 className="about-card-label">Professional Interests</h3>
          <ul className="about-interests">
            <li>Full Stack Development</li>
            <li>Software Development</li>
            <li>UI/UX Design</li>
            <li>Web Application Development</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
  </section>
);

const SKILL_ICONS = {
  "Frontend Development": (
    <path d="M2.5 4a1.5 1.5 0 0 1 1.5-1.5h8A1.5 1.5 0 0 1 13.5 4v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 12V4Zm0 2.5h11" />
  ),
  "Backend Development": (
    <path d="M3 4.5h10v3H3v-3Zm0 4.5h10v3H3V9Zm2-3h.01M5 10.5h.01" />
  ),
  "Database & Cloud": (
    <path d="M8 2.5c2.8 0 5 .75 5 1.75v7.5c0 1-2.2 1.75-5 1.75s-5-.75-5-1.75v-7.5C3 3.25 5.2 2.5 8 2.5Zm5 3.75c0 1-2.2 1.75-5 1.75s-5-.75-5-1.75M13 8.75c0 1-2.2 1.75-5 1.75s-5-.75-5-1.75" />
  ),
  "Programming Languages": (
    <path d="M5.5 5 2.5 8l3 3M10.5 5l3 3-3 3M9 3.5l-2 9" />
  ),
  "UI/UX & Creative Design": (
    <path d="M10.8 2.8a1.6 1.6 0 0 1 2.3 2.3L6.2 12l-3.2.8.8-3.2 7-6.8Zm-1.7 1.7 2.4 2.4" />
  ),
  "Development Tools": (
    <path d="m3.5 5 3 3-3 3M8 11h4.5" />
  ),
};

export function Skills() {
  const keys = Object.keys(skills);
  const [selected, setSelected] = useState("All");
  const visibleKeys = selected === "All" ? keys : [selected];
  const isReduced = reduced();

  return (
    <section id="skills" className="band band-silver">
      <div className="sec">
      <div className="skills-header" data-reveal>
        <h2 className="title">Technical skills</h2>
        <p className="skills-sub">Core technologies and tools used across my web, 3D, mobile, and UI/UX projects.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="Skill categories" data-reveal>
        {["All", ...keys].map((x) => (
          <button
            key={x}
            role="tab"
            id={`t-${x.replace(/\W+/g, "-").toLowerCase()}`}
            aria-selected={x === selected}
            aria-controls="skill-panel"
            className={x === selected ? "on" : ""}
            onClick={() => setSelected(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <div id="skill-panel" role="tabpanel" className="skills-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            className={`skills-grid${selected !== "All" ? " is-single" : ""}`}
            initial={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : -6 }}
            transition={{ duration: isReduced ? 0 : 0.24, ease: "easeOut" }}
          >
            {visibleKeys.map((cat) => (
              <div key={cat} className="skill-group">
                <div className="skill-group-head">
                  <span className="skill-icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
                      {SKILL_ICONS[cat]}
                    </svg>
                  </span>
                  <h3>{cat}</h3>
                </div>
                <ul className="skill-tags" aria-label={cat}>
                  {skills[cat].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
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
  <section id="work" className="band band-ivory">
    <div className="sec">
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
    </div>
  </section>
);

export const ProjectDetail = ({ slug }) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <section className="band band-ivory"><div className="sec"><h2 className="title">Project not found</h2><a className="btn" href="#/">Back home</a></div></section>;
  return (
    <section className="band band-ivory">
      <div className="sec detail">
      <a href="#/#work" className="back" onClick={() => scrollToId("work")}>Back to work</a>
      <div className="proj-eyebrow detail-eyebrow">
        {p.featured && <span className="featured-pill">Featured Project</span>}
        <span className="tag">{p.tag}</span>
      </div>
      <h1 className="title">{p.title}</h1>
      {p.subtitle && <p className="project-subtitle detail-subtitle">{p.subtitle}</p>}
      <div className="detail-overview">
        <span className="detail-section-label">Overview</span>
        <p className="lead">{p.details || p.description}</p>
      </div>
      {p.screenshots?.length ? (
        <div className="detail-browser">
          <BrowserMockup p={p} isDetail />
        </div>
      ) : (
        <div className="vis big"><Visual p={p} /></div>
      )}
      {(p.problem || p.solution) && (
        <div className="detail-grid">
          {p.problem && (
            <div className="detail-card">
              <h3>Problem</h3>
              <p>{p.problem}</p>
            </div>
          )}
          {p.solution && (
            <div className="detail-card">
              <h3>Solution</h3>
              <p>{p.solution}</p>
            </div>
          )}
        </div>
      )}
      <div className="split detail-meta-split">
        {p.features?.length > 0 && (
          <div>
            <h3>Key features</h3>
            <ul className="plain detail-list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        )}
        {p.stack?.length > 0 && (
          <div>
            <h3>Technologies used</h3>
            <ul className="chips-i">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        )}
      </div>
      {p.contributions?.length > 0 && (
        <div className="detail-contributions">
          <h3>Development contributions</h3>
          <ul className="plain detail-list">{p.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}
      <div className="cta">
        {p.live && <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">{p.liveLabel || "Live demo"}</a>}
        {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">{p.githubLabel || "GitHub"}</a>}
        <a className="btn" href="#/#work" onClick={() => scrollToId("work")}>All projects</a>
      </div>
      </div>
    </section>
  );
};

export function Journey() {
  const [activeCert, setActiveCert] = useState(null);
  const [certIdx, setCertIdx] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const isReduced = reduced();

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  const syncCarousel = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    const cards = Array.from(el.children);
    if (!cards.length) return;
    if (el.scrollLeft >= maxScroll - 8) {
      setCertIdx(cards.length - 1);
      return;
    }
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - el.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setCertIdx(closest);
  };

  useEffect(() => {
    syncCarousel();
    window.addEventListener("resize", syncCarousel);
    return () => window.removeEventListener("resize", syncCarousel);
  }, []);

  const scrollToCert = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(certifications.length - 1, idx));
    const card = el.children[clamped];
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: isReduced ? "auto" : "smooth" });
    setCertIdx(clamped);
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    const el = trackRef.current;
    if (!d.active || !el) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) {
      el.scrollLeft = d.startScroll - dx;
    }
  };

  const onPointerEnd = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    syncCarousel();
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 50);
  };

  const onCardClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <>
      <section id="journey" className="band band-white">
        <div className="sec">
          <h2 className="title" data-reveal>Experience</h2>
          <div className="journey-block" data-reveal>
            <ol className="tl exp-tl">
              {experience.map((e) => (
                <li key={e.title}>
                  <div className="exp-period">
                    <span className="when">{e.year}</span>
                    <span className="exp-dates">{e.when}</span>
                  </div>
                  <article className="exp-card">
                    <div className="exp-head">
                      <div>
                        <h3>{e.title}</h3>
                        <p className="exp-org">{e.org}</p>
                      </div>
                      <div className="exp-badges">
                        <span>{e.employmentType}</span>
                        <span>{e.workMode}</span>
                      </div>
                    </div>
                    <p className="exp-summary">{e.summary}</p>
                    {e.responsibilities?.length > 0 && (
                      <div className="exp-list-wrap">
                        <h4>Responsibilities &amp; Highlights</h4>
                        <ul className="plain detail-list">
                          {e.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="certifications" className="band band-silver">
        <div className="sec">
          <div className="cert-toolbar" data-reveal>
            <div>
              <span className="journey-sub cert-eyebrow">Verified Credentials</span>
              <h2 className="title cert-title">Certifications &amp; achievements</h2>
            </div>
            <div className="cert-arrows" aria-label="Certificate carousel controls">
              <button
                type="button"
                className="cert-arrow"
                onClick={() => scrollToCert(certIdx - 1)}
                disabled={!canPrev}
                aria-label="Previous certificate"
              >
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 3.5 5.5 8l4.5 4.5" />
                </svg>
              </button>
              <button
                type="button"
                className="cert-arrow"
                onClick={() => scrollToCert(certIdx + 1)}
                disabled={!canNext}
                aria-label="Next certificate"
              >
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className={`cert-track${dragging ? " is-dragging" : ""}`}
            role="region"
            aria-roledescription="carousel"
            aria-label="Certifications and achievements"
            onScroll={syncCarousel}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onPointerLeave={onPointerEnd}
            onClickCapture={onCardClickCapture}
          >
            {certifications.map((c) => (
              <article key={c.id} className="cert-card">
                {c.preview ? (
                  <button
                    type="button"
                    className="cert-thumb"
                    onClick={() => setActiveCert(c)}
                    aria-label={`Preview ${c.title} certificate`}
                  >
                    <img
                      src={c.preview}
                      alt={c.previewAlt || `${c.title} certificate preview`}
                      width={1200}
                      height={850}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </button>
                ) : (
                  <div className="cert-thumb cert-thumb-empty" aria-hidden="true">
                    <span className="cert-index">{c.index}</span>
                    <span className="cert-empty-title">{c.org}</span>
                    <span className="cert-empty-note">Certificate document not uploaded</span>
                  </div>
                )}

                <div className="cert-content">
                  <div className="cert-body">
                    <div className="cert-meta">
                      <span className="cert-kind">{c.kind}</span>
                      {c.when && <span className="cert-when">{c.when}</span>}
                    </div>
                    <h3>{c.title}</h3>
                    <p className="cert-org">{c.org}</p>
                    {c.institution && (
                      <p className="cert-code">
                        Institution: <span>{c.institution}</span>
                      </p>
                    )}
                    {c.recipient && (
                      <p className="cert-code">
                        Recipient: <span>{c.recipient}</span>
                      </p>
                    )}
                    {c.code && (
                      <p className="cert-code">
                        Certificate code: <span>{c.code}</span>
                      </p>
                    )}
                    {c.project && (
                      <p className="cert-project">
                        Project: <span>{c.project}</span>
                      </p>
                    )}
                    <p className="cert-desc">{c.description}</p>
                  </div>

                  <div className="cert-actions">
                    {c.certificateUrl ? (
                      <button
                        type="button"
                        className="btn primary"
                        onClick={() => setActiveCert(c)}
                      >
                        View Certificate
                      </button>
                    ) : c.projectSlug ? (
                      <>
                        <a className="btn" href={`#/project/${c.projectSlug}`}>
                          View Project
                        </a>
                        <span className="cert-pending">Certificate PDF pending</span>
                      </>
                    ) : (
                      <span className="cert-pending">Certificate PDF pending</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="cert-dots" role="tablist" aria-label="Certificate slides">
            {certifications.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={idx === certIdx}
                aria-label={`Go to ${c.title}`}
                className={idx === certIdx ? "on" : ""}
                onClick={() => scrollToCert(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: isReduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: isReduced ? 1 : 0 }}
            transition={{ duration: isReduced ? 0 : 0.2 }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              className="cert-modal"
              initial={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : 10 }}
              transition={{ duration: isReduced ? 0 : 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-head">
                <div>
                  <h3 id="cert-modal-title">{activeCert.title}</h3>
                  <p>
                    {activeCert.org}
                    {activeCert.institution ? ` · ${activeCert.institution}` : ""}
                    {activeCert.recipient ? ` · ${activeCert.recipient}` : ""}
                    {activeCert.when ? ` · ${activeCert.when}` : ""}
                    {activeCert.code ? ` · Code: ${activeCert.code}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn cert-modal-close"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                >
                  Close
                </button>
              </div>
              <div className="cert-modal-img">
                <img
                  src={activeCert.preview}
                  alt={activeCert.previewAlt || `${activeCert.title} certificate`}
                />
              </div>
              <div className="cert-modal-foot">
                {activeCert.certificateUrl && (
                  <a
                    className="btn primary"
                    href={activeCert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Original PDF
                  </a>
                )}
                {activeCert.verifyUrl && (
                  <a
                    className="btn"
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verification Portal
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const whatsappEnquiryUrl = (serviceTitle) =>
  `${profile.whatsapp}?text=${encodeURIComponent(`Hi Fathil, I would like to enquire about ${serviceTitle}.`)}`;

export function Creative() {
  const [activeService, setActiveService] = useState(null);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const isReduced = reduced();

  const openGallery = (service, idx = 0) => {
    setActiveService(service);
    setSampleIdx(idx);
    setZoomed(false);
  };

  useEffect(() => {
    if (!activeService) return;
    const total = activeService.samples.length;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveService(null);
      if (e.key === "ArrowRight") {
        setZoomed(false);
        setSampleIdx((i) => (i + 1) % total);
      }
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        setSampleIdx((i) => (i - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeService]);

  const samples = activeService?.samples || [];
  const currentSample = samples[sampleIdx] || samples[0];

  return (
    <section id="creative" className="band band-ivory">
      <div className="sec">
      <div className="creative-header" data-reveal>
        <h2 className="title">The Creative Side of Fathil</h2>
        <p className="creative-sub">
          Custom wedding and Nikkah stationery, invitation layouts, and Arabic name calligraphy.
        </p>
      </div>

      <div className="service-grid" data-reveal>
        {creativeServices.map((s) => (
          <article key={s.id} className="service-card">
            <button
              type="button"
              className="service-thumb"
              onClick={() => openGallery(s, 0)}
              aria-label={`View ${s.title} designs`}
            >
              <img
                src={s.cover}
                alt={s.coverAlt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </button>
            <div className="service-body">
              <span className="service-index">{s.index}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
            <div className="service-actions">
              <button
                type="button"
                className="btn primary"
                onClick={() => openGallery(s, 0)}
              >
                View Designs
              </button>
              <a
                className="btn"
                href={whatsappEnquiryUrl(s.title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="cta" data-reveal>
        <a className="btn" href={profile.calligraphy} target="_blank" rel="noopener noreferrer">
          See more on Instagram
        </a>
      </div>

      <AnimatePresence>
        {activeService && currentSample && (
          <motion.div
            className="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="creative-modal-title"
            initial={{ opacity: isReduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: isReduced ? 1 : 0 }}
            transition={{ duration: isReduced ? 0 : 0.2 }}
            onClick={() => setActiveService(null)}
          >
            <motion.div
              className="cert-modal gal-modal"
              initial={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: isReduced ? 1 : 0, y: isReduced ? 0 : 10 }}
              transition={{ duration: isReduced ? 0 : 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-head">
                <div>
                  <h3 id="creative-modal-title">{activeService.title}</h3>
                  <p>
                    {currentSample.title} · {sampleIdx + 1} / {samples.length}
                  </p>
                </div>
                <div className="gal-modal-controls">
                  <button
                    type="button"
                    className="btn cert-modal-close"
                    onClick={() => setZoomed((z) => !z)}
                  >
                    {zoomed ? "Reset Zoom" : "Enlarge"}
                  </button>
                  <button
                    type="button"
                    className="btn cert-modal-close"
                    onClick={() => setActiveService(null)}
                    aria-label="Close design gallery"
                  >
                    Close
                  </button>
                </div>
              </div>

              <div className={`gal-stage${zoomed ? " is-zoomed" : ""}`}>
                {samples.length > 1 && (
                  <button
                    type="button"
                    className="gal-nav gal-prev"
                    onClick={() => {
                      setZoomed(false);
                      setSampleIdx((i) => (i - 1 + samples.length) % samples.length);
                    }}
                    aria-label="Previous design sample"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 3.5 5.5 8l4.5 4.5" />
                    </svg>
                  </button>
                )}

                <div
                  className="gal-canvas"
                  onClick={() => setZoomed((z) => !z)}
                  title={zoomed ? "Click to reset size" : "Click to enlarge"}
                >
                  <img src={currentSample.src} alt={currentSample.alt} />
                </div>

                {samples.length > 1 && (
                  <button
                    type="button"
                    className="gal-nav gal-next"
                    onClick={() => {
                      setZoomed(false);
                      setSampleIdx((i) => (i + 1) % samples.length);
                    }}
                    aria-label="Next design sample"
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 3.5 10.5 8 6 12.5" />
                    </svg>
                  </button>
                )}
              </div>

              <p className="gal-format">{currentSample.format}</p>

              {samples.length > 1 && (
                <div className="gal-thumbs" role="tablist" aria-label="Design samples">
                  {samples.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === sampleIdx}
                      aria-label={item.title}
                      className={`gal-thumb-btn${idx === sampleIdx ? " on" : ""}`}
                      onClick={() => {
                        setZoomed(false);
                        setSampleIdx(idx);
                      }}
                    >
                      <img src={item.src} alt="" />
                    </button>
                  ))}
                </div>
              )}

              <div className="cert-modal-foot">
                <a
                  className="btn primary"
                  href={whatsappEnquiryUrl(activeService.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  className="btn"
                  href={profile.calligraphy}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Instagram
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}

const CONTACT_WHATSAPP_URL = `${profile.whatsapp}?text=${encodeURIComponent(
  "Hello Fathil, I visited your portfolio and would like to discuss an opportunity or project."
)}`;

export function ContactSec() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="band band-midnight">
      <div className="sec split contact-sec">
      <div className="contact-info">
        <span className="hero-status contact-status" data-reveal>
          <span className="hero-status-dot" aria-hidden="true" />
          Open to Internship Opportunities
        </span>
        <h2 className="title contact-title" data-reveal>
          Let&apos;s Build Something Together.
        </h2>
        <p className="contact-desc" data-reveal>
          Have an opportunity, project idea or collaboration in mind? I&apos;d love to hear from you. Feel free to reach out.
        </p>

        <dl className="contact-details" data-reveal>
          <div className="contact-detail-row">
            <dt>Email</dt>
            <dd className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" className="copy-btn" onClick={copyEmail}>
                {copied ? "Copied" : "Copy"}
              </button>
            </dd>
          </div>
          <div className="contact-detail-row">
            <dt>WhatsApp</dt>
            <dd>
              <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                +919944728388
              </a>
            </dd>
          </div>
          <div className="contact-detail-row">
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>

        <div className="contact-actions" data-reveal>
          <a
            className="btn primary"
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 2.2a5.6 5.6 0 0 0-4.85 8.4L2.4 13.6l3.1-.74A5.6 5.6 0 1 0 8 2.2Z" />
              <path d="M6.2 6.1c.15-.3.32-.3.47-.3h.38c.12 0 .28.05.38.28l.46 1.1c.06.15.03.32-.07.44l-.34.4a3.9 3.9 0 0 0 1.8 1.65l.42-.35c.12-.1.3-.12.44-.06l1.08.5c.22.1.27.25.25.4-.04.4-.28.9-.75 1.12-.36.17-.86.24-1.56 0a6.2 6.2 0 0 1-3.1-2.85c-.26-.56-.36-1.15-.12-1.7.12-.28.34-.48.46-.53Z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="social-links" role="group" aria-label="Social and contact profiles" data-reveal>
          <a
            className="social-pill"
            href={profile.links.LinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.2" y="2.2" width="11.6" height="11.6" rx="2.2" />
              <path d="M5.2 7.2v4M5.2 5v.1M8 11.2v-4m0 1.4c0-1 .8-1.5 1.6-1.5s1.4.5 1.4 1.6v2.5" />
            </svg>
            <span>LinkedIn</span>
          </a>
          <a
            className="social-pill"
            href={profile.links.GitHub}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6.2 12.6c-2.5.75-2.5-1.25-3.5-1.5m7 3v-1.9c0-.6.1-.95-.4-1.3 1.4-.16 2.85-.7 2.85-3.1 0-.68-.24-1.26-.65-1.7.07-.17.28-.85-.06-1.75 0 0-.52-.17-1.72.64a5.9 5.9 0 0 0-3.14 0c-1.2-.81-1.72-.64-1.72-.64-.34.9-.13 1.58-.06 1.75-.4.44-.65 1.02-.65 1.7 0 2.4 1.45 2.94 2.85 3.1-.3.26-.4.57-.4 1.15V14.1" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            className="social-pill"
            href={`mailto:${profile.email}`}
            aria-label="Send email"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="3.5" width="12" height="9" rx="1.8" />
              <path d="m2.5 4.5 5.5 4 5.5-4" />
            </svg>
            <span>Email</span>
          </a>
          <a
            className="social-pill"
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 2.2a5.6 5.6 0 0 0-4.85 8.4L2.4 13.6l3.1-.74A5.6 5.6 0 1 0 8 2.2Z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
      <Contact />
      </div>
    </section>
  );
}
