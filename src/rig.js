// Studio-Grade Modular Layered SVG Character Rigs, Props & Animated Creatures
// Pure deterministic 2D editorial vector builders for "5 Minutes Away"

(function (global) {
  const M = global.RicksMath;

  // Editorial warm palette harmonized with painted backgrounds
  const INK = '#222A38';
  const INK_SOFT = '#3B4659';
  const HOODIE = '#E66B36';
  const HOODIE_DARK = '#BD4B1E';
  const HOODIE_DEEP = '#943712';
  const HOODIE_LIGHT = '#F89B6E';
  const HOODIE_RIB = '#CF5725';
  const SKIN = '#FFF7EA';
  const SKIN_SHADE = '#EBD4B7';
  const SKIN_BLUSH = '#F29A89';
  const PANTS = '#313E50';
  const PANTS_DARK = '#1E2736';
  const PANTS_LIGHT = '#4A5A70';
  const HAIR = '#242C3B';
  const HAIR_HIGHLIGHT = '#48566D';
  const TEAL = '#4D747E';
  const TEAL_DARK = '#36555D';
  const GOLD = '#F0B43C';
  const CREAM = '#FFFDF7';

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // -------------------------------------------------------------------------
  // BESPOKE ILLUSTRATED HANDHELD PROPS
  // -------------------------------------------------------------------------
  function renderProp(type, x, y, angleDeg, t, opts) {
    if (!type) return '';
    if (type === 'phone') {
      const vib = opts.phoneVibrate ? Math.sin(t * 74) * 3.8 : 0;
      const vibR = opts.phoneVibrate ? Math.cos(t * 68) * 5 : 0;
      const isAlert = opts.phoneScreenColor === '#FF5A36';
      const screenBg = isAlert ? '#3B1518' : '#0F2E2A';
      const accent = isAlert ? '#FF5E42' : '#4ADE80';
      const waveA = 4 + Math.abs(Math.sin(t * 18)) * 7;
      const waveB = 3 + Math.abs(Math.cos(t * 22)) * 8;
      return `
        <g transform="translate(${(x + vib).toFixed(1)}, ${y.toFixed(1)}) rotate(${(angleDeg + vibR).toFixed(1)})">
          <!-- Subtle screen glow cast -->
          <ellipse cx="0" cy="-2" rx="22" ry="28" fill="${accent}" opacity="${isAlert ? '0.16' : '0.12'}"/>
          <!-- Phone chassis -->
          <rect x="-14" y="-25" width="28" height="48" rx="6.5" fill="#1F2937" stroke="${INK}" stroke-width="3.2"/>
          <rect x="-11.5" y="-22.5" width="6" height="43" rx="3" fill="#334155" opacity="0.55"/>
          <!-- Active OLED screen -->
          <rect x="-10" y="-19" width="20" height="34" rx="3" fill="${screenBg}" stroke="#0F172A" stroke-width="1.2"/>
          <!-- Screen call waveform bars -->
          <rect x="-6.5" y="${(-2 - waveA * 0.5).toFixed(1)}" width="3" height="${waveA.toFixed(1)}" rx="1.5" fill="${accent}"/>
          <rect x="-1.5" y="${(-2 - waveB * 0.5).toFixed(1)}" width="3" height="${waveB.toFixed(1)}" rx="1.5" fill="${accent}"/>
          <rect x="3.5" y="${(-2 - waveA * 0.4).toFixed(1)}" width="3" height="${(waveA * 0.8).toFixed(1)}" rx="1.5" fill="${accent}"/>
          <!-- Diagonal glass reflection -->
          <polygon points="-9,-18 2,-18 -9,-4" fill="#FFFFFF" opacity="0.16"/>
          <!-- Top speaker & home indicator -->
          <line x1="-4" y1="-21.5" x2="4" y2="-21.5" stroke="#64748B" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="-4.5" y1="18.5" x2="4.5" y2="18.5" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round"/>
          ${opts.phoneVibrate ? `
            <path d="M -21 -14 Q -28 -1 -21 12" fill="none" stroke="#FF5E42" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M -27 -8 Q -32 -1 -27 6" fill="none" stroke="#F0B43C" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
            <path d="M 21 -14 Q 28 -1 21 12" fill="none" stroke="#FF5E42" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M 27 -8 Q 32 -1 27 6" fill="none" stroke="#F0B43C" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
          ` : ''}
        </g>`;
    }

    if (type === 'mug') {
      const slosh = Math.sin(t * 14) * (opts.mugSpill ? 8 : 2);
      const tilt = opts.mugSpill ? (-26 + Math.sin(t * 16) * 6) : Math.sin(t * 3.2) * 2;
      const dropPhase = (t * 3.8) % 1;
      const dropPhase2 = (t * 3.8 + 0.52) % 1;
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(angleDeg + tilt).toFixed(1)})">
          <!-- Ceramic Handle -->
          <path d="M 11 -7 C 23 -7 23 10 11 10" fill="none" stroke="${INK}" stroke-width="6.2" stroke-linecap="round"/>
          <path d="M 11 -7 C 22 -7 22 10 11 10" fill="none" stroke="#EFE6D8" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Mug Body with 3-tone shading -->
          <path d="M -13 -14 L 13 -14 L 12 12 Q 11 16 0 16 Q -11 16 -12 12 Z" fill="${CREAM}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Teal decorative band -->
          <path d="M -12.5 -4 L 12.5 -4 L 12.2 5 L -12.2 5 Z" fill="${TEAL}"/>
          <!-- Right shadow crescent on mug -->
          <path d="M 4 -13 L 12.5 -13 L 11.5 12 Q 10 15 4 15.5 Z" fill="#1E293B" opacity="0.14"/>
          <!-- Left rim specular highlight -->
          <line x1="-8" y1="-10" x2="-7.5" y2="10" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
          <!-- Dark espresso rim oval -->
          <ellipse cx="0" cy="-14" rx="13" ry="3.8" fill="#5A361E" stroke="${INK}" stroke-width="2.6"/>
          <ellipse cx="${(slosh * 0.25).toFixed(1)}" cy="-14" rx="9" ry="2.2" fill="#80502E" opacity="0.7"/>
          <!-- Re-stroke clean outer rim -->
          <path d="M -13 -14 L -12 12 Q -11 16 0 16 Q 11 16 12 12 L 13 -14" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          ${opts.mugSpill ? `
            <!-- Dynamic splashing coffee arc & airborne droplets -->
            <path d="M -10 -15 Q -21 -30 -31 -19" fill="none" stroke="#5A361E" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M -10 -15 Q -19 -26 -28 -18" fill="none" stroke="#8C5934" stroke-width="1.6" stroke-linecap="round"/>
            <ellipse cx="${(-18 - dropPhase * 22).toFixed(1)}" cy="${(-24 - Math.sin(dropPhase * Math.PI) * 14).toFixed(1)}" rx="4.5" ry="3.2"
                     fill="#5A361E" stroke="${INK}" stroke-width="1.6" opacity="${(1 - dropPhase * 0.6).toFixed(2)}"/>
            <circle cx="${(-24 - dropPhase2 * 18).toFixed(1)}" cy="${(-14 - Math.sin(dropPhase2 * Math.PI) * 12).toFixed(1)}" r="3.4"
                    fill="#5A361E" stroke="${INK}" stroke-width="1.4" opacity="${(1 - dropPhase2 * 0.7).toFixed(2)}"/>
          ` : `
            <!-- Soft curling warm steam wisps -->
            <path d="M -4 -20 Q ${(-9 + Math.sin(t * 4) * 3).toFixed(1)} -28 -2 -36" fill="none" stroke="${CREAM}" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
            <path d="M 4 -19 Q ${(9 + Math.cos(t * 3.6) * 3).toFixed(1)} -27 2 -35" fill="none" stroke="${CREAM}" stroke-width="2" stroke-linecap="round" opacity="0.58"/>
          `}
        </g>`;
    }

    if (type === 'laptop') {
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
          <!-- Aluminum Ultrabook tucked under arm -->
          <rect x="-29" y="-18" width="58" height="38" rx="5" fill="#475569" stroke="${INK}" stroke-width="3.2"/>
          <!-- Top lid metallic sheen -->
          <polygon points="-27,-16 14,-16 -6,18 -27,18" fill="#64748B" opacity="0.5"/>
          <!-- Bottom edge thickness -->
          <path d="M -27 16 L 27 16" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Minimal geometric emblem + tiny sticker -->
          <circle cx="0" cy="0" r="5" fill="#E2E8F0" stroke="#334155" stroke-width="1.4"/>
          <rect x="13" y="-12" width="9" height="6" rx="1.5" fill="${GOLD}" opacity="0.85" transform="rotate(8, 17, -9)"/>
          <rect x="-29" y="-18" width="58" height="38" rx="5" fill="none" stroke="${INK}" stroke-width="3.2"/>
        </g>`;
    }
    return '';
  }

  // -------------------------------------------------------------------------
  // EXPRESSIVE EDITORIAL FOOTWEAR (RETRO SNEAKER + RIBBED RED SOCK)
  // -------------------------------------------------------------------------
  function renderFoot(x, y, angleDeg, isBareSock, flipX) {
    const dir = flipX ? -1 : 1;
    if (isBareSock) {
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
          <!-- Ribbed Crimson-Coral Athletic Sock -->
          <path d="M ${-9 * dir} -10 L ${9 * dir} -10 L ${12 * dir} 3 Q ${24 * dir} 3 ${25 * dir} 11 Q ${25 * dir} 17 ${11 * dir} 17 L ${-11 * dir} 17 Q ${-15 * dir} 12 ${-12 * dir} 2 Z"
                fill="#DE493B" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Subtle bottom shade on sock -->
          <path d="M ${-11 * dir} 12 L ${24 * dir} 12 Q ${23 * dir} 17 ${11 * dir} 17 L ${-11 * dir} 17 Z" fill="#A93025" opacity="0.45"/>
          <!-- Cream heel & toe cap patches -->
          <path d="M ${-12 * dir} 6 Q ${-7 * dir} 6 ${-6 * dir} 14 L ${-11 * dir} 16 Q ${-14 * dir} 12 ${-12 * dir} 6 Z" fill="#FFF7EB" opacity="0.9"/>
          <path d="M ${18 * dir} 5 Q ${25 * dir} 6 ${25 * dir} 11 Q ${25 * dir} 15 ${19 * dir} 16 Q ${17 * dir} 11 ${18 * dir} 5 Z" fill="#FFF7EB" opacity="0.92"/>
          <!-- Double athletic ankle rings -->
          <path d="M ${-9 * dir} -5 L ${9 * dir} -5" stroke="#FFF7EB" stroke-width="3" stroke-linecap="round"/>
          <path d="M ${-9.5 * dir} 0.5 L ${10 * dir} 0.5" stroke="#FFF7EB" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Re-stroke crisp outer contour -->
          <path d="M ${-9 * dir} -10 L ${9 * dir} -10 L ${12 * dir} 3 Q ${24 * dir} 3 ${25 * dir} 11 Q ${25 * dir} 17 ${11 * dir} 17 L ${-11 * dir} 17 Q ${-15 * dir} 12 ${-12 * dir} 2 Z"
                fill="none" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        </g>`;
    }
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
        <!-- Retro Editorial Runner Sneaker -->
        <path d="M ${-12 * dir} -8 Q ${-3 * dir} -4 ${8 * dir} -8 L ${16 * dir} 3 Q ${30 * dir} 4 ${31 * dir} 13 L ${31 * dir} 18 L ${-14 * dir} 18 Q ${-17 * dir} 8 ${-12 * dir} -8 Z"
              fill="${CREAM}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Heel counter teal accent -->
        <path d="M ${-12 * dir} -6 L ${-3 * dir} -4 L ${-4 * dir} 11 L ${-14 * dir} 11 Q ${-16 * dir} 4 ${-12 * dir} -6 Z" fill="${TEAL}" opacity="0.88"/>
        <!-- Side terracotta runner stripe -->
        <path d="M ${1 * dir} 0 L ${12 * dir} 8 L ${17 * dir} 8 L ${7 * dir} -1 Z" fill="${HOODIE}"/>
        <!-- Cream rubber toe cap -->
        <path d="M ${20 * dir} 5 Q ${30 * dir} 6 ${31 * dir} 12 L ${20 * dir} 12 Z" fill="#EFE6D6"/>
        <!-- Midsole & dark rubber tread -->
        <path d="M ${-14 * dir} 11.5 L ${31 * dir} 11.5 L ${31 * dir} 15.5 L ${-14 * dir} 15.5 Z" fill="#E2E8F0" stroke="${INK}" stroke-width="2.2"/>
        <path d="M ${-14 * dir} 15.5 L ${31 * dir} 15.5 L ${31 * dir} 18.5 L ${-14 * dir} 18.5 Z" fill="${INK}"/>
        <!-- Crisp laces -->
        <path d="M ${7 * dir} -3 L ${13 * dir} -1 M ${10 * dir} 1 L ${16 * dir} 3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Clean outer contour -->
        <path d="M ${-12 * dir} -8 Q ${-3 * dir} -4 ${8 * dir} -8 L ${16 * dir} 3 Q ${30 * dir} 4 ${31 * dir} 13 L ${31 * dir} 18 L ${-14 * dir} 18 Q ${-17 * dir} 8 ${-12 * dir} -8 Z"
              fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      </g>`;
  }

  // -------------------------------------------------------------------------
  // EXPRESSIVE MITTEN / FINGER HANDS
  // -------------------------------------------------------------------------
  function renderHand(x, y, angleDeg, side, hasProp) {
    // side = -1 (left) or +1 (right)
    const dir = side;
    if (hasProp) {
      // Curled gripping hand wrapping around prop cleanly
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(angleDeg * 0.45).toFixed(1)})">
          <ellipse cx="0" cy="0" rx="10.5" ry="9.5" fill="${SKIN}" stroke="${INK}" stroke-width="3.1"/>
          <path d="M ${-5 * dir} -2 Q 0 4 ${7 * dir} -1" fill="none" stroke="${SKIN_SHADE}" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Curled thumb gripping front -->
          <path d="M ${-3 * dir} -6 Q ${6 * dir} -10 ${9 * dir} -2 Q ${6 * dir} 2 ${-1 * dir} -1" fill="${SKIN}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        </g>`;
    }
    // Expressive open cartoon hand with thumb & soft finger separations
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(angleDeg * 0.55).toFixed(1)})">
        <path d="M ${-8 * dir} -7 C ${-11 * dir} 2 ${-8 * dir} 11 ${1 * dir} 12 C ${9 * dir} 12 ${13 * dir} 6 ${11 * dir} -2 C ${14 * dir} -6 ${11 * dir} -12 ${5 * dir} -9 C ${2 * dir} -12 ${-5 * dir} -11 ${-8 * dir} -7 Z"
              fill="${SKIN}" stroke="${INK}" stroke-width="3.1" stroke-linejoin="round"/>
        <!-- Soft cel shade on lower palm -->
        <path d="M ${-7 * dir} 4 Q ${1 * dir} 11 ${9 * dir} 5 Q ${2 * dir} 8 ${-7 * dir} 4 Z" fill="${SKIN_SHADE}"/>
        <!-- Subtle finger line creases -->
        <path d="M ${3 * dir} 4 L ${7 * dir} 8 M ${-2 * dir} 6 L ${1 * dir} 10" stroke="${INK_SOFT}" stroke-width="1.8" stroke-linecap="round"/>
      </g>`;
  }

  // -------------------------------------------------------------------------
  // TAPERED, CEL-SHADED TWO-BONE LIMB RENDERER
  // -------------------------------------------------------------------------
  function renderLimb(limb, opts) {
    const {
      fill, shade, rHip, rKnee, rAnkle, cuffColor, isDarkBack,
    } = opts;
    const seg1 = M.buildTaperedSegment(limb.x0, limb.y0, limb.x1, limb.y1, rHip, rKnee);
    const seg2 = M.buildTaperedSegment(limb.x1, limb.y1, limb.x2, limb.y2, rKnee * 0.96, rAnkle);
    // Cuff band near wrist/ankle
    const ux = (limb.x2 - limb.x1) / (Math.hypot(limb.x2 - limb.x1, limb.y2 - limb.y1) || 1);
    const uy = (limb.y2 - limb.y1) / (Math.hypot(limb.x2 - limb.x1, limb.y2 - limb.y1) || 1);
    const cuffX = limb.x2 - ux * 6;
    const cuffY = limb.y2 - uy * 6;
    const cuffAngle = Math.atan2(uy, ux) * (180 / Math.PI) + 90;

    return `
      <g>
        <!-- Outer contour pass (merged cleanly so no harsh seam across elbow/knee) -->
        <path d="${seg1}" fill="${fill}" stroke="${INK}" stroke-width="7.2" stroke-linejoin="round"/>
        <path d="${seg2}" fill="${fill}" stroke="${INK}" stroke-width="7.2" stroke-linejoin="round"/>
        <!-- Clean inner fills -->
        <path d="${seg1}" fill="${fill}"/>
        <path d="${seg2}" fill="${fill}"/>
        <!-- Cel shading on back limb or shadow edge -->
        ${isDarkBack ? `
          <path d="${seg1}" fill="${shade}" opacity="0.45"/>
          <path d="${seg2}" fill="${shade}" opacity="0.45"/>
        ` : `
          <line x1="${(limb.x0 + 2).toFixed(1)}" y1="${limb.y0.toFixed(1)}" x2="${(limb.x1 + 2).toFixed(1)}" y2="${limb.y1.toFixed(1)}"
                stroke="${shade}" stroke-width="${(rKnee * 0.65).toFixed(1)}" stroke-linecap="round" opacity="0.32"/>
          <line x1="${(limb.x1 + 2).toFixed(1)}" y1="${limb.y1.toFixed(1)}" x2="${(limb.x2 + 1).toFixed(1)}" y2="${limb.y2.toFixed(1)}"
                stroke="${shade}" stroke-width="${(rAnkle * 0.65).toFixed(1)}" stroke-linecap="round" opacity="0.32"/>
        `}
        <!-- Subtle elbow/knee fabric fold tick -->
        <path d="M ${(limb.x1 - 4).toFixed(1)} ${(limb.y1 - 2).toFixed(1)} Q ${limb.x1.toFixed(1)} ${(limb.y1 + 3).toFixed(1)} ${(limb.x1 + 4).toFixed(1)} ${(limb.y1 - 1).toFixed(1)}"
              fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" opacity="0.55"/>
        <!-- Ribbed sleeve cuff / rolled pant cuff -->
        ${cuffColor ? `
          <g transform="translate(${cuffX.toFixed(1)}, ${cuffY.toFixed(1)}) rotate(${cuffAngle.toFixed(1)})">
            <rect x="${(-rAnkle - 1.5).toFixed(1)}" y="-4.5" width="${((rAnkle + 1.5) * 2).toFixed(1)}" height="9" rx="3.2"
                  fill="${cuffColor}" stroke="${INK}" stroke-width="2.8"/>
            <line x1="${(-rAnkle * 0.4).toFixed(1)}" y1="-3" x2="${(-rAnkle * 0.4).toFixed(1)}" y2="3" stroke="${INK}" stroke-width="1.4" opacity="0.35"/>
            <line x1="${(rAnkle * 0.4).toFixed(1)}" y1="-3" x2="${(rAnkle * 0.4).toFixed(1)}" y2="3" stroke="${INK}" stroke-width="1.4" opacity="0.35"/>
          </g>` : ''}
      </g>`;
  }

  // -------------------------------------------------------------------------
  // MAIN PROTAGONIST: POUYA (STUDIO EDITORIAL RIG)
  // -------------------------------------------------------------------------
  function renderPouya(cfg) {
    const t = cfg.t || 0;
    const scale = cfg.scale ?? 1;
    const x = cfg.x ?? 0;
    const y = cfg.y ?? 0;
    const flipX = !!cfg.flipX;
    const sx = (cfg.squashX ?? 1) * (flipX ? -1 : 1);
    const sy = cfg.squashY ?? 1;
    const jumpY = cfg.jumpY ?? 0; // negative = airborne
    const leanDeg = cfg.leanDeg ?? 0;
    const hoodieBackwards = !!cfg.hoodieBackwards;
    const oneSock = !!cfg.oneSock;
    const messyHair = cfg.messyHair !== false;
    const tornadoRun = !!cfg.tornadoRun;
    const inBed = !!cfg.inBed;
    const faceplant = !!cfg.faceplant;

    // Scene lighting adaptation
    const rimColor = cfg.rimColor || '#FFF6D8';
    const rimOpacity = cfg.rimOpacity ?? 0.55;
    const screenGlow = cfg.screenGlow || 0; // cool cyan rim from conference monitor

    // Subtle organic breathing on holds
    const breath = (tornadoRun || faceplant) ? 0 : M.breatheOffset(t, 1.8, 2.6);
    const hairLag = M.secondarySwing(t, leanDeg, 7.5, 4.5);
    const stringLag = M.secondarySwing(t, leanDeg, 6.2, 11);

    // Multi-layered grounded contact shadow (outer soft ambient + tight AO)
    const airFactor = clamp(1 + jumpY / 270, 0.28, 1.0);
    const shadowRx = (faceplant ? 105 : 62) * airFactor;
    const shadowRy = (faceplant ? 16 : 14) * airFactor;
    const shadowAlphaOuter = (0.14 * airFactor).toFixed(2);
    const shadowAlphaCore = (0.22 * airFactor).toFixed(2);

    // Limb targets
    const legLAng = cfg.legLAng ?? -10;
    const legLKnee = cfg.legLKnee ?? 8;
    const legRAng = cfg.legRAng ?? 10;
    const legRKnee = cfg.legRKnee ?? 6;
    const armLAng = cfg.armLAng ?? -22;
    const armLElbow = cfg.armLElbow ?? -20;
    const armRAng = cfg.armRAng ?? 22;
    const armRElbow = cfg.armRElbow ?? 25;

    const hipY = cfg.hipY ?? -112;
    const shoulderY = (cfg.shoulderY ?? -188) - breath * 0.6;
    const headY = (cfg.headY ?? -250) - breath * 0.9;
    const headTilt = (cfg.headTilt ?? 0) + (tornadoRun ? 0 : Math.sin(t * 1.9) * 0.8);

    const lLeg = M.solveLimb(-18, hipY, 52, 52, legLAng, -1, legLKnee);
    const rLeg = M.solveLimb(18, hipY, 52, 52, legRAng, 1, legRKnee);
    const lArm = M.solveLimb(-36, shoulderY + 8, 45, 43, armLAng, -1, armLElbow);
    const rArm = M.solveLimb(36, shoulderY + 8, 45, 43, armRAng, 1, armRElbow);

    // Facial modes & micro-acting
    const eyeMode = cfg.eyeMode || 'normal';
    const browMode = cfg.browMode || 'normal';
    const mouthMode = cfg.mouthMode || 'neutral';
    const mouthOpen = clamp(cfg.mouthOpen || 0, 0, 1);

    // Smooth deterministic blink curve every ~3.1s
    const blinkCycle = (t + 0.65) % 3.1;
    const isBlinking = (eyeMode === 'normal' || eyeMode === 'deadpan' || eyeMode === 'smug') && (blinkCycle > 2.94 && blinkCycle < 3.07);

    const saccade = (eyeMode === 'normal' || eyeMode === 'deadpan') ? M.microSaccade(t, 1.4) : 0;
    const lookX = (cfg.lookX ?? 4) + saccade;
    const lookY = cfg.lookY ?? 0;

    // -----------------------------------------------------------------------
    // EYES (Expressive sclera, shaded top rim, iris + dual catchlights)
    // -----------------------------------------------------------------------
    function buildEyes() {
      if (isBlinking || eyeMode === 'closed') {
        return `
          <g>
            <path d="M -29 -6 Q -18 2 -7 -6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M -26 -3 L -29 -1 M -10 -3 L -7 -1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <path d="M 7 -6 Q 18 2 29 -6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M 10 -3 L 7 -1 M 26 -3 L 29 -1" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'sleepy') {
        return `
          <g>
            <!-- Soft tired under-eye bags -->
            <path d="M -28 6 Q -18 12 -8 6" fill="none" stroke="#B6A8B8" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M 8 6 Q 18 12 28 6" fill="none" stroke="#B6A8B8" stroke-width="2.6" stroke-linecap="round"/>
            <!-- Left sleepy eye -->
            <ellipse cx="-18" cy="-6" rx="11" ry="9.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(-18 + lookX * 0.35).toFixed(1)}" cy="-3.5" r="4.2" fill="${INK}"/>
            <circle cx="${(-19.5 + lookX * 0.35).toFixed(1)}" cy="-5" r="1.4" fill="#FFFFFF"/>
            <path d="M -30 -7 Q -18 -19 -6 -7 Z" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3.1" stroke-linejoin="round"/>
            <!-- Right sleepy eye -->
            <ellipse cx="18" cy="-6" rx="11" ry="9.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(18 + lookX * 0.35).toFixed(1)}" cy="-3.5" r="4.2" fill="${INK}"/>
            <circle cx="${(16.5 + lookX * 0.35).toFixed(1)}" cy="-5" r="1.4" fill="#FFFFFF"/>
            <path d="M 6 -7 Q 18 -19 30 -7 Z" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3.1" stroke-linejoin="round"/>
          </g>`;
      }
      if (eyeMode === 'bloodshot' || eyeMode === 'bulge') {
        const er = eyeMode === 'bulge' ? 17.5 : 14;
        const jitX = Math.sin(t * 52) * 1.5;
        const jitY = Math.cos(t * 57) * 1.5;
        const pr = eyeMode === 'bulge' ? 3.2 : 3.8;
        return `
          <g>
            <!-- Under-eye stress creases -->
            <path d="M -30 11 Q -18 15 -7 10" fill="none" stroke="#B6A8B8" stroke-width="2" stroke-linecap="round"/>
            <path d="M 7 10 Q 18 15 30 11" fill="none" stroke="#B6A8B8" stroke-width="2" stroke-linecap="round"/>
            <!-- Left bulging eye -->
            <circle cx="-18" cy="-7" r="${er}" fill="#FFFFFF" stroke="${INK}" stroke-width="3.6"/>
            <path d="M -32 -10 L -25 -8 L -28 -5 M -30 1 L -24 -1" fill="none" stroke="#E04F45" stroke-width="1.7" stroke-linecap="round"/>
            <circle cx="${(-18 + lookX * 0.45 + jitX).toFixed(1)}" cy="${(-7 + lookY + jitY).toFixed(1)}" r="${pr}" fill="${INK}"/>
            <circle cx="${(-19.5 + lookX * 0.45 + jitX).toFixed(1)}" cy="${(-8.5 + lookY + jitY).toFixed(1)}" r="1.3" fill="#FFFFFF"/>
            <!-- Right bulging eye -->
            <circle cx="18" cy="-7" r="${er}" fill="#FFFFFF" stroke="${INK}" stroke-width="3.6"/>
            <path d="M 32 -10 L 25 -8 L 28 -5 M 30 1 L 24 -1" fill="none" stroke="#E04F45" stroke-width="1.7" stroke-linecap="round"/>
            <circle cx="${(18 + lookX * 0.45 + jitX).toFixed(1)}" cy="${(-7 + lookY + jitY).toFixed(1)}" r="${pr}" fill="${INK}"/>
            <circle cx="${(16.5 + lookX * 0.45 + jitX).toFixed(1)}" cy="${(-8.5 + lookY + jitY).toFixed(1)}" r="1.3" fill="#FFFFFF"/>
          </g>`;
      }
      if (eyeMode === 'smug') {
        return `
          <g>
            <!-- Left half-lidded confident eye -->
            <ellipse cx="-18" cy="-5" rx="11" ry="9" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(-15 + lookX * 0.35).toFixed(1)}" cy="-3.5" r="4.2" fill="${INK}"/>
            <circle cx="${(-16.5 + lookX * 0.35).toFixed(1)}" cy="-5" r="1.4" fill="#FFFFFF"/>
            <path d="M -30 -7 Q -18 -17 -6 -7 Z" fill="${SKIN}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <line x1="-30" y1="-7" x2="-6" y2="-7" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
            <!-- Right half-lidded confident eye -->
            <ellipse cx="18" cy="-5" rx="11" ry="9" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(21 + lookX * 0.35).toFixed(1)}" cy="-3.5" r="4.2" fill="${INK}"/>
            <circle cx="${(19.5 + lookX * 0.35).toFixed(1)}" cy="-5" r="1.4" fill="#FFFFFF"/>
            <path d="M 6 -7 Q 18 -17 30 -7 Z" fill="${SKIN}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <line x1="6" y1="-7" x2="30" y2="-7" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'deadpan') {
        const twitch = cfg.eyelidTwitch ? Math.sin(t * 58) * 3.2 : 0;
        const twitchR = cfg.eyelidTwitch ? Math.cos(t * 48) * 1.0 : 0;
        return `
          <g>
            <!-- Heavy deadpan lids with subtle tired shade -->
            <path d="M -29 -11 L -7 -11 Q -7 2 -18 2 Q -29 2 -29 -11 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(-16.5 + lookX * 0.25).toFixed(1)}" cy="-4.5" r="3.9" fill="${INK}"/>
            <circle cx="${(-18 + lookX * 0.25).toFixed(1)}" cy="-6" r="1.2" fill="#FFFFFF"/>
            <path d="M -31 ${(-10 + twitch).toFixed(1)} Q -18 ${(-12 + twitch).toFixed(1)} -5 ${(-10 + twitch).toFixed(1)}"
                  fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
            ${cfg.eyelidTwitch ? `<path d="M -32 ${(-15 + twitch).toFixed(1)} L -24 ${(-17 + twitch).toFixed(1)}" stroke="#E04F45" stroke-width="2" stroke-linecap="round"/>` : ''}
            <path d="M 7 -11 L 29 -11 Q 29 2 18 2 Q 7 2 7 -11 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${(19.5 + lookX * 0.25).toFixed(1)}" cy="-4.5" r="3.9" fill="${INK}"/>
            <circle cx="${(18 + lookX * 0.25).toFixed(1)}" cy="-6" r="1.2" fill="#FFFFFF"/>
            <path d="M 5 ${(-10 + twitchR).toFixed(1)} Q 18 ${(-11 + twitchR).toFixed(1)} 31 ${(-10 + twitchR).toFixed(1)}"
                  fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M -27 6 Q -18 9 -9 6 M 9 6 Q 18 9 27 6" fill="none" stroke="#B6A8B8" stroke-width="2.1" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'wince') {
        return `
          <g>
            <path d="M -28 -12 L -10 -6 L -28 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M 28 -12 L 10 -6 L 28 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>`;
      }
      // Normal bright expressive editorial cartoon eyes
      return `
        <g>
          <ellipse cx="-18" cy="-7" rx="11" ry="12.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.4"/>
          <path d="M -28 -12 Q -18 -18 -8 -12" fill="none" stroke="#D9E2EC" stroke-width="3" opacity="0.65"/>
          <circle cx="${(-17 + lookX * 0.65).toFixed(1)}" cy="${(-7 + lookY * 0.6).toFixed(1)}" r="5" fill="${INK}"/>
          <circle cx="${(-19 + lookX * 0.65).toFixed(1)}" cy="${(-9.2 + lookY * 0.6).toFixed(1)}" r="1.9" fill="#FFFFFF"/>
          <circle cx="${(-15.5 + lookX * 0.65).toFixed(1)}" cy="${(-5 + lookY * 0.6).toFixed(1)}" r="0.9" fill="#FFFFFF" opacity="0.8"/>

          <ellipse cx="18" cy="-7" rx="11" ry="12.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.4"/>
          <path d="M 8 -12 Q 18 -18 28 -12" fill="none" stroke="#D9E2EC" stroke-width="3" opacity="0.65"/>
          <circle cx="${(19 + lookX * 0.65).toFixed(1)}" cy="${(-7 + lookY * 0.6).toFixed(1)}" r="5" fill="${INK}"/>
          <circle cx="${(17 + lookX * 0.65).toFixed(1)}" cy="${(-9.2 + lookY * 0.6).toFixed(1)}" r="1.9" fill="#FFFFFF"/>
          <circle cx="${(20.5 + lookX * 0.65).toFixed(1)}" cy="${(-5 + lookY * 0.6).toFixed(1)}" r="0.9" fill="#FFFFFF" opacity="0.8"/>
        </g>`;
    }

    // -----------------------------------------------------------------------
    // EYEBROWS (Sculpted tapered expressive brows)
    // -----------------------------------------------------------------------
    function buildBrows() {
      if (browMode === 'skyhigh') {
        const bob = Math.sin(t * 28) * 1.5;
        return `
          <g transform="translate(0, ${bob.toFixed(1)})">
            <path d="M -33 -86 Q -18 -100 -4 -86" fill="none" stroke="${INK}" stroke-width="5.2" stroke-linecap="round"/>
            <path d="M 4 -86 Q 18 -100 33 -86" fill="none" stroke="${INK}" stroke-width="5.2" stroke-linecap="round"/>
            <line x1="-18" y1="-104" x2="-18" y2="-112" stroke="${HOODIE}" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="18" y1="-104" x2="18" y2="-112" stroke="${HOODIE}" stroke-width="2.6" stroke-linecap="round"/>
          </g>`;
      }
      if (browMode === 'furrowed') {
        return `
          <g>
            <path d="M -32 -28 Q -18 -25 -6 -19" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
            <path d="M 6 -19 Q 18 -25 32 -28" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
            <path d="M -2 -17 L 0 -13 L 2 -17" fill="none" stroke="${INK_SOFT}" stroke-width="2" stroke-linecap="round"/>
          </g>`;
      }
      if (browMode === 'smug') {
        return `
          <g>
            <path d="M -31 -22 Q -18 -33 -5 -23" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
            <path d="M 6 -19 Q 19 -22 31 -19" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
          </g>`;
      }
      if (browMode === 'worried') {
        return `
          <g>
            <path d="M -31 -19 Q -18 -29 -6 -27" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M 6 -27 Q 18 -29 31 -19" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M -10 -34 Q 0 -37 10 -34" fill="none" stroke="${INK_SOFT}" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
          </g>`;
      }
      if (browMode === 'flat') {
        return `
          <g>
            <path d="M -30 -21 Q -18 -22 -6 -21" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
            <path d="M 6 -21 Q 18 -22 30 -21" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
          </g>`;
      }
      return `
        <g>
          <path d="M -30 -24 Q -18 -31 -6 -25" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M 6 -25 Q 18 -31 30 -24" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
        </g>`;
    }

    // -----------------------------------------------------------------------
    // MOUTH (Phoneme-varied lip-sync + expressive cartoon shapes)
    // -----------------------------------------------------------------------
    function buildMouth() {
      if (mouthOpen > 0.07 && mouthMode !== 'shock_drop') {
        // Phoneme width modulation from harmonic wave so speech alternates wide/round shapes naturally
        const shapeMod = Math.sin(t * 21);
        const h = 5 + mouthOpen * 16.5;
        const w = clamp(12 + mouthOpen * 7.5 + shapeMod * 3.5, 9, 22);
        const showTeeth = h > 7.5;
        return `
          <g transform="translate(2, 21)">
            <path d="M ${(-w).toFixed(1)} 0 Q 0 -3.5 ${w.toFixed(1)} 0 Q ${(w * 0.88).toFixed(1)} ${h.toFixed(1)} 0 ${h.toFixed(1)} Q ${(-w * 0.88).toFixed(1)} ${h.toFixed(1)} ${(-w).toFixed(1)} 0 Z"
                  fill="#2C1A1D" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            ${showTeeth ? `<path d="M ${(-w * 0.68).toFixed(1)} 0.5 L ${(w * 0.68).toFixed(1)} 0.5 L ${(w * 0.56).toFixed(1)} 4.2 L ${(-w * 0.56).toFixed(1)} 4.2 Z" fill="#FFFFFF"/>` : ''}
            <ellipse cx="0" cy="${(h * 0.74).toFixed(1)}" rx="${(w * 0.52).toFixed(1)}" ry="${Math.max(2.2, h * 0.28).toFixed(1)}" fill="#E76D62"/>
            <!-- Subtle chin crease -->
            <path d="M -5 ${(h + 5.5).toFixed(1)} Q 0 ${(h + 7).toFixed(1)} 5 ${(h + 5.5).toFixed(1)}" fill="none" stroke="${SKIN_SHADE}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'smug_grin') {
        return `
          <g>
            <path d="M -15 21 Q 5 31 24 14" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M 20 11 Q 26 14 26 20" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M -3 29 Q 3 31 8 28" fill="none" stroke="${SKIN_SHADE}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'shock_drop') {
        const vib = Math.sin(t * 42) * 0.8;
        return `
          <g transform="translate(2, ${(24 + vib).toFixed(1)})">
            <ellipse cx="0" cy="0" rx="14.5" ry="18.5" fill="#2C1A1D" stroke="${INK}" stroke-width="3.6"/>
            <path d="M -9 -14 Q 0 -17 9 -14 L 7 -9 Q 0 -11 -7 -9 Z" fill="#FFFFFF"/>
            <ellipse cx="0" cy="11" rx="8.5" ry="5.5" fill="#E76D62"/>
            <path d="M -4 11 Q 0 8 4 11" fill="none" stroke="#B9473E" stroke-width="1.6" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'panting') {
        const pant = Math.sin(t * 22) * 2.5;
        return `
          <g transform="translate(2, 20)">
            <path d="M -16 0 Q 0 -3 16 0 Q 13 14 0 14 Q -13 14 -16 0 Z" fill="#2C1A1D" stroke="${INK}" stroke-width="3.2"/>
            <path d="M -10 0.5 L 10 0.5 L 8 4 L -8 4 Z" fill="#FFFFFF"/>
            <path d="M -5 9 Q 0 ${(22 + pant).toFixed(1)} 9 19 Q 11 10 4 7 Z" fill="#F07C72" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
            <line x1="1" y1="9" x2="2" y2="${(16 + pant * 0.5).toFixed(1)}" stroke="#C4534B" stroke-width="1.6" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'awkward_wavy') {
        return `
          <g>
            <path d="M -16 23 Q -8 18 0 23 Q 8 28 16 21" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
            <line x1="-18" y1="20" x2="-16" y2="26" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'flat_deadpan') {
        return `
          <g>
            <line x1="-15" y1="23" x2="16" y2="23" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M -4 29 Q 1 30 6 29" fill="none" stroke="${SKIN_SHADE}" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      }
      if (mouthMode === 'happy_open') {
        return `
          <g transform="translate(1, 18)">
            <path d="M -18 0 Q 0 -2 18 0 Q 15 16 0 16 Q -15 16 -18 0 Z" fill="#2C1A1D" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M -13 0.5 L 13 0.5 L 11 4.5 L -11 4.5 Z" fill="#FFFFFF"/>
            <ellipse cx="0" cy="11.5" rx="8.5" ry="4" fill="#E76D62"/>
          </g>`;
      }
      return `<path d="M -12 22 Q 1 27 14 21" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    }

    // -----------------------------------------------------------------------
    // SCULPTED EDITORIAL HAIR (Messy Bedhead vs. Sleek Combed Quiff)
    // -----------------------------------------------------------------------
    function buildHair() {
      if (messyHair) {
        return `
          <g transform="rotate(${(hairLag * 0.4).toFixed(1)}, 0, -45)">
            <!-- Layered fluffy bedhead silhouette -->
            <path d="M -46 -22 C -54 -42 -40 -62 -24 -52 C -32 -76 -8 -82 0 -58 C 8 -86 34 -78 24 -52 C 42 -68 58 -50 42 -34 C 52 -28 48 -18 42 -16 C 34 -36 16 -46 -4 -44 C -24 -46 -38 -36 -46 -22 Z"
                  fill="${HAIR}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
            <!-- Soft editorial sheen highlights -->
            <path d="M -18 -56 Q -10 -65 -4 -57 M 8 -62 Q 18 -68 20 -55 M 30 -46 Q 38 -49 38 -40"
                  fill="none" stroke="${HAIR_HIGHLIGHT}" stroke-width="2.8" stroke-linecap="round"/>
            <!-- Stray wild cowlick strand -->
            <path d="M 4 -68 Q 14 -88 26 -82" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
          </g>`;
      }
      // Neat swooped editorial quiff!
      return `
        <g>
          <path d="M -46 -18 C -48 -46 -24 -68 6 -66 C 28 -65 48 -48 46 -18 C 36 -38 22 -44 4 -42 C -14 -40 -34 -36 -46 -18 Z"
                fill="${HAIR}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
          <!-- Side swoop wave & specular sheen -->
          <path d="M -26 -50 Q 4 -62 32 -44" fill="none" stroke="${HAIR_HIGHLIGHT}" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M -10 -44 Q 8 -50 22 -42" fill="none" stroke="${HAIR_HIGHLIGHT}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
        </g>`;
    }

    // -----------------------------------------------------------------------
    // SWEAT DROPS (Glossy teardrops with inner highlight)
    // -----------------------------------------------------------------------
    let sweatSvg = '';
    if (cfg.sweatBurst) {
      for (let i = 0; i < 5; i++) {
        const ang = (-152 + i * 32) * (Math.PI / 180);
        const phase = (t * 2.4 + i * 0.23) % 1;
        const dist = 62 + phase * 38;
        const dx = Math.cos(ang) * dist;
        const dy = headY + Math.sin(ang) * dist;
        const op = (1 - phase * 0.65).toFixed(2);
        const rot = (ang * 180) / Math.PI + 90;
        sweatSvg += `
          <g transform="translate(${dx.toFixed(1)}, ${dy.toFixed(1)}) rotate(${rot.toFixed(1)})" opacity="${op}">
            <path d="M 0 -8 Q 6 2 0 7 Q -6 2 0 -8 Z" fill="#7DD3FC" stroke="${INK}" stroke-width="2"/>
            <circle cx="-1.5" cy="1.5" r="1.4" fill="#FFFFFF" opacity="0.85"/>
          </g>`;
      }
    } else if (cfg.singleSweat !== undefined) {
      const p = clamp(cfg.singleSweat, 0, 1);
      const dropY = headY - 30 + p * 48;
      sweatSvg = `
        <g transform="translate(-45, ${dropY.toFixed(1)})">
          <path d="M 0 -9 Q 7 2 0 9 Q -7 2 0 -9 Z" fill="#7DD3FC" stroke="${INK}" stroke-width="2.4"/>
          <path d="M -2 0 Q -2 4 0 5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        </g>`;
    }

    // -----------------------------------------------------------------------
    // LEGS (Tornado Smear Wheel OR Tapered Cel-Shaded Trousers)
    // -----------------------------------------------------------------------
    let legsMarkup = '';
    if (tornadoRun) {
      const spin = (t * 980) % 360;
      legsMarkup = `
        <g transform="translate(0, ${hipY + 52})">
          <!-- Cartoon blur motion disc -->
          <ellipse cx="0" cy="18" rx="58" ry="34" fill="#F4EDE1" opacity="0.28"/>
          <ellipse cx="0" cy="18" rx="52" ry="31" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="34 18" opacity="0.52" transform="rotate(${spin.toFixed(1)})"/>
          <ellipse cx="0" cy="18" rx="40" ry="24" fill="none" stroke="${HOODIE}" stroke-width="4.2" stroke-dasharray="20 22" opacity="0.6" transform="rotate(${(-spin * 1.25).toFixed(1)})"/>
          <ellipse cx="0" cy="18" rx="28" ry="17" fill="none" stroke="${TEAL}" stroke-width="3.2" stroke-dasharray="16 20" opacity="0.48" transform="rotate(${(spin * 1.6).toFixed(1)})"/>
          <g transform="rotate(${(spin * 0.85).toFixed(1)})">
            ${renderFoot(30, 22, 20, oneSock, false)}
            ${renderFoot(-30, -12, -160, false, true)}
          </g>
        </g>`;
    } else if (!inBed) {
      legsMarkup = `
        <g>
          <!-- Left leg (back leg slightly shaded for depth) -->
          ${renderLimb(lLeg, {
            fill: PANTS, shade: PANTS_DARK,
            rHip: 13.5, rKnee: 11, rAnkle: 9,
            cuffColor: PANTS_LIGHT, isDarkBack: true,
          })}
          ${renderFoot(lLeg.x2, lLeg.y2, lLeg.endAngle * 0.25, false, false)}
          <!-- Right leg (front leg) -->
          ${renderLimb(rLeg, {
            fill: PANTS, shade: PANTS_DARK,
            rHip: 13.5, rKnee: 11, rAnkle: 9,
            cuffColor: PANTS_LIGHT, isDarkBack: false,
          })}
          ${renderFoot(rLeg.x2, rLeg.y2, rLeg.endAngle * 0.25, oneSock, false)}
        </g>`;
    }

    // -----------------------------------------------------------------------
    // TORSO (Layered Editorial Hoodie with Ribbing, Folds & Secondary Motion)
    // -----------------------------------------------------------------------
    const sLagX = Math.sin(M.rad(stringLag)) * 11;
    const torsoMarkup = `
      <g>
        <!-- Back hood behind shoulders when worn normally -->
        ${!hoodieBackwards ? `
          <path d="M -30 ${shoulderY - 12} Q -46 ${shoulderY + 6} -28 ${shoulderY + 20} L 28 ${shoulderY + 20} Q 46 ${shoulderY + 6} 30 ${shoulderY - 12} Z"
                fill="${HOODIE_DARK}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M -24 ${shoulderY - 6} Q 0 ${shoulderY + 6} 24 ${shoulderY - 6}" fill="none" stroke="${HOODIE_DEEP}" stroke-width="2.6" opacity="0.55"/>
        ` : ''}

        <!-- Organic Hoodie Body Silhouette -->
        <path d="M -39 ${shoulderY + 4} Q -42 ${shoulderY - 4} -22 ${shoulderY - 7} Q 0 ${shoulderY - 10} 22 ${shoulderY - 7} Q 42 ${shoulderY - 4} 39 ${shoulderY + 4} L 44 ${hipY + 6} Q 0 ${hipY + 18} -44 ${hipY + 6} Z"
              fill="${HOODIE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>

        <!-- 3-Tone Editorial Cel Shading on Torso -->
        <path d="M -37 ${shoulderY + 6} Q -25 ${shoulderY - 1} -16 ${shoulderY + 4} L -19 ${hipY + 8} L -41 ${hipY + 5} Z"
              fill="${HOODIE_LIGHT}" opacity="0.52"/>
        <path d="M 18 ${shoulderY + 2} L 37 ${shoulderY + 6} L 42 ${hipY + 5} L 21 ${hipY + 10} Z"
              fill="${HOODIE_DARK}" opacity="0.58"/>

        <!-- Crisp directional rim highlight on left edge (or cyan screen glow) -->
        <path d="M -38 ${shoulderY + 8} L -41 ${hipY + 2}" fill="none" stroke="${screenGlow > 0.1 ? '#93E5F7' : rimColor}"
              stroke-width="3.2" stroke-linecap="round" opacity="${(screenGlow > 0.1 ? screenGlow * 0.85 : rimOpacity * 0.7).toFixed(2)}"/>

        <!-- Ribbed Hoodie Waistband Hem -->
        <path d="M -44 ${hipY - 2} Q 0 ${hipY + 9} 44 ${hipY - 2} L 43 ${hipY + 10} Q 0 ${hipY + 20} -43 ${hipY + 10} Z"
              fill="${HOODIE_RIB}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <line x1="-26" y1="${hipY + 3}" x2="-26" y2="${hipY + 12}" stroke="${INK}" stroke-width="1.6" opacity="0.28"/>
        <line x1="0" y1="${hipY + 5}" x2="0" y2="${hipY + 14}" stroke="${INK}" stroke-width="1.6" opacity="0.28"/>
        <line x1="26" y1="${hipY + 3}" x2="26" y2="${hipY + 12}" stroke="${INK}" stroke-width="1.6" opacity="0.28"/>

        <!-- Subtle fabric fold ticks near torso waist -->
        <path d="M -28 ${hipY - 12} Q -18 ${hipY - 9} -12 ${hipY - 13} M 18 ${hipY - 15} Q 26 ${hipY - 11} 33 ${hipY - 15}"
              fill="none" stroke="${HOODIE_DEEP}" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>

        ${!hoodieBackwards ? `
          <!-- Kangaroo Front Pocket with Stitch Lines & Hand Openings -->
          <path d="M -25 ${hipY - 26} L 25 ${hipY - 26} L 32 ${hipY - 1} Q 0 ${hipY + 6} -32 ${hipY - 1} Z"
                fill="${HOODIE_DARK}" opacity="0.38" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M -21 ${hipY - 22} L 21 ${hipY - 22}" fill="none" stroke="${HOODIE_LIGHT}" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
          <!-- Collar seam & swinging braided drawstrings with metal aglets -->
          <path d="M -18 ${shoulderY - 3} Q 0 ${shoulderY + 9} 18 ${shoulderY - 3}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <path d="M -10 ${shoulderY + 3} Q ${(-12 + sLagX * 0.5).toFixed(1)} ${shoulderY + 20} ${(-11 + sLagX).toFixed(1)} ${shoulderY + 36}"
                fill="none" stroke="${CREAM}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${(-11 + sLagX).toFixed(1)}" y1="${shoulderY + 35}" x2="${(-11 + sLagX * 1.1).toFixed(1)}" y2="${shoulderY + 40}"
                stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M 10 ${shoulderY + 3} Q ${(11 + sLagX * 0.5).toFixed(1)} ${shoulderY + 19} ${(12 + sLagX).toFixed(1)} ${shoulderY + 33}"
                fill="none" stroke="${CREAM}" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="${(12 + sLagX).toFixed(1)}" y1="${shoulderY + 32}" x2="${(12 + sLagX * 1.1).toFixed(1)}" y2="${shoulderY + 37}"
                stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        ` : `
          <!-- BACKWARDS HOODIE COMEDY GAG: Fluttering white clothing care tag + huge slouchy front hood! -->
          <g transform="translate(0, ${shoulderY - 10}) rotate(${(-10 + stringLag * 0.6).toFixed(1)})">
            <rect x="-6" y="-14" width="12" height="16" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
            <line x1="-3.5" y1="-9" x2="3.5" y2="-9" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="-3.5" y1="-5.5" x2="2" y2="-5.5" stroke="#94A3B8" stroke-width="1.5"/>
          </g>
          <!-- Slouchy dangling front hood with inner shadow & sway lag -->
          <g transform="rotate(${(stringLag * 0.35).toFixed(1)}, 0, ${shoulderY - 4})">
            <path d="M -31 ${shoulderY - 4} C -38 ${shoulderY + 46} 38 ${shoulderY + 46} 31 ${shoulderY - 4} Q 0 ${shoulderY + 14} -31 ${shoulderY - 4} Z"
                  fill="${HOODIE_DARK}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
            <path d="M -23 ${shoulderY + 3} C -22 ${shoulderY + 31} 22 ${shoulderY + 31} 23 ${shoulderY + 3} Q 0 ${shoulderY + 16} -23 ${shoulderY + 3} Z"
                  fill="${HOODIE_DEEP}" opacity="0.65"/>
            <path d="M -18 ${shoulderY + 26} Q 0 ${shoulderY + 34} 18 ${shoulderY + 26}" fill="none" stroke="${HOODIE_LIGHT}" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>
          </g>
        `}
      </g>`;

    // -----------------------------------------------------------------------
    // ARMS (Back Left Arm + Front Right Arm with Cuffs, Hands & Props)
    // -----------------------------------------------------------------------
    const armLMarkup = `
      <g>
        ${renderLimb(lArm, {
          fill: HOODIE, shade: HOODIE_DARK,
          rHip: 11.5, rKnee: 9.5, rAnkle: 8,
          cuffColor: HOODIE_RIB, isDarkBack: true,
        })}
        ${renderHand(lArm.x2, lArm.y2, lArm.endAngle, -1, !!cfg.propL)}
        ${renderProp(cfg.propL, lArm.x2 - 4, lArm.y2 - 8, lArm.endAngle * 0.35, t, cfg)}
      </g>`;

    const armRMarkup = `
      <g>
        ${renderLimb(rArm, {
          fill: HOODIE, shade: HOODIE_DARK,
          rHip: 11.5, rKnee: 9.5, rAnkle: 8,
          cuffColor: HOODIE_RIB, isDarkBack: false,
        })}
        ${renderHand(rArm.x2, rArm.y2, rArm.endAngle, 1, !!cfg.propR)}
        ${renderProp(cfg.propR, rArm.x2 + 4, rArm.y2 - 8, rArm.endAngle * 0.35, t, cfg)}
      </g>`;

    // -----------------------------------------------------------------------
    // SCULPTED EDITORIAL HEAD (Organic cheek/jaw, ears, nose, 3-tone shading)
    // -----------------------------------------------------------------------
    const noseX = clamp(lookX * 0.75, -7, 7);
    const noseY = 4 + clamp(lookY * 0.4, -3, 3);
    const headPath = 'M 0 -54 C 31 -54 53 -34 53 -2 C 53 26 37 51 0 53 C -37 51 -53 26 -53 -2 C -53 -34 -31 -54 0 -54 Z';

    const headMarkup = `
      <g transform="translate(0, ${headY.toFixed(1)}) rotate(${headTilt.toFixed(1)})">
        <!-- Neck with cast shadow under chin -->
        <rect x="-11" y="42" width="22" height="22" rx="8" fill="${SKIN}" stroke="${INK}" stroke-width="3.4"/>
        <path d="M -10 45 Q 0 56 10 45 L 10 53 Q 0 60 -10 53 Z" fill="${SKIN_SHADE}"/>

        <!-- Left & Right Expressive Ears -->
        <g transform="translate(-52, 1)">
          <ellipse cx="0" cy="0" rx="8.5" ry="12.5" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3.4"/>
          <path d="M 2 -5 Q -4 0 2 5" fill="none" stroke="${INK_SOFT}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g transform="translate(52, 1)">
          <ellipse cx="0" cy="0" rx="8.5" ry="12.5" fill="${SKIN}" stroke="${INK}" stroke-width="3.4"/>
          <path d="M -2 -5 Q 4 0 -2 5" fill="none" stroke="${INK_SOFT}" stroke-width="2" stroke-linecap="round"/>
        </g>

        <!-- Organic Head Silhouette -->
        <path d="${headPath}" fill="${SKIN}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>

        <!-- Cel Shadow Crescent along shaded side & jaw -->
        <path d="M -48 -18 C -51 22 -30 48 2 51 C 18 51 32 45 40 36 C 16 44 -14 38 -30 22 C -42 10 -46 -4 -48 -18 Z"
              fill="${SKIN_SHADE}" opacity="0.78"/>

        <!-- Soft Directional Rim Light (golden sunlight or cool monitor glow) -->
        <path d="M 38 -34 C 50 -20 51 4 44 24" fill="none"
              stroke="${screenGlow > 0.1 ? '#8EE3F8' : rimColor}"
              stroke-width="3.8" stroke-linecap="round"
              opacity="${(screenGlow > 0.1 ? screenGlow * 0.85 : rimOpacity * 0.65).toFixed(2)}"/>

        <!-- Re-stroke clean head outline -->
        <path d="${headPath}" fill="none" stroke="${INK}" stroke-width="4.2"/>

        <!-- Warm Cheek Blush (always subtle, richer when awkward/exhausted) -->
        <ellipse cx="-32" cy="14" rx="10" ry="5.5" fill="${SKIN_BLUSH}" opacity="${cfg.blush ? '0.62' : '0.26'}"/>
        <ellipse cx="34" cy="14" rx="10" ry="5.5" fill="${SKIN_BLUSH}" opacity="${cfg.blush ? '0.62' : '0.26'}"/>
        ${cfg.blush ? `
          <line x1="-36" y1="15" x2="-33" y2="12" stroke="#E06D5D" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <line x1="-30" y1="15" x2="-27" y2="12" stroke="#E06D5D" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <line x1="30" y1="15" x2="33" y2="12" stroke="#E06D5D" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <line x1="36" y1="15" x2="39" y2="12" stroke="#E06D5D" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        ` : ''}

        <!-- Subtle Editorial Cartoon Nose -->
        <path d="M ${(noseX - 2).toFixed(1)} ${(noseY - 4).toFixed(1)} Q ${(noseX + 4).toFixed(1)} ${(noseY + 2).toFixed(1)} ${(noseX - 1).toFixed(1)} ${(noseY + 6).toFixed(1)}"
              fill="none" stroke="${INK}" stroke-width="2.7" stroke-linecap="round"/>

        ${buildHair()}
        ${buildEyes()}
        ${buildBrows()}
        ${buildMouth()}
      </g>`;

    // -----------------------------------------------------------------------
    // SCULPTED COMEDIC TABLE FACEPLANT POSE (Grounded feet + draped collapse)
    // -----------------------------------------------------------------------
    if (faceplant) {
      const dizzyRot = (t * 140) % 360;
      const slumpBreath = Math.sin(t * 2.2) * 1.5;
      const fpLegL = M.solveLimb(-15, -142, 70, 72, -3, -1, 4);
      const fpLegR = M.solveLimb(15, -142, 70, 72, 2, 1, 2);
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})">
          <!-- Grounded Multi-Layer Contact Shadow -->
          <ellipse cx="-2" cy="6" rx="68" ry="14" fill="rgba(22,32,44,0.14)"/>
          <ellipse cx="-2" cy="5" rx="44" ry="8" fill="rgba(22,32,44,0.22)"/>

          <!-- Standing Legs firmly planted on oak floor -->
          ${renderLimb(fpLegL, {
            fill: PANTS, shade: PANTS_DARK,
            rHip: 14, rKnee: 11.5, rAnkle: 9.5,
            cuffColor: PANTS_LIGHT, isDarkBack: true,
          })}
          ${renderFoot(fpLegL.x2, fpLegL.y2, 0, true, true)}
          ${renderLimb(fpLegR, {
            fill: PANTS, shade: PANTS_DARK,
            rHip: 14, rKnee: 11.5, rAnkle: 9.5,
            cuffColor: PANTS_LIGHT, isDarkBack: false,
          })}
          ${renderFoot(fpLegR.x2, fpLegR.y2, 0, false, true)}

          <!-- Sculpted curved hip/waist drape (no awkward raw circle seam) -->
          <path d="M -32 -140 Q -26 -170 4 -168 Q 32 -164 30 -138 Q 10 -122 -32 -140 Z"
                fill="${PANTS}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>

          <!-- Torso & head draped heavily across conference table -->
          <g transform="translate(-8, ${(-141 + slumpBreath).toFixed(1)}) rotate(-88) translate(0, 114)">
            ${torsoMarkup}
            <!-- Limply dangling arm hanging off front of table -->
            <path d="M -34 ${shoulderY + 12} Q -58 ${shoulderY + 34} -76 ${shoulderY + 58}"
                  fill="none" stroke="${INK}" stroke-width="21" stroke-linecap="round"/>
            <path d="M -34 ${shoulderY + 12} Q -58 ${shoulderY + 34} -76 ${shoulderY + 58}"
                  fill="none" stroke="${HOODIE}" stroke-width="14.5" stroke-linecap="round"/>
            ${renderHand(-78, shoulderY + 60, 45, -1, false)}
            <!-- Subtle contact shadow under squished head against oak table -->
            <ellipse cx="-26" cy="${headY + 6}" rx="12" ry="44" fill="rgba(22,32,44,0.18)"/>
            <!-- Squished defeated head pressed flat onto wood tabletop -->
            <g transform="translate(0, ${headY + 6}) rotate(18) scale(1.06, 0.93)">
              <path d="${headPath}" fill="${SKIN}" stroke="${INK}" stroke-width="4.2"/>
              <path d="M -46 -10 C -48 26 -24 48 16 49 C -14 42 -36 22 -46 -10 Z" fill="${SKIN_SHADE}" opacity="0.72"/>
              <path d="${headPath}" fill="none" stroke="${INK}" stroke-width="4.2"/>
              <ellipse cx="-30" cy="14" rx="10" ry="5" fill="${SKIN_BLUSH}" opacity="0.5"/>
              ${buildHair()}
              <!-- Defeated X/flat eyes & sighing mouth -->
              <path d="M -27 -8 L -9 -8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
              <path d="M 9 -8 L 27 -8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
              <path d="M -11 22 Q 0 17 11 22" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
            </g>
          </g>

          <!-- Floating comical defeated spiral & tiny golden star above head -->
          <g transform="translate(-150, -215)">
            <g transform="rotate(${dizzyRot.toFixed(1)})" opacity="0.82">
              <ellipse cx="0" cy="0" rx="28" ry="10" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-dasharray="14 10"/>
              <circle cx="28" cy="0" r="4" fill="${GOLD}" stroke="${INK}" stroke-width="1.6"/>
              <circle cx="-28" cy="0" r="3.2" fill="#FFFDF7" stroke="${INK}" stroke-width="1.5"/>
            </g>
          </g>
        </g>`;
    }

    // -----------------------------------------------------------------------
    // STANDARD COMPOSITED POUYA RIG
    // -----------------------------------------------------------------------
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})">
        ${!inBed ? `
          <!-- Multi-layered ambient + core contact shadow -->
          <ellipse cx="0" cy="6" rx="${(shadowRx * 1.25).toFixed(1)}" ry="${(shadowRy * 1.2).toFixed(1)}" fill="rgba(22,32,44,${shadowAlphaOuter})"/>
          <ellipse cx="0" cy="4" rx="${(shadowRx * 0.78).toFixed(1)}" ry="${(shadowRy * 0.72).toFixed(1)}" fill="rgba(22,32,44,${shadowAlphaCore})"/>
        ` : ''}
        <g transform="translate(0, ${jumpY.toFixed(1)}) rotate(${leanDeg.toFixed(1)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})">
          ${armLMarkup}
          ${legsMarkup}
          ${torsoMarkup}
          ${headMarkup}
          ${armRMarkup}
          ${sweatSvg}
        </g>
      </g>`;
  }

  // -------------------------------------------------------------------------
  // STUDIO GOOGLE MEET VIDEO TILE CHARACTERS (BOSS + SARA + REZA)
  // -------------------------------------------------------------------------
  function renderMeetTileCharacter(who, t, speakingLevel) {
    if (who === 'boss') {
      const mH = 2.5 + speakingLevel * 12;
      const sip = Math.sin(t * 2.2) * 3.5;
      const headBob = speakingLevel * 2.5 * Math.sin(t * 18);
      const blink = ((t + 1.1) % 3.4) > 3.26;
      return `
        <g>
          <!-- Cozy Home Living-Room Backdrop -->
          <rect x="-80" y="-56" width="160" height="112" rx="10" fill="#DDE8EA"/>
          <rect x="-80" y="18" width="160" height="38" fill="#C9D8DB"/>
          <!-- Framed minimalist picture & potted home plant behind Boss -->
          <rect x="-68" y="-44" width="32" height="36" rx="3" fill="#FFFDF7" stroke="#8CA4AC" stroke-width="2"/>
          <circle cx="-52" cy="-28" r="7" fill="#E8A87C" opacity="0.8"/>
          <rect x="-60" y="-18" width="16" height="6" rx="2" fill="#4D747E" opacity="0.7"/>
          <path d="M 58 24 Q 48 4 56 -12 M 62 24 Q 72 6 66 -8" fill="none" stroke="#6B8E76" stroke-width="4" stroke-linecap="round"/>

          <!-- Plush Teal Bathrobe with Cream Shawl Collar & Sash -->
          <path d="M -48 56 Q -44 12 0 12 Q 44 12 48 56 Z" fill="#356870" stroke="${INK}" stroke-width="3"/>
          <!-- Robe collar lapels -->
          <path d="M -22 13 L -4 56 L -12 56 L -28 20 Z" fill="#F8F0E0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M 22 13 L 4 56 L 12 56 L 28 20 Z" fill="#F8F0E0" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
          <polygon points="-14,16 14,16 0,48" fill="#E5D6C0"/>

          <!-- Boss Head (Sculpted square-jaw portrait) -->
          <g transform="translate(0, ${(-14 + headBob).toFixed(1)})">
            <!-- Ears -->
            <ellipse cx="-28" cy="1" rx="4.5" ry="7" fill="#F2D7BC" stroke="${INK}" stroke-width="2.4"/>
            <ellipse cx="28" cy="1" rx="4.5" ry="7" fill="#FCEAD5" stroke="${INK}" stroke-width="2.4"/>
            <!-- Head shape -->
            <path d="M 0 -29 C 19 -29 28 -18 28 0 C 28 18 19 28 0 29 C -19 28 -28 18 -28 0 C -28 -18 -19 -29 0 -29 Z"
                  fill="#FCEAD5" stroke="${INK}" stroke-width="3.1"/>
            <!-- Left cel shadow -->
            <path d="M -25 -10 C -26 14 -14 26 4 27 C -10 24 -20 12 -25 -10 Z" fill="#E9CFAF" opacity="0.72"/>
            <!-- Slick silver-grey swept hair -->
            <path d="M -28 -10 C -30 -32 -8 -38 14 -32 C 26 -29 30 -18 28 -10 C 16 -24 -10 -24 -28 -10 Z"
                  fill="#3B4554" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M -14 -27 Q 4 -32 18 -23" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>

            <!-- Horn-Rimmed Glasses with Lens Glare -->
            <rect x="-23" y="-10" width="19" height="12" rx="3.5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/>
            <rect x="4" y="-10" width="19" height="12" rx="3.5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/>
            <line x1="-4" y1="-4.5" x2="4" y2="-4.5" stroke="${INK}" stroke-width="2.6"/>
            <line x1="-21" y1="-8" x2="-16" y2="-1" stroke="#BAE6FD" stroke-width="2" opacity="0.6"/>
            <line x1="6" y1="-8" x2="11" y2="-1" stroke="#BAE6FD" stroke-width="2" opacity="0.6"/>
            ${blink ? `
              <line x1="-18" y1="-4" x2="-9" y2="-4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
              <line x1="9" y1="-4" x2="18" y2="-4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
            ` : `
              <circle cx="-13.5" cy="-4" r="2.8" fill="${INK}"/>
              <circle cx="13.5" cy="-4" r="2.8" fill="${INK}"/>
            `}

            <!-- Grumpy asymmetrical eyebrows -->
            <path d="M -24 -15 L -5 -13" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M 5 -13 Q 14 -19 24 -17" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>

            <!-- Nose & Bushy Handlebar Moustache -->
            <path d="M 0 -2 Q 3 3 0 5" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <path d="M -16 11 Q -8 4 0 9 Q 8 4 16 11 Q 8 15 0 12 Q -8 15 -16 11 Z"
                  fill="#3B4554" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>

            <!-- Speaking Mouth -->
            ${speakingLevel > 0.08
              ? `<ellipse cx="0" cy="18" rx="7.5" ry="${mH.toFixed(1)}" fill="#2C1A1D" stroke="${INK}" stroke-width="1.8"/>`
              : `<path d="M -7 17 Q 0 15 7 17" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`}
          </g>

          <!-- Steaming Tea Mug held in foreground -->
          <g transform="translate(38, ${(30 + sip).toFixed(1)})">
            <path d="M 10 -5 C 17 -5 17 5 10 5" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
            <rect x="-10" y="-11" width="20" height="22" rx="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="2.6"/>
            <rect x="-10" y="-3" width="20" height="6" fill="#E86A33" opacity="0.85"/>
            <path d="M -3 -15 Q -6 -21 -1 -26 M 4 -14 Q 7 -20 2 -25" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
          </g>
        </g>`;
    }

    // Coworkers: Sara & Reza with cozy home backgrounds & expressive faces
    const isSara = who === 'sara';
    const bg = isSara ? '#ECE0D8' : '#DCE6E2';
    const wallStripe = isSara ? '#DFCFC4' : '#CAD9D3';
    const shirt = isSara ? '#C95E48' : '#4A737D';
    const blink = ((t + (isSara ? 0.35 : 1.85)) % 3.3) > 3.15;
    const subtleNod = Math.sin(t * 1.4 + (isSara ? 0 : 2)) * 1.6;

    return `
      <g>
        <rect x="-80" y="-56" width="160" height="112" rx="10" fill="${bg}"/>
        <!-- Subtle home-office window / shelf backdrop -->
        <rect x="${isSara ? 32 : -68}" y="-44" width="36" height="46" rx="4" fill="${wallStripe}"/>
        <line x1="${isSara ? 32 : -68}" y1="-21" x2="${isSara ? 68 : -32}" y2="-21" stroke="${bg}" stroke-width="2.5"/>

        <!-- Shoulders & Sweater/Shirt -->
        <path d="M -44 56 Q -40 16 0 16 Q 40 16 44 56 Z" fill="${shirt}" stroke="${INK}" stroke-width="3"/>
        <path d="M -14 17 Q 0 28 14 17" fill="none" stroke="#FFFDF7" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Head & Styled Hair -->
        <g transform="translate(0, ${(-11 + subtleNod).toFixed(1)})">
          ${isSara ? `
            <!-- Sara's layered dark wavy bob behind head -->
            <path d="M -33 18 C -38 -18 -26 -38 0 -38 C 26 -38 38 -18 33 18 Q 18 28 0 24 Q -18 28 -33 18 Z"
                  fill="#292F3E" stroke="${INK}" stroke-width="2.8"/>
          ` : `
            <!-- Reza's ears -->
            <ellipse cx="-25" cy="1" rx="4" ry="6.5" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="2.4"/>
            <ellipse cx="25" cy="1" rx="4" ry="6.5" fill="${SKIN}" stroke="${INK}" stroke-width="2.4"/>
          `}

          <path d="M 0 -26 C 17 -26 25 -16 25 0 C 25 16 16 25 0 26 C -16 25 -25 16 -25 0 C -25 -16 -17 -26 0 -26 Z"
                fill="${SKIN}" stroke="${INK}" stroke-width="3"/>
          <path d="M -22 -8 C -23 12 -12 23 4 24 C -8 21 -18 10 -22 -8 Z" fill="${SKIN_SHADE}" opacity="0.65"/>

          ${isSara ? `
            <!-- Sara's side-parted bangs -->
            <path d="M -26 -6 C -22 -26 4 -30 26 -10 C 12 -18 -8 -16 -26 -6 Z" fill="#292F3E" stroke="${INK}" stroke-width="2.2"/>
          ` : `
            <!-- Reza's textured short hair + headset band -->
            <path d="M -25 -8 C -26 -28 -6 -34 12 -30 C 24 -27 27 -16 25 -8 C 12 -20 -10 -20 -25 -8 Z" fill="#242C3B" stroke="${INK}" stroke-width="2.2"/>
            <path d="M -26 -2 C -28 -26 28 -26 26 -2" fill="none" stroke="#475569" stroke-width="3.2"/>
            <rect x="-30" y="-5" width="6" height="13" rx="3" fill="#334155" stroke="${INK}" stroke-width="1.8"/>
          `}

          <!-- Eyes (confused deadpan blink) -->
          ${blink ? `
            <line x1="-16" y1="-3" x2="-6" y2="-3" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
            <line x1="6" y1="-3" x2="16" y2="-3" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
          ` : `
            <circle cx="-11" cy="-3" r="3.4" fill="${INK}"/><circle cx="-12.2" cy="-4.2" r="1.1" fill="#FFFFFF"/>
            <circle cx="11" cy="-3" r="3.4" fill="${INK}"/><circle cx="9.8" cy="-4.2" r="1.1" fill="#FFFFFF"/>
          `}

          <!-- Slightly raised confused brows & nose -->
          <path d="M -18 -11 Q -11 -14 -5 -11" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 5 -11 Q 11 -13 18 -10" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M 0 1 Q 2 4 0 6" fill="none" stroke="${INK_SOFT}" stroke-width="1.8" stroke-linecap="round"/>

          <!-- Small awkward flat mouth -->
          <line x1="-7" y1="13" x2="7" y2="13" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <ellipse cx="-16" cy="6" rx="4.5" ry="2.5" fill="${SKIN_BLUSH}" opacity="0.35"/>
          <ellipse cx="16" cy="6" rx="4.5" ry="2.5" fill="${SKIN_BLUSH}" opacity="0.35"/>
        </g>
      </g>`;
  }

  // -------------------------------------------------------------------------
  // STUDIO STREET ALLEY CAT (Fluffy Tuxedo Cat with Dynamic Hiss & Jump)
  // -------------------------------------------------------------------------
  function renderStreetCat(x, y, t, panicJump) {
    const hiss = panicJump > 0.04;
    const bounce = -Math.sin(panicJump * Math.PI) * 68;
    const airFactor = clamp(1 + bounce / 160, 0.35, 1);
    const tailWag = Math.sin(t * 20) * (hiss ? 14 : 6);
    const sqY = hiss ? (1 + Math.sin(panicJump * Math.PI) * 0.14) : 1;
    const sqX = 1 / Math.sqrt(sqY);
    const burstPop = hiss ? M.easeOutBack(clamp(panicJump / 0.25, 0, 1)) : 0;

    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <!-- Layered Ground Contact Shadow -->
        <ellipse cx="0" cy="5" rx="${(48 * airFactor).toFixed(1)}" ry="${(11 * airFactor).toFixed(1)}" fill="rgba(22,32,44,${(0.18 * airFactor).toFixed(2)})"/>
        <ellipse cx="0" cy="4" rx="${(30 * airFactor).toFixed(1)}" ry="${(6.5 * airFactor).toFixed(1)}" fill="rgba(22,32,44,${(0.24 * airFactor).toFixed(2)})"/>

        <g transform="translate(0, ${bounce.toFixed(1)}) scale(${sqX.toFixed(3)}, ${sqY.toFixed(3)})">
          <!-- Fluffy bottle-brush arched tail with secondary sway -->
          <g transform="rotate(${tailWag.toFixed(1)}, 30, -28)">
            <path d="M 30 -28 C 58 -52 70 -84 54 -102 C 44 -110 34 -96 42 -84 C 48 -72 44 -54 24 -34 Z"
                  fill="#2C3544" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
            <path d="M 48 -98 Q 56 -96 52 -88" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/>
          </g>

          <!-- Back paws (slightly darker) -->
          <path d="M -20 -18 L -24 2 L -12 2 L -10 -16 Z" fill="#1E2530" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M 16 -18 L 22 2 L 32 2 L 26 -18 Z" fill="#1E2530" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>

          <!-- Arched Tuxedo Cat Torso with Raised Spine Fur Tufts -->
          <path d="M -34 2 L -30 -38 C -16 -76 14 -80 34 -36 L 38 2 L 24 2 L 20 -26 Q 2 -36 -18 -26 L -20 2 Z"
                fill="#2C3544" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Spiky fur hackles along arched back when panicked -->
          ${hiss ? `<path d="M -12 -64 L -6 -76 L 0 -67 L 8 -77 L 14 -64" fill="#2C3544" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : ''}
          <!-- White tuxedo chest/belly & little white socks -->
          <path d="M -20 -25 Q 0 -34 15 -24 L 11 -10 Q -2 -14 -16 -10 Z" fill="${CREAM}"/>
          <ellipse cx="-27" cy="1" rx="6" ry="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>
          <ellipse cx="31" cy="1" rx="6" ry="3.5" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>

          <!-- Expressive Cat Head -->
          <g transform="translate(-34, -48) rotate(${hiss ? -12 : 0})">
            <!-- Ears with pink inner triangles -->
            <polygon points="-17,-10 -22,-34 -2,-18" fill="#2C3544" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <polygon points="-14,-13 -17,-26 -6,-17" fill="#F2A49A"/>
            <polygon points="17,-10 22,-34 2,-18" fill="#2C3544" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <polygon points="14,-13 17,-26 6,-17" fill="#F2A49A"/>

            <!-- Organic Cat Head -->
            <ellipse cx="0" cy="0" rx="21" ry="18.5" fill="#2C3544" stroke="${INK}" stroke-width="3.5"/>
            <!-- White muzzle tuft -->
            <path d="M -12 6 Q 0 1 12 6 Q 10 17 0 17 Q -10 17 -12 6 Z" fill="${CREAM}"/>

            <!-- Glowing Amber Eyes with Slit Pupils -->
            <ellipse cx="-8" cy="-3" rx="5.2" ry="5.6" fill="#FACC15" stroke="${INK}" stroke-width="2"/>
            <ellipse cx="8" cy="-3" rx="5.2" ry="5.6" fill="#FACC15" stroke="${INK}" stroke-width="2"/>
            <ellipse cx="-8" cy="-3" rx="1.6" ry="4.4" fill="${INK}"/>
            <ellipse cx="8" cy="-3" rx="1.6" ry="4.4" fill="${INK}"/>
            <circle cx="-9.5" cy="-5" r="1.2" fill="#FFFFFF"/>
            <circle cx="6.5" cy="-5" r="1.2" fill="#FFFFFF"/>

            <!-- Pink triangle nose & hissing mouth with tiny fangs -->
            <polygon points="-3.5,3 3.5,3 0,6.5" fill="#F08080"/>
            ${hiss ? `
              <path d="M -8 10 Q 0 5 8 10 Q 6 17 0 17 Q -6 17 -8 10 Z" fill="#B91C1C" stroke="${INK}" stroke-width="2"/>
              <polygon points="-5,9.5 -3,13.5 -1,9.5" fill="#FFFFFF"/>
              <polygon points="5,9.5 3,13.5 1,9.5" fill="#FFFFFF"/>
            ` : `
              <path d="M -6 10 Q 0 7 6 10" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
            `}
            <!-- Crisp whiskers -->
            <path d="M -29 2 L -14 5 M -28 9 L -14 8 M 29 2 L 14 5 M 28 9 L 14 8"
                  stroke="${CREAM}" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- Comic Spike Burst Speech Bubble ("میو!!") -->
          ${hiss ? `
            <g transform="translate(-56, -110) scale(${burstPop.toFixed(3)})">
              <path d="M -38 -18 L -14 -24 L 0 -36 L 16 -24 L 42 -20 L 32 -2 L 44 16 L 18 14 L 4 28 L -10 14 L -36 18 L -28 0 Z"
                    fill="#FFFDF8" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
              <text x="2" y="6" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="18" fill="#DC2626">میو!!</text>
            </g>` : ''}
        </g>
      </g>`;
  }

  // -------------------------------------------------------------------------
  // CHARMING EDITORIAL CRICKET (Anticipation + Springy Hop)
  // -------------------------------------------------------------------------
  function renderCricket(x, y, t) {
    const hopCycle = (t * 2.2) % 1;
    // Brief anticipation crouch before launching into arc
    let hopY = 0;
    let sqY = 1;
    if (hopCycle < 0.16) {
      sqY = 1 - Math.sin((hopCycle / 0.16) * Math.PI) * 0.24;
    } else {
      const k = (hopCycle - 0.16) / 0.84;
      hopY = -Math.sin(k * Math.PI) * 28;
      sqY = 1 + Math.sin(k * Math.PI) * 0.12;
    }
    const sqX = 1 / Math.sqrt(sqY);
    const legAng = Math.sin(t * 24) * 8;
    const noteBob = Math.sin(t * 7.5) * 4.5;
    const airFactor = clamp(1 + hopY / 80, 0.45, 1);

    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <ellipse cx="0" cy="3" rx="${(20 * airFactor).toFixed(1)}" ry="${(4.5 * airFactor).toFixed(1)}" fill="rgba(22,32,44,${(0.22 * airFactor).toFixed(2)})"/>
        <g transform="translate(0, ${hopY.toFixed(1)}) scale(${sqX.toFixed(3)}, ${sqY.toFixed(3)})">
          <!-- Springy hind leg -->
          <path d="M -5 -7 L -18 -24 L -25 2" fill="none" stroke="${INK}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${legAng.toFixed(1)}, -5, -7)"/>
          <path d="M -5 -7 L -18 -24 L -25 2" fill="none" stroke="#6E9E63" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${legAng.toFixed(1)}, -5, -7)"/>
          <!-- Tiny front legs -->
          <path d="M 4 -4 L 8 3 M 10 -4 L 15 3" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Segmented emerald thorax & wing -->
          <ellipse cx="0" cy="-8" rx="16" ry="7.5" fill="#5D8E55" stroke="${INK}" stroke-width="2.8"/>
          <path d="M -11 -10 Q 0 -15 11 -9 Q 2 -6 -11 -10 Z" fill="#8CC282" opacity="0.75"/>
          <!-- Cute head & expressive eye -->
          <circle cx="14" cy="-10" r="6" fill="#4C7A46" stroke="${INK}" stroke-width="2.6"/>
          <circle cx="16" cy="-11.5" r="2.2" fill="#FFFFFF"/>
          <circle cx="16.5" cy="-11.5" r="1.2" fill="${INK}"/>
          <!-- Sweeping antennae -->
          <path d="M 17 -15 Q 28 -29 34 -26" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          <path d="M 15 -16 Q 21 -32 27 -31" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Crisp Editorial Sound Callout Pill (Positioned cleanly above hop apex) -->
        <g transform="translate(26, ${(-68 + noteBob * 0.4).toFixed(1)})">
          <path d="M -56 -22 L 56 -22 Q 66 -22 66 -12 L 66 2 Q 66 12 56 12 L -14 12 L -24 22 L -22 12 L -56 12 Q -66 12 -66 2 L -66 -12 Q -66 -22 -56 -22 Z"
                fill="${CREAM}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <text x="0" y="1" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="16" fill="#2A5860">جیر جیر ♪</text>
        </g>
      </g>`;
  }

  global.RicksRig = { renderPouya, renderMeetTileCharacter, renderStreetCat, renderCricket };
})(window);
