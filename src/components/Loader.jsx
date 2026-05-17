import React, { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
  "Hello",
  "Bonjour",
  "Hola",
  "Ciao",
  "Namaste",
  "নমস্কার",
];

export function Loader() {
  const { active, progress } = useProgress();
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);
  const [visualProgress, setVisualProgress] = useState(0);

  // Smoothly increment visual progress up to the real progress
  useEffect(() => {
    const interval = setInterval(() => {
      setVisualProgress((prev) => {
        const target = progress;
        if (prev < target) {
          // Total duration is 15 seconds (6 greetings * 2.5s)
          // 15000ms / 30ms = 500 steps. 100 / 500 = 0.2
          return Math.min(target, prev + 0.34);
        }
        return prev;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [progress]);

  // Ensure loader stays until visual progress hits 100 AND all greetings have been shown
  useEffect(() => {
    if (visualProgress >= 100 && index === greetings.length - 1) {
      const t = setTimeout(() => setShow(false), 500);
      return () => clearTimeout(t);
    }
  }, [visualProgress, index]);

  // Cycle greetings, but stop on the last one
  useEffect(() => {
    if (show) {
      const interval = setInterval(() => {
        setIndex((prev) => {
          if (prev < greetings.length - 1) return prev + 1;
          return prev;
        });
      }, 1500); // 2.5 seconds per greeting
      return () => clearInterval(interval);
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            background: "#050505",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#F5F5F5",
          }}
        >
          {/* Greeting Cycle */}
          <div style={{ height: "60px", display: "flex", alignItems: "center", overflow: "hidden" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{
                  fontFamily: "'Satisfy', cursive",
                  fontSize: "clamp(46px, 6vw, 68px)",
                  color: "#F0CC5A", // Light golden color
                  letterSpacing: "0.02em",
                }}
              >
                {greetings[index]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{
              marginTop: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12
            }}
          >
            {/* Progress Bar */}
            <div style={{ width: 140, height: 1, background: "rgba(255,176,102,0.15)", position: "relative" }}>
              <motion.div
                style={{
                  position: "absolute",
                  left: 0, top: 0, bottom: 0,
                  background: "linear-gradient(90deg, #D4AF37, #FFB066)",
                  width: `${visualProgress}%`,
                }}
                layout
                transition={{ type: "spring", bounce: 0, duration: 0.8 }}
              />
            </div>

            <div style={{
              fontSize: 12,
              fontFamily: "'JetBrains Mono', monospace",
              color: "rgba(245,245,245,0.45)",
              letterSpacing: "0.15em"
            }}>
              {Math.floor(visualProgress)}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
