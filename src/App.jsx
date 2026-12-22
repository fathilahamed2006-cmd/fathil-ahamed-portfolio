import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reduced, useSmoothScroll, useScrollFx } from "./hooks";
import { Nav, Hero, About, Skills, Work, ProjectDetail, Journey, Creative, ContactSec } from "./sections";
import Splash from "./Splash";

const parse = () => { const m = location.hash.match(/^#\/project\/([\w-]+)/); return m ? m[1] : null; };
export default function App() {
  const [slug, setSlug] = useState(parse());
  const [showSplash, setShowSplash] = useState(() => !reduced());
  const [heroReady, setHeroReady] = useState(() => reduced());
  useSmoothScroll();
  useEffect(() => { const f = () => { setSlug(parse()); if (parse()) window.scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useScrollFx(slug);
  return (
    <>
      {showSplash && <Splash onFadeStart={() => setHeroReady(true)} onDone={() => setShowSplash(false)} />}
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div key={slug || "home"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            {slug ? <ProjectDetail slug={slug} /> : <><Hero ready={heroReady} /><About /><Skills /><Work /><Journey /><Creative /></>}
            <ContactSec />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="foot"><div className="foot-inner">© 2026 Fathil Ahamed</div></footer>
    </>
  );
}
