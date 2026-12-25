import { MathUtils } from "three";

const { clamp, lerp, smoothstep } = MathUtils;
const stops = [
  { id: "skills", side: -1, gesture: "present" },
  { id: "experience", side: 1, gesture: "point" },
  { id: "projects", side: -1, gesture: "show" },
  { id: "services", side: 1, gesture: "offer" },
  { id: "contact", side: -1, gesture: "wave" },
  { id: "footer", side: 1, gesture: "farewell" },
];

export function measureJourney() {
  const height = window.innerHeight;
  const topOf = (element) => element.getBoundingClientRect().top + window.scrollY;
  const sectionTop = (id) => {
    const element = id === "footer" ? document.querySelector("footer") : document.getElementById(id);
    return topOf(element);
  };
  const heroEnd = sectionTop("skills");
  const maxScroll = document.documentElement.scrollHeight - height;
  return {
    height,
    riseStart: Math.min(60, height * 0.09),
    riseEnd: heroEnd * 0.56,
    depart: heroEnd * 0.48,
    arrive: heroEnd * 0.87,
    stops: stops.map((stop, index) => ({
      ...stop,
      boundary: sectionTop(stop.id),
      targets: [...document.querySelectorAll(`#${stop.id} [data-avatar-target]`)].map(topOf),
      top: index === 0 ? heroEnd * 0.87 : sectionTop(stop.id) - height * 0.26,
      ...(stop.id === "footer" && { top: Math.min(sectionTop(stop.id) - height * 0.38, maxScroll - 4) }),
    })),
  };
}

export function sampleJourney(layout, scroll, narrow, reduced) {
  const { stops: destinations, riseStart, riseEnd, depart, arrive } = layout;
  const progress = smoothstep(scroll, depart, arrive);
  const rise = clamp((scroll - riseStart) / (riseEnd - riseStart), 0, 1);
  const route = destinations.findIndex(({ top }, index) => index > 0 && top > scroll);
  const to = route === -1 ? destinations.at(-1) : destinations[route];
  const from = route === -1 ? to : destinations[route - 1];
  const travel = route === -1 ? 0 : clamp((scroll - from.top) / (to.top - from.top), 0, 1);
  const nextSide = narrow ? 1 : to.side;
  const previousSide = narrow ? 1 : from.side;
  const crossingDistance = Math.min(layout.height * .36, (to.top - from.top) * .48);
  const move = route === -1 ? 0 : smoothstep(scroll, to.top - crossingDistance, to.top);
  const crossing = reduced || narrow ? 0 : Math.sin(move * Math.PI);
  const walking = route === -1 ? 0 : smoothstep(travel, 0.13, 0.28) * (1 - smoothstep(travel, 0.94, 1));
  const stride = (scroll < arrive ? progress * 2.4 : travel * (narrow ? 3.0 : 4.1)) * Math.PI * 2;
  const step = scroll < arrive ? smoothstep(scroll, depart, arrive - 30) * (1 - smoothstep(scroll, arrive - 50, arrive)) : walking;
  const stop = travel >= .94 ? to : from;
  const viewportCenter = scroll + layout.height * .53;
  const targetIndex = Math.max(0, stop.targets.findLastIndex((top) => top <= viewportCenter));
  const targetTop = stop.targets[targetIndex] ?? stop.top;
  const cueScroll = stop.targets.length ? viewportCenter : scroll;
  const activeGesture = stop.id === "projects" ? ["show", "typing", "point", "offer"][targetIndex % 4] : stop.gesture;
  return {
    rise: reduced ? Number(rise >= 0.5) : rise,
    transfer: reduced ? Number(progress >= 0.5) : progress,
    crossing,
    crossingFloor: to.boundary - scroll + 63,
    side: reduced ? (narrow ? 1 : stop.side) : lerp(previousSide, nextSide, move),
    laneOffset: reduced ? 0 : Math.sin(travel * Math.PI) * (narrow ? -14 : 42),
    heading: reduced || narrow ? 0 : Math.sign(nextSide - previousSide) * crossing * 1.14,
    walking: reduced ? 0 : step,
    stride,
    section: stop.id,
    gesture: activeGesture,
    targetIndex,
    gestureWeight: reduced ? 0.85 : (1 - walking) * progress,
    cue: reduced ? 0.55 : clamp((cueScroll - targetTop) / (stop.id === "footer" ? 72 : 175), 0, 1),
  };
}
