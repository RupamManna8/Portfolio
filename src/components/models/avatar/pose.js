import { Euler, MathUtils, Matrix4, Quaternion, Vector3 } from "three";

const { clamp, lerp, smoothstep } = MathUtils;
const halfCycle = Math.PI;
const fullCycle = Math.PI * 2;
const down = new Vector3(0, -1, 0);
const armRestRoll = [-1, 1].map((side) => ({
  upper: new Quaternion().setFromAxisAngle(new Vector3(.05, 0, -side * .021).normalize(), Math.PI),
  lower: new Quaternion().setFromAxisAngle(new Vector3(-.005, 0, side * .065).normalize(), Math.PI),
}));

// The planted foot moves backward relative to the hips. The other foot clears
// the floor and lowers before changing support, keeping the step reversible.
function gait(phase, amount, foot) {
  const cycle = MathUtils.euclideanModulo(phase / fullCycle, 1);
  const stance = .61;
  const swing = clamp((cycle - stance) / (1 - stance), 0, 1);
  const advance = smoothstep(swing, 0, 1);
  const planted = .28 - .56 * Math.min(cycle / stance, 1);
  foot.z = (cycle <= stance ? planted : lerp(-.28, .28, advance)) * amount;
  foot.y = .15 + Math.sin(swing * halfCycle) ** 2 * .22 * amount;
  foot.roll = (Math.sin(swing * fullCycle) * -.16 + Math.sin(Math.min(cycle / stance, 1) * halfCycle) * .045) * amount;
}

// Solve the two leg segments at fixed lengths from the hip to the ankle.
export function placeKnee(hip, ankle, knee, axis, bend) {
  const upper = .77;
  const lower = .75;
  axis.copy(ankle).sub(hip);
  const distance = clamp(axis.length(), .10, upper + lower - .001);
  axis.normalize();
  const projection = (upper * upper - lower * lower + distance * distance) / (2 * distance);
  const offset = Math.sqrt(Math.max(0, upper * upper - projection * projection));
  bend.set(0, 0, 1).addScaledVector(axis, -axis.z).normalize();
  knee.copy(hip).addScaledVector(axis, projection).addScaledVector(bend, offset);
}

export function sampleBody(motion) {
  const { rise, walking, stride } = motion;
  const seatLift = smoothstep(rise, .22, .88);
  const upright = .095 * smoothstep(rise, .67, 1) * (1 - .8 * walking);
  const leanForward = smoothstep(rise, .04, .38) * (1 - smoothstep(rise, .44, .93));
  return {
    height: lerp(1.20, 1.60, seatLift) + upright - .035 * leanForward + (.5 - Math.cos(stride * 2) * .5) * walking * .034,
    lean: (1 - smoothstep(rise, .35, .87)) * .18 + leanForward * .39,
    sway: -Math.cos(stride) * walking * .038,
    shoulderSwing: -Math.cos(stride) * walking * .065,
    footDraw: smoothstep(rise, .05, .28),
    footPivot: smoothstep(rise, .72, 1),
    armRelease: smoothstep(rise, .02, .29),
  };
}

export function setTorsoRotation(rotation, body) {
  rotation.set(body.lean * .81, body.shoulderSwing, body.sway * .42);
}

export function makePoseScratch() {
  return {
    joints: Object.fromEntries(["hip", "knee", "ankle", "shoulder", "elbow", "wrist"].map((name) => [name, new Vector3()])),
    bend: new Vector3(),
    legAxis: new Vector3(),
    foot: { y: .15, z: 0, roll: 0 },
    torsoRotation: new Euler(),
    walkingShoulder: new Vector3(),
    walkingElbow: new Vector3(),
    walkingWrist: new Vector3(),
    walkingRotation: new Quaternion(),
    palm: new Vector3(),
    gesturePalm: new Vector3(),
    handAxis: new Vector3(),
    handAcross: new Vector3(),
    handNormal: new Vector3(),
    handBasis: new Matrix4(),
    handTwist: 0,
  };
}

export function setHandPalm(scratch, side, rise, gesture, display) {
  const { palm, gesturePalm } = scratch;
  // A hanging hand faces the thigh. Seated hands turn toward the desk.
  palm.set(-side, 0, .14);
  const typing = gesture === "typing" ? display : 0;
  scratch.handTwist = side * 1.33 * Math.max(1 - smoothstep(rise, .025, .53), typing);

  if (display === 0 || gesture === "typing") return;
  if (gesture === "wave" || gesture === "farewell") gesturePalm.set(-side * .22, .08, 1);
  else if (gesture === "point" || gesture === "think") gesturePalm.set(-side, 0, .14);
  else gesturePalm.set(-side * .39, 1, .12);
  palm.lerp(gesturePalm, display);
}

