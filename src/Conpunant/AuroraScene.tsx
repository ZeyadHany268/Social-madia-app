import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aurora as auroraBus, type AuroraTone } from "./auroraBus";

gsap.registerPlugin(ScrollTrigger);

// Ember palette: Connect's reds, not the template's green.
const COL_A = new THREE.Color("#4a0b0d");
const COL_B = new THREE.Color("#d92d20");
const COL_C = new THREE.Color("#ff8f87");
const COL_D = new THREE.Color("#f5b544");

const SKY = "#0a0709";


// The curtain field is baked once into a small tiling texture. Sampling it is a
// texture fetch instead of a dozen noise evaluations per pixel per frame, which
// is what makes the motion smooth on a phone.
const makeNoiseTexture = () => {
  const S = 256;
  const data = new Uint8Array(S * S * 4);
  const hash = (x: number, y: number, seed: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const wrap = (n: number, period: number) => ((n % period) + period) % period;
  const lattice = (x: number, y: number, period: number, seed: number) => hash(wrap(x, period), wrap(y, period), seed);
  const vnoise = (x: number, y: number, period: number, seed: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = lattice(xi, yi, period, seed);
    const b = lattice(xi + 1, yi, period, seed);
    const c = lattice(xi, yi + 1, period, seed);
    const d = lattice(xi + 1, yi + 1, period, seed);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  const fbm = (u: number, v: number, cells: number, octaves: number, seed: number) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let c = cells;
    for (let i = 0; i < octaves; i++) {
      sum += amp * vnoise(u * c, v * c, c, seed + i * 7);
      norm += amp;
      amp *= 0.5;
      c *= 2;
    }
    return sum / norm;
  };
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const v = y / S;
      const i = (y * S + x) * 4;
      data[i] = Math.round(fbm(u, v, 4, 3, 1) * 255);
      data[i + 1] = Math.round(fbm(u, v, 10, 3, 21) * 255);
      data[i + 2] = Math.round(fbm(u, v, 6, 2, 41) * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
};

const AURORA_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const AURORA_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uReflect;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  uniform vec3 uColD;
  uniform float uPulse;
  uniform float uPulseX;
  uniform vec3 uPulseTone;
  uniform float uFocus;
  uniform float uGain;
  uniform sampler2D uNoise;

  void main() {
    vec2 uv = vUv;
    // Slow on purpose: one broad curtain the eye can follow, not a field of
    // filaments twitching at once.
    float t = uTime * 0.014;

    // Two samples of the baked field: the body of the curtain, and the vertical
    // striation inside it.
    float body = texture2D(uNoise, vec2(uv.x * 0.5 + t * 0.30, uv.y * 0.28 - t * 0.09)).r;
    float grain = texture2D(uNoise, vec2(uv.x * 1.1 - t * 0.18, uv.y * 0.5 + t * 0.05)).g;

    // One or two wide lobes with soft shoulders.
    float curtain = smoothstep(0.38, 0.72, body * 0.90 + grain * 0.10);
    float striation = smoothstep(0.30, 0.88, grain);

    // Light lives in a band, dense at its base and gone by the top.
    float band = smoothstep(0.12, 0.32, uv.y) * (1.0 - smoothstep(0.58, 0.98, uv.y));
    float base = 1.0 - smoothstep(0.12, 0.60, uv.y);

    vec3 col = mix(uColA, uColB, smoothstep(0.02, 0.42, uv.y));
    col = mix(col, uColC, smoothstep(0.28, 0.70, uv.y) * 0.9);
    col = mix(col, uColD, smoothstep(0.60, 0.95, uv.y) * 0.55);

    float alpha = band * curtain * (0.58 + 0.72 * base);
    alpha *= 0.72 + 0.28 * striation;

    // Typing response: one strand of the curtain lights up where the person is
    // writing. The narrow window keeps it vertical, and multiplying by the
    // curtain's own field keeps its striation instead of laying a soft round
    // glow on top.
    float dx = uv.x - uPulseX;
    float strand = exp(-dx * dx * 260.0);
    float rise = 1.0 - smoothstep(0.10, 0.86, uv.y);
    float pulse = uPulse * strand * band * rise * (0.30 + 1.15 * striation);
    col = mix(col, uPulseTone, clamp(pulse * 1.2, 0.0, 1.0));
    alpha += pulse * 0.85;

    if (uReflect > 0.5) {
      float ripple = 0.5 + 0.5 * sin(uv.y * 120.0 + uTime * 1.4 + body * 8.0);
      alpha *= 0.30 * ripple;
    }

    gl_FragColor = vec4(col * (1.35 + 1.30 * curtain + uFocus * 0.35) * uGain, clamp(alpha * 1.75 * uGain, 0.0, 1.0));
  }
`;


const HORIZON_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uSilhouette;
  uniform vec3 uGlow;
  uniform float uRidge;
  uniform float uAmp;
  uniform float uRimW;
  uniform float uRimA;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // A low skyline, jagged enough to read as ground and shallow enough to stay
    // out of the copy.
    float n = noise(vec2(vUv.x * 2.6, 0.5)) * 0.62
            + noise(vec2(vUv.x * 6.5, 1.7)) * 0.26
            + noise(vec2(vUv.x * 15.0, 2.9)) * 0.12;
    float ridge = uRidge + (n - 0.5) * uAmp;

    float below = smoothstep(ridge + 0.003, ridge - 0.003, vUv.y);
    // Light pooling along the top edge, the way the reference breaks light on a ridge.
    float rim = exp(-pow((vUv.y - ridge) * uRimW, 2.0)) * uRimA;

    vec3 col = mix(uSilhouette, uGlow, below);
    float a = max(below, rim);
    gl_FragColor = vec4(col, a);
  }
`;

function ridgeGeometry(width: number, depth: number, segX: number, segZ: number, height: number, seed: number) {
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const rand = (x: number, z: number) => {
    const s = Math.sin(x * 12.9898 + z * 78.233 + seed) * 43758.5453;
    return s - Math.floor(s);
  };
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const ridge = Math.abs(Math.sin(x * 0.55 + seed)) * 0.6 + Math.abs(Math.sin(x * 1.3 + seed * 2.1)) * 0.4;
    const falloff = 1 - Math.min(1, Math.abs(y) / (depth * 0.5));
    const jitter = (rand(x, y) - 0.5) * 0.35;
    pos.setZ(i, (ridge * falloff + jitter) * height);
  }
  geo.computeVertexNormals();
  return geo;
}

type AuroraSceneProps = {
  // "page" fills the viewport and scrolls with the document; "panel" sits inside
  // a container, which is what the auth screens use.
  variant?: "page" | "panel";
  // The bold panel runs the light against a near-black base with a horizon to
  // land on; the quiet one keeps the old soft gradient and no landscape.
  bold?: boolean;
  className?: string;
};

export default function AuroraScene({ variant = "page", bold = false, className }: AuroraSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The canvas is drawn below its CSS size and scaled up. The aurora is a soft
    // field, so the upscale costs nothing the eye can see and buys the frame rate
    // back on phones.
    const RES_SCALE = 0.6;
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(1);
    const fitRenderer = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setSize(Math.round(w * RES_SCALE), Math.round(h * RES_SCALE), false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
    };
    fitRenderer();
    renderer.setClearColor(new THREE.Color(SKY), variant === "panel" ? 0 : 1);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(new THREE.Color(SKY).getHex(), 0.03);

    const camera = new THREE.PerspectiveCamera(52, host.clientWidth / host.clientHeight, 0.1, 120);

    // Portrait crops the horizon, so the camera tilts up to keep the aurora in frame.
    const frameCamera = () => {
      const aspect = host.clientWidth / Math.max(1, host.clientHeight);
      if (aspect < 1) {
        camera.fov = 66;
        camera.position.set(0, 0.9, 11.5);
        camera.lookAt(0, 1.2, 0);
      } else {
        camera.fov = 52;
        camera.position.set(0, 2.4, 9.5);
        camera.lookAt(0, 2.0, 0);
      }
      camera.updateProjectionMatrix();
    };
    frameCamera();

    // Aurora
    const noiseTexture = makeNoiseTexture();
    const auroraMat = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERT,
      fragmentShader: AURORA_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uReflect: { value: 0 },
        uColA: { value: COL_A },
        uColB: { value: COL_B },
        uColC: { value: COL_C },
        uColD: { value: COL_D },
        uPulse: { value: 0 },
        uPulseX: { value: 0.5 },
        uPulseTone: { value: new THREE.Color("#f5b544") },
        uFocus: { value: 0 },
        uGain: { value: variant === "panel" ? (bold ? 1.7 : 1.35) : 1.0 },
        uNoise: { value: noiseTexture },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const aurora = new THREE.Mesh(new THREE.PlaneGeometry(90, 30), auroraMat);
    aurora.position.set(0, 10.0, -26);
    scene.add(aurora);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 70;
      starPos[i * 3 + 1] = 4 + Math.random() * 18;
      starPos[i * 3 + 2] = -12 - Math.random() * 26;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffd9d5, size: 0.06, transparent: true, opacity: 0.75, sizeAttenuation: true }),
    );
    scene.add(stars);

    // A soft glow at the horizon lifts the ridge line off the sky.
    const glowMat = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERT,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform vec3 uColB;
        uniform vec3 uColC;
        void main() {
          float d = distance(vUv, vec2(0.5, 0.0));
          float a = smoothstep(0.62, 0.0, d) * 0.55;
          // Fade to nothing at every edge of the plane: a hard plane edge reads as
          // a horizontal cut across the panel where the light stops dead.
          a *= smoothstep(0.0, 0.34, vUv.y);
          a *= smoothstep(1.0, 0.92, vUv.y);
          a *= smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
          vec3 c = mix(uColB, uColC, smoothstep(0.0, 0.45, vUv.y));
          gl_FragColor = vec4(c, a);
        }
      `,
      uniforms: { uColB: { value: COL_B }, uColC: { value: COL_C } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(90, 26), glowMat);
    glow.position.set(0, 3.0, -24);
    scene.add(glow);

    // Two low-poly ridges for parallax.
    const farGeo = ridgeGeometry(70, 26, 44, 14, 7.5, 1.7);
    const far = new THREE.Mesh(farGeo, new THREE.MeshBasicMaterial({ color: 0x3d161a, fog: true }));
    far.rotation.x = -Math.PI / 2;
    far.position.set(0, -0.6, -14);
    scene.add(far);

    const nearGeo = ridgeGeometry(52, 18, 34, 10, 4.2, 5.3);
    const near = new THREE.Mesh(nearGeo, new THREE.MeshBasicMaterial({ color: 0x1d0f12, fog: true }));
    near.rotation.x = -Math.PI / 2;
    near.position.set(0, -0.9, -2);
    scene.add(near);

    // Water: the aurora mirrored under the horizon, dimmed and rippled.
    const waterMat = auroraMat.clone();
    waterMat.uniforms = THREE.UniformsUtils.clone(auroraMat.uniforms);
    waterMat.uniforms.uReflect.value = 1;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(90, 30), waterMat);
    water.position.set(0, -9.2, -26);
    water.scale.y = -1;
    scene.add(water);

    const waterBase = new THREE.Mesh(
      new THREE.PlaneGeometry(70, 40),
      new THREE.MeshBasicMaterial({ color: 0x070506, fog: true }),
    );
    waterBase.rotation.x = -Math.PI / 2;
    waterBase.position.set(0, -0.55, -8);
    scene.add(waterBase);

    // Horizon silhouette for the bold panel: light needs an edge to break on.
    const horizonMat = new THREE.ShaderMaterial({
      vertexShader: AURORA_VERT,
      fragmentShader: HORIZON_FRAG,
      uniforms: {
        uSilhouette: { value: new THREE.Color("#040102") },
        uGlow: { value: new THREE.Color("#a5151f") },
        uRidge: { value: 0.06 },
        uAmp: { value: 0.075 },
        uRimW: { value: 130.0 },
        uRimA: { value: 0.55 },
      },
      transparent: true,
      depthWrite: false,
    });
    const horizon = new THREE.Mesh(new THREE.PlaneGeometry(90, 30), horizonMat);
    horizon.position.set(0, 0, -20);
    // The ridge is placed against the frame, not against world space, so it lands
    // in the same place in a wide panel and in the short mobile hero.
    const frameDir = new THREE.Vector3();
    horizon.visible = false;
    scene.add(horizon);

    // Portrait shows a narrow vertical slice, so the sky is lifted into the top of
    // the frame where the card is not sitting. Desktop keeps the horizon in view.
    let auroraBaseY = 10.0;
    const layoutScene = () => {
      const portrait = host.clientWidth < host.clientHeight;
      const isPanel = variant === "panel";

      // The panel is a window onto the sky, not a landscape: the ridges would
      // cut across the copy and swamp the panel's own gradient.
      stars.visible = !isPanel;
      far.visible = !isPanel;
      near.visible = !isPanel;
      water.visible = !isPanel && !portrait;
      waterBase.visible = !isPanel && !portrait;

      if (isPanel) {
        // The curtain is a finite plane, so its width has to be measured against
        // the frame or its edge lands inside the panel as a hard vertical cut with
        // bare gradient to the left of it. Fit it to the visible frame at the
        // plane's own depth, with a margin so the edge never comes into view.
        const planeDepth = Math.max(1, camera.position.z - aurora.position.z);
        const visW =
          2 *
          Math.tan((camera.fov * Math.PI) / 360) *
          planeDepth *
          (host.clientWidth / Math.max(1, host.clientHeight));
        const fitX = Math.max(0.5, (visW / 90) * 1.1);
        aurora.scale.set(fitX, 2.2, 1);
        auroraBaseY = bold ? 9.6 : 10.5;
        stars.position.y = 5;
        glow.position.y = bold ? 5.4 : 6.5;
        glow.scale.set(0.5, bold ? 0.6 : 1.4, 1);
        horizon.visible = bold;

        // Fit the horizon plane to the visible frame at its depth, then put the
        // ridge a fixed fraction up from the bottom of that frame.
        camera.getWorldDirection(frameDir);
        const depth = Math.max(1, (camera.position.z - horizon.position.z) / Math.max(0.05, -frameDir.z));
        const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * depth;
        const centreY = camera.position.y + frameDir.y * depth;
        horizon.scale.set(1, visH / 30, 1);
        horizon.position.y = centreY;
        const short = host.clientHeight < 300;
        horizonMat.uniforms.uRidge.value = short ? 0.035 : 0.058;
        horizonMat.uniforms.uAmp.value = short ? 0.05 : 0.075;
        horizonMat.uniforms.uRimW.value = short ? 160.0 : 130.0;
        horizonMat.uniforms.uRimA.value = short ? 0.5 : 0.55;
      } else if (portrait) {
        // Narrow vertical slice: widen the visible part of the curtain pattern and
        // push the band into the top quarter of the frame, above the card.
        aurora.scale.set(0.35, 1.6, 1);
        auroraBaseY = 21.4;
        stars.position.y = 12;
        glow.position.y = 10.4;
        glow.scale.set(0.35, 1.4, 1);
      } else {
        aurora.scale.set(1, 1, 1);
        auroraBaseY = 10.0;
        stars.position.y = 0;
        glow.position.y = 3.0;
        glow.scale.set(1, 1, 1);
      }
      aurora.position.y = auroraBaseY;
    };
    layoutScene();

    // Typing: each keystroke ignites a filament, focus lifts the whole sky.
    const pulseTone = new THREE.Color("#f5b544");
    let pulse = 0;
    let pulseX = 0.5;
    let focus = 0;
    let focusTarget = 0;
    const toneColour = (tone: AuroraTone) => {
      if (tone === "password") return "#ff8f87";
      if (tone === "error") return "#ff5a4d";
      if (tone === "name") return "#ffb27a";
      return "#f5b544";
    };
    const unsubscribe = auroraBus.subscribe(({ tone, x }) => {
      if (tone === "focus") {
        focusTarget = 1;
        return;
      }
      if (tone === "blur") {
        focusTarget = 0;
        return;
      }
      pulse = 1;
      pulseX = x;
      pulseTone.set(toneColour(tone));
    });

    // Scroll drives the camera; the scene stays fixed behind the page.
    const triggers: ScrollTrigger[] = [];
    if (!reduced && variant === "page") {
      triggers.push(
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          animation: gsap
            .timeline()
            .to(camera.position, { z: camera.position.z * 0.8, ease: "none" }, 0)
            .to(aurora.position, { y: auroraBaseY - 2.8, ease: "none" }, 0)
            .to(stars.rotation, { z: 0.12, ease: "none" }, 0),
        }),
      );
    }

    let raf = 0;
    let onScreen = true;
    const clock = new THREE.Clock();
    let last = 0;
    const render = () => {
      const t = clock.getElapsedTime();
      const dt = Math.min(0.05, t - last);
      last = t;
      pulse = Math.max(0, pulse - dt * 1.4);
      focus += (focusTarget - focus) * Math.min(1, dt * 7);
      auroraMat.uniforms.uPulse.value = pulse;
      auroraMat.uniforms.uPulseX.value = pulseX;
      auroraMat.uniforms.uPulseTone.value = pulseTone;
      auroraMat.uniforms.uFocus.value = focus;
      waterMat.uniforms.uPulse.value = pulse * 0.6;
      waterMat.uniforms.uPulseX.value = pulseX;
      waterMat.uniforms.uPulseTone.value = pulseTone;
      waterMat.uniforms.uFocus.value = focus * 0.5;
      auroraMat.uniforms.uTime.value = t;
      waterMat.uniforms.uTime.value = t * 0.8;
      if (!reduced) {
        stars.rotation.z = Math.sin(t * 0.05) * 0.02;
        aurora.position.x = Math.sin(t * 0.06) * 1.2;
        glow.position.x = Math.sin(t * 0.06) * 0.6;
      }
      renderer.render(scene, camera);
      if (!reduced && onScreen) raf = requestAnimationFrame(render);
    };
    render();

    // Nothing to animate when the panel is scrolled away.
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        if (onScreen && !reduced && !document.hidden && !raf) raf = requestAnimationFrame(render);
        if (!onScreen) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(host);

    const onResize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      fitRenderer();
      camera.aspect = w / h;
      frameCamera();
      layoutScene();
      if (reduced) renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (!reduced && onScreen && !raf) {
        raf = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      noiseTexture.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      unsubscribe();
      triggers.forEach((t) => t.kill());
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={`aurora-canvas ${variant === "panel" ? "aurora-canvas--panel" : ""} ${className ?? ""}`.trim()}
      aria-hidden="true"
    />
  );
}
