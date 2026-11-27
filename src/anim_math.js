// Pure Deterministic Animation Math, Kinematics & Secondary Physics Helpers
// Dual-compatible: browser global (window.RicksMath) and Node ESM/CJS tests

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.RicksMath = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInCubic(t) {
    t = clamp(t, 0, 1);
    return t * t * t;
  }

  function easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function easeInOutCubic(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutBack(t, overshoot = 1.70158) {
    t = clamp(t, 0, 1);
    const c3 = overshoot + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2);
  }

  // Analytical damped harmonic spring (0 -> 1 with lively settle, 100% deterministic)
  function springOut(t, stiffness = 14, damping = 6.5) {
    if (t <= 0) return 0;
    const decay = Math.exp(-damping * t);
    return 1 - decay * Math.cos(stiffness * t);
  }

  // Anticipation curve: dips slightly negative before accelerating to 1
  function anticipateOut(t, dip = 0.14) {
    t = clamp(t, 0, 1);
    if (t < 0.25) {
      const k = t / 0.25;
      return -dip * Math.sin(k * Math.PI);
    }
    const k = (t - 0.25) / 0.75;
    return easeOutBack(k, 1.35);
  }

  // Volume-preserving squash & stretch: given vertical factor sy, computes sx = 1/sqrt(sy) or 1/sy
  function preserveVolumeSquash(sy, strength = 0.85) {
    const safeSy = clamp(sy, 0.55, 1.65);
    const sx = Math.pow(1 / safeSy, strength);
    return { sx, sy: safeSy };
  }

  function rad(deg) {
    return (deg * Math.PI) / 180;
  }

  function deg(r) {
    return (r * 180) / Math.PI;
  }

  // Solve 2-bone limb in SVG screen space (+y down, 0 deg = straight down, +deg = right/forward)
  function solveLimb(x0, y0, len1, len2, angleDeg, bendSign, bendDeg) {
    const a1 = rad(angleDeg);
    const x1 = x0 + Math.sin(a1) * len1;
    const y1 = y0 + Math.cos(a1) * len1;
    const endAngle = angleDeg + bendSign * bendDeg;
    const a2 = rad(endAngle);
    const x2 = x1 + Math.sin(a2) * len2;
    const y2 = y1 + Math.cos(a2) * len2;
    return { x0, y0, x1, y1, x2, y2, upperAngle: angleDeg, endAngle };
  }

  // Compute an organic tapered capsule polygon path between two points (ax, ay) -> (bx, by)
  function buildTaperedSegment(ax, ay, bx, by, rStart, rEnd) {
    const dx = bx - ax;
    const dy = by - ay;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;

    const p1x = ax + nx * rStart;
    const p1y = ay + ny * rStart;
    const p2x = bx + nx * rEnd;
    const p2y = by + ny * rEnd;
    const p3x = bx - nx * rEnd;
    const p3y = by - ny * rEnd;
    const p4x = ax - nx * rStart;
    const p4y = ay - ny * rStart;

    // Mid-bulge slightly outward for natural organic sleeve/pant silhouette
    const mx1 = (p1x + p2x) * 0.5 + nx * (rStart * 0.08);
    const my1 = (p1y + p2y) * 0.5 + ny * (rStart * 0.08);
    const mx2 = (p3x + p4x) * 0.5 - nx * (rStart * 0.08);
    const my2 = (p3y + p4y) * 0.5 - ny * (rStart * 0.08);

    // Rounded endcap control offsets along segment direction
    const ux = dx / dist;
    const uy = dy / dist;
    const capStartX = ax - ux * rStart * 0.92;
    const capStartY = ay - uy * rStart * 0.92;
    const capEndX = bx + ux * rEnd * 0.92;
    const capEndY = by + uy * rEnd * 0.92;

    return (
      `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} ` +
      `Q ${mx1.toFixed(1)} ${my1.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)} ` +
      `Q ${capEndX.toFixed(1)} ${capEndY.toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)} ` +
      `Q ${mx2.toFixed(1)} ${my2.toFixed(1)} ${p4x.toFixed(1)} ${p4y.toFixed(1)} ` +
      `Q ${capStartX.toFixed(1)} ${capStartY.toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)} Z`
    );
  }

  // Secondary follow-through helpers (100% deterministic from time t & motion velocity)
  function breatheOffset(t, amp = 2.2, rate = 2.4) {
    return Math.sin(t * rate) * amp;
  }

  function microSaccade(t, seed = 0) {
    // Occasional subtle eye dart every ~1.8s, smooth settle
    const cycle = (t + seed * 0.73) % 2.1;
    if (cycle < 0.14) {
      return Math.sin((cycle / 0.14) * Math.PI) * (Math.sin(Math.floor(t + seed) * 12.9898) > 0 ? 1.8 : -1.8);
    }
    return 0;
  }

  function secondarySwing(t, baseLeanDeg = 0, freq = 6.5, amp = 7) {
    // Pendulum lag opposite to body lean + gentle harmonic sway
    return clamp(-baseLeanDeg * 0.55 + Math.sin(t * freq - 0.85) * amp, -38, 38);
  }

  // Deterministic pseudo-random in [0, 1) from integer/float seed
  function hash01(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  return {
    clamp,
    lerp,
    smoothstep,
    easeOutCubic,
    easeInCubic,
    easeInOut,
    easeInOutCubic,
    easeOutBack,
    springOut,
    anticipateOut,
    preserveVolumeSquash,
    rad,
    deg,
    solveLimb,
    buildTaperedSegment,
    breatheOffset,
    microSaccade,
    secondarySwing,
    hash01,
  };
});
