"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import {
  sampleHeroPhoneScreen,
  sampleStagePose,
  type PhoneScreenKey,
} from "./keyframes";

export const LAPTOP_MODEL_URL = "/models/laptop.glb";
export const SMARTPHONE_MODEL_URL = "/models/smartphone.glb";

export const SCREEN_TEXTURES: Record<"desktop" | PhoneScreenKey, string> = {
  desktop: "/images/showcase-3d/screen-desktop.webp",
  manager: "/images/showcase-3d/screen-manager.webp",
  client: "/images/showcase-3d/screen-client.webp",
  worker: "/images/showcase-3d/screen-worker.webp",
};

// Laptop hinge constants (fallback to embedded userData from rigged-macbook-3d)
const LAPTOP_FIT_SIZE = 3.05;
const PHONE_FIT_HEIGHT = 1.62;
const LID_OPEN_X = 0;
const LID_CLOSED_X = 1.94;

interface ScreenShaderUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTexA: THREE.IUniform<THREE.Texture>;
  uTexB: THREE.IUniform<THREE.Texture>;
  uMix: THREE.IUniform<number>;
  uMin: THREE.IUniform<THREE.Vector2>;
  uMax: THREE.IUniform<THREE.Vector2>;
  uBrightness: THREE.IUniform<number>;
}

// Computes exact planar UVs directly from screen mesh local bounds (position.y = horizontal, position.z = vertical)
// Immune to glTF UV quantization/pruning and works seamlessly across any portrait phone GLB.
const PHONE_SCREEN_VERT = /* glsl */ `
  uniform vec2 uMin;
  uniform vec2 uMax;
  varying vec2 vScreenUv;

  void main() {
    float u = 1.0 - (position.y - uMin.x) / max(0.0001, (uMax.x - uMin.x));
    float v = (position.z - uMin.y) / max(0.0001, (uMax.y - uMin.y));
    vScreenUv = vec2(u, v);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// GPU crossfade between two sRGB screen textures (zero shader recompilation, DoubleSide safe)
const PHONE_SCREEN_FRAG = /* glsl */ `
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uBrightness;
  varying vec2 vScreenUv;

  void main() {
    vec2 mUv = clamp(vScreenUv, 0.0, 1.0);
    vec4 colA = texture2D(uTexA, mUv);
    vec4 colB = texture2D(uTexB, mUv);
    vec3 color = mix(colA.rgb, colB.rgb, uMix) * uBrightness;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function createFallbackTexture(): THREE.DataTexture {
  const data = new Uint8Array([10, 16, 13, 255]);
  const tex = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPhoneScreenShader(
  initialTex: THREE.Texture
): THREE.ShaderMaterial {
  const uniforms: ScreenShaderUniforms = {
    uTexA: { value: initialTex },
    uTexB: { value: initialTex },
    uMix: { value: 0 },
    uMin: { value: new THREE.Vector2(-0.5, -1.0) },
    uMax: { value: new THREE.Vector2(0.5, 1.0) },
    uBrightness: { value: 1.0 },
  };
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: PHONE_SCREEN_VERT,
    fragmentShader: PHONE_SCREEN_FRAG,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
}

function createStaticPhoneScreenMaterial(
  initialTex: THREE.Texture
): THREE.ShaderMaterial {
  return createPhoneScreenShader(initialTex);
}

/**
 * Normalizes a cloned Laptop GLB scene, wiring LidPivot + replaceable Screen mesh.
 */
function buildLaptopRig(source: THREE.Object3D) {
  const scene = source.clone(true);
  const pivot = scene.getObjectByName("LidPivot") ?? null;
  let screenMesh = scene.getObjectByName("Screen") as THREE.Mesh | undefined;

  // Fallback mesh discovery if user later swaps in a custom Sketchfab laptop GLB
  if (!screenMesh?.isMesh) {
    scene.traverse((obj) => {
      if (screenMesh) return;
      const m = obj as THREE.Mesh;
      if (
        m.isMesh &&
        /screen|display|monitor|lcd/i.test(
          `${m.name} ${(m.material as THREE.Material)?.name || ""}`
        )
      ) {
        screenMesh = m;
      }
    });
  }

  const screenMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    toneMapped: false,
  });
  if (screenMesh?.isMesh) {
    screenMesh.material = screenMat;
  }

  const seen = new Set<THREE.Material>();
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (!mat || seen.has(mat)) continue;
      seen.add(mat);
      if ("envMapIntensity" in mat) {
        (mat as THREE.MeshStandardMaterial).envMapIntensity = 0.95;
      }
    }
  });

  scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(scene);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const normScale = LAPTOP_FIT_SIZE / maxDim;

  const extras = (pivot?.userData || {}) as Record<string, number>;
  const hingeY = pivot ? pivot.position.y : -0.5;
  const hingeZ = pivot ? pivot.position.z : -12.2;

  return {
    scene,
    pivot,
    screenMat,
    offset: [-center.x, -center.y, -center.z] as [number, number, number],
    normScale,
    seat: {
      hingeY,
      hingeZ,
      relY: (extras.screenBottomY ?? 1.25) - hingeY,
      relZ: (extras.screenBottomZ ?? -13.2) - hingeZ,
      targetY: extras.seatTargetY ?? 0.7,
      openX: extras.lidOpenX ?? LID_OPEN_X,
      closedX: extras.lidClosedX ?? LID_CLOSED_X,
    },
  };
}

