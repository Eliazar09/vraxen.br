'use client';

/* ────────────────────────────────────────────────────────────────
   O NUCLEO, campo de particulas WebGL que se transforma em tres
   formacoes, uma por servico:
     0 = esfera        -> sites, presenca global
     1 = camadas grade -> sistemas, dados e operacao
     2 = no toroidal   -> automacao, o loop que roda sozinho
   Montado apenas no cliente (dynamic ssr:false no consumidor).
   ──────────────────────────────────────────────────────────────── */

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const COUNT_DESKTOP = 6000;
const COUNT_MOBILE = 2400;

/* ── Formacao 0: esfera fibonacci (distribuicao uniforme) ── */
function buildSphere(n: number, out: Float32Array) {
  const R = 2.2;
  const golden = Math.PI * (1 + Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const t = i + 0.5;
    const phi = Math.acos(1 - (2 * t) / n);
    const theta = golden * t;
    const s = Math.sin(phi);
    out[i * 3] = Math.cos(theta) * s * R;
    out[i * 3 + 1] = Math.cos(phi) * R;
    out[i * 3 + 2] = Math.sin(theta) * s * R;
  }
}

/* ── Formacao 1: tres planos de grade empilhados (dashboard) ── */
function buildLayers(n: number, out: Float32Array) {
  const LAYERS = 3;
  const W = 4.6;
  const D = 3.1;
  const GAP = 1.15;
  const per = Math.ceil(n / LAYERS);
  const cols = Math.max(2, Math.round(Math.sqrt(per * (W / D))));
  const rows = Math.max(2, Math.ceil(per / cols));

  for (let i = 0; i < n; i++) {
    const layer = Math.floor(i / per);
    const k = i % per;
    const col = k % cols;
    const row = Math.floor(k / cols);
    out[i * 3] = (col / (cols - 1) - 0.5) * W + (Math.random() - 0.5) * 0.05;
    out[i * 3 + 1] = (layer - (LAYERS - 1) / 2) * GAP + (Math.random() - 0.5) * 0.06;
    out[i * 3 + 2] = (row / Math.max(1, rows - 1) - 0.5) * D + (Math.random() - 0.5) * 0.05;
  }
}

/* ── Formacao 2: no toroidal p=2 q=3 (fluxo continuo) ── */
function buildKnot(n: number, out: Float32Array) {
  const p = 2;
  const q = 3;
  const S = 0.72;
  const TUBE = 0.3;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = Math.cos(q * t) + 2;
    const cx = r * Math.cos(p * t) * S;
    const cy = r * Math.sin(p * t) * S;
    const cz = -Math.sin(q * t) * S * 1.5;
    // espessura do tubo, deslocamento radial aleatorio
    const a = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * TUBE;
    out[i * 3] = cx + Math.cos(a) * rad;
    out[i * 3 + 1] = cy + Math.sin(a) * rad;
    out[i * 3 + 2] = cz + (Math.random() - 0.5) * TUBE;
  }
}

/* aSize esta em unidades de mundo; uScale converte para pixels do
   framebuffer levando em conta altura da viewport, fov e dpr.
   Assim a particula tem o mesmo tamanho aparente em qualquer tela. */
const VERT = `
  uniform float uScale;
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.0, aSize * uScale / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = `
  varying vec3 vColor;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float a = smoothstep(0.5, 0.06, length(c));
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

function Field({ formation, reduced }: { formation: number; reduced: boolean }) {
  const { size, gl, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const count = size.width < 768 ? COUNT_MOBILE : COUNT_DESKTOP;

  const { group, geometry, positions, targets, speeds, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const speeds = new Float32Array(count);

    const targets = [
      new Float32Array(count * 3),
      new Float32Array(count * 3),
      new Float32Array(count * 3),
    ];
    buildSphere(count, targets[0]);
    buildLayers(count, targets[1]);
    buildKnot(count, targets[2]);

    // Estado inicial: nuvem dispersa, converge na primeira formacao
    const wine = new THREE.Color(0.42, 0.06, 0.13);
    const red = new THREE.Color(0.94, 0.06, 0.06);
    const paper = new THREE.Color(0.94, 0.93, 0.91);
    const tmp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      const r = 5 + Math.random() * 4;
      positions[i * 3] = Math.sin(b) * Math.cos(a) * r;
      positions[i * 3 + 1] = Math.cos(b) * r;
      positions[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r;

      // ~3.5% de faiscas claras (pontuais), resto no gradiente vinho -> vermelho
      const spark = Math.random() < 0.035;
      if (spark) {
        tmp.copy(paper).multiplyScalar(0.85);
      } else {
        // Concentra no vermelho para a cor da marca dominar o campo
        tmp.copy(wine).lerp(red, Math.random() ** 0.55);
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;

      // Unidades de mundo. Faiscas menores para nao estourar o additive.
      sizes[i] = spark ? 0.022 + Math.random() * 0.016 : 0.016 + Math.random() * 0.022;
      speeds[i] = 1.1 + Math.random() * 2.2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { uScale: { value: 800 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const group = new THREE.Group();
    group.add(new THREE.Points(geometry, material));

    return { group, geometry, positions, targets, speeds, material };
  }, [count]);

  // Mantem o tamanho aparente das particulas igual em qualquer tela/dpr
  useEffect(() => {
    const fov = (camera as THREE.PerspectiveCamera).fov ?? 50;
    const hPx = size.height * gl.getPixelRatio();
    material.uniforms.uScale.value = hPx / (2 * Math.tan((fov * Math.PI) / 360));
  }, [size, gl, camera, material]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const target = targets[Math.max(0, Math.min(2, formation))];

    // Morph organico: cada particula viaja na sua propria velocidade
    for (let i = 0; i < count; i++) {
      const k = 1 - Math.exp(-speeds[i] * d * 2.6);
      const j = i * 3;
      positions[j] += (target[j] - positions[j]) * k;
      positions[j + 1] += (target[j + 1] - positions[j + 1]) * k;
      positions[j + 2] += (target[j + 2] - positions[j + 2]) * k;
    }
    geometry.attributes.position.needsUpdate = true;

    const g = groupRef.current;
    if (!g || reduced) return;

    g.rotation.y += d * 0.1;
    // Parallax suave do ponteiro. Em telas largas o campo fica deslocado
    // para a direita, deixando a coluna de texto respirar.
    const baseX = size.width >= 1024 ? 1.15 : 0;
    const px = state.pointer.x;
    const py = state.pointer.y;
    g.rotation.x += (py * 0.34 - g.rotation.x) * Math.min(1, d * 2.2);
    g.position.x += (baseX + px * 0.3 - g.position.x) * Math.min(1, d * 2.2);
    // Respiracao
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.014;
    g.scale.setScalar(s);
  });

  return <primitive ref={groupRef} object={group} />;
}

export default function CoreCanvas({
  formation,
  active,
  reduced,
}: {
  formation: number;
  active: boolean;
  reduced: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.1], fov: 50 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Field formation={formation} reduced={reduced} />
    </Canvas>
  );
}
