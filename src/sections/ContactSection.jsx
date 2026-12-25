import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contactDetails } from "../data/portfolioData.js";

import { SectionHeading } from "../components/SectionHeading.jsx";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, margin: "-80px" },
});

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={{ padding: "clamp(60px, 10vh, 120px) clamp(16px, 5vw, 5vw)", position: "relative" }}>
      <div style={{ position: "absolute", bottom: isMobile ? "auto" : "20%", top: isMobile ? 0 : "auto", left: "50%", transform: "translateX(-50%)", width: isMobile ? 250 : 400, height: isMobile ? 250 : 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,176,102,0.08), transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <SectionHeading eyebrow="06 — Get In Touch" align="center">
          Let's Build Something<br /><span className="gold-text">Exceptional</span>
        </SectionHeading>

        <div style={{ display: "flex", gap: isMobile ? 30 : 60, alignItems: isMobile ? "flex-start" : "center", flexWrap: "wrap" }}>
          <motion.div {...fadeUp(0.08)} style={{ flex: isMobile ? "1 1 100%" : "1 1 340px" }}>
            <form data-avatar-sent={sent} onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <input className="clay-input" placeholder="Your Name" value={form.name} onChange={(event) => setForm((previous) => ({ ...previous, name: event.target.value }))} required />
              <input className="clay-input" type="email" placeholder="Your Email" value={form.email} onChange={(event) => setForm((previous) => ({ ...previous, email: event.target.value }))} required />
              <textarea className="clay-input" placeholder="Tell me about your project..." value={form.message} onChange={(event) => setForm((previous) => ({ ...previous, message: event.target.value }))} rows={5} style={{ resize: "vertical" }} required />
              <AnimatePresence>
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="glass-panel"
                    style={{ background: "rgba(255,176,102,0.1)", borderColor: "rgba(255,176,102,0.28)", borderRadius: 14, padding: "14px 24px", color: "#FFB066", textAlign: "center", fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "0.08em" }}
                  >
                    ✦ Message sent successfully
                  </motion.div>
                ) : (
                  <motion.button type="submit" className="btn-gold" style={{ width: "100%", textAlign: "center" }}>
                    Send Message
                  </motion.button>
                )}
              </AnimatePresence>
            </form>
          </motion.div>

          <motion.div {...fadeUp(0.16)} style={{ flex: isMobile ? "1 1 100%" : "0 1 340px", display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
              {contactDetails.map((item) => (
                <div key={item.label} className="glass-panel" style={{ padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: 14, flexDirection: isMobile ? "column" : "row", gap: isMobile ? 8 : 0 }}>
                  <span className="eyebrow" style={{ color: "rgba(245,245,245,0.46)", letterSpacing: "0.1em" }}>{item.label}</span>
                  <span style={{ fontSize: 13, color: "rgba(245,245,245,0.78)", textAlign: isMobile ? "center" : "right" }}>{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
