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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.05;

    // Broad folds of the curtain.
    float folds = fbm(vec2(uv.x * 2.6 + t * 0.7, uv.y * 1.1 - t * 0.5));
    // Fine vertical filaments that make it read as light, not a wash.
    float filaments = fbm(vec2(uv.x * 16.0 - t * 0.9, uv.y * 0.7 + t * 0.3));
    filaments = pow(smoothstep(0.42, 0.95, filaments), 1.6);

    float curtain = smoothstep(0.30, 0.86, folds * 0.85 + filaments * 0.45);

    // Light lives in a band, dense at its base and gone by the top.
    float band = smoothstep(0.16, 0.34, uv.y) * (1.0 - smoothstep(0.60, 0.97, uv.y));
    float base = 1.0 - smoothstep(0.16, 0.62, uv.y);

    vec3 col = mix(uColA, uColB, smoothstep(0.05, 0.45, uv.y));
    col = mix(col, uColC, smoothstep(0.30, 0.72, uv.y) * 0.9);
    col = mix(col, uColD, smoothstep(0.62, 0.95, uv.y) * 0.55);

    float alpha = band * curtain * (0.55 + 0.85 * base);
    alpha += filaments * band * 0.35;

    // Typing response: a filament of light where the person is writing. It is
    // brightest low in the band and broken up by the curtain so it reads as
    // light, not as a bar.
    float dx = uv.x - uPulseX;
    float core = exp(-dx * dx * 700.0);
    float halo = exp(-dx * dx * 45.0) * 0.45;
    float rise = 1.0 - smoothstep(0.18, 0.78, uv.y);
    float pulse = (core + halo) * uPulse * band * rise * (0.55 + 0.75 * curtain);
    col = mix(col, uPulseTone, clamp(pulse * 1.05, 0.0, 1.0));
    alpha += pulse * 0.6;

    if (uReflect > 0.5) {
      float ripple = 0.5 + 0.5 * sin(uv.y * 120.0 + uTime * 1.4 + folds * 8.0);
      alpha *= 0.30 * ripple;
    }

    gl_FragColor = vec4(col * (1.55 + 2.0 * curtain + uFocus * 0.45) * uGain, clamp(alpha * 1.8 * uGain, 0.0, 1.0));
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
  className?: string;
};

export default function AuroraScene({ variant = "page", className }: AuroraSceneProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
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
        uGain: { value: variant === "panel" ? 1.45 : 1.0 },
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

    // Portrait shows a narrow vertical slice, so the sky is lifted into the top of
    // the frame where the card is not sitting. Desktop keeps the horizon in view.
    let auroraBaseY = 10.0;
    const layoutScene = () => {
      const portrait = host.clientWidth < host.clientHeight;
      const isPanel = variant === "panel";

      // The panel is a window onto the sky, not a landscape: the ridges would
      // cut across the copy and swamp the panel's own gradient.
      far.visible = !isPanel;
      near.visible = !isPanel;
      water.visible = !isPanel && !portrait;
      waterBase.visible = !isPanel && !portrait;

      if (isPanel) {
        aurora.scale.set(0.5, 1.9, 1);
        auroraBaseY = 10.5;
        stars.position.y = 5;
        glow.position.y = 6.5;
        glow.scale.set(0.6, 1.4, 1);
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
      if (!reduced) raf = requestAnimationFrame(render);
    };
    render();

    const onResize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      frameCamera();
      layoutScene();
      if (reduced) renderer.render(scene, camera);
    };
    window.addEventListener("resize", onResize);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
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
