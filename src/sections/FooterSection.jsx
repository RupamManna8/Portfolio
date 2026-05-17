import { motion } from "framer-motion";
import { socialLinks } from "../data/portfolioData.js";

export function FooterSection() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  return (
    <footer style={{ padding: isMobile ? "40px clamp(16px, 5vw, 24px) 24px" : "60px 5vw 40px", borderTop: "1px solid rgba(255,176,102,0.1)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center", flexWrap: "wrap", gap: isMobile ? 24 : 24, flexDirection: isMobile ? "column" : "row", textAlign: isMobile ? "center" : "left" }}>
        <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: isMobile ? 22 : 28, fontWeight: 300, letterSpacing: "0.1em" }}>
            <span className="gold-text">Rupam</span> Manna
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "rgba(245,245,245,0.28)", letterSpacing: "0.2em", marginTop: 4 }}>AI SYSTEMS ENGINEER</div>
        </motion.div>

        <div style={{ display: "flex", gap: isMobile ? 16 : 24, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
          {socialLinks.map((label) => (
            <motion.a
              key={label}
              href="#"
              whileHover={{ y: -3, color: "#FFB066" }}
              style={{ color: "rgba(245,245,245,0.36)", fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 11 : 12, letterSpacing: "0.08em", textDecoration: "none", transition: "color 0.3s" }}
            >
              {label}
            </motion.a>
          ))}
        </div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "rgba(245,245,245,0.22)", letterSpacing: "0.1em" }}>
          © 2025 Rupam Manna. All rights reserved.
        </div>
      </div>
    </footer>
  );
}