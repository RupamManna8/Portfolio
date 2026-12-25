import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { MathUtils, Quaternion, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import modelUrl from "../../../models/developer.glb?url";
import { measureJourney, sampleJourney } from "./journey.js";
import { makePoseScratch, placeWrist, sampleBody, sampleLimb, setTorsoRotation, stabilizeArmRoll } from "./pose.js";

const { lerp, smoothstep } = MathUtils;
const vertical = new Vector3(0, 1, 0);

function placeSegment(mesh, start, end, width, depth, axis) {
  axis.copy(end).sub(start);
  mesh.position.copy(start).addScaledVector(axis, 0.5);
  mesh.scale.set(width, axis.length() / 2 + width * 0.34, depth);
  mesh.quaternion.setFromUnitVectors(vertical, axis.normalize());
}

export default function DeveloperAvatar({ room, chair, active, reduced }) {
  const { camera, viewport, size, invalidate } = useThree();
  const presentation = useRef(null);
  const shadow = useRef(null);
  const { scene } = useLoader(GLTFLoader, modelUrl);
  const { model, pelvis, torso, head, limbs } = useMemo(() => {
    const model = scene.getObjectByName("Developer").clone(true);
    // The downloadable GLB is life-sized. The room uses its own scene scale.
    model.scale.setScalar(1);
    return {
      model,
      pelvis: model.getObjectByName("Pelvis"),
      torso: model.getObjectByName("Torso"),
      head: model.getObjectByName("Head"),
      limbs: ["L", "R"].map((side) =>
        ["Thigh", "Shin", "Foot", "UpperArm", "Forearm", "Hand", "Cuff"]
          .map((joint) => model.getObjectByName(`${joint}_${side}`)),
      ),
    };
  }, [scene]);
  const layout = useRef(null);
  const local = useMemo(() => new Vector3(), []);
  const rail = useMemo(() => new Vector3(), []);
  const axis = useMemo(() => new Vector3(), []);
  const rotation = useMemo(() => new Quaternion(), []);
  const facing = useMemo(() => new Quaternion(), []);
  const anchor = useMemo(() => new Vector3(0, 0, 0), []);
  const roomScale = useMemo(() => new Vector3(), []);
  const scratch = useMemo(makePoseScratch, []);
  const scrollPosition = useRef(null);
  const detail = useRef({ arm: 1, typing: 0 });
  const skills = useRef({ category: 0, technology: -1 });
  const contactSent = useRef(false);
  useLayoutEffect(() => {
    if (!active) return;
    const update = () => {
      layout.current = measureJourney();
      invalidate();
    };
    const observer = new ResizeObserver(update);
    for (const element of document.querySelectorAll("main, main > section, footer")) observer.observe(element);
    update();
    window.addEventListener("resize", update);
    const invalidateScroll = () => invalidate();
    window.addEventListener("scroll", invalidateScroll, { passive: true });
    const categories = document.querySelector(".skill-categories");
    const technologies = document.querySelector(".skill-list");
    const form = document.querySelector("[data-avatar-sent]");
    const updateSkills = () => {
      const selectedIndex = (group) => [...group.querySelectorAll("button")].findIndex(
        (button) => button.getAttribute("aria-pressed") === "true",
      );
      skills.current = { category: selectedIndex(categories), technology: selectedIndex(technologies) };
      invalidate();
    };
    const interactionObserver = new MutationObserver(updateSkills);
    interactionObserver.observe(categories, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    interactionObserver.observe(technologies, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed"] });
    const formObserver = new MutationObserver(() => {
      contactSent.current = form.dataset.avatarSent === "true";
      invalidate();
    });
    formObserver.observe(form, { attributes: true, attributeFilter: ["data-avatar-sent"] });
    updateSkills();

    return () => {
      observer.disconnect();
      interactionObserver.disconnect();
      formObserver.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", invalidateScroll);
    };
  }, [active, invalidate]);

  useFrame(({ clock }, delta) => {
    if (!active || !layout.current || !room.current) return;
    const targetScroll = window.scrollY;
    const previousScroll = scrollPosition.current ?? targetScroll;
    const distance = Math.abs(targetScroll - previousScroll);
    const scroll = reduced || distance > size.height * .8 || distance < .4
      ? targetScroll
      : MathUtils.damp(previousScroll, targetScroll, 20, Math.min(delta, 1 / 24));
    scrollPosition.current = scroll;
    if (Math.abs(targetScroll - scroll) > .4) invalidate();
    const narrow = size.width < 1100;
    const motion = sampleJourney(layout.current, scroll, narrow, reduced);
    let look = 0;
    if (motion.section === "skills") {
      motion.gesture = ["present", "point", "think", "offer"][Math.max(0, skills.current.category)];
      look = skills.current.technology < 0 ? 0 : Math.cos(skills.current.technology * Math.PI / 4) * .24;
    }
    if (motion.section === "contact" && contactSent.current) {
      motion.gesture = "present";
      look = -.18;
    }
    const now = clock.elapsedTime;
    const roomGroup = room.current;
    const { transfer, rise } = motion;
    const body = sampleBody(motion);
    const frame = viewport.getCurrentViewport(camera, anchor);
    const unit = frame.height / size.height;
    const sideSpace = narrow ? Math.min(88, size.width * .17) / 2 + 5 : Math.max(79, size.width * .058);
    const avatarPixels = narrow ? Math.min(110, size.width * .24) : Math.min(245, size.height * .29);
    const crossingFloor = MathUtils.clamp(motion.crossingFloor, size.height * .31, size.height * .77);
    const footline = lerp(size.height * .79 - motion.laneOffset, crossingFloor, motion.crossing);
    const railScale = lerp(avatarPixels, Math.min(avatarPixels, 157), motion.crossing) * unit / 3.19;
    rail.set(motion.side * (frame.width / 2 - sideSpace * unit), frame.height / 2 - footline * unit, 0);

    roomGroup.updateWorldMatrix(true, false);
    const chairSlide = smoothstep(rise, .19, .67);
    for (const { mesh, z } of chair.current) mesh.position.z = z + lerp(-.36, .34, chairSlide);
    const stepAway = smoothstep(rise, .61, 1);
    const shiftForward = smoothstep(rise, .24, .64);
    local.set(lerp(-.10, -.64, stepAway), 0, -.36 - .22 * shiftForward + 1.38 * stepAway);
    roomGroup.localToWorld(local);
    roomGroup.getWorldQuaternion(rotation);
    roomGroup.getWorldScale(roomScale);
    // The developer faces the desk until clear of the chair.
    const turn = smoothstep(rise, .68, 1);
    const direction = lerp(Math.PI - .12, .51, turn);
    facing.setFromAxisAngle(vertical, direction);
    rotation.multiply(facing);
    facing.setFromAxisAngle(vertical, motion.heading - motion.side * .40);
    presentation.current.position.copy(local).lerp(rail, transfer);
    presentation.current.quaternion.copy(rotation).slerp(facing, transfer);
    presentation.current.scale.setScalar(lerp(roomScale.x, railScale, transfer));

    pelvis.position.set(body.sway, body.height, 0);
    torso.position.set(body.sway, body.height + .19, body.lean * .44);
    setTorsoRotation(torso.rotation, body);
    head.rotation.set(.10 * (1 - smoothstep(rise, 0, .42)) - body.lean * .30, transfer * (-motion.side * .22 + look), Math.sin(motion.cue * Math.PI) * motion.gestureWeight * .09);
    shadow.current.visible = transfer > .12;
    shadow.current.material.opacity = .38 * transfer;

    detail.current.arm = motion.gesture === "wave" || motion.gesture === "farewell" ? 1 : -Math.sign(motion.side) || 1;
    detail.current.typing = reduced ? 0 : 1 - smoothstep(scroll, 0, layout.current.riseStart);

    for (const [index, side] of [-1, 1].entries()) {
      const [thigh, shin, foot, upper, forearm, hand, cuff] = limbs[index];
      sampleLimb(scratch, body, side, motion, now, detail.current);
      const { hip, knee, ankle, shoulder, elbow, wrist } = scratch.joints;
      placeSegment(thigh, hip, knee, .155, .147, axis);
      placeSegment(shin, knee, ankle, .122, .115, axis);
      placeSegment(upper, shoulder, elbow, .112, .111, axis);
      stabilizeArmRoll(upper.quaternion, axis, side, motion.walking, "upper", scratch.walkingRotation);
      placeSegment(forearm, elbow, wrist, .092, .086, axis);
      stabilizeArmRoll(forearm.quaternion, axis, side, motion.walking, "lower", scratch.walkingRotation);
      foot.position.copy(ankle);
      foot.rotation.x = scratch.foot.roll;
      placeWrist(hand, cuff, forearm, scratch);
    }
  });

  useLayoutEffect(() => {
    if (!active || reduced) return;
    let timeout;
    const schedule = () => {
      if (!document.hidden && layout.current && window.scrollY < layout.current.riseStart) {
        invalidate();
        timeout = window.setTimeout(schedule, 1000 / 24);
      }
    };
    const wake = () => {
      window.clearTimeout(timeout);
      schedule();
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("scroll", wake);
    };
  }, [active, reduced, invalidate]);

  return (
    <group ref={presentation} name="Developer presentation">
      <mesh ref={shadow} position={[0, 0.012, .10]} scale={[.64, .014, .32]}>
        <sphereGeometry args={[1, 16, 8]} />
        <meshStandardMaterial color="#202830" transparent opacity={.35} depthWrite={false} />
      </mesh>
      <primitive object={model} dispose={null} />
    </group>
  );
}
