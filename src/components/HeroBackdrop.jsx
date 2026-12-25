import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";

const HeroExperience = lazy(() => import("./models/hero_models/HeroExperience.jsx"));

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure(false);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroBackdrop({ ready }) {
  const stageRef = useRef(null);
  const angle = useMotionValue(-26);
  const drag = useRef(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const updateVisibility = () => {
      const canRender = !document.hidden;
      setVisible(canRender);
      if (canRender) setStarted(true);
    };
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, [ready]);

  const rotateTo = (nextAngle) => angle.set(Math.min(90, Math.max(-90, nextAngle)));

  function beginDrag(event) {
    if (!rendered || event.pointerType === "mouse" || !event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, origin: event.clientX, angle: angle.get() };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function movePointer(event) {
    if (!rendered) return;
    if (event.pointerType === "mouse") {
      const { left, width } = event.currentTarget.getBoundingClientRect();
      rotateTo(((event.clientX - left) / width - .5) * 180);
      return;
    }
    if (drag.current?.id !== event.pointerId) return;
    const width = Math.min(event.currentTarget.clientWidth, 540);
    rotateTo(drag.current.angle + (event.clientX - drag.current.origin) * 180 / width);
  }

  function endDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
  }

  function rotateWithKeys(event) {
    if (!rendered || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    rotateTo(angle.get() + (event.key === "ArrowLeft" ? -12 : 12));
  }

  return (
    <div
      ref={stageRef}
      className="hero-room-panel"
      data-rendered={rendered}
      role="group"
      aria-label={rendered ? "Developer workspace. Move the mouse, swipe, or use left and right arrows to rotate." : "Developer workspace"}
      tabIndex={rendered ? 0 : undefined}
      onPointerDown={beginDrag}
      onPointerMove={movePointer}
      onLostPointerCapture={endDrag}
      onKeyDown={rotateWithKeys}
    >
      <div className="hero-room-poster" aria-hidden="true" />
      {started && (
        <SceneBoundary onFailure={setRendered}>
          <Suspense fallback={null}>
            <HeroExperience stageRef={stageRef} angle={angle} active={visible} onReady={setRendered} />
          </Suspense>
        </SceneBoundary>
      )}
      {rendered && (
        <span className="hero-room-hint" aria-hidden="true">
          <span className="hero-hover-hint">Move mouse to rotate</span>
          <span className="hero-touch-hint">Swipe to rotate</span>
        </span>
      )}
    </div>
  );
}