export function placeWrist(hand, cuff, forearm, scratch) {
  const { joints: { wrist, elbow }, palm, handAxis, handAcross, handNormal, handBasis } = scratch;
  handAxis.copy(wrist).sub(elbow).normalize();
  handAcross.crossVectors(handAxis, palm);
  if (handAcross.lengthSq() < .0001) {
    handAcross.set(1, 0, 0).applyQuaternion(forearm.quaternion);
  }
  handAcross.normalize().applyAxisAngle(handAxis, scratch.handTwist);
  handNormal.crossVectors(handAcross, handAxis);
  handBasis.makeBasis(handAcross, handAxis, handNormal);

  hand.position.copy(wrist).addScaledVector(handAxis, -.009);
  hand.quaternion.setFromRotationMatrix(handBasis);
  cuff.position.copy(wrist).addScaledVector(handAxis, -.041);
  cuff.quaternion.copy(forearm.quaternion);
}

export function stabilizeArmRoll(rotation, direction, side, walking, joint, scratch) {
  if (walking <= 0) return;
  // Align from the hanging pose to avoid the near-180-degree singularity
  // when an arm crosses the vertical during a step.
  const neutralRoll = armRestRoll[side === -1 ? 0 : 1][joint];
  scratch.setFromUnitVectors(down, direction).multiply(neutralRoll);
  if (walking >= .75) rotation.copy(scratch);
  else rotation.slerp(scratch, smoothstep(walking, 0, .75));
}

function applyWalkingArm(scratch, body, side, phase, walking, display) {
  const { joints, torsoRotation, walkingShoulder, walkingElbow, walkingWrist } = scratch;
  // The socket rotates with the hoodie. The forearm hinges at the elbow
  // so opposing arm swings do not stretch the sleeves or lift the shoulders.
  setTorsoRotation(torsoRotation, body);
  walkingShoulder.set(side * .331, .54, .006).applyEuler(torsoRotation);
  walkingShoulder.x += body.sway;
  walkingShoulder.y += body.height + .19;
  walkingShoulder.z += body.lean * .44;

  const armAngle = .028 - Math.cos(phase) * walking * .235;
  const forearmAngle = armAngle + .16 + (1 - Math.cos(phase)) * walking * .065;
  walkingElbow.set(side * .038, -Math.cos(armAngle) * .427, Math.sin(armAngle) * .427).add(walkingShoulder);
  walkingWrist.set(side * .036, -Math.cos(forearmAngle) * .443, Math.sin(forearmAngle) * .443).add(walkingElbow);

  const weight = smoothstep(walking, 0, .85);
  joints.shoulder.lerp(walkingShoulder, weight);
  joints.elbow.lerp(walkingElbow, weight * (1 - display));
  joints.wrist.lerp(walkingWrist, weight * (1 - display));
}

export function sampleLimb(scratch, body, side, motion, time, detail) {
  const { rise, walking, stride, gesture, gestureWeight, cue } = motion;
  const { height, lean, sway, footDraw, footPivot, armRelease } = body;
  const { joints, bend, legAxis, foot } = scratch;
  const phase = stride + (side === 1 ? halfCycle : 0);
  gait(phase, walking, foot);
  const wave = gesture === "wave" || gesture === "farewell";
  const point = gesture === "point";
  const typing = gesture === "typing";
  const thinking = gesture === "think" && side === detail.arm;
  const display = side === detail.arm || typing ? gestureWeight : gesture === "offer" ? gestureWeight * .63 : 0;
  setHandPalm(scratch, side, rise, gesture, display);
  const waveAngle = Math.sin(cue * Math.PI * 4);
  const offerHeight = point ? .72 + .12 * (motion.targetIndex % 3) : .72;
  const palmHeight = thinking ? 1.04 : typing ? .33 : wave ? 1.38 + waveAngle * .05 : offerHeight;
  const wristX = thinking ? .19 : typing ? .27 : wave ? .71 + waveAngle * .12 : point ? 1.00 : .83;
  const chairOffset = .22 * smoothstep(rise, .24, .64);
  const plantedZ = lerp(.79, .44, footDraw) - chairOffset;

  joints.hip.set(side * .188 + sway, height - .08, 0);
  joints.ankle.set(
    side * lerp(.24, .21, footPivot),
    foot.y + Math.sin(footPivot * Math.PI) ** 2 * (side === 1 ? .125 : .032),
    lerp(plantedZ, 0, footPivot) + foot.z,
  );
  placeKnee(joints.hip, joints.ankle, joints.knee, legAxis, bend);

  const brace = Math.sin(armRelease * Math.PI);
  joints.shoulder.set(side * .344 + sway, height + .73, lean * .65);
  joints.elbow.set(
    side * lerp(.365, wave ? .62 : .59, display),
    lerp(height + .31 + brace * .03, height + (wave ? .82 : .57), display),
    lerp(lerp(.69, .05, armRelease) + brace * .18, .17, display),
  );
  joints.wrist.set(
    side * lerp(lerp(.30, .407, armRelease), wristX, display),
    lerp(lerp(1.72 + Math.sin(time * 12 + side * 2) * detail.typing * .025, height - .16, armRelease), height + palmHeight, display),
    lerp(lerp(1.23, .045, armRelease) + brace * .13, typing ? .59 : thinking ? .43 : .22, display),
  );

  if (walking > 0) applyWalkingArm(scratch, body, side, phase, walking, display);
}