/**
 * Clones the single cached Smartphone GLB scene (reusing all geometries & metallic frame materials!)
 * and attaches a dedicated replaceable screen shader to the Screen mesh.
 */
function buildPhoneRig(
  source: THREE.Object3D,
  screenMat: THREE.ShaderMaterial
) {
  const wrapper = new THREE.Group();
  const clone = source.clone(true);
  // Orient iPhone 17 Pro Max so the front display screen (-X in GLB) faces +Z toward camera
  clone.rotation.set(0, Math.PI / 2, 0);
  wrapper.add(clone);

  let screenMesh: THREE.Mesh | null = null;
  clone.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const matName = Array.isArray(mesh.material)
      ? mesh.material.map((m) => m.name).join(" ")
      : mesh.material?.name || "";

    if (
      !screenMesh &&
      (/screen\.001/i.test(matName) || /screen|display/i.test(mesh.name))
    ) {
      screenMesh = mesh;
      mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox;
      if (bb) {
        (screenMat.uniforms.uMin.value as THREE.Vector2).set(bb.min.y, bb.min.z);
        (screenMat.uniforms.uMax.value as THREE.Vector2).set(bb.max.y, bb.max.z);
      }
      mesh.material = screenMat;
      return;
    }

    // Refine PBR metallic reflections & restyle chassis to luxury Space-Black Titanium
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      if (!m) continue;
      if (m instanceof THREE.MeshStandardMaterial) {
        m.envMapIntensity = 1.15;
        if (/basecolor|backpanel|Material\.005/i.test(m.name)) {
          m.color.set("#1a2024");
          m.roughness = 0.36;
          m.metalness = 0.62;
        } else if (/metalframe|metal/i.test(m.name)) {
          m.color.set("#2b333a");
          m.roughness = 0.22;
          m.metalness = 0.92;
        }
      }
    }
  });

  wrapper.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(wrapper);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const normScale = PHONE_FIT_HEIGHT / (size.y || 1);

  return {
    wrapper,
    offset: [-center.x, -center.y, -center.z] as [number, number, number],
    normScale,
  };
}

/**
 * Loads all 4 compressed WebP screen textures, uploads them eagerly to the GPU via gl.initTexture,
 * tracks completion progress (0..1), and signals `texturesReady` ONLY when ALL 4 screens are loaded
 * so users NEVER see pitch-black 3D screens.
 */
