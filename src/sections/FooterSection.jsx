import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { useSmoothScroll } from "../components/SmoothScrollProvider.jsx";
import { socialLinks } from "../data/portfolioData.js";

export function FooterSection() {
  const { scrollTo } = useSmoothScroll();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  return (
    <footer style={{ padding: isMobile ? "40px clamp(16px, 5vw, 24px) 24px" : "60px 5vw 40px", borderTop: "1px solid rgba(255,176,102,0.1)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center", flexWrap: "wrap", gap: isMobile ? 24 : 24, flexDirection: isMobile ? "column" : "row", textAlign: isMobile ? "center" : "left" }}>
        <div>
          <div style={{ fontFamily: "Pacifico, cursive", fontSize: isMobile ? 22 : 28, color: "var(--gold-light)" }}>
            Rupam Manna
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "rgba(245,245,245,0.28)", letterSpacing: "0.2em", marginTop: 4 }}>AI SYSTEMS ENGINEER</div>
        </div>

        <div style={{ display: "flex", gap: isMobile ? 16 : 24, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
          {socialLinks.map((label) => (
            <motion.a
              key={label}
              href="#"
              whileHover={{ y: -3, color: "#FFB066" }}
              style={{ color: "rgba(245,245,245,0.36)", fontFamily: "var(--font-body)", fontSize: isMobile ? 11 : 12, letterSpacing: "0.08em", textDecoration: "none", transition: "color 0.3s" }}
            >
              {label}
            </motion.a>
          ))}
        </div>

        <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "rgba(245,245,245,0.22)", letterSpacing: "0.1em" }}>
          © 2025 Rupam Manna. All rights reserved.
          <button type="button" className="footer-back-to-top" onClick={() => scrollTo("#hero", { offset: 0, duration: 1.7 })}>
            <ArrowUp size={14} aria-hidden="true" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
