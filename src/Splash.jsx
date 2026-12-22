import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function Splash({ onFadeStart, onDone }) {
  const [visible, setVisible] = useState(true);
  const onFadeStartRef = useRef(onFadeStart);
  onFadeStartRef.current = onFadeStart;

  useEffect(() => {
    const t = setTimeout(() => {
      onFadeStartRef.current?.();
      setVisible(false);
    }, 1450);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="splash"
          aria-hidden="true"
          style={{ pointerEvents: visible ? "auto" : "none" }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE } }}
        >
          <motion.div
            className="splash-inner"
            initial={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985, transition: { duration: 0.45, ease: EASE } }}
          >
            <motion.p
              className="splash-name"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              FATHIL AHAMED
            </motion.p>
            <motion.span
              className="splash-divider"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.28, duration: 0.5, ease: EASE }}
            />
            <div className="splash-role-wrap">
              <motion.p
                className="splash-role"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55, ease: EASE }}
              >
                Full Stack Developer &amp; UI/UX Designer
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