function useShowcaseTextures(
  gl: THREE.WebGLRenderer,
  anisotropy: number,
  invalidate: () => void,
  onTextureProgress?: (ratio: number) => void
): {
  fallback: THREE.DataTexture;
  texturesRef: React.RefObject<Record<"desktop" | PhoneScreenKey, THREE.Texture>>;
  texturesReady: boolean;
} {
  const fallback = useMemo(() => createFallbackTexture(), []);
  const texturesRef = useRef<Record<"desktop" | PhoneScreenKey, THREE.Texture>>({
    desktop: fallback,
    manager: fallback,
    client: fallback,
    worker: fallback,
  });
  const [texturesReady, setTexturesReady] = useState(false);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const owned: THREE.Texture[] = [];
    let cancelled = false;
    let settledCount = 0;

    const entries = Object.entries(SCREEN_TEXTURES) as Array<
      ["desktop" | PhoneScreenKey, string]
    >;
    const total = entries.length;

    const markSettled = (tex?: THREE.Texture) => {
      if (cancelled) return;
      if (tex) {
        tex.needsUpdate = true;
        try {
          gl.initTexture(tex);
        } catch {
          // Ignore if WebGL context is already lost
        }
      }
      settledCount += 1;
      onTextureProgress?.(settledCount / total);
      invalidate();
      if (settledCount >= total) {
        setTexturesReady(true);
      }
    };

    for (const [key, url] of entries) {
      const tex = loader.load(
        url,
        () => markSettled(tex),
        undefined,
        () => markSettled()
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = anisotropy;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      owned.push(tex);
      texturesRef.current[key] = tex;
    }

    return () => {
      cancelled = true;
      for (const tex of owned) {
        tex.dispose();
      }
    };
  }, [gl, anisotropy, invalidate, onTextureProgress]);

  useEffect(() => {
    return () => {
      fallback.dispose();
    };
  }, [fallback]);

  return { fallback, texturesRef, texturesReady };
}

export interface EcosystemRigProps {
  scrollProgressRef: React.RefObject<number>;
  pointerDragRef: React.RefObject<{ yaw: number; pitch: number; active: boolean }>;
  isMobile: boolean;
  isRtl: boolean;
  prefersReducedMotion: boolean;
  isVisible: boolean;
  onTextureProgress?: (ratio: number) => void;
  onReady?: () => void;
}

interface FrameHandles {
  laptopRig: ReturnType<typeof buildLaptopRig>;
  heroScreenMat: THREE.ShaderMaterial;
  clientScreenMat: THREE.ShaderMaterial;
  workerScreenMat: THREE.ShaderMaterial;
}

function bindLoadedScreenTextures(
  handles: FrameHandles | null,
  textures: Record<"desktop" | PhoneScreenKey, THREE.Texture>
) {
  if (!handles) return;
  handles.laptopRig.screenMat.map = textures.desktop;
  handles.laptopRig.screenMat.needsUpdate = true;
  handles.heroScreenMat.uniforms.uTexA.value = textures.manager;
  handles.heroScreenMat.uniforms.uTexB.value = textures.manager;
  handles.heroScreenMat.uniforms.uMix.value = 0;
  handles.clientScreenMat.uniforms.uTexA.value = textures.client;
  handles.clientScreenMat.uniforms.uTexB.value = textures.client;
  handles.workerScreenMat.uniforms.uTexA.value = textures.worker;
  handles.workerScreenMat.uniforms.uTexB.value = textures.worker;
}

