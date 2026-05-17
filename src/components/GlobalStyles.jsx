export function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Satisfy&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400&display=swap');

      *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

      :root {
        --gold: #D4AF37;
        --gold-light: #F0CC5A;
        --orange: #FFB066;
        --black: #050505;
        --white: #F5F5F5;
        --glass: rgba(10, 8, 4, 0.58);
        --stroke: rgba(255, 176, 102, 0.18);
        --clay: rgba(18, 13, 8, 0.88);
      }

      html { scroll-behavior: auto; }

      body {
        min-height: 100vh;
        background:
          radial-gradient(circle at 20% 0%, rgba(255, 176, 102, 0.12) 0%, transparent 38%),
          radial-gradient(circle at 80% 15%, rgba(212, 175, 55, 0.09) 0%, transparent 34%),
          radial-gradient(circle at 50% 100%, rgba(255, 176, 102, 0.08) 0%, transparent 30%),
          linear-gradient(180deg, #0b0907 0%, #050505 55%, #030303 100%);
        color: var(--white);
        font-family: 'Syne', sans-serif;
        overflow-x: hidden;
      }

      ::selection { background: rgba(255, 176, 102, 0.3); color: #fff; }

      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #050505; }
      ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, var(--gold), var(--orange)); border-radius: 999px; }

      body::before {
        content: '';
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
        pointer-events: none;
        z-index: 0;
        opacity: 0.3;
      }

      main, footer { position: relative; z-index: 1; }

      section { scroll-margin-top: 120px; position: relative; }

      #scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        z-index: 9999;
        transform-origin: left;
        background: linear-gradient(90deg, var(--gold), var(--orange));
        box-shadow: 0 0 10px rgba(255, 176, 102, 0.45);
      }


      .section-heading {
        font-family: 'Cormorant Garamond', serif;
        font-weight: 300;
        letter-spacing: 0.04em;
      }

      .eyebrow {
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: var(--orange);
      }

      .gold-text {
        background: linear-gradient(135deg, #D4AF37, #FFB066, #F0CC5A);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .mono { font-family: 'JetBrains Mono', monospace; }

      .clay-panel {
        background:
          linear-gradient(145deg, rgba(32, 22, 14, 0.94), rgba(11, 8, 5, 0.94)),
          radial-gradient(circle at 20% 15%, rgba(255, 176, 102, 0.15), transparent 35%);
        border: 1px solid rgba(255, 176, 102, 0.16);
        border-radius: 24px;
        box-shadow:
          0 1px 0 rgba(255, 255, 255, 0.08) inset,
          0 -1px 0 rgba(0, 0, 0, 0.55) inset,
          0 24px 70px rgba(0, 0, 0, 0.45),
          0 10px 30px rgba(255, 176, 102, 0.05);
        backdrop-filter: blur(12px) saturate(130%);
      }

      .glass-panel {
        background: rgba(10, 8, 4, 0.56);
        border: 1px solid rgba(255, 176, 102, 0.18);
        border-radius: 18px;
        backdrop-filter: blur(12px) saturate(130%);
        box-shadow:
          0 12px 36px rgba(0, 0, 0, 0.45),
          0 0 0 1px rgba(255, 176, 102, 0.04) inset;
      }

      .soft-chip {
        background: rgba(245, 245, 245, 0.05);
        border: 1px solid rgba(245, 245, 245, 0.08);
        color: rgba(245, 245, 245, 0.7);
        border-radius: 999px;
      }

      .clay-input {
        width: 100%;
        background: rgba(10, 8, 4, 0.72);
        border: 1px solid rgba(255, 176, 102, 0.18);
        border-radius: 14px;
        color: var(--white);
        padding: 14px 18px;
        font-family: 'Syne', sans-serif;
        font-size: 14px;
        transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        outline: none;
      }

      .clay-input:focus {
        border-color: rgba(255, 176, 102, 0.55);
        box-shadow: 0 0 0 1px rgba(255, 176, 102, 0.1), 0 0 24px rgba(255, 176, 102, 0.12);
        transform: translateY(-1px);
      }

      .clay-input::placeholder { color: rgba(245, 245, 245, 0.32); }

      .btn-gold,
      .btn-outline {
        border-radius: 999px;
        padding: 14px 32px;
        font-family: 'Syne', sans-serif;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        cursor: pointer;
        transition: transform 0.25s ease, box-shadow 0.3s ease, border-color 0.3s ease, background 0.3s ease;
      }

      .btn-gold {
        background: linear-gradient(135deg, #D4AF37 0%, #FFB066 54%, #A08A20 100%);
        color: #050505;
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 16px 40px rgba(255, 176, 102, 0.18);
      }

      .btn-gold:hover {
        transform: translateY(-2px);
        box-shadow: 0 20px 50px rgba(255, 176, 102, 0.28);
      }

      .btn-outline {
        background: rgba(255, 176, 102, 0.03);
        color: var(--gold);
        border: 1px solid rgba(255, 176, 102, 0.35);
      }

      .btn-outline:hover {
        transform: translateY(-2px);
        background: rgba(255, 176, 102, 0.08);
        border-color: rgba(255, 176, 102, 0.55);
        box-shadow: 0 16px 34px rgba(255, 176, 102, 0.1);
      }

      .orb-shell {
        width: 100%;
        aspect-ratio: 1;
        min-height: 320px;
        border-radius: 32px;
        overflow: hidden;
        position: relative;
      }

      .scene-wrap {
        width: min(100%, 540px);
        margin: 0 auto;
        position: relative;
      }

      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      @keyframes float { 0%,100% { transform: translateY(0) rotate(0deg); } 33% { transform: translateY(-12px) rotate(0.5deg); } 66% { transform: translateY(-6px) rotate(-0.5deg); } }
      @keyframes floatOrb { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-18px) scale(1.01); } }
      @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 24px rgba(212,175,55,0.24), 0 0 90px rgba(255,176,102,0.1); } 50% { box-shadow: 0 0 42px rgba(212,175,55,0.42), 0 0 120px rgba(255,176,102,0.16); } }
      @keyframes spin-slow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      @keyframes spin-reverse { 0% { transform: rotate(0deg); } 100% { transform: rotate(-360deg); } }
      @keyframes particle-rise { 0% { opacity: 0; transform: translateY(0) scale(0); } 10% { opacity: 1; } 90% { opacity: 0.3; } 100% { opacity: 0; transform: translateY(-180px) scale(1.4); } }

      .marquee-track {
        display: flex;
        width: max-content;
        animation: marquee 28s linear infinite;
      }

      .marquee-track:hover { animation-play-state: paused; }

      .particle {
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle, var(--gold), transparent);
        animation: particle-rise var(--dur, 4s) var(--delay, 0s) ease-in infinite;
      }

      .orb-container {
        position: relative;
        width: 100%;
        height: 100%;
        animation: floatOrb 6s ease-in-out infinite;
      }

      .orb-core {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 28%, rgba(255, 227, 178, 0.96) 0%, rgba(255, 176, 102, 0.92) 18%, rgba(212, 175, 55, 0.78) 34%, rgba(160, 138, 32, 0.55) 58%, rgba(10, 8, 4, 0.96) 100%);
        box-shadow:
          0 0 42px rgba(212,175,55,0.35),
          0 0 140px rgba(255,176,102,0.16),
          inset -22px -22px 42px rgba(0,0,0,0.55);
        animation: pulse-glow 4s ease-in-out infinite;
      }

      .ring {
        position: absolute;
        border-radius: 50%;
        border: 1px solid rgba(255,176,102,0.32);
        top: 50%;
        left: 50%;
        transform-origin: center;
      }

      .ring-1 { width: 120%; height: 30%; margin: -15% 0 0 -60%; animation: spin-slow 8s linear infinite; }
      .ring-2 { width: 140%; height: 35%; margin: -17.5% 0 0 -70%; transform: rotate(28deg); animation: spin-reverse 12s linear infinite; }
      .ring-3 { width: 160%; height: 25%; margin: -12.5% 0 0 -80%; transform: rotate(-22deg); animation: spin-slow 16s linear infinite; }

      @media (max-width: 768px) {
      }
    `}</style>
  );
}