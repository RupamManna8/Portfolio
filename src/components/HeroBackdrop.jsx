import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";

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
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const canRender = entry.isIntersecting && !document.hidden;
      setVisible(canRender);
      if (canRender && ready) setStarted(true);
    });
    const stage = stageRef.current;
    observer.observe(stage);
    const updateVisibility = () => {
      if (document.hidden) {
        setVisible(false);
      } else {
        observer.unobserve(stage);
        observer.observe(stage);
      }
    };
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [ready]);

  return (
    <div ref={stageRef} className="hero-backdrop" data-rendered={rendered} aria-hidden="true">
      <div className="hero-room-poster" />
      {started && (
        <SceneBoundary onFailure={setRendered}>
          <Suspense fallback={null}>
            <HeroExperience stageRef={stageRef} active={visible} onReady={setRendered} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
