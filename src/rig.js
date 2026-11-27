// Modular Layered SVG Character Rigs & Animated Creatures
// Pure deterministic SVG builders for Ricks-Clips-style 2D comedy

(function (global) {
  const INK = '#232C3A';
  const HOODIE = '#E86A33';
  const HOODIE_DARK = '#C44E1E';
  const HOODIE_LIGHT = '#F69567';
  const SKIN = '#FFFBF2';
  const SKIN_SHADE = '#EFE6D5';
  const PANTS = '#2D3748';
  const PANTS_DARK = '#1E2633';
  const TEAL = '#4C757D';
  const GOLD = '#F0B43C';

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rad(deg) { return (deg * Math.PI) / 180; }

  // Solve simple 2-bone limb elbow/knee position in SVG screen space (+y down)
  function solveLimb(x0, y0, len1, len2, angleDeg, bendSign, bendDeg) {
    const a1 = rad(angleDeg);
    const x1 = x0 + Math.sin(a1) * len1;
    const y1 = y0 + Math.cos(a1) * len1;
    const a2 = rad(angleDeg + bendSign * bendDeg);
    const x2 = x1 + Math.sin(a2) * len2;
    const y2 = y1 + Math.cos(a2) * len2;
    return { x1, y1, x2, y2, endAngle: angleDeg + bendSign * bendDeg };
  }

  function renderFoot(x, y, angleDeg, isBareSock, flipX) {
    const dir = flipX ? -1 : 1;
    if (isBareSock) {
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
          <path d="M ${-9*dir} -6 L ${9*dir} -6 L ${13*dir} 5 Q ${22*dir} 5 ${23*dir} 11 Q ${23*dir} 16 ${10*dir} 16 L ${-11*dir} 16 Q ${-14*dir} 10 ${-9*dir} -6 Z"
                fill="#E84B3C" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M ${-7*dir} 1 L ${7*dir} 1" stroke="#FFFBF2" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M ${-8*dir} 7 L ${9*dir} 7" stroke="#FFFBF2" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="${19*dir}" cy="10" r="4" fill="#FFFBF2" opacity="0.85"/>
        </g>`;
    }
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
        <path d="M ${-11*dir} -4 L ${8*dir} -5 L ${15*dir} 4 Q ${27*dir} 5 ${28*dir} 13 L ${28*dir} 17 L ${-13*dir} 17 Q ${-16*dir} 8 ${-11*dir} -4 Z"
              fill="#FFFDF8" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M ${-13*dir} 12 L ${28*dir} 12 L ${28*dir} 17 L ${-13*dir} 17 Z" fill="${TEAL}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M ${4*dir} 1 L ${12*dir} 5" stroke="${HOODIE}" stroke-width="3" stroke-linecap="round"/>
      </g>`;
  }

  function renderProp(type, x, y, angleDeg, t, opts) {
    if (!type) return '';
    if (type === 'phone') {
      const vib = opts.phoneVibrate ? Math.sin(t * 70) * 3.5 : 0;
      const glow = opts.phoneScreenColor || '#5BE3B6';
      return `
        <g transform="translate(${(x + vib).toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
          <rect x="-13" y="-23" width="26" height="44" rx="5" fill="#1F2937" stroke="${INK}" stroke-width="3.5"/>
          <rect x="-9" y="-17" width="18" height="31" rx="2" fill="${glow}"/>
          <circle cx="0" cy="17.5" r="1.8" fill="#9CA3AF"/>
          ${opts.phoneVibrate ? `
            <path d="M -20 -12 Q -25 0 -20 12" fill="none" stroke="#FF5A36" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M 20 -12 Q 25 0 20 12" fill="none" stroke="#FF5A36" stroke-width="2.6" stroke-linecap="round"/>
          ` : ''}
        </g>`;
    }
    if (type === 'mug') {
      const tilt = opts.mugSpill ? -28 : 0;
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(angleDeg + tilt).toFixed(1)})">
          <path d="M 10 -6 C 20 -6 20 8 10 8" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
          <rect x="-12" y="-13" width="24" height="27" rx="4" fill="#FFFDF7" stroke="${INK}" stroke-width="3.6"/>
          <rect x="-12" y="-4" width="24" height="8" fill="${TEAL}"/>
          <rect x="-12" y="-13" width="24" height="27" rx="4" fill="none" stroke="${INK}" stroke-width="3.6"/>
          ${opts.mugSpill ? `
            <circle cx="-18" cy="-22" r="4" fill="#5C3A21"/>
            <circle cx="-26" cy="-14" r="3" fill="#5C3A21"/>
            <path d="M -10 -15 Q -20 -26 -28 -18" fill="none" stroke="#5C3A21" stroke-width="3.5" stroke-linecap="round"/>
          ` : `
            <path d="M -4 -19 Q -7 -26 -2 -32" fill="none" stroke="#FFFDF7" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
            <path d="M 4 -18 Q 7 -25 2 -31" fill="none" stroke="#FFFDF7" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
          `}
        </g>`;
    }
    if (type === 'laptop') {
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})">
          <rect x="-26" y="-16" width="52" height="34" rx="4" fill="#374151" stroke="${INK}" stroke-width="3.6"/>
          <circle cx="0" cy="1" r="4.5" fill="#E5E7EB"/>
        </g>`;
    }
    return '';
  }

  function renderPouya(cfg) {
    const t = cfg.t || 0;
    const scale = cfg.scale ?? 1;
    const x = cfg.x ?? 0;
    const y = cfg.y ?? 0;
    const flipX = !!cfg.flipX;
    const sx = (cfg.squashX ?? 1) * (flipX ? -1 : 1);
    const sy = cfg.squashY ?? 1;
    const jumpY = cfg.jumpY ?? 0; // negative = in air
    const leanDeg = cfg.leanDeg ?? 0;
    const hoodieBackwards = !!cfg.hoodieBackwards;
    const oneSock = !!cfg.oneSock;
    const messyHair = cfg.messyHair !== false;
    const tornadoRun = !!cfg.tornadoRun;
    const inBed = !!cfg.inBed;
    const faceplant = !!cfg.faceplant;

    // Shadow shrinks cleanly when airborne
    const airFactor = clamp(1 + jumpY / 280, 0.35, 1.0);
    const shadowRx = (faceplant ? 115 : 54) * airFactor;
    const shadowRy = (faceplant ? 15 : 13) * airFactor;
    const shadowAlpha = (0.24 * airFactor).toFixed(2);

    // Limb targets (angles relative to straight down = 0; + = forward/right in local space)
    const legLAng = cfg.legLAng ?? -10;
    const legLKnee = cfg.legLKnee ?? 8;
    const legRAng = cfg.legRAng ?? 10;
    const legRKnee = cfg.legRKnee ?? 6;
    const armLAng = cfg.armLAng ?? -22;
    const armLElbow = cfg.armLElbow ?? -20;
    const armRAng = cfg.armRAng ?? 22;
    const armRElbow = cfg.armRElbow ?? 25;

    const hipY = cfg.hipY ?? -112;
    const shoulderY = cfg.shoulderY ?? -186;
    const headY = cfg.headY ?? -246;
    const headTilt = cfg.headTilt ?? 0;

    const lLeg = solveLimb(-18, hipY, 52, 52, legLAng, -1, legLKnee);
    const rLeg = solveLimb(18, hipY, 52, 52, legRAng, 1, legRKnee);
    const lArm = solveLimb(-34, shoulderY, 44, 42, armLAng, -1, armLElbow);
    const rArm = solveLimb(34, shoulderY, 44, 42, armRAng, 1, armRElbow);

    // Eyes & Blinking
    const eyeMode = cfg.eyeMode || 'normal';
    const browMode = cfg.browMode || 'normal';
    const mouthMode = cfg.mouthMode || 'neutral';
    const mouthOpen = clamp(cfg.mouthOpen || 0, 0, 1);

    // Deterministic blink every ~2.9s
    const blinkCycle = (t + 0.7) % 2.9;
    const isBlinking = (eyeMode === 'normal' || eyeMode === 'deadpan') && (blinkCycle > 2.76 && blinkCycle < 2.88);

    const lookX = cfg.lookX ?? 4;
    const lookY = cfg.lookY ?? 0;

    function buildEyes() {
      if (isBlinking || eyeMode === 'closed') {
        return `
          <path d="M -27 -6 Q -18 1 -9 -6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M 9 -6 Q 18 1 27 -6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
      }
      if (eyeMode === 'sleepy') {
        return `
          <g>
            <ellipse cx="-18" cy="-6" rx="10" ry="9" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${-18 + lookX*0.4}" cy="-4" r="3.8" fill="${INK}"/>
            <path d="M -29 -7 L -7 -7 Q -18 -17 -29 -7 Z" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3"/>
            <path d="M -26 6 Q -18 10 -10 6" fill="none" stroke="#9AA5B4" stroke-width="2.2" stroke-linecap="round"/>
            <ellipse cx="18" cy="-6" rx="10" ry="9" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${18 + lookX*0.4}" cy="-4" r="3.8" fill="${INK}"/>
            <path d="M 7 -7 L 29 -7 Q 18 -17 7 -7 Z" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3"/>
            <path d="M 10 6 Q 18 10 26 6" fill="none" stroke="#9AA5B4" stroke-width="2.2" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'bloodshot' || eyeMode === 'bulge') {
        const er = eyeMode === 'bulge' ? 16.5 : 13.5;
        const jitX = Math.sin(t * 48) * 1.4;
        const jitY = Math.cos(t * 53) * 1.4;
        return `
          <g>
            <circle cx="-18" cy="-7" r="${er}" fill="#FFFFFF" stroke="${INK}" stroke-width="3.6"/>
            <path d="M -30 -10 L -24 -8 M -28 0 L -23 -2" stroke="#E53E3E" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="${-18 + lookX*0.5 + jitX}" cy="${-7 + lookY + jitY}" r="3.5" fill="${INK}"/>
            <circle cx="18" cy="-7" r="${er}" fill="#FFFFFF" stroke="${INK}" stroke-width="3.6"/>
            <path d="M 30 -10 L 24 -8 M 28 0 L 23 -2" stroke="#E53E3E" stroke-width="1.8" stroke-linecap="round"/>
            <circle cx="${18 + lookX*0.5 + jitX}" cy="${-7 + lookY + jitY}" r="3.5" fill="${INK}"/>
          </g>`;
      }
      if (eyeMode === 'smug') {
        return `
          <g>
            <ellipse cx="-18" cy="-6" rx="10" ry="8" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${-15 + lookX*0.4}" cy="-4" r="4" fill="${INK}"/>
            <path d="M -29 -7 L -7 -7 L -7 -15 L -29 -15 Z" fill="${SKIN}"/>
            <line x1="-29" y1="-7" x2="-7" y2="-7" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
            <ellipse cx="18" cy="-6" rx="10" ry="8" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="${21 + lookX*0.4}" cy="-4" r="4" fill="${INK}"/>
            <path d="M 7 -7 L 29 -7 L 29 -15 L 7 -15 Z" fill="${SKIN}"/>
            <line x1="7" y1="-7" x2="29" y2="-7" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'deadpan') {
        const twitch = cfg.eyelidTwitch ? Math.sin(t * 50) * 2.5 : 0;
        return `
          <g>
            <rect x="-28" y="-12" width="20" height="12" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="-16" cy="-5" r="3.6" fill="${INK}"/>
            <line x1="-30" y1="${(-10 + twitch).toFixed(1)}" x2="-6" y2="${(-10 + twitch).toFixed(1)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
            <rect x="8" y="-12" width="20" height="12" rx="4" fill="#FFFFFF" stroke="${INK}" stroke-width="3.2"/>
            <circle cx="20" cy="-5" r="3.6" fill="${INK}"/>
            <line x1="6" y1="-10" x2="30" y2="-10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          </g>`;
      }
      if (eyeMode === 'wince') {
        return `
          <path d="M -27 -11 L -11 -6 L -27 -1" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 27 -11 L 11 -6 L 27 -1" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      // normal expressive cartoon eyes
      return `
        <g>
          <ellipse cx="-18" cy="-7" rx="10" ry="11.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="${-17 + lookX}" cy="${-7 + lookY}" r="4.5" fill="${INK}"/>
          <circle cx="${-19 + lookX}" cy="${-9 + lookY}" r="1.6" fill="#FFFFFF"/>
          <ellipse cx="18" cy="-7" rx="10" ry="11.5" fill="#FFFFFF" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="${19 + lookX}" cy="${-7 + lookY}" r="4.5" fill="${INK}"/>
          <circle cx="${17 + lookX}" cy="${-9 + lookY}" r="1.6" fill="#FFFFFF"/>
        </g>`;
    }

    function buildBrows() {
      if (browMode === 'skyhigh') {
        return `
          <path d="M -32 -86 Q -18 -98 -5 -86" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
          <path d="M 5 -86 Q 18 -98 32 -86" fill="none" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>`;
      }
      if (browMode === 'furrowed') {
        return `
          <path d="M -30 -27 L -7 -20" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M 7 -20 L 30 -27" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
      }
      if (browMode === 'smug') {
        return `
          <path d="M -30 -22 Q -18 -30 -6 -22" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M 6 -19 L 30 -21" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;
      }
      if (browMode === 'worried') {
        return `
          <path d="M -30 -20 Q -18 -29 -7 -26" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M 7 -26 Q 18 -29 30 -20" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;
      }
      if (browMode === 'flat') {
        return `
          <line x1="-29" y1="-21" x2="-7" y2="-21" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>
          <line x1="7" y1="-21" x2="29" y2="-21" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;
      }
      return `
        <path d="M -29 -24 Q -18 -29 -7 -24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M 7 -24 Q 18 -29 29 -24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    }

    function buildMouth() {
      // Dynamic lip-sync mouth when Pouya is actively talking
      if (mouthOpen > 0.08 && mouthMode !== 'shock_drop') {
        const h = 4 + mouthOpen * 16;
        const w = 13 + mouthOpen * 7;
        return `
          <g transform="translate(2, 20)">
            <path d="M ${-w} 0 Q 0 ${-3} ${w} 0 Q ${w*0.85} ${h} 0 ${h} Q ${-w*0.85} ${h} ${-w} 0 Z"
                  fill="#231F20" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
            <path d="M ${-w*0.6} 0 L ${w*0.6} 0 L ${w*0.5} 3.2 L ${-w*0.5} 3.2 Z" fill="#FFFFFF"/>
            <ellipse cx="0" cy="${h*0.72}" rx="${w*0.48}" ry="${Math.max(2, h*0.26)}" fill="#E76F64"/>
          </g>`;
      }
      if (mouthMode === 'smug_grin') {
        return `
          <path d="M -14 20 Q 4 30 22 14" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M 18 12 Q 23 14 24 18" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      }
      if (mouthMode === 'shock_drop') {
        return `
          <ellipse cx="2" cy="24" rx="14" ry="18" fill="#231F20" stroke="${INK}" stroke-width="3.6"/>
          <ellipse cx="2" cy="34" rx="8" ry="5" fill="#E76F64"/>`;
      }
      if (mouthMode === 'panting') {
        const pant = Math.sin(t * 20) * 2;
        return `
          <g transform="translate(2, 19)">
            <path d="M -15 0 Q 0 -3 15 0 Q 12 13 0 13 Q -12 13 -15 0 Z" fill="#231F20" stroke="${INK}" stroke-width="3.2"/>
            <path d="M -4 8 Q 0 ${20 + pant} 8 18 Q 10 10 4 7 Z" fill="#F07C72" stroke="${INK}" stroke-width="2.4"/>
          </g>`;
      }
      if (mouthMode === 'awkward_wavy') {
        return `<path d="M -15 22 Q -7 18 0 22 Q 7 26 15 21" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
      }
      if (mouthMode === 'flat_deadpan') {
        return `<line x1="-13" y1="22" x2="15" y2="22" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
      }
      if (mouthMode === 'happy_open') {
        return `
          <path d="M -16 17 Q 0 15 16 17 Q 13 31 0 31 Q -13 31 -16 17 Z" fill="#231F20" stroke="${INK}" stroke-width="3.2"/>
          <ellipse cx="0" cy="27" rx="8" ry="3.5" fill="#E76F64"/>`;
      }
      return `<path d="M -11 21 Q 1 25 13 20" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    }

    function buildHair() {
      if (messyHair) {
        return `
          <path d="M -22 -47 C -30 -69 -8 -74 -3 -54 C 4 -78 24 -72 18 -51 C 32 -65 44 -52 28 -42 Z"
                fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
      }
      // Neat combed hair!
      return `
        <path d="M -30 -44 C -18 -64 16 -66 32 -43 C 18 -50 -10 -48 -30 -44 Z"
              fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    }

    // Sweat drops
    let sweatSvg = '';
    if (cfg.sweatBurst) {
      for (let i = 0; i < 4; i++) {
        const ang = (-140 + i * 35) * Math.PI / 180;
        const dist = 62 + ((t * 90 + i * 17) % 32);
        const dx = Math.cos(ang) * dist;
        const dy = headY + Math.sin(ang) * dist;
        sweatSvg += `<path d="M ${dx} ${dy - 7} Q ${dx + 6} ${dy + 3} ${dx} ${dy + 7} Q ${dx - 6} ${dy + 3} ${dx} ${dy - 7} Z" fill="#6EC6FF" stroke="${INK}" stroke-width="2"/>`;
      }
    } else if (cfg.singleSweat !== undefined) {
      const dropY = headY - 26 + clamp(cfg.singleSweat, 0, 1) * 42;
      sweatSvg = `<path d="M -41 ${dropY - 7} Q -35 ${dropY + 3} -41 ${dropY + 8} Q -47 ${dropY + 3} -41 ${dropY - 7} Z" fill="#6EC6FF" stroke="${INK}" stroke-width="2.2"/>`;
    }

    // Tornado cartoon wheel legs when sprinting fast!
    let legsMarkup = '';
    if (tornadoRun) {
      const spin = (t * 950) % 360;
      legsMarkup = `
        <g transform="translate(0, ${hipY + 52})">
          <ellipse cx="0" cy="18" rx="48" ry="30" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="28 16" opacity="0.45" transform="rotate(${spin})"/>
          <ellipse cx="0" cy="18" rx="38" ry="24" fill="none" stroke="${HOODIE}" stroke-width="4" stroke-dasharray="18 22" opacity="0.55" transform="rotate(${-spin * 1.3})"/>
          <g transform="rotate(${spin * 0.8})">
            ${renderFoot(28, 22, 20, oneSock, false)}
            ${renderFoot(-28, -12, -160, false, true)}
          </g>
        </g>`;
    } else if (!inBed) {
      legsMarkup = `
        <g>
          <path d="M -18 ${hipY} L ${lLeg.x1.toFixed(1)} ${lLeg.y1.toFixed(1)} L ${lLeg.x2.toFixed(1)} ${lLeg.y2.toFixed(1)}"
                fill="none" stroke="${PANTS_DARK}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M -18 ${hipY} L ${lLeg.x1.toFixed(1)} ${lLeg.y1.toFixed(1)} L ${lLeg.x2.toFixed(1)} ${lLeg.y2.toFixed(1)}"
                fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" opacity="0.18"/>
          <path d="M -18 ${hipY} L ${lLeg.x1.toFixed(1)} ${lLeg.y1.toFixed(1)} L ${lLeg.x2.toFixed(1)} ${lLeg.y2.toFixed(1)}"
                fill="none" stroke="${PANTS}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
          ${renderFoot(lLeg.x2, lLeg.y2, lLeg.endAngle * 0.25, false, false)}

          <path d="M 18 ${hipY} L ${rLeg.x1.toFixed(1)} ${rLeg.y1.toFixed(1)} L ${rLeg.x2.toFixed(1)} ${rLeg.y2.toFixed(1)}"
                fill="none" stroke="${PANTS}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
          ${renderFoot(rLeg.x2, rLeg.y2, rLeg.endAngle * 0.25, oneSock, false)}
        </g>`;
    }

    // Torso hoodie
    const torsoMarkup = `
      <g>
        <!-- Back hood or front backwards hood -->
        ${!hoodieBackwards ? `
          <path d="M -28 ${shoulderY - 12} Q -42 ${shoulderY + 4} -26 ${shoulderY + 18} L 26 ${shoulderY + 18} Q 42 ${shoulderY + 4} 28 ${shoulderY - 12} Z"
                fill="${HOODIE_DARK}" stroke="${INK}" stroke-width="4"/>` : ''}
        <!-- Torso shape -->
        <path d="M -38 ${shoulderY + 2} Q 0 ${shoulderY - 8} 38 ${shoulderY + 2} L 42 ${hipY + 8} Q 0 ${hipY + 16} -42 ${hipY + 8} Z"
              fill="${HOODIE}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <!-- Graphic cel highlight & shade -->
        <path d="M -36 ${shoulderY + 5} L -18 ${shoulderY + 3} L -20 ${hipY + 8} L -39 ${hipY + 6} Z" fill="${HOODIE_LIGHT}" opacity="0.45"/>
        <path d="M 20 ${shoulderY + 3} L 36 ${shoulderY + 5} L 40 ${hipY + 6} L 22 ${hipY + 9} Z" fill="${HOODIE_DARK}" opacity="0.55"/>
        ${!hoodieBackwards ? `
          <!-- Front pocket & drawstrings -->
          <path d="M -24 ${hipY - 22} L 24 ${hipY - 22} L 30 ${hipY + 4} L -30 ${hipY + 4} Z" fill="${HOODIE_DARK}" opacity="0.4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M -10 ${shoulderY + 6} L -12 ${shoulderY + 36}" stroke="#FFFBF2" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 10 ${shoulderY + 6} L 12 ${shoulderY + 34}" stroke="#FFFBF2" stroke-width="3.2" stroke-linecap="round"/>
        ` : `
          <!-- BACKWARDS HOODIE GAG: huge hood dangling in front + white clothing tag sticking up at neck! -->
          <rect x="-5" y="${shoulderY - 14}" width="11" height="14" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5" transform="rotate(-8, 0, ${shoulderY})"/>
          <path d="M -29 ${shoulderY - 2} C -34 ${shoulderY + 42} 34 ${shoulderY + 42} 29 ${shoulderY - 2} Q 0 ${shoulderY + 12} -29 ${shoulderY - 2} Z"
                fill="${HOODIE_DARK}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M -18 ${shoulderY + 8} Q 0 ${shoulderY + 24} 18 ${shoulderY + 8}" fill="none" stroke="#1E2633" stroke-width="3" opacity="0.35" stroke-linecap="round"/>
        `}
      </g>`;

    const armLMarkup = `
      <g>
        <path d="M -34 ${shoulderY + 8} L ${lArm.x1.toFixed(1)} ${lArm.y1.toFixed(1)} L ${lArm.x2.toFixed(1)} ${lArm.y2.toFixed(1)}"
              fill="none" stroke="${HOODIE}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M -34 ${shoulderY + 8} L ${lArm.x1.toFixed(1)} ${lArm.y1.toFixed(1)} L ${lArm.x2.toFixed(1)} ${lArm.y2.toFixed(1)}"
              fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" opacity="0.16"/>
        <path d="M -34 ${shoulderY + 8} L ${lArm.x1.toFixed(1)} ${lArm.y1.toFixed(1)} L ${lArm.x2.toFixed(1)} ${lArm.y2.toFixed(1)}"
              fill="none" stroke="${HOODIE}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${lArm.x2.toFixed(1)}" cy="${lArm.y2.toFixed(1)}" r="10.5" fill="${SKIN}" stroke="${INK}" stroke-width="3.4"/>
        ${renderProp(cfg.propL, lArm.x2, lArm.y2 - 6, lArm.endAngle * 0.4, t, cfg)}
      </g>`;

    const armRMarkup = `
      <g>
        <path d="M 34 ${shoulderY + 8} L ${rArm.x1.toFixed(1)} ${rArm.y1.toFixed(1)} L ${rArm.x2.toFixed(1)} ${rArm.y2.toFixed(1)}"
              fill="none" stroke="${HOODIE}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${rArm.x2.toFixed(1)}" cy="${rArm.y2.toFixed(1)}" r="10.5" fill="${SKIN}" stroke="${INK}" stroke-width="3.4"/>
        ${renderProp(cfg.propR, rArm.x2, rArm.y2 - 6, rArm.endAngle * 0.4, t, cfg)}
      </g>`;

    const headMarkup = `
      <g transform="translate(0, ${headY}) rotate(${headTilt.toFixed(1)})">
        <!-- Neck -->
        <rect x="-10" y="38" width="20" height="22" rx="6" fill="${SKIN_SHADE}" stroke="${INK}" stroke-width="3.4"/>
        <!-- Head sphere -->
        <circle cx="0" cy="0" r="53" fill="${SKIN}" stroke="${INK}" stroke-width="4.4"/>
        <!-- Subtle cel shading on left/bottom rim -->
        <path d="M -46 -22 A 53 53 0 0 0 28 45 A 48 48 0 0 1 -46 -22 Z" fill="${SKIN_SHADE}" opacity="0.75"/>
        <circle cx="0" cy="0" r="53" fill="none" stroke="${INK}" stroke-width="4.4"/>
        <!-- Cheek blush if awkward or exhausted -->
        ${cfg.blush ? `<ellipse cx="-31" cy="12" rx="9" ry="5" fill="#F29B8F" opacity="0.55"/><ellipse cx="33" cy="12" rx="9" ry="5" fill="#F29B8F" opacity="0.55"/>` : ''}
        ${buildHair()}
        ${buildEyes()}
        ${buildBrows()}
        ${buildMouth()}
      </g>`;

    if (faceplant) {
      // Physically grounded faceplant: feet on floor at (x, y), waist at (0, -140) bent -88 deg onto table!
      return `
        <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})">
          <ellipse cx="0" cy="4" rx="56" ry="13" fill="rgba(22,32,44,0.22)"/>
          <!-- Standing legs on floor connected cleanly to hip at (0, -140) -->
          <path d="M -14 -140 L -18 -70 L -20 0" fill="none" stroke="${PANTS}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
          ${renderFoot(-20, 0, 0, true, true)}
          <path d="M 14 -140 L 14 -70 L 16 0" fill="none" stroke="${PANTS}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
          ${renderFoot(16, 0, 0, false, true)}
          <!-- Round hip joint bridging legs & bent torso seamlessly -->
          <circle cx="0" cy="-140" r="24" fill="${PANTS}" stroke="${INK}" stroke-width="3.8"/>
          <!-- Bent torso & head slumped flat leftward onto conference table -->
          <g transform="translate(0, -142) rotate(-88) translate(0, 112)">
            ${torsoMarkup}
            <path d="M -32 ${shoulderY + 14} L -66 ${shoulderY + 46}" stroke="${HOODIE}" stroke-width="14" stroke-linecap="round"/>
            <circle cx="-68" cy="${shoulderY + 49}" r="10" fill="${SKIN}" stroke="${INK}" stroke-width="3.4"/>
            <g transform="translate(0, ${headY}) rotate(22)">
              <circle cx="0" cy="0" r="53" fill="${SKIN}" stroke="${INK}" stroke-width="4.4"/>
              ${buildHair()}
              <path d="M -27 -8 L -9 -8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
              <path d="M 9 -8 L 27 -8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
              <path d="M -10 22 Q 0 18 10 22" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
            </g>
          </g>
        </g>`;
    }

    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})">
        ${!inBed ? `<ellipse cx="0" cy="4" rx="${shadowRx.toFixed(1)}" ry="${shadowRy.toFixed(1)}" fill="rgba(22,32,44,${shadowAlpha})"/>` : ''}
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

  // Animated Google Meet Video Tile characters (Boss in bathrobe + Coworkers)
  function renderMeetTileCharacter(who, t, speakingLevel, frameIndex) {
    if (who === 'boss') {
      const mH = 2 + speakingLevel * 13;
      const sip = Math.sin(t * 2.1) * 4;
      return `
        <g>
          <rect x="-80" y="-56" width="160" height="112" rx="10" fill="#DDE8EA"/>
          <!-- Bathrobe torso -->
          <path d="M -46 56 Q -42 14 0 14 Q 42 14 46 56 Z" fill="#356870" stroke="${INK}" stroke-width="3"/>
          <path d="M -18 16 L 0 54 L 18 16" fill="#F8F1E3" stroke="${INK}" stroke-width="2.6"/>
          <!-- Head -->
          <circle cx="0" cy="-14" r="28" fill="#FBEAD6" stroke="${INK}" stroke-width="3.2"/>
          <!-- Slick grey-dark hair + grumpy glasses + moustache -->
          <path d="M -27 -24 Q -10 -46 25 -30 Q 12 -32 -27 -24 Z" fill="#364152"/>
          <rect x="-22" y="-23" width="17" height="11" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <rect x="5" y="-23" width="17" height="11" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <line x1="-5" y1="-18" x2="5" y2="-18" stroke="${INK}" stroke-width="2.4"/>
          <circle cx="-13" cy="-17.5" r="2.6" fill="${INK}"/>
          <circle cx="13" cy="-17.5" r="2.6" fill="${INK}"/>
          <!-- Grumpy raised eyebrow -->
          <path d="M -23 -28 L -5 -26" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <path d="M 5 -26 L 23 -31" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
          <!-- Moustache -->
          <path d="M -15 -3 Q 0 -9 15 -3 Q 7 1 -15 -3 Z" fill="#364152"/>
          <!-- Mouth -->
          ${speakingLevel > 0.08
            ? `<ellipse cx="0" cy="4" rx="7" ry="${mH.toFixed(1)}" fill="#231F20"/>`
            : `<line x1="-7" y1="3" x2="7" y2="3" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`}
          <!-- Bathrobe tea mug -->
          <g transform="translate(36, ${(28 + sip).toFixed(1)})">
            <rect x="-10" y="-11" width="20" height="22" rx="3" fill="#FFFDF7" stroke="${INK}" stroke-width="2.6"/>
            <path d="M 10 -5 C 16 -5 16 5 10 5" fill="none" stroke="${INK}" stroke-width="2.5"/>
          </g>
        </g>`;
    }
    const bg = who === 'sara' ? '#E9D9D0' : '#D8E2DC';
    const shirt = who === 'sara' ? '#C05A46' : '#4C757D';
    const blink = ((t + (who === 'sara' ? 0.3 : 1.7)) % 3.2) > 3.05;
    return `
      <g>
        <rect x="-80" y="-56" width="160" height="112" rx="10" fill="${bg}"/>
        <path d="M -42 56 Q -38 18 0 18 Q 38 18 42 56 Z" fill="${shirt}" stroke="${INK}" stroke-width="3"/>
        ${who === 'sara' ? `<circle cx="0" cy="-12" r="32" fill="#2A2E3B"/>` : ''}
        <circle cx="0" cy="-10" r="25" fill="#FFFBF2" stroke="${INK}" stroke-width="3"/>
        ${who === 'reza' ? `<path d="M -24 -18 Q 0 -40 24 -18" fill="#232C3A"/>` : `<path d="M -25 -15 Q 0 -36 25 -15" fill="#2A2E3B"/>`}
        ${blink
          ? `<line x1="-17" y1="-12" x2="-5" y2="-12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><line x1="5" y1="-12" x2="17" y2="-12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
          : `<circle cx="-11" cy="-12" r="3.4" fill="${INK}"/><circle cx="11" cy="-12" r="3.4" fill="${INK}"/>`}
        <line x1="-19" y1="-20" x2="-4" y2="-20" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="4" y1="-20" x2="19" y2="-20" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="-8" y1="4" x2="8" y2="4" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`;
  }

  function renderStreetCat(x, y, t, panicJump) {
    const hiss = panicJump > 0.05;
    const bounce = -Math.sin(panicJump * Math.PI) * 58;
    const tailWag = Math.sin(t * 24) * 10;
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <ellipse cx="0" cy="4" rx="44" ry="10" fill="rgba(22,32,44,0.22)"/>
        <g transform="translate(0, ${bounce.toFixed(1)})">
          <!-- Spiky arched tail -->
          <path d="M 32 -26 Q 66 -74 52 -94 Q 44 -102 36 -88" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
          <!-- Arched body -->
          <path d="M -32 0 L -28 -36 Q 2 -82 32 -32 L 36 0 L 22 0 L 18 -24 Q 0 -34 -16 -24 L -18 0 Z"
                fill="#2B3340" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <!-- Tuxedo white belly patch -->
          <path d="M -18 -22 Q 0 -30 14 -22 L 10 -8 Q -2 -12 -14 -8 Z" fill="#FFFDF8"/>
          <!-- Cat head -->
          <g transform="translate(-32, -46)">
            <polygon points="-16,-12 -20,-32 -2,-18" fill="#2B3340" stroke="${INK}" stroke-width="3"/>
            <polygon points="16,-12 20,-32 2,-18" fill="#2B3340" stroke="${INK}" stroke-width="3"/>
            <circle cx="0" cy="0" r="19" fill="#2B3340" stroke="${INK}" stroke-width="3.5"/>
            <ellipse cx="-7" cy="-3" rx="4.5" ry="5" fill="#FACC15"/>
            <ellipse cx="7" cy="-3" rx="4.5" ry="5" fill="#FACC15"/>
            <ellipse cx="-7" cy="-3" rx="1.6" ry="4" fill="${INK}"/>
            <ellipse cx="7" cy="-3" rx="1.6" ry="4" fill="${INK}"/>
            <path d="M -6 8 Q 0 3 6 8" fill="#E76F64" stroke="${INK}" stroke-width="2"/>
            <path d="M -26 2 L -14 4 M -26 8 L -14 7 M 26 2 L 14 4 M 26 8 L 14 7" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round"/>
          </g>
          ${hiss ? `
            <g transform="translate(-52, -96)">
              <path d="M 0 0 L 34 -18 L 54 0 L 36 16 L 14 14 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
              <text x="27" y="5" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="16" fill="#E53E3E">میو!!</text>
            </g>` : ''}
        </g>
      </g>`;
  }

  function renderCricket(x, y, t) {
    const hopCycle = (t * 2.4) % 1;
    const hopY = -Math.abs(Math.sin(hopCycle * Math.PI)) * 24;
    const legAng = Math.sin(t * 28) * 10;
    const noteBob = Math.sin(t * 8) * 6;
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <ellipse cx="0" cy="3" rx="18" ry="4" fill="rgba(22,32,44,0.2)"/>
        <g transform="translate(0, ${hopY.toFixed(1)})">
          <path d="M -6 -6 L -18 -20 L -24 2" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${legAng.toFixed(1)})"/>
          <ellipse cx="0" cy="-7" rx="15" ry="7" fill="#5D8A58" stroke="${INK}" stroke-width="2.8"/>
          <circle cx="13" cy="-9" r="5" fill="#4A7246" stroke="${INK}" stroke-width="2.5"/>
          <path d="M 16 -13 Q 26 -26 30 -24" fill="none" stroke="${INK}" stroke-width="2"/>
          <path d="M 14 -14 Q 20 -29 24 -28" fill="none" stroke="${INK}" stroke-width="2"/>
        </g>
        <g transform="translate(28, -38)">
          <rect x="-56" y="-22" width="112" height="28" rx="9" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
          <text x="0" y="${(-3 + noteBob * 0.25).toFixed(1)}" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="16" fill="#2A5860">جیر جیر ♪</text>
        </g>
      </g>`;
  }

  global.RicksRig = { renderPouya, renderMeetTileCharacter, renderStreetCat, renderCricket };
})(window);
