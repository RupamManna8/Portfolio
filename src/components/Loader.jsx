import { useEffect, useState } from "react";

export function Loader({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = window.setTimeout(() => setExiting(true), reduced ? 120 : 920);
    const finish = window.setTimeout(onComplete, reduced ? 120 : 1260);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(finish);
    };
  }, [onComplete]);

  return (
    <div className="signature-loader" data-exiting={exiting} aria-hidden="true">
      <div className="signature-lockup">
        <span className="signature-name">Rupam Manna</span>
        <svg className="signature-flourish" viewBox="0 0 320 30" fill="none">
          <path pathLength="1" d="M4 24C81 8 164 5 248 9C284 11 307 15 315 17C253 12 191 15 154 24" />
        </svg>
      </div>
    </div>
  );
}