function applyEcosystemFrame(
  handles: FrameHandles,
  textures: Record<"desktop" | PhoneScreenKey, THREE.Texture>,
  camera: THREE.Camera,
  groups: {
    root: THREE.Group | null;
    laptop: THREE.Group | null;
    heroPhone: THREE.Group | null;
    clientPhone: THREE.Group | null;
    workerPhone: THREE.Group | null;
    shadow: THREE.Mesh | null;
  },
  scrollState: { current: number; target: number },
  dragState: { yaw: number; pitch: number; targetYaw: number; targetPitch: number; active: boolean },
  opts: { isMobile: boolean; isRtl: boolean; prefersReducedMotion: boolean; dt: number }
): boolean {
  const { laptopRig, heroScreenMat, clientScreenMat, workerScreenMat } = handles;
  const { dt, isMobile, isRtl, prefersReducedMotion } = opts;

  // 1. Bind latest loaded screen textures without React re-renders
  if (laptopRig.screenMat.map !== textures.desktop) {
    laptopRig.screenMat.map = textures.desktop;
    laptopRig.screenMat.needsUpdate = true;
  }
  clientScreenMat.uniforms.uTexA.value = textures.client;
  clientScreenMat.uniforms.uTexB.value = textures.client;
  workerScreenMat.uniforms.uTexA.value = textures.worker;
  workerScreenMat.uniforms.uTexB.value = textures.worker;

  // 2. Exponentially damp scroll progress & interactive pointer drag (weighted cinematic glide)
  const dampSpeed = prefersReducedMotion ? 18 : 4.2;
  scrollState.current = THREE.MathUtils.damp(
    scrollState.current,
    scrollState.target,
    dampSpeed,
    dt
  );

  dragState.yaw = THREE.MathUtils.damp(
    dragState.yaw,
    dragState.targetYaw,
    dragState.active ? 10 : 4.2,
    dt
  );
  dragState.pitch = THREE.MathUtils.damp(
    dragState.pitch,
    dragState.targetPitch,
    dragState.active ? 10 : 4.2,
    dt
  );

  const t = scrollState.current;
  const pose = sampleStagePose(t, isMobile, isRtl);
  const blend = sampleHeroPhoneScreen(t);

  // 3. Update Hero Phone GPU screen crossfade uniforms
  heroScreenMat.uniforms.uTexA.value = textures[blend.from];
  heroScreenMat.uniforms.uTexB.value = textures[blend.to];
  heroScreenMat.uniforms.uMix.value = blend.mix;

  // 4. Apply subtle interactive rotation on the stage root
  if (groups.root) {
    groups.root.rotation.y = dragState.yaw;
    groups.root.rotation.x = dragState.pitch;
  }

  // 5. Apply Laptop transform + lid hinge kinematics
  if (groups.laptop) {
    const lp = pose.laptop;
    groups.laptop.visible = lp.scale > 0.14;
    groups.laptop.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
    groups.laptop.rotation.set(lp.rot[0], lp.rot[1], lp.rot[2]);
    groups.laptop.scale.setScalar(lp.scale);

    if (laptopRig.pivot) {
      const s = laptopRig.seat;
      const theta = s.closedX + (s.openX - s.closedX) * lp.lidOpen;
      laptopRig.pivot.rotation.x = theta;
      const screenBottomY =
        s.hingeY + s.relY * Math.cos(theta) - s.relZ * Math.sin(theta);
      laptopRig.pivot.position.y =
        s.hingeY + Math.max(0, s.targetY - screenBottomY);
    }
  }

  // 6. Apply 3 Smartphone transforms (reusing single GLB geometry!)
  if (groups.heroPhone) {
    const hp = pose.heroPhone;
    groups.heroPhone.visible = hp.scale > 0.025;
    groups.heroPhone.position.set(hp.pos[0], hp.pos[1], hp.pos[2]);
    groups.heroPhone.rotation.set(hp.rot[0], hp.rot[1], hp.rot[2]);
    groups.heroPhone.scale.setScalar(hp.scale);
  }

  if (groups.clientPhone) {
    const cp = pose.clientPhone;
    groups.clientPhone.visible = cp.scale > 0.14;
    groups.clientPhone.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
    groups.clientPhone.rotation.set(cp.rot[0], cp.rot[1], cp.rot[2]);
    groups.clientPhone.scale.setScalar(cp.scale);
  }

  if (groups.workerPhone) {
    const wp = pose.workerPhone;
    groups.workerPhone.visible = wp.scale > 0.14;
    groups.workerPhone.position.set(wp.pos[0], wp.pos[1], wp.pos[2]);
    groups.workerPhone.rotation.set(wp.rot[0], wp.rot[1], wp.rot[2]);
    groups.workerPhone.scale.setScalar(wp.scale);
  }

  // 7. Soft camera breathing + baked ground shadow
  camera.position.z = THREE.MathUtils.damp(
    camera.position.z,
    pose.cameraZ,
    4.8,
    dt
  );
  camera.position.y = THREE.MathUtils.damp(
    camera.position.y,
    pose.cameraY,
    4.8,
    dt
  );
  camera.lookAt(0, 0, 0);

  if (groups.shadow) {
    groups.shadow.scale.set(
      4.4 * pose.shadowScale,
      2.1 * pose.shadowScale,
      1
    );
  }

  // 8. Demand-based frame scheduling: ONLY request another frame while converging!
  const scrollDelta = Math.abs(scrollState.target - scrollState.current);
  const dragDelta =
    Math.abs(dragState.targetYaw - dragState.yaw) +
    Math.abs(dragState.targetPitch - dragState.pitch);
  const camDelta = Math.abs(camera.position.z - pose.cameraZ);

  return (
    dragState.active ||
    scrollDelta > 0.0005 ||
    dragDelta > 0.0005 ||
    camDelta > 0.002
  );
}

