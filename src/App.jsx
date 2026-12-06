import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll, useScrollFx } from "./hooks";
import { Nav, Hero, About, Skills, Work, ProjectDetail, Journey, Creative, ContactSec } from "./sections";

const parse = () => { const m = location.hash.match(/^#\/project\/([\w-]+)/); return m ? m[1] : null; };
export default function App() {
  const [slug, setSlug] = useState(parse());
  useSmoothScroll();
  useEffect(() => { const f = () => { setSlug(parse()); if (parse()) window.scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useScrollFx(slug);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div key={slug || "home"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            {slug ? <ProjectDetail slug={slug} /> : <><Hero /><About /><Skills /><Work /><Journey /><Creative /></>}
            <ContactSec />
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="foot">© 2026 Fathil Ahamed</footer>
    </>
  );
}
