import { useEffect, useMemo, useRef, useState } from 'react';

// A restrained "neural sphere" visual built with plain SVG + CSS.
// Note: the brief asked for a Three.js/React-Three-Fiber sphere. This build
// environment has no network access to install new packages and verify
// they compile, so this component reproduces the same effect (glowing
// nodes, connecting lines, slow rotation, mouse interaction, reduced-motion
// support) without adding a 3D-engine dependency the project can't test.
// It's a safe drop-in — swap it for an R3F version later if you like.

const NODE_COUNT = 34;

function generateNodes(count) {
  const nodes = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    nodes.push({ x, y, z, id: i });
  }
  return nodes;
}

const NeuralVisual = ({ size = 420, className = '' }) => {
  const nodes = useMemo(() => generateNodes(NODE_COUNT), []);
  const wrapRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [drift, setDrift] = useState(0);
  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  useEffect(() => {
    if (reducedMotion) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      setDrift(((now - start) / 1000) * 8); // slow autorotation, deg/sec
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reducedMotion || window.matchMedia('(hover: none)').matches) return;
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setRotation({ x: py * 40, y: px * 60 });
    };
    const reset = () => setRotation({ x: 0, y: 0 });
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', reset);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', reset);
    };
  }, [reducedMotion]);

  const totalYRotation = rotation.y + (reducedMotion ? 0 : drift);
  const rad = (deg) => (deg * Math.PI) / 180;

  const projected = nodes.map((n) => {
    // rotate around Y then X
    const cosY = Math.cos(rad(totalYRotation));
    const sinY = Math.sin(rad(totalYRotation));
    const x1 = n.x * cosY - n.z * sinY;
    const z1 = n.x * sinY + n.z * cosY;

    const cosX = Math.cos(rad(rotation.x));
    const sinX = Math.sin(rad(rotation.x));
    const y1 = n.y * cosX - z1 * sinX;
    const z2 = n.y * sinX + z1 * cosX;

    const perspective = 2.6;
    const scale = perspective / (perspective + z2);
    return { ...n, x2d: x1 * scale, y2d: y1 * scale, z2, scale };
  });

  const R = size / 2 - 24;
  const cx = size / 2;
  const cy = size / 2;

  // connect each node to its nearest few neighbours for a "network" feel
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    const dists = nodes
      .map((n, j) => ({ j, d: i === j ? Infinity : (n.x - nodes[i].x) ** 2 + (n.y - nodes[i].y) ** 2 + (n.z - nodes[i].z) ** 2 }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    dists.forEach(({ j }) => {
      const key = [i, j].sort().join('-');
      if (!edges.find((e) => e.key === key)) edges.push({ key, a: i, b: j });
    });
  }

  return (
    <div ref={wrapRef} className={`relative select-none ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        <defs>
          <radialGradient id="nv-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {edges.map(({ key, a, b }) => {
          const pa = projected[a];
          const pb = projected[b];
          const avgZ = (pa.z2 + pb.z2) / 2;
          const opacity = Math.max(0.05, Math.min(0.5, 0.35 + avgZ * 0.25));
          return (
            <line
              key={key}
              x1={cx + pa.x2d * R}
              y1={cy + pa.y2d * R}
              x2={cx + pb.x2d * R}
              y2={cy + pb.y2d * R}
              stroke="#ef4444"
              strokeOpacity={opacity}
              strokeWidth={1}
            />
          );
        })}

        {projected
          .slice()
          .sort((a, b) => a.z2 - b.z2)
          .map((n) => {
            const r = Math.max(1.6, 3.2 * n.scale);
            const opacity = Math.max(0.35, Math.min(1, 0.6 + n.z2 * 0.4));
            return (
              <g key={n.id} transform={`translate(${cx + n.x2d * R}, ${cy + n.y2d * R})`}>
                <circle r={r * 3} fill="url(#nv-glow)" opacity={opacity * 0.5} />
                <circle r={r} fill={n.z2 > 0.3 ? '#22d3ee' : '#f43f5e'} opacity={opacity} />
              </g>
            );
          })}
      </svg>
    </div>
  );
};

export default NeuralVisual;