export function EcosystemRig({
  scrollProgressRef,
  pointerDragRef,
  isMobile,
  isRtl,
  prefersReducedMotion,
  isVisible,
  onTextureProgress,
  onReady,
}: EcosystemRigProps) {
  const { gl, invalidate } = useThree();

  // Separate Meshopt-compressed GLB loads (bundled local MeshoptDecoder, zero external CDN)
  const laptopGltf = useGLTF(LAPTOP_MODEL_URL, false, true);
  const phoneGltf = useGLTF(SMARTPHONE_MODEL_URL, false, true);

  // Full hardware anisotropic filtering (up to 16x) so angled 3D Arabic text stays razor-sharp on mobile & desktop
  const maxAniso = Math.min(gl.capabilities.getMaxAnisotropy(), 16);
  const { fallback, texturesRef, texturesReady } = useShowcaseTextures(
    gl,
    maxAniso,
    invalidate,
    onTextureProgress
  );

  // Per-instance screen materials (shared geometry across all 3 phones!)
  const heroScreenMat = useMemo(
    () => createPhoneScreenShader(fallback),
    [fallback]
  );
  const clientScreenMat = useMemo(
    () => createStaticPhoneScreenMaterial(fallback),
    [fallback]
  );
  const workerScreenMat = useMemo(
    () => createStaticPhoneScreenMaterial(fallback),
    [fallback]
  );

  // Build rigs via pure useMemo (zero ref mutation during render)
  const laptopRig = useMemo(
    () => buildLaptopRig(laptopGltf.scene),
    [laptopGltf.scene]
  );

  const phonesRig = useMemo(
    () => ({
      hero: buildPhoneRig(phoneGltf.scene, heroScreenMat),
      client: buildPhoneRig(phoneGltf.scene, clientScreenMat),
      worker: buildPhoneRig(phoneGltf.scene, workerScreenMat),
    }),
    [phoneGltf.scene, heroScreenMat, clientScreenMat, workerScreenMat]
  );

  // Mutable animation refs — zero React state updates per frame!
  const rootGroupRef = useRef<THREE.Group>(null);
  const laptopGroupRef = useRef<THREE.Group>(null);
  const heroPhoneGroupRef = useRef<THREE.Group>(null);
  const clientPhoneGroupRef = useRef<THREE.Group>(null);
  const workerPhoneGroupRef = useRef<THREE.Group>(null);
  const shadowMeshRef = useRef<THREE.Mesh>(null);

  const frameStateRef = useRef({
    scroll: 0,
    yaw: 0,
    pitch: 0,
  });

  const handlesRef = useRef<FrameHandles | null>(null);

  useEffect(() => {
    handlesRef.current = {
      laptopRig,
      heroScreenMat,
      clientScreenMat,
      workerScreenMat,
    };
  }, [laptopRig, heroScreenMat, clientScreenMat, workerScreenMat]);

  // Dispose per-instance materials cleanly on unmount
  useEffect(() => {
    const lMat = laptopRig.screenMat;
    return () => {
      lMat.dispose();
      heroScreenMat.dispose();
      clientScreenMat.dispose();
      workerScreenMat.dispose();
    };
  }, [laptopRig, heroScreenMat, clientScreenMat, workerScreenMat]);

  // Notify host ONLY after BOTH GLBs are mounted, ALL 4 screen textures are uploaded to GPU,
  // and 2 real WebGL frames have rendered with the bright screen textures (ZERO black screen flash!)
  const readySignaledRef = useRef(false);
  useEffect(() => {
    frameStateRef.current.scroll = scrollProgressRef.current;
    invalidate();
    if (!texturesReady || readySignaledRef.current) return;

    // Bind all 4 loaded screen textures via module helper right before painting the reveal frames
    bindLoadedScreenTextures(handlesRef.current, texturesRef.current);
    invalidate();

    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      invalidate();
      raf2 = window.requestAnimationFrame(() => {
        if (!readySignaledRef.current) {
          readySignaledRef.current = true;
          onReady?.();
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [texturesReady, onReady, invalidate, scrollProgressRef, texturesRef]);

  // Soft baked radial contact shadow texture (1 draw call, zero shadow-map overhead!)
  const shadowTex = useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
      g.addColorStop(0, "rgba(4, 30, 18, 0.24)");
      g.addColorStop(0.55, "rgba(4, 30, 18, 0.10)");
      g.addColorStop(1, "rgba(4, 30, 18, 0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => {
    return () => {
      shadowTex?.dispose();
    };
  }, [shadowTex]);

  useFrame((state, rawDelta) => {
    if (!isVisible || !handlesRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const drag = pointerDragRef.current;
    const st = frameStateRef.current;

    const scrollCarrier = {
      current: st.scroll,
      target: scrollProgressRef.current,
    };
    const dragCarrier = {
      yaw: st.yaw,
      pitch: st.pitch,
      targetYaw: drag.active ? drag.yaw : 0,
      targetPitch: drag.active ? drag.pitch : 0,
      active: drag.active,
    };

    const needsMore = applyEcosystemFrame(
      handlesRef.current,
      texturesRef.current,
      state.camera,
      {
        root: rootGroupRef.current,
        laptop: laptopGroupRef.current,
        heroPhone: heroPhoneGroupRef.current,
        clientPhone: clientPhoneGroupRef.current,
        workerPhone: workerPhoneGroupRef.current,
        shadow: shadowMeshRef.current,
      },
      scrollCarrier,
      dragCarrier,
      { isMobile, isRtl, prefersReducedMotion, dt }
    );

    st.scroll = scrollCarrier.current;
    st.yaw = dragCarrier.yaw;
    st.pitch = dragCarrier.pitch;

    if (needsMore) {
      invalidate();
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Laptop 3D */}
      <group ref={laptopGroupRef}>
        <group scale={laptopRig.normScale}>
          <primitive object={laptopRig.scene} position={laptopRig.offset} />
        </group>
      </group>

      {/* Hero Smartphone 3D (Manager -> Client -> Worker -> Manager) */}
      <group ref={heroPhoneGroupRef}>
        <group scale={phonesRig.hero.normScale}>
          <primitive
            object={phonesRig.hero.wrapper}
            position={phonesRig.hero.offset}
          />
        </group>
      </group>

      {/* Client Smartphone 3D (Section 1 & Finale) */}
      <group ref={clientPhoneGroupRef}>
        <group scale={phonesRig.client.normScale}>
          <primitive
            object={phonesRig.client.wrapper}
            position={phonesRig.client.offset}
          />
        </group>
      </group>

      {/* Worker Smartphone 3D (Section 1 & Finale) */}
      <group ref={workerPhoneGroupRef}>
        <group scale={phonesRig.worker.normScale}>
          <primitive
            object={phonesRig.worker.wrapper}
            position={phonesRig.worker.offset}
          />
        </group>
      </group>

      {/* Baked soft contact shadow (single draw call, zero shadow-map cost) */}
      {shadowTex && (
        <mesh
          ref={shadowMeshRef}
          position={[0, -1.55, 0.1]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={shadowTex}
            transparent
            depthWrite={false}
            opacity={0.9}
          />
        </mesh>
      )}
    </group>
  );
}

// Preload helpers called lazily only after the showcase stage mounts
export function preloadShowcaseModels() {
  useGLTF.preload(LAPTOP_MODEL_URL, false, true);
  useGLTF.preload(SMARTPHONE_MODEL_URL, false, true);
}
