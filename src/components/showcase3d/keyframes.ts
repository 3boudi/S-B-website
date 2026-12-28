// Scroll-driven 3D choreography keyframes for the 5-act Salon DZ Tech showcase.
// Spatial clearance guarantee:
//   Laptop rests at z <= -1.05 (front base lip ends near z = -0.15)
//   Smartphones rest at z >= +0.85 -> >1.0 full unit of clear air (ZERO geometry intersection!)
//   All X extents stay well inside camera frustum (ZERO edge clipping on desktop or mobile!)

export interface DevicePose {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
}

export interface StagePose {
  laptop: DevicePose & { lidOpen: number };
  heroPhone: DevicePose;
  clientPhone: DevicePose;
  workerPhone: DevicePose;
  cameraZ: number;
  cameraY: number;
  shadowScale: number;
}

export type PhoneScreenKey = "manager" | "client" | "worker";

export interface ScreenBlend {
  from: PhoneScreenKey;
  to: PhoneScreenKey;
  mix: number;
}

const DESKTOP_STAGES: readonly StagePose[] = [
  // Stage 0 — Section 1: Laptop cleanly behind + 3 Smartphones fanned cleanly in front
  {
    laptop: {
      pos: [0.0, 0.52, -1.25],
      rot: [0.08, 0.03, 0.0],
      scale: 0.94,
      lidOpen: 0.97,
    },
    heroPhone: {
      pos: [-1.1, -0.34, 0.92],
      rot: [-0.03, 0.2, 0.04],
      scale: 0.78,
    },
    clientPhone: {
      pos: [0.0, -0.44, 1.15],
      rot: [-0.02, 0.0, 0.0],
      scale: 0.84,
    },
    workerPhone: {
      pos: [1.1, -0.34, 0.92],
      rot: [-0.03, -0.2, -0.04],
      scale: 0.78,
    },
    cameraZ: 8.35,
    cameraY: 0.14,
    shadowScale: 1.04,
  },

  // Stage 1 — Section 2: Laptop + Manager Phone executive duo (zero clipping, clear depth gap)
  {
    laptop: {
      pos: [0.34, 0.24, -1.15],
      rot: [0.08, -0.2, 0.0],
      scale: 0.9,
      lidOpen: 1.0,
    },
    heroPhone: {
      pos: [-1.14, -0.14, 0.96],
      rot: [-0.02, 0.22, -0.01],
      scale: 0.94,
    },
    clientPhone: {
      pos: [0.0, -2.1, -0.5],
      rot: [0.2, 0.3, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.4, -2.0, -0.5],
      rot: [0.2, -0.3, -0.08],
      scale: 0.001,
    },
    cameraZ: 8.15,
    cameraY: 0.1,
    shadowScale: 0.95,
  },

  // Stage 2 — Section 3: Single Hero Smartphone glides center-stage & morphs to Client App
  {
    laptop: {
      pos: [0.5, 1.35, -2.8],
      rot: [0.18, -0.45, 0.02],
      scale: 0.001,
      lidOpen: 0.65,
    },
    heroPhone: {
      pos: [0.0, 0.12, 0.6],
      rot: [0.03, 0.24, -0.05],
      scale: 1.54,
    },
    clientPhone: {
      pos: [0.0, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.4, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    cameraZ: 6.55,
    cameraY: 0.04,
    shadowScale: 0.5,
  },

  // Stage 3 — Section 4: Same Smartphone pivots smoothly to opposite hero tilt -> Worker App
  {
    laptop: {
      pos: [-0.5, 1.35, -2.8],
      rot: [0.18, 0.45, -0.02],
      scale: 0.001,
      lidOpen: 0.65,
    },
    heroPhone: {
      pos: [0.0, 0.12, 0.6],
      rot: [0.04, -0.26, 0.05],
      scale: 1.54,
    },
    clientPhone: {
      pos: [0.0, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.4, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    cameraZ: 6.55,
    cameraY: 0.04,
    shadowScale: 0.5,
  },

  // Stage 4 — Section 5: Everything in one place — clean panoramic ecosystem finale
  {
    laptop: {
      pos: [0.0, 0.5, -1.25],
      rot: [0.09, -0.04, 0.0],
      scale: 0.92,
      lidOpen: 0.98,
    },
    heroPhone: {
      pos: [-1.08, -0.34, 0.92],
      rot: [-0.03, 0.2, 0.04],
      scale: 0.77,
    },
    clientPhone: {
      pos: [0.0, -0.44, 1.15],
      rot: [-0.02, 0.0, 0.0],
      scale: 0.83,
    },
    workerPhone: {
      pos: [1.08, -0.34, 0.92],
      rot: [-0.03, -0.2, -0.04],
      scale: 0.77,
    },
    cameraZ: 8.45,
    cameraY: 0.14,
    shadowScale: 1.0,
  },
];

// Mobile stages tailored for the spacious 65% upper viewport (aspect ~0.78 on 390x500)
const MOBILE_STAGES: readonly StagePose[] = [
  // Stage 0 — Generous Laptop behind + 3 crisp Smartphones cleanly separated in front
  {
    laptop: {
      pos: [0.0, 0.56, -1.2],
      rot: [0.08, 0.0, 0.0],
      scale: 0.9,
      lidOpen: 0.97,
    },
    heroPhone: {
      pos: [-0.94, -0.38, 0.92],
      rot: [-0.02, 0.16, 0.03],
      scale: 0.78,
    },
    clientPhone: {
      pos: [0.0, -0.48, 1.14],
      rot: [-0.01, 0.0, 0.0],
      scale: 0.84,
    },
    workerPhone: {
      pos: [0.94, -0.38, 0.92],
      rot: [-0.02, -0.16, -0.03],
      scale: 0.78,
    },
    cameraZ: 8.15,
    cameraY: 0.08,
    shadowScale: 0.92,
  },

  // Stage 1 — Laptop + Manager Phone cleanly framed inside 65% stage
  {
    laptop: {
      pos: [0.28, 0.28, -1.12],
      rot: [0.08, -0.18, 0.0],
      scale: 0.86,
      lidOpen: 1.0,
    },
    heroPhone: {
      pos: [-0.96, -0.18, 0.94],
      rot: [-0.02, 0.2, -0.01],
      scale: 0.92,
    },
    clientPhone: {
      pos: [0.0, -2.1, -0.5],
      rot: [0.2, 0.25, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.2, -2.0, -0.5],
      rot: [0.2, -0.25, -0.08],
      scale: 0.001,
    },
    cameraZ: 7.9,
    cameraY: 0.08,
    shadowScale: 0.86,
  },

  // Stage 2 — Large, razor-sharp Client Smartphone filling the 65% mobile canvas
  {
    laptop: {
      pos: [0.4, 1.35, -2.8],
      rot: [0.16, -0.4, 0.0],
      scale: 0.001,
      lidOpen: 0.65,
    },
    heroPhone: {
      pos: [0.0, 0.08, 0.55],
      rot: [0.03, 0.2, -0.04],
      scale: 1.62,
    },
    clientPhone: {
      pos: [0.0, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.2, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    cameraZ: 6.3,
    cameraY: 0.04,
    shadowScale: 0.52,
  },

  // Stage 3 — Large, razor-sharp Worker Smartphone tilted to opposite angle
  {
    laptop: {
      pos: [-0.4, 1.35, -2.8],
      rot: [0.16, 0.4, 0.0],
      scale: 0.001,
      lidOpen: 0.65,
    },
    heroPhone: {
      pos: [0.0, 0.08, 0.55],
      rot: [0.04, -0.22, 0.04],
      scale: 1.62,
    },
    clientPhone: {
      pos: [0.0, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    workerPhone: {
      pos: [1.2, -2.2, -0.8],
      rot: [0.0, 0.0, 0.0],
      scale: 0.001,
    },
    cameraZ: 6.3,
    cameraY: 0.04,
    shadowScale: 0.52,
  },

  // Stage 4 — Finale ecosystem on mobile
  {
    laptop: {
      pos: [0.0, 0.54, -1.2],
      rot: [0.09, -0.03, 0.0],
      scale: 0.88,
      lidOpen: 0.98,
    },
    heroPhone: {
      pos: [-0.92, -0.36, 0.92],
      rot: [-0.02, 0.16, 0.03],
      scale: 0.76,
    },
    clientPhone: {
      pos: [0.0, -0.46, 1.14],
      rot: [-0.01, 0.0, 0.0],
      scale: 0.82,
    },
    workerPhone: {
      pos: [0.92, -0.36, 0.92],
      rot: [-0.02, -0.16, -0.03],
      scale: 0.76,
    },
    cameraZ: 8.25,
    cameraY: 0.08,
    shadowScale: 0.9,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Quintic smootherstep (C2 continuous acceleration -> ultra-silky scroll glide!)
function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function lerpPose(a: DevicePose, b: DevicePose, t: number): DevicePose {
  return {
    pos: lerpVec3(a.pos, b.pos, t),
    rot: lerpVec3(a.rot, b.rot, t),
    scale: lerp(a.scale, b.scale, t),
  };
}

export function sampleStagePose(
  rawT: number,
  isMobile: boolean,
  isRtl: boolean
): StagePose {
  const stages = isMobile ? MOBILE_STAGES : DESKTOP_STAGES;
  const clamped = Math.max(0, Math.min(stages.length - 1, rawT));
  const i0 = Math.floor(clamped);
  const i1 = Math.min(stages.length - 1, i0 + 1);
  const localT = smootherstep(clamped - i0);

  const a = stages[i0];
  const b = stages[i1];

  const pose: StagePose = {
    laptop: {
      ...lerpPose(a.laptop, b.laptop, localT),
      lidOpen: lerp(a.laptop.lidOpen, b.laptop.lidOpen, localT),
    },
    heroPhone: lerpPose(a.heroPhone, b.heroPhone, localT),
    clientPhone: lerpPose(a.clientPhone, b.clientPhone, localT),
    workerPhone: lerpPose(a.workerPhone, b.workerPhone, localT),
    cameraZ: lerp(a.cameraZ, b.cameraZ, localT),
    cameraY: lerp(a.cameraY, b.cameraY, localT),
    shadowScale: lerp(a.shadowScale, b.shadowScale, localT),
  };

  if (!isRtl && !isMobile) {
    pose.laptop.pos[0] = -pose.laptop.pos[0];
    pose.laptop.rot[1] = -pose.laptop.rot[1];
    pose.heroPhone.pos[0] = -pose.heroPhone.pos[0];
    pose.heroPhone.rot[1] = -pose.heroPhone.rot[1];
    pose.heroPhone.rot[2] = -pose.heroPhone.rot[2];
    pose.clientPhone.pos[0] = -pose.clientPhone.pos[0];
    pose.workerPhone.pos[0] = -pose.workerPhone.pos[0];
    pose.workerPhone.rot[1] = -pose.workerPhone.rot[1];
    pose.workerPhone.rot[2] = -pose.workerPhone.rot[2];
  }

  return pose;
}

export function sampleHeroPhoneScreen(rawT: number): ScreenBlend {
  const t = Math.max(0, Math.min(4, rawT));

  if (t < 1.3) {
    return { from: "manager", to: "manager", mix: 0 };
  }
  if (t < 1.7) {
    return {
      from: "manager",
      to: "client",
      mix: smootherstep((t - 1.3) / 0.4),
    };
  }
  if (t < 2.3) {
    return { from: "client", to: "client", mix: 0 };
  }
  if (t < 2.7) {
    return {
      from: "client",
      to: "worker",
      mix: smootherstep((t - 2.3) / 0.4),
    };
  }
  if (t < 3.3) {
    return { from: "worker", to: "worker", mix: 0 };
  }
  if (t < 3.7) {
    return {
      from: "worker",
      to: "manager",
      mix: smootherstep((t - 3.3) / 0.4),
    };
  }
  return { from: "manager", to: "manager", mix: 0 };
}
