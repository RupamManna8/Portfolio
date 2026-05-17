import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { navLinks } from "../data/portfolioData.js";
import { useSmoothScroll } from "./SmoothScrollProvider.jsx";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return <motion.div id="scroll-progress" style={{ scaleX, width: "100%" }} />;
}



export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleScroll();
    handleResize();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const goTo = (id) => {
    scrollTo(`#${id}`);
    setMenuOpen(false);
  };

  const clayBg = scrolled
    ? "rgba(5, 5, 5, 0.78)"
    : "rgba(5, 5, 5, 0.24)";

  const clayShadow = scrolled
    ? [
        "0 20px 50px rgba(0, 0, 0, 0.52)",
        "inset 0 2px 6px rgba(255, 255, 255, 0.06)",
        "inset 0 -3px 8px rgba(0, 0, 0, 0.65)",
        "inset 3px 0 6px rgba(0, 0, 0, 0.3)",
        "inset -3px 0 6px rgba(0, 0, 0, 0.3)",
      ].join(", ")
    : [
        "0 10px 34px rgba(0, 0, 0, 0.35)",
        "inset 0 2px 5px rgba(255, 255, 255, 0.05)",
        "inset 0 -3px 7px rgba(0, 0, 0, 0.5)",
        "inset 3px 0 5px rgba(0, 0, 0, 0.22)",
        "inset -3px 0 5px rgba(0, 0, 0, 0.22)",
      ].join(", ");

  const mobileMenuShadow = [
    "0 20px 50px rgba(0, 0, 0, 0.52)",
    "inset 0 2px 6px rgba(255, 255, 255, 0.06)",
    "inset 0 -3px 8px rgba(0, 0, 0, 0.65)",
    "inset 3px 0 6px rgba(0, 0, 0, 0.3)",
    "inset -3px 0 6px rgba(0, 0, 0, 0.3)",
  ].join(", ");

  return (
    <>
      {/* Centered pill navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          zIndex: 9001,
          width: isMobile ? "calc(100vw - 32px)" : "fit-content",
          minWidth: isMobile ? "unset" : 520,
          maxWidth: isMobile ? 480 : 720,
          padding: scrolled ? "10px 18px" : "12px 22px",
          transition: "padding 0.35s ease, background 0.35s ease, box-shadow 0.35s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          background: clayBg,
          backdropFilter: "blur(12px) saturate(160%)",
          WebkitBackdropFilter: "blur(12px) saturate(160%)",
          border: "none",
          borderRadius: 999,
          boxShadow: clayShadow,
        }}
      >
        {/* Logo */}
        <button onClick={() => goTo("hero")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, flexShrink: 0 }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 300, letterSpacing: "0.08em" }}>
            <span className="gold-text">RM</span>
          </div>
        </button>

        {/* Desktop nav links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => goTo(link.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(245,245,245,0.55)",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "color 0.25s ease, text-shadow 0.25s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FFB066";
                  e.currentTarget.style.textShadow = "0 0 12px rgba(255, 176, 102, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(245,245,245,0.55)";
                  e.currentTarget.style.textShadow = "none";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop CTA */}
        {!isMobile && (
          <button className="btn-gold" style={{ fontSize: 11, padding: "9px 18px", flexShrink: 0 }} onClick={() => goTo("contact")}>
            Hire Me
          </button>
        )}

        {/* Mobile: hamburger */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px 6px",
              display: "flex",
              flexDirection: "column",
              gap: 5,
              alignItems: "flex-end",
            }}
            aria-label="Toggle menu"
          >
            <span style={{
              display: "block", width: menuOpen ? 20 : 22, height: 1.5,
              background: "#FFB066", borderRadius: 2,
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              transition: "all 0.3s ease",
            }} />
            <span style={{
              display: "block", width: 14, height: 1.5,
              background: "rgba(245,245,245,0.5)", borderRadius: 2,
              opacity: menuOpen ? 0 : 1,
              transition: "all 0.3s ease",
            }} />
            <span style={{
              display: "block", width: menuOpen ? 20 : 18, height: 1.5,
              background: "#FFB066", borderRadius: 2,
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              transition: "all 0.3s ease",
            }} />
          </button>
        )}
      </motion.nav>

      {/* Mobile dropdown menu */}
      {isMobile && (
        <motion.div
          initial={{ x: "-50%", y: -12, opacity: 0 }}
          animate={{ x: "-50%", opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -12, pointerEvents: menuOpen ? "auto" : "none" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            top: 80,
            left: "50%",
            zIndex: 8999,
            width: "calc(100vw - 32px)",
            maxWidth: 480,
            padding: "16px 20px",
            background: "rgba(5, 5, 5, 0.92)",
            backdropFilter: "blur(12px) saturate(160%)",
            WebkitBackdropFilter: "blur(12px) saturate(160%)",
            border: "none",
            borderRadius: 24,
            boxShadow: mobileMenuShadow,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {navLinks.map((link, i) => (
            <motion.button
              key={link.id}
              onClick={() => goTo(link.id)}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : -10 }}
              transition={{ delay: menuOpen ? i * 0.05 : 0, duration: 0.25 }}
              style={{
                background: "none",
                border: "none",
                color: "rgba(245,245,245,0.62)",
                fontFamily: "'Syne', sans-serif",
                fontSize: 12,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                textAlign: "left",
                padding: "12px 8px",
                borderBottom: i < navLinks.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#FFB066"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(245,245,245,0.62)"; }}
            >
              {link.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </>
  );
}