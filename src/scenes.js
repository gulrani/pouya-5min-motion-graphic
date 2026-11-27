// Studio-Grade Scene Directors, Layered Editorial Props, Lighting Cohesion,
// Tactile Paper Grain Overlay, Camera Choreography & Kinetic Persian Captions

(function (global) {
  const M = global.RicksMath;

  const INK = '#222A38';
  const INK_SOFT = '#3B4659';
  const TEAL = '#4D747E';
  const TEAL_DARK = '#36555D';
  const CREAM = '#FFFDF7';
  const GOLD = '#F0B43C';
  const CORAL = '#E66B36';
  const WOOD = '#CCA070';
  const WOOD_LIGHT = '#DFB98D';
  const WOOD_DARK = '#AE8152';

  const clamp = M.clamp;
  const lerp = M.lerp;
  const easeOutCubic = M.easeOutCubic;
  const easeInOut = M.easeInOut;
  const easeOutBack = M.easeOutBack;

  // Shared SVG Defs: fast matte editorial paper grain pattern + per-scene lighting gradients
  const STAGE_DEFS = `
    <defs>
      <!-- Tactile Matte Paper Tooth Pattern (harmonizes crisp SVGs with painted paper backgrounds) -->
      <pattern id="paperGrain" width="90" height="90" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="18" r="0.9" fill="#222A38" opacity="0.045"/>
        <circle cx="38" cy="9" r="0.8" fill="#FFFDF7" opacity="0.06"/>
        <circle cx="66" cy="24" r="1.0" fill="#222A38" opacity="0.04"/>
        <circle cx="24" cy="48" r="0.9" fill="#222A38" opacity="0.035"/>
        <circle cx="54" cy="44" r="0.8" fill="#FFFDF7" opacity="0.055"/>
        <circle cx="81" cy="56" r="1.0" fill="#222A38" opacity="0.045"/>
        <circle cx="14" cy="76" r="0.8" fill="#FFFDF7" opacity="0.05"/>
        <circle cx="46" cy="72" r="1.1" fill="#222A38" opacity="0.038"/>
        <circle cx="74" cy="84" r="0.9" fill="#222A38" opacity="0.04"/>
        <path d="M 8 34 L 15 36 M 58 14 L 64 12 M 30 82 L 38 80 M 70 42 L 77 45" stroke="#222A38" stroke-width="0.6" opacity="0.032"/>
      </pattern>

      <!-- Warm Bedroom Morning Sunbeam Gradient -->
      <linearGradient id="morningSunGrad" x1="0%" y1="0%" x2="88%" y2="85%">
        <stop offset="0%" stop-color="#FFE9A8" stop-opacity="0.34"/>
        <stop offset="55%" stop-color="#FFF2C2" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#FFF8E2" stop-opacity="0"/>
      </linearGradient>

      <!-- Conference Monitor Ambient Cyan Glow -->
      <radialGradient id="monitorGlowGrad" cx="50%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#7DD3FC" stop-opacity="0.22"/>
        <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.08"/>
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
      </radialGradient>

      <!-- Hallway Diagonal Sunlight Bars -->
      <linearGradient id="hallSunGrad" x1="0%" y1="15%" x2="100%" y2="75%">
        <stop offset="0%" stop-color="#FFF3CE" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#FFF8E5" stop-opacity="0"/>
      </linearGradient>

      <!-- Slow-Mo Focus Vignette -->
      <radialGradient id="slowmoVig" cx="50%" cy="50%" r="65%">
        <stop offset="45%" stop-color="#142233" stop-opacity="0"/>
        <stop offset="100%" stop-color="#142233" stop-opacity="0.42"/>
      </radialGradient>

      <!-- Subtle Global Filmic Vignette -->
      <radialGradient id="stageVignette" cx="50%" cy="50%" r="72%">
        <stop offset="68%" stop-color="#16202C" stop-opacity="0"/>
        <stop offset="100%" stop-color="#16202C" stop-opacity="0.22"/>
      </radialGradient>
    </defs>`;

  // Helper: illuminated morning dust motes floating inside sunbeam
  function renderDustMotes(t) {
    let out = '';
    for (let i = 0; i < 16; i++) {
      const bx = 300 + ((i * 119 + t * 14) % 980);
      const by = 210 + ((i * 83 + Math.sin(t * 0.85 + i * 1.4) * 32) % 480);
      const op = (0.22 + 0.28 * Math.sin(t * 1.9 + i)).toFixed(2);
      const r = 2 + (i % 3) * 1.1;
      out += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r.toFixed(1)}" fill="#FFF8DC" opacity="${op}"/>`;
    }
    return out;
  }

  // =========================================================================
  // SCENE 1: BEDROOM (0.00s - 18.80s)
  // =========================================================================
  function renderBedroomScene(t, frameIdx, audioData) {
    const pouyaTalk = audioData.pouyaMouth[frameIdx] || 0;
    const bossTalk = audioData.bossMouth[frameIdx] || 0;

    // Fluid camera choreography with subtle organic drift on holds
    let camZoom = 1.0, camX = 960, camY = 540, shakeX = 0, shakeY = 0;
    if (t < 0.55) {
      camZoom = lerp(1.0, 1.03, t / 0.55);
      camX = 960; camY = 540;
    } else if (t < 4.55) {
      const k = easeOutCubic((t - 0.55) / 0.55);
      camZoom = lerp(1.03, 1.54, k) + Math.sin(t * 0.8) * 0.006;
      camX = lerp(960, 1175, k);
      camY = lerp(540, 612, k);
      if (t >= 1.80 && t < 2.15) {
        // Quick shock jolt when seeing 09:28!
        const dt = t - 1.80;
        shakeX = Math.sin(dt * 95) * 6 * Math.exp(-dt * 10);
        shakeY = Math.cos(dt * 85) * 5 * Math.exp(-dt * 10);
      }
    } else if (t < 8.40) {
      const k = easeOutCubic((t - 4.55) / 0.38);
      camZoom = lerp(1.54, 1.72, k) + Math.sin(t * 0.9) * 0.006;
      camX = lerp(1175, 1135, k);
      camY = lerp(612, 600, k);
    } else if (t < 12.50) {
      const k = easeOutCubic((t - 8.40) / 0.25);
      camZoom = lerp(1.72, 2.06, k);
      camX = lerp(1135, 1122, k);
      camY = lerp(600, 582, k);
      if (t >= 8.55 && t < 11.98) {
        shakeX = Math.sin(t * 95) * (2.5 + bossTalk * 10.5);
        shakeY = Math.cos(t * 82) * (1.8 + bossTalk * 7.5);
      }
      if (t >= 11.98) {
        const dt = t - 11.98;
        camZoom = 2.18 + Math.exp(-dt * 10) * 0.06;
        shakeX = Math.sin(dt * 115) * 6 * Math.exp(-dt * 7);
      }
    } else {
      // Tactical wide shot with subtle follow-tracking as Pouya dashes right
      const k = easeOutCubic((t - 12.50) / 0.38);
      camZoom = lerp(2.18, 1.03, k);
      camX = lerp(1122, 960 + clamp((t - 16.5) * 28, 0, 50), k);
      camY = lerp(582, 540, k);
    }

    const bedX = 1120, bedY = 835;
    const standX = 1525, standY = 825;

    const phoneInHand = t >= 4.55 && t < 12.55;
    const phoneBuzz = t < 4.55 ? Math.sin(t * 72) * 3.8 : 0;
    const alarmBuzz = t < 2.2 ? Math.sin(t * 60) * 3.2 : 0;
    const alarmTime = t < 14.2 ? '09:28' : '09:29';

    // Dynamic billowing blanket launch at 12.55s
    let blanketX = 0, blanketY = 0, blanketRot = 0, blanketOp = 1, blanketScaleY = 1;
    if (t >= 12.55) {
      const kt = clamp((t - 12.55) / 0.78, 0, 1);
      blanketX = -kt * 360;
      blanketY = -Math.sin(kt * Math.PI) * 290 + kt * 110;
      blanketRot = -kt * 68;
      blanketScaleY = 1 + Math.sin(kt * Math.PI) * 0.25;
      blanketOp = clamp(1 - (t - 12.98) * 1.45, 0, 1);
    }

    // Pouya character state inside Bedroom
    let pCfg = {
      t, x: 1120, y: 842, scale: 1.05, inBed: true,
      hipY: -95, shoulderY: -175, headY: -235,
      messyHair: true, lookX: 4, lookY: 0,
      rimColor: '#FFE8A3', rimOpacity: 0.7,
    };

    if (t < 0.75) {
      pCfg.headY = lerp(-165, -210, easeOutCubic(t / 0.75));
      pCfg.eyeMode = 'sleepy'; pCfg.browMode = 'normal';
    } else if (t < 1.80) {
      pCfg.headY = lerp(-210, -238, easeOutCubic((t - 0.75) / 0.45));
      pCfg.eyeMode = 'sleepy'; pCfg.browMode = 'worried';
      pCfg.lookX = 8; pCfg.lookY = 2;
      pCfg.armLAng = -36; pCfg.armLElbow = -68;
      pCfg.armRAng = 42; pCfg.armRElbow = 58;
    } else if (t < 4.55) {
      const shockPop = M.springOut(t - 1.80, 18, 7.5);
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'shock_drop';
      pCfg.lookX = 8; pCfg.sweatBurst = t > 2.15;
      pCfg.armLAng = lerp(-36, -98, clamp(shockPop, 0, 1.1)); pCfg.armLElbow = -32;
      pCfg.armRAng = lerp(42, 98, clamp(shockPop, 0, 1.1)); pCfg.armRElbow = 32;
      pCfg.headTilt = Math.sin(t * 24) * 3;
      const sq = M.preserveVolumeSquash(1 + (1 - clamp((t - 1.80) / 0.25, 0, 1)) * 0.14);
      pCfg.squashX = sq.sx; pCfg.squashY = sq.sy;
    } else if (t < 8.40) {
      // Fake chill lie on phone
      const k = easeOutBack(clamp((t - 4.55) / 0.35, 0, 1));
      pCfg.eyeMode = 'smug'; pCfg.browMode = 'smug';
      pCfg.mouthMode = 'smug_grin'; pCfg.mouthOpen = pouyaTalk;
      pCfg.headTilt = -7 + Math.sin(t * 2.8) * 2.2;
      pCfg.armRAng = lerp(98, 76, k); pCfg.armRElbow = lerp(32, 122, k);
      pCfg.propR = 'phone'; pCfg.phoneScreenColor = '#5BE3B6';
      pCfg.armLAng = -58 + Math.sin(t * 7.5) * 14;
      pCfg.armLElbow = -48;
    } else if (t < 11.98) {
      // Boss yelling through phone! Nervous sweat & jolt
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'awkward_wavy'; pCfg.lookX = 6;
      pCfg.armRAng = 86; pCfg.armRElbow = 92;
      pCfg.propR = 'phone'; pCfg.phoneVibrate = true; pCfg.phoneScreenColor = '#FF5A36';
      pCfg.armLAng = -48; pCfg.armLElbow = -82;
      pCfg.sweatBurst = bossTalk > 0.08;
      pCfg.headTilt = Math.sin(t * 36) * (1.8 + bossTalk * 2.4);
    } else if (t < 12.50) {
      // 0.5s EYE-POP COMEDY HOLD with squash/stretch pop!
      const dt = t - 11.98;
      const sq = M.preserveVolumeSquash(1.10 + Math.exp(-dt * 12) * 0.12);
      pCfg.eyeMode = 'bulge'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'shock_drop'; pCfg.sweatBurst = true;
      pCfg.propR = 'phone'; pCfg.phoneScreenColor = '#FF5A36';
      pCfg.armRAng = 102; pCfg.armRElbow = 55;
      pCfg.armLAng = -106; pCfg.armLElbow = -42;
      pCfg.squashX = sq.sx; pCfg.squashY = sq.sy;
    } else {
      // Beat 3: Tactical NASA Chaos (12.50..18.80)
      pCfg.inBed = false;
      pCfg.y = 880;
      pCfg.hipY = -112; pCfg.shoulderY = -188; pCfg.headY = -250;
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'furrowed';
      pCfg.sweatBurst = true;

      if (t < 13.7) {
        // Anticipation crouch (0.12s) -> Rocket arc out of bed -> Squash landing!
        const k = clamp((t - 12.55) / 0.90, 0, 1);
        pCfg.x = lerp(1100, 740, easeOutCubic(k));
        pCfg.jumpY = -Math.sin(k * Math.PI) * 225;
        pCfg.leanDeg = lerp(-24, -12, k);
        const sy = k > 0.86 ? lerp(1.0, 0.78, Math.sin(((k - 0.86) / 0.14) * Math.PI)) : (k < 0.25 ? 1.14 : 1.06);
        const sq = M.preserveVolumeSquash(sy);
        pCfg.squashX = sq.sx; pCfg.squashY = sq.sy;
        pCfg.armLAng = -118; pCfg.armRAng = 118;
        pCfg.legLAng = -34; pCfg.legRAng = 36;
      } else if (t < 15.2) {
        // Hopping sideways pulling pants up!
        const kt = t - 13.7;
        const hopSin = Math.abs(Math.sin(kt * 9.5));
        pCfg.x = lerp(740, 960, easeInOut(kt / 1.5));
        pCfg.jumpY = -hopSin * 62;
        const sq = M.preserveVolumeSquash(0.92 + hopSin * 0.16);
        pCfg.squashX = sq.sx; pCfg.squashY = sq.sy;
        pCfg.leanDeg = Math.sin(kt * 9.5) * 14;
        pCfg.legLAng = 20; pCfg.legLKnee = 48;
        pCfg.legRAng = -14; pCfg.legRKnee = 36;
        pCfg.armLAng = -36; pCfg.armLElbow = -76;
        pCfg.armRAng = 36; pCfg.armRElbow = 76;
        pCfg.mouthMode = 'awkward_wavy';
      } else if (t < 16.8) {
        // Hoodie goes on BACKWARDS + ONE SOCK ONLY!
        const kt = t - 15.2;
        pCfg.x = lerp(960, 1260, easeInOut(kt / 1.6));
        pCfg.hoodieBackwards = true;
        pCfg.oneSock = true;
        const hopSin = Math.abs(Math.sin(kt * 12));
        pCfg.jumpY = -hopSin * 30;
        const sq = M.preserveVolumeSquash(0.94 + hopSin * 0.12);
        pCfg.squashX = sq.sx; pCfg.squashY = sq.sy;
        pCfg.armLAng = -95 + Math.sin(kt * 16) * 26;
        pCfg.armRAng = 95 - Math.sin(kt * 16) * 26;
        pCfg.legLAng = Math.sin(kt * 15) * 32;
        pCfg.legRAng = -Math.sin(kt * 15) * 32;
        pCfg.mouthMode = 'panting';
      } else {
        // Grab coffee mug & laptop and rocket off frame right!
        const kt = t - 16.8;
        pCfg.x = lerp(1260, 2140, Math.pow(kt / 1.85, 1.38));
        pCfg.hoodieBackwards = true;
        pCfg.oneSock = true;
        pCfg.leanDeg = 27;
        pCfg.tornadoRun = kt > 0.30;
        pCfg.propL = 'mug'; pCfg.mugSpill = true;
        pCfg.propR = 'laptop';
        pCfg.armLAng = -62; pCfg.armLElbow = -44;
        pCfg.armRAng = 44; pCfg.armRElbow = 64;
        pCfg.mouthMode = 'shock_drop';
      }
    }

    // -----------------------------------------------------------------------
    // LAYERED BEDROOM ENVIRONMENTAL PROPS (Eliminating empty cream void!)
    // -----------------------------------------------------------------------
    const bedroomDecorSvg = `
      <!-- Woven Geometric Area Rug grounding bed & floor plane -->
      <g transform="translate(1110, 882)">
        <polygon points="-410,-32 410,-32 480,68 -480,68" fill="#EFE4CE" stroke="#CBB79A" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="-375,-20 375,-20 432,54 -432,54" fill="none" stroke="${TEAL}" stroke-width="4" opacity="0.45"/>
        <line x1="-355" y1="16" x2="355" y2="16" stroke="${CORAL}" stroke-width="3" stroke-dasharray="28 18" opacity="0.45"/>
        <!-- Rug fringe tassels on left & right -->
        <path d="M -422 -24 L -436 -24 M -440 4 L -456 4 M -464 38 L -482 38 M 422 -24 L 436 -24 M 440 4 L 456 4 M 464 38 L 482 38"
              stroke="#CBB79A" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Floating Oak Wall Shelf + Succulent + Leaning Hardcover Books (Left-Mid Wall) -->
      <g transform="translate(825, 425)">
        <rect x="-112" y="10" width="224" height="10" rx="3" fill="rgba(34,42,56,0.10)"/>
        <rect x="-110" y="0" width="220" height="14" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="3.2"/>
        <rect x="-106" y="2" width="212" height="4" fill="${WOOD_LIGHT}" opacity="0.7"/>
        <!-- Leaning books -->
        <rect x="-88" y="-58" width="18" height="58" rx="3" fill="${TEAL}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-68" y="-50" width="16" height="50" rx="3" fill="${CORAL}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="-46" y="-54" width="16" height="54" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.6" transform="rotate(-10, -38, 0)"/>
        <!-- Small terracotta potted succulent -->
        <g transform="translate(56, 0)">
          <path d="M -18 -26 L 18 -26 L 14 0 L -14 0 Z" fill="#C97352" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="-20" y="-32" width="40" height="8" rx="3" fill="#D98462" stroke="${INK}" stroke-width="2.4"/>
          <path d="M 0 -32 C -14 -56 -24 -44 -8 -32 C -12 -64 12 -64 8 -32 C 24 -44 14 -56 0 -32 Z"
                fill="#739573" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        </g>
      </g>

      <!-- Framed Mid-Century Mountain & Sun Art Print above Bed -->
      <g transform="translate(1120, 392)">
        <rect x="-102" y="-82" width="212" height="162" rx="6" fill="rgba(34,42,56,0.09)"/>
        <rect x="-106" y="-86" width="212" height="162" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="3.4"/>
        <rect x="-92" y="-72" width="184" height="134" rx="3" fill="#FAF4E4" stroke="${INK}" stroke-width="2"/>
        <!-- Minimalist editorial landscape inside frame -->
        <circle cx="42" cy="-32" r="22" fill="#E9B85B" opacity="0.85"/>
        <path d="M -90 60 L -30 -18 L 28 60 Z" fill="${TEAL}" opacity="0.72"/>
        <path d="M -10 60 L 42 4 L 90 60 Z" fill="#D4744A" opacity="0.78"/>
        <rect x="-92" y="-72" width="184" height="134" rx="3" fill="none" stroke="${INK}" stroke-width="2"/>
      </g>

      <!-- Tall Potted Fiddle-Leaf Fig in Back-Left Corner bridging window to bed -->
      <g transform="translate(658, 822)">
        <ellipse cx="0" cy="14" rx="52" ry="12" fill="rgba(22,32,44,0.18)"/>
        <!-- Terracotta planter -->
        <path d="M -36 -66 L 36 -66 L 28 10 Q 0 16 -28 10 Z" fill="#CC7756" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="-41" y="-78" width="82" height="15" rx="5" fill="#DC8967" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 14 -63 L 32 -63 L 26 8 L 12 10 Z" fill="#A6583A" opacity="0.35"/>
        <!-- Organic stems & broad leaves -->
        <path d="M 0 -78 Q -6 -150 4 -225 M -2 -125 Q -32 -152 -46 -172 M 2 -145 Q 34 -172 48 -195"
              fill="none" stroke="#5E493A" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="-44" cy="-178" rx="30" ry="17" fill="#779678" stroke="${INK}" stroke-width="3" transform="rotate(-28, -44, -178)"/>
        <ellipse cx="48" cy="-200" rx="32" ry="18" fill="#68886A" stroke="${INK}" stroke-width="3" transform="rotate(24, 48, -200)"/>
        <ellipse cx="-18" cy="-218" rx="28" ry="17" fill="#82A382" stroke="${INK}" stroke-width="3" transform="rotate(-14, -18, -218)"/>
        <ellipse cx="14" cy="-242" rx="30" ry="18" fill="#779678" stroke="${INK}" stroke-width="3" transform="rotate(14, 14, -242)"/>
      </g>

      <!-- Mid-Century Floor Lamp on Far Right balancing potted plant on left -->
      <g transform="translate(1692, 855)">
        <ellipse cx="0" cy="14" rx="34" ry="8" fill="rgba(22,32,44,0.16)"/>
        <ellipse cx="0" cy="10" rx="28" ry="6" fill="#3B4659" stroke="${INK}" stroke-width="2.8"/>
        <line x1="0" y1="8" x2="0" y2="-238" stroke="#3B4659" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M -42 -215 L -28 -278 L 28 -278 L 42 -215 Z" fill="#FAF0D7" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <line x1="-36" y1="-224" x2="36" y2="-224" stroke="${GOLD}" stroke-width="2.6" opacity="0.72"/>
      </g>

      <!-- Stray Slipper on Floor (lived-in comedy detail!) -->
      <g transform="translate(775, 922)">
        <ellipse cx="0" cy="5" rx="26" ry="7" fill="rgba(22,32,44,0.16)"/>
        <path d="M -22 0 Q -20 -12 8 -10 Q 26 -8 24 2 Q 12 8 -18 6 Z" fill="#5D7D85" stroke="${INK}" stroke-width="2.8"/>
        <path d="M -12 -6 Q 0 -2 10 -6" fill="none" stroke="${CREAM}" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    `;

    // -----------------------------------------------------------------------
    // UPGRADED SLATTED OAK BED, PLUMP PILLOWS & BILLOWING QUILTED DUVET
    // -----------------------------------------------------------------------
    const bedSvg = `
      <!-- Layered Soft Floor Contact Shadows -->
      <ellipse cx="${bedX}" cy="${bedY + 42}" rx="315" ry="28" fill="rgba(22,32,44,0.14)"/>
      <ellipse cx="${bedX}" cy="${bedY + 38}" rx="275" ry="18" fill="rgba(22,32,44,0.20)"/>
      <ellipse cx="${standX}" cy="${standY + 52}" rx="102" ry="18" fill="rgba(22,32,44,0.18)"/>

      <!-- Mid-Century Slatted Oak Headboard & Bed Frame -->
      <g transform="translate(${bedX}, ${bedY})">
        <!-- Tapered Wooden Bed Feet -->
        <path d="M -248 26 L -256 48 L -236 48 L -230 26 Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 248 26 L 256 48 L 236 48 L 230 26 Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3.4"/>
        <!-- Main Headboard -->
        <rect x="-258" y="-176" width="516" height="182" rx="18" fill="${WOOD}" stroke="${INK}" stroke-width="4.2"/>
        <!-- Top rim highlight -->
        <path d="M -242 -170 L 242 -170" stroke="#EFD1AC" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        <!-- Recessed Headboard Panel with Subtle Wood Grain Slats -->
        <rect x="-236" y="-154" width="472" height="140" rx="10" fill="${WOOD_LIGHT}" stroke="${INK}" stroke-width="3"/>
        <line x1="-140" y1="-152" x2="-140" y2="-16" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.35"/>
        <line x1="-45" y1="-152" x2="-45" y2="-16" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.35"/>
        <line x1="45" y1="-152" x2="45" y2="-16" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.35"/>
        <line x1="140" y1="-152" x2="140" y2="-16" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.35"/>
        <!-- Plump Stitched Pillows -->
        <g>
          <path d="M -204 -116 Q -104 -134 -6 -116 Q -2 -76 -12 -48 Q -104 -42 -198 -48 Q -208 -76 -204 -116 Z"
                fill="${CREAM}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M -192 -56 Q -104 -48 -18 -56" fill="none" stroke="#DFD5C3" stroke-width="5" stroke-linecap="round"/>
          <path d="M 6 -116 Q 104 -134 204 -116 Q 208 -76 198 -48 Q 104 -42 12 -48 Q 2 -76 6 -116 Z"
                fill="${CREAM}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M 18 -56 Q 104 -48 192 -56" fill="none" stroke="#DFD5C3" stroke-width="5" stroke-linecap="round"/>
        </g>
        <!-- Layered Mattress & Solid Oak Rail -->
        <rect x="-272" y="-44" width="544" height="66" rx="14" fill="#F2EAD9" stroke="${INK}" stroke-width="4"/>
        <path d="M -266 -12 L 266 -12" stroke="#DFD5C3" stroke-width="3" stroke-dasharray="14 10"/>
        <rect x="-280" y="6" width="560" height="28" rx="8" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="4"/>
        <line x1="-270" y1="12" x2="270" y2="12" stroke="${WOOD_LIGHT}" stroke-width="2.6" opacity="0.5"/>
      </g>`;

    const duvetSvg = `
      <g transform="translate(${(bedX + blanketX).toFixed(1)}, ${(bedY + blanketY).toFixed(1)}) rotate(${blanketRot.toFixed(1)}) scale(1, ${blanketScaleY.toFixed(3)})" opacity="${blanketOp.toFixed(2)}">
        <!-- Cozy Quilted Teal Duvet with Organic Drape & Folded Cream Sheet -->
        <path d="M -276 -86 Q 0 -106 276 -86 L 282 18 Q 140 30 0 24 Q -140 30 -282 18 Z"
              fill="${TEAL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Shaded lower drape on duvet -->
        <path d="M -280 -8 Q 0 6 280 -8 L 282 18 Q 0 30 -282 18 Z" fill="${TEAL_DARK}" opacity="0.45"/>
        <!-- Folded cream top bedsheet -->
        <path d="M -276 -86 Q 0 -104 276 -86 L 278 -54 Q 0 -70 -278 -54 Z"
              fill="${CREAM}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Soft quilt stitch wrinkles -->
        <path d="M -200 -30 Q -95 -16 15 -34 M 65 -26 Q 155 -38 232 -22 M -150 2 Q -35 12 85 -2"
              fill="none" stroke="${TEAL_DARK}" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
      </g>`;

    // -----------------------------------------------------------------------
    // MID-CENTURY NIGHTSTAND + BEDSIDE LAMP + DIGITAL ALARM + INCOMING CALL
    // -----------------------------------------------------------------------
    const nightstandSvg = `
      <g transform="translate(${standX}, ${standY})">
        <!-- Tapered Legs -->
        <path d="M -58 42 L -64 62 L -50 62 L -46 42 Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3.2"/>
        <path d="M 58 42 L 64 62 L 50 62 L 46 42 Z" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="3.2"/>
        <!-- Cabinet Body -->
        <rect x="-76" y="-66" width="152" height="112" rx="10" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>
        <rect x="-74" y="-64" width="148" height="10" rx="4" fill="${WOOD_LIGHT}" opacity="0.65"/>
        <!-- Two Drawers with Brass Knobs -->
        <rect x="-60" y="-48" width="120" height="36" rx="5" fill="${WOOD_LIGHT}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="0" cy="-30" r="5.5" fill="${GOLD}" stroke="${INK}" stroke-width="2.2"/>
        <rect x="-60" y="-2" width="120" height="36" rx="5" fill="${WOOD_LIGHT}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="0" cy="16" r="5.5" fill="${GOLD}" stroke="${INK}" stroke-width="2.2"/>

        <!-- Chunky Retro Digital Alarm Clock -->
        <g transform="translate(${(-26 + alarmBuzz).toFixed(1)}, -92)">
          <!-- Snooze button on top -->
          <rect x="-14" y="-31" width="28" height="8" rx="3" fill="${CORAL}" stroke="${INK}" stroke-width="2.6"/>
          <rect x="-42" y="-25" width="84" height="50" rx="11" fill="#2A3444" stroke="${INK}" stroke-width="3.6"/>
          <rect x="-34" y="-17" width="68" height="34" rx="6" fill="#111722" stroke="#0F172A" stroke-width="1.6"/>
          <text x="0" y="7" text-anchor="middle" font-family="monospace" font-weight="900" font-size="22"
                fill="${(t < 2.5 && Math.floor(t * 6) % 2 === 0) ? '#FF5233' : '#FF866A'}">${alarmTime}</text>
          ${t < 2.2 ? `
            <path d="M -50 -14 Q -60 -28 -46 -38" fill="none" stroke="#FF5A36" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M -58 -6 Q -67 -20 -55 -30" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M 50 -14 Q 60 -28 46 -38" fill="none" stroke="#FF5A36" stroke-width="3.4" stroke-linecap="round"/>
            <path d="M 58 -6 Q 67 -20 55 -30" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"/>` : ''}
        </g>

        <!-- Vibrating Phone + Sleek Editorial Incoming Call Card -->
        ${!phoneInHand && t < 12.5 ? `
          <g transform="translate(${(34 + phoneBuzz).toFixed(1)}, -72) rotate(-12)">
            <rect x="-18" y="-8" width="38" height="20" rx="5" fill="#1E293B" stroke="${INK}" stroke-width="3.2"/>
            <rect x="-13" y="-5" width="28" height="14" rx="2.5" fill="#34D399"/>
          </g>
          <g transform="translate(22, -162)">
            <!-- Soft card drop shadow -->
            <rect x="-82" y="-32" width="168" height="58" rx="15" fill="rgba(22,32,44,0.22)" transform="translate(4, 6)"/>
            <rect x="-82" y="-32" width="168" height="58" rx="15" fill="#1D2634" stroke="${INK}" stroke-width="3.4"/>
            <!-- Animated green call ring pulse -->
            <circle cx="-50" cy="-3" r="${(14 + Math.sin(t * 14) * 3).toFixed(1)}" fill="#22C55E" opacity="0.28"/>
            <circle cx="-50" cy="-3" r="13.5" fill="#22C55E"/>
            <!-- Custom vector phone handset icon -->
            <path d="M -54 -8 C -56 -5 -54 2 -47 4 L -45 2 L -47 -1 L -49 0 C -51 -1 -52 -3 -51 -5 L -50 -6 Z"
                  fill="#FFFFFF"/>
            <text x="16" y="-8" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="16" fill="#FFFFFF">تماس ورودی</text>
            <text x="16" y="13" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="14" fill="#FCD34D">آقای کریمی (رئیس)</text>
          </g>` : ''}
      </g>`;

    // -----------------------------------------------------------------------
    // BEAT OVERLAYS: FAKE TRAFFIC THOUGHT CLOUD & BOSS YELL SOUNDWAVES
    // -----------------------------------------------------------------------
    let beatOverlay = '';
    if (t >= 4.9 && t < 8.3) {
      const pop = easeOutBack(clamp((t - 4.9) / 0.25, 0, 1));
      const honkPulse = Math.sin(t * 16) > 0 ? 1 : 0.3;
      beatOverlay += `
        <!-- Placed cleanly in open wall space to the right of framed picture -->
        <g transform="translate(1395, 428) scale(${(pop * 0.96).toFixed(3)})">
          <circle cx="-118" cy="102" r="8.5" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>
          <circle cx="-90" cy="70" r="14" fill="${CREAM}" stroke="${INK}" stroke-width="3.2"/>
          <!-- Fluffy sculpted comic thought cloud -->
          <path d="M -92 38 C -124 36 -130 -6 -98 -18 C -104 -54 -52 -72 -18 -54 C 10 -78 68 -72 80 -38 C 122 -38 134 6 102 32 C 110 56 64 62 34 50 C 8 64 -48 64 -68 48 C -80 54 -94 48 -92 38 Z"
                fill="${CREAM}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
          <text x="2" y="-12" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="19" fill="${INK}">ترافیک سنگین!</text>
          <!-- 3 Cute Bespoke Vector Cars Bumper-to-Bumper -->
          ${[
            { cx: -60, col: CORAL },
            { cx: -2, col: GOLD },
            { cx: 56, col: TEAL },
          ].map(car => `
            <g transform="translate(${car.cx}, 22)">
              <path d="M -18 4 L -14 -7 Q -12 -11 -6 -11 L 8 -11 Q 13 -11 16 -4 L 22 -2 Q 24 0 24 6 L -22 6 Q -22 4 -18 4 Z"
                    fill="${car.col}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
              <rect x="-10" y="-8" width="16" height="6" rx="2" fill="#E0F2FE"/>
              <circle cx="-12" cy="8" r="5" fill="${INK}"/><circle cx="-12" cy="8" r="2" fill="#CBD5E1"/>
              <circle cx="12" cy="8" r="5" fill="${INK}"/><circle cx="12" cy="8" r="2" fill="#CBD5E1"/>
            </g>`).join('')}
          <!-- Tiny honk sparks -->
          <path d="M 82 6 L 92 2 M 84 14 L 94 14" stroke="#E04F45" stroke-width="2.6" stroke-linecap="round" opacity="${honkPulse}"/>
        </g>`;
    }

    if (t >= 8.55 && t < 12.1) {
      const spk = 0.78 + bossTalk * 1.15;
      beatOverlay += `
        <g transform="translate(1224, 524) scale(${spk.toFixed(2)})">
          <path d="M 0 -22 L 30 -44 L 18 -8 L 52 -12 L 20 12 L 38 40 L 0 18"
                fill="none" stroke="#FF5436" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M 18 -14 Q 40 0 18 14 M 34 -26 Q 62 0 34 26"
                fill="none" stroke="${GOLD}" stroke-width="3.8" stroke-linecap="round"/>
        </g>`;
    }

    // Golden diagonal morning sunbeam washing across room, bed & Pouya!
    const sunbeamSvg = `
      <polygon points="325,135 550,245 1590,895 790,940 315,595" fill="url(#morningSunGrad)" style="mix-blend-mode:screen;"/>
      ${renderDustMotes(t)}
    `;

    // -----------------------------------------------------------------------
    // NASA TACTICAL MISSION HUD OVERLAY (12.50..18.80s)
    // -----------------------------------------------------------------------
    let hudOverlay = '';
    if (t >= 12.50) {
      const fade = clamp((t - 12.50) / 0.25, 0, 1);
      const c1 = t >= 14.4 ? '✓ تکمیل' : 'در حال اجرا...';
      const c2 = t >= 15.6 ? 'برعکس!' : '...';
      const c3 = t >= 16.3 ? 'فقط یکیش!' : '...';
      hudOverlay = `
        <g opacity="${(fade * 0.94).toFixed(2)}">
          <!-- Crisp Tactical Corner Reticle Brackets (Cleaner than full dashed box) -->
          <path d="M 38 110 L 38 38 L 110 38 M 1810 38 L 1882 38 L 1882 110 M 38 970 L 38 1042 L 110 1042 M 1810 1042 L 1882 1042 L 1882 970"
                fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
          <!-- Top-Left Mission Control Card -->
          <g transform="translate(64, 60)">
            <rect x="0" y="0" width="388" height="168" rx="16" fill="rgba(18, 25, 36, 0.92)" stroke="#F97316" stroke-width="3.6"/>
            <rect x="0" y="0" width="388" height="52" rx="14" fill="rgba(239, 68, 68, 0.16)"/>
            <circle cx="32" cy="27" r="8.5" fill="${Math.floor(t * 5) % 2 === 0 ? '#FF5A36' : '#7F1D1D'}"/>
            <text x="208" y="35" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="23" fill="#FFD23F">عملیات نجات شغلی</text>
            <line x1="20" y1="54" x2="368" y2="54" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
            <text x="194" y="88" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="20" fill="${t >= 14.4 ? '#4ADE80' : '#E2E8F0'}">شلوار: ${c1}</text>
            <text x="194" y="120" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="20" fill="${t >= 15.6 ? '#FB923C' : '#E2E8F0'}">هودی: ${c2}</text>
            <text x="194" y="152" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="20" fill="${t >= 16.3 ? '#F87171' : '#E2E8F0'}">کفش: ${c3}</text>
          </g>
        </g>`;
    }

    const stageSvg = `
      ${bedroomDecorSvg}
      ${bedSvg}
      ${nightstandSvg}
      ${RicksRig.renderPouya(pCfg)}
      ${duvetSvg}
      ${beatOverlay}
      ${sunbeamSvg}
    `;

    return { bgId: 'bedroom', bgX: 0, bgW: 1920, stageSvg, hudOverlay, camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // SCENE 2: CITY STREET SPRINT & OBSTACLES (18.80s - 30.80s)
  // =========================================================================
  function renderStreetScene(t, frameIdx, audioData) {
    const progress = clamp((t - 18.80) / 12.00, 0, 1);
    const panoW = 4354;
    const scrollX = lerp(0, -(panoW - 1920), progress);

    // Dynamic camera + dramatic slow-mo puddle leap zoom (25.50..27.30s)
    let camZoom = 1.04, camX = 960, camY = 540, shakeX = 0, shakeY = 0;
    let slowmoFactor = 0;
    if (t >= 25.50 && t <= 27.30) {
      slowmoFactor = Math.sin(((t - 25.50) / 1.80) * Math.PI);
      camZoom = 1.04 + slowmoFactor * 0.18;
      camX = 960 - slowmoFactor * 95;
      camY = 540 + slowmoFactor * 52;
    }

    // World-anchored street obstacles & storytelling props
    const puddleWorldX = 2135;
    const coneWorldX = 2475;
    const catWorldX = 2645;
    const puddleScreenX = puddleWorldX + scrollX;
    const coneScreenX = coneWorldX + scrollX;
    const catScreenX = catWorldX + scrollX;

    // Pouya sprint trajectory & puddle leap
    let px = lerp(460, 600, clamp((t - 18.80) / 6.75, 0, 1));
    let jumpY = 0;
    let tornado = true;
    let leanDeg = 23;
    let eyeMode = 'bloodshot';
    let mouthMode = 'panting';
    let legLAng = -10, legRAng = 10, legLKnee = 10, legRKnee = 10;
    let squashX = 1, squashY = 1;

    if (t >= 25.55 && t <= 27.15) {
      const jk = (t - 25.55) / 1.60;
      jumpY = -Math.sin(jk * Math.PI) * 220;
      tornado = false;
      leanDeg = lerp(-10, 24, jk);
      legLAng = -50; legLKnee = 34;
      legRAng = 56; legRKnee = 24;
      eyeMode = 'bulge';
      mouthMode = 'shock_drop';
      px = 600;
      const sq = M.preserveVolumeSquash(1 + Math.sin(jk * Math.PI) * 0.10);
      squashX = sq.sx; squashY = sq.sy;
    } else if (t > 27.15) {
      const kt = clamp((t - 27.15) / 3.65, 0, 1);
      px = lerp(600, 1500, Math.pow(kt, 1.15));
      if (t < 27.32) {
        // Crisp squash on puddle-leap landing
        const lk = (t - 27.15) / 0.17;
        const sq = M.preserveVolumeSquash(1 - Math.sin(lk * Math.PI) * 0.18);
        squashX = sq.sx; squashY = sq.sy;
      }
    }

    const catJump = (t >= 27.55 && t <= 28.45) ? clamp((t - 27.55) / 0.9, 0, 1) : 0;

    // Midground vintage street props placed cleanly in open gaps between buildings (never covering shop signs!)
    const lampPositions = [985, 1835, 3230];
    let midgroundProps = '';
    for (const wx of lampPositions) {
      const sx = wx + scrollX;
      if (sx > -120 && sx < 2040) {
        midgroundProps += `
          <g transform="translate(${sx.toFixed(1)}, 822)" opacity="0.88">
            <ellipse cx="0" cy="4" rx="20" ry="5" fill="rgba(22,32,44,0.14)"/>
            <rect x="-4.5" y="-308" width="9" height="308" fill="#4D5F6E" stroke="#364452" stroke-width="2"/>
            <path d="M -11 0 L 11 0 L 7.5 -26 L -7.5 -26 Z" fill="#3D4E5C" stroke="#364452" stroke-width="2"/>
            <path d="M 0 -305 Q 26 -326 44 -305" fill="none" stroke="#4D5F6E" stroke-width="5" stroke-linecap="round"/>
            <path d="M 30 -303 L 58 -303 L 52 -286 L 36 -286 Z" fill="#FFF4C2" stroke="#364452" stroke-width="2"/>
            <path d="M 28 -303 Q 44 -316 60 -303 Z" fill="#3D4E5C" stroke="#364452" stroke-width="2"/>
          </g>`;
      }
    }

    // Cartoon dust clouds, swirling wind leaves & motion speed lines
    let fxSvg = '';
    if (tornado) {
      for (let i = 0; i < 5; i++) {
        const age = (t * 4.4 + i * 0.2) % 1;
        const dx = px - 42 - age * 165;
        const dy = 890 - age * 40 + Math.sin(i * 3.1) * 10;
        const r = 13 + age * 18;
        fxSvg += `
          <g opacity="${(0.75 * (1 - age)).toFixed(2)}">
            <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${r.toFixed(1)}" fill="#F6EFE2" stroke="${INK}" stroke-width="2"/>
            <circle cx="${(dx + 8).toFixed(1)}" cy="${(dy + 4).toFixed(1)}" r="${(r * 0.65).toFixed(1)}" fill="#F6EFE2"/>
          </g>`;
      }
      for (let i = 0; i < 7; i++) {
        const lx = px - 100 - ((t * 680 + i * 165) % 520);
        const ly = 635 + i * 40;
        const len = 75 + (i % 3) * 32;
        fxSvg += `<line x1="${lx.toFixed(1)}" y1="${ly}" x2="${(lx - len).toFixed(1)}" y2="${ly}" stroke="${CREAM}" stroke-width="${(2.5 + (i % 2) * 1.5)}" stroke-linecap="round" opacity="0.68"/>`;
      }
    }
    // Wind-blown autumn leaves drifting across street
    for (let i = 0; i < 5; i++) {
      const lx = ((1920 + i * 390 - t * 240) % 2100) - 80;
      const ly = 560 + i * 58 + Math.sin(t * 4.2 + i) * 28;
      const lrot = (t * 140 + i * 70) % 360;
      fxSvg += `<ellipse cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" rx="7" ry="3.5" fill="${i % 2 === 0 ? '#D97742' : '#E9B85B'}" stroke="${INK}" stroke-width="1.4" transform="rotate(${lrot.toFixed(1)}, ${lx.toFixed(1)}, ${ly.toFixed(1)})" opacity="0.78"/>`;
    }

    // Organic sculpted puddle + reflective sheen + slow-mo frozen crystal droplets!
    const puddleSvg = `
      <g transform="translate(${puddleScreenX.toFixed(1)}, 914)">
        <path d="M -138 2 C -144 -20 -82 -32 -12 -28 C 52 -34 140 -22 142 0 C 144 22 68 32 -8 29 C -84 32 -134 20 -138 2 Z"
              fill="#6AB3D4" stroke="${INK}" stroke-width="3.4"/>
        <!-- Sky reflection highlights & subtle water ripple -->
        <ellipse cx="-32" cy="-7" rx="64" ry="10" fill="#B2E2F5" opacity="0.78"/>
        <ellipse cx="44" cy="7" rx="38" ry="6.5" fill="#B2E2F5" opacity="0.62"/>
        <ellipse cx="0" cy="1" rx="${(42 + Math.sin(t * 8) * 6).toFixed(1)}" ry="8" fill="none" stroke="#E0F6FF" stroke-width="2" opacity="0.7"/>
        ${(t >= 25.55 && t <= 27.25) ? `
          <!-- Suspended slow-motion splash droplets & water crown! -->
          <path d="M -82 -26 Q -60 -58 -40 -42 M 38 -36 Q 66 -62 84 -24" fill="none" stroke="#9AD8F0" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M -68 -56 Q -61 -44 -68 -39 Q -75 -44 -68 -56 Z" fill="#7DD3FC" stroke="${INK}" stroke-width="2"/>
          <path d="M -22 -86 Q -13 -71 -22 -64 Q -31 -71 -22 -86 Z" fill="#7DD3FC" stroke="${INK}" stroke-width="2.2"/>
          <path d="M 30 -72 Q 38 -59 30 -53 Q 22 -59 30 -72 Z" fill="#7DD3FC" stroke="${INK}" stroke-width="2"/>
          <circle cx="74" cy="-42" r="6.5" fill="#BAE6FD" stroke="${INK}" stroke-width="2"/>
          <circle cx="-46" cy="-70" r="4.5" fill="#FFFFFF" opacity="0.85"/>` : ''}
      </g>`;

    // Detailed safety traffic cone with octagonal base & reflective stripes
    const coneSvg = `
      <g transform="translate(${coneScreenX.toFixed(1)}, 896)">
        <ellipse cx="0" cy="10" rx="38" ry="10" fill="rgba(22,32,44,0.20)"/>
        <polygon points="-32,8 32,8 26,0 -26,0" fill="#D94E18" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <polygon points="-22,2 22,2 10,-68 -10,-68" fill="#F97316" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Side cel shadow -->
        <polygon points="2,2 22,2 10,-68 2,-68" fill="#C2410C" opacity="0.35"/>
        <!-- Dual reflective white bands -->
        <polygon points="-17,-18 17,-18 14.5,-34 -14.5,-34" fill="${CREAM}"/>
        <polygon points="-12.5,-44 12.5,-44 11,-55 -11,-55" fill="${CREAM}"/>
        <polygon points="-22,2 22,2 10,-68 -10,-68" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      </g>`;

    // Subtle Foreground Parallax Silhouettes (fast-passing curb bush tops at 1.38x speed!)
    const fgScroll = scrollX * 1.38;
    const fgPositions = [520, 1580, 2650, 3920];
    let fgParallax = '';
    for (const wx of fgPositions) {
      const fx = wx + fgScroll;
      if (fx > -260 && fx < 2180) {
        fgParallax += `
          <g transform="translate(${fx.toFixed(1)}, 1085)" opacity="0.82">
            <path d="M -110 0 Q -95 -62 -42 -48 Q -8 -90 48 -54 Q 95 -64 118 0 Z" fill="#2A3945"/>
            <path d="M -80 0 Q -50 -42 0 -30 Q 45 -48 84 0 Z" fill="#374C59"/>
          </g>`;
      }
    }

    // -----------------------------------------------------------------------
    // BESPOKE EDITORIAL HUD CARDS (Zero system emojis!)
    // -----------------------------------------------------------------------
    let hudOverlay = '';
    if (slowmoFactor > 0.02) {
      hudOverlay += `<rect x="0" y="0" width="1920" height="1080" fill="url(#slowmoVig)" opacity="${(slowmoFactor * 0.85).toFixed(2)}"/>`;
    }

    if (t >= 20.3 && t <= 24.5) {
      const pop = easeOutBack(clamp(Math.min((t - 20.3) / 0.25, (24.5 - t) / 0.20), 0, 1));
      const carMove = ((t - 20.3) * 48) % 155;
      hudOverlay += `
        <g transform="translate(1485, 206) scale(${pop.toFixed(3)})">
          <rect x="-242" y="-104" width="490" height="214" rx="22" fill="rgba(22,32,44,0.24)" transform="translate(6, 10)"/>
          <rect x="-242" y="-106" width="484" height="212" rx="22" fill="${CREAM}" stroke="${INK}" stroke-width="4.5"/>
          <path d="M -242 -84 Q -242 -106 -220 -106 L 220 -106 Q 242 -106 242 -84 L 242 -50 L -242 -50 Z" fill="#1E293B"/>
          <!-- Custom vector yellow taxi icon in header -->
          <g transform="translate(-115, -78)">
            <rect x="-14" y="-5" width="28" height="12" rx="4" fill="${GOLD}"/>
            <rect x="-7" y="-10" width="14" height="6" rx="2" fill="#FFFDF7"/>
            <circle cx="-8" cy="8" r="3.5" fill="#94A3B8"/><circle cx="8" cy="8" r="3.5" fill="#94A3B8"/>
          </g>
          <text x="16" y="-69" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="22" fill="#34D399">تاکسی اینترنتی</text>
          <text x="0" y="-12" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="24" fill="${INK}">راننده در حال دور شدن...</text>
          <text x="0" y="26" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="27" fill="#DC2626">۱۲ دقیقه تا رسیدن!</text>
          <!-- Animated dashed road map with car escaping right! -->
          <line x1="-186" y1="70" x2="186" y2="70" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
          <line x1="-186" y1="70" x2="186" y2="70" stroke="#94A3B8" stroke-width="2" stroke-dasharray="10 8"/>
          <!-- Pickup pin -->
          <circle cx="-154" cy="70" r="10" fill="#22C55E" stroke="${INK}" stroke-width="2.5"/>
          <circle cx="-154" cy="70" r="3.5" fill="#FFFFFF"/>
          <!-- Driving away taxi car -->
          <g transform="translate(${(-24 + carMove).toFixed(1)}, 56)">
            <path d="M -24 4 L -18 -10 Q -14 -14 -4 -14 L 10 -14 Q 16 -14 20 -4 L 28 -2 Q 30 0 30 7 L -28 7 Z"
                  fill="${GOLD}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
            <rect x="-12" y="-11" width="18" height="7" rx="2" fill="#E0F2FE"/>
            <rect x="-4" y="-18" width="10" height="4" rx="1.5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>
            <circle cx="-14" cy="9" r="6" fill="${INK}"/><circle cx="-14" cy="9" r="2.2" fill="#E2E8F0"/>
            <circle cx="15" cy="9" r="6" fill="${INK}"/><circle cx="15" cy="9" r="2.2" fill="#E2E8F0"/>
          </g>
        </g>`;
    }

    if (t >= 27.6 && t <= 30.8) {
      const pop = easeOutBack(clamp((t - 27.6) / 0.22, 0, 1));
      const sec = Math.min(59, 44 + Math.floor((t - 27.6) * 4.5));
      const pulse = 1 + 0.045 * Math.sin(t * 24);
      hudOverlay += `
        <g transform="translate(306, 174) scale(${(pop * pulse).toFixed(3)})">
          <rect x="-176" y="-66" width="352" height="134" rx="22" fill="rgba(22,32,44,0.28)" transform="translate(5, 8)"/>
          <rect x="-176" y="-68" width="352" height="134" rx="22" fill="#182230" stroke="#FF5A36" stroke-width="4.5"/>
          <!-- Custom vector stopwatch badge -->
          <g transform="translate(-132, -26)">
            <circle cx="0" cy="2" r="14" fill="none" stroke="#FCA5A5" stroke-width="2.8"/>
            <line x1="-5" y1="-15" x2="5" y2="-15" stroke="#FCA5A5" stroke-width="3" stroke-linecap="round"/>
            <line x1="0" y1="2" x2="6" y2="-4" stroke="#FF5A36" stroke-width="2.8" stroke-linecap="round"/>
          </g>
          <text x="16" y="-18" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="20" fill="#FCA5A5">زمان باقی‌مانده تا اخراج</text>
          <text x="0" y="36" text-anchor="middle" font-family="monospace" font-weight="900" font-size="45" fill="#FF6B4A">09:29:${String(sec).padStart(2, '0')}</text>
        </g>`;
    }

    const stageSvg = `
      <!-- Subtle painted curb seam & sidewalk joint ticks -->
      <line x1="0" y1="882" x2="1920" y2="882" stroke="rgba(35,44,58,0.14)" stroke-width="3"/>
      ${midgroundProps}
      ${puddleSvg}
      ${coneSvg}
      ${RicksRig.renderStreetCat(catScreenX, 888, t, catJump)}
      ${fxSvg}
      ${RicksRig.renderPouya({
        t, x: px, y: 896, scale: 0.98,
        jumpY, leanDeg, squashX, squashY, tornadoRun: tornado,
        hoodieBackwards: true, oneSock: true, messyHair: true,
        eyeMode, browMode: 'furrowed', mouthMode,
        legLAng, legLKnee, legRAng, legRKnee,
        armLAng: -75, armLElbow: -45, armRAng: 65, armRElbow: 65,
        propL: 'mug', mugSpill: true, propR: 'laptop',
        sweatBurst: true,
        rimColor: '#FFF7E0', rimOpacity: 0.65,
      })}
      ${fgParallax}
    `;

    return { bgId: 'street', bgX: scrollX, bgW: panoW, stageSvg, hudOverlay, camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // SCENE 3: OFFICE HALLWAY SLIDE & HAIR SPARKLE (30.80s - 40.40s)
  // =========================================================================
  function renderHallwayScene(t, frameIdx, audioData) {
    let camZoom = 1.0, camX = 960, camY = 540, shakeX = 0, shakeY = 0;

    let px = 210, leanDeg = 0, messyHair = true, eyeMode = 'bloodshot', browMode = 'furrowed', mouthMode = 'shock_drop';
    let armLAng = -35, armRAng = 35, legLAng = -15, legRAng = 15, legLKnee = 12, legRKnee = 12;
    let sweatBurst = true, squashX = 1, squashY = 1;
    let doorSwing = 0;
    let skidLen = 0;
    let sparkleAlpha = 0;
    let smokeAlpha = 0;

    if (t < 31.35) {
      const k = clamp((t - 30.80) / 0.55, 0, 1);
      doorSwing = easeOutBack(k);
      px = lerp(220, 480, easeOutCubic(k));
      leanDeg = 24;
      armLAng = -112; armRAng = 112;
      shakeX = Math.sin(t * 95) * 7 * (1 - k);
      shakeY = Math.cos(t * 85) * 4 * (1 - k);
    } else if (t < 35.40) {
      const k = easeOutCubic((t - 31.35) / 4.05);
      doorSwing = clamp(1 - (t - 31.35) * 0.75, 0, 1);
      px = lerp(480, 1180, k);
      skidLen = px - 420;
      leanDeg = lerp(-28, 0, k);
      legLAng = -34; legRAng = 32;
      armLAng = -95 + Math.sin(t * 20) * 26;
      armRAng = 95 - Math.sin(t * 20) * 26;
      eyeMode = 'wince'; mouthMode = 'awkward_wavy';
      smokeAlpha = clamp(1 - k * 1.15, 0, 1);
    } else if (t < 37.45) {
      px = 1180;
      skidLen = 760;
      const snap = t >= 36.15;
      messyHair = !snap;
      sweatBurst = !snap;
      eyeMode = snap ? 'smug' : 'closed';
      browMode = snap ? 'smug' : 'normal';
      mouthMode = snap ? 'smug_grin' : 'neutral';
      armRAng = snap ? 116 : 42;
      armLAng = -28;
      // Inhale anticipation -> crisp pop on snap!
      const sy = snap
        ? 1.0 + 0.09 * Math.exp(-(t - 36.15) * 7)
        : 1.0 + 0.04 * Math.sin(((t - 35.4) / 0.75) * Math.PI);
      const sq = M.preserveVolumeSquash(sy);
      squashX = sq.sx; squashY = sq.sy;
      if (t >= 36.15 && t <= 37.35) {
        sparkleAlpha = Math.sin(((t - 36.15) / 1.20) * Math.PI);
      }
      camZoom = lerp(1.0, 1.24, easeInOut((t - 35.4) / 2.0));
      camX = lerp(960, 1155, easeInOut((t - 35.4) / 2.0));
    } else {
      const k = clamp((t - 37.45) / 2.95, 0, 1);
      px = lerp(1180, 1485, k);
      skidLen = 760;
      messyHair = false; sweatBurst = false;
      eyeMode = 'smug'; browMode = 'smug'; mouthMode = 'smug_grin';
      const walk = Math.sin(t * 8.8);
      legLAng = walk * 24; legRAng = -walk * 24;
      armLAng = -walk * 20 - 16; armRAng = walk * 20 + 22;
      const bounce = Math.abs(Math.cos(t * 8.8));
      const sq = M.preserveVolumeSquash(0.98 + bounce * 0.04);
      squashX = sq.sx; squashY = sq.sy;
      camZoom = lerp(1.24, 1.38, k);
      camX = lerp(1155, 1280, k);
    }

    // Office Hallway Staging Props (right wall artwork, directional sign, credenza/water cooler)
    const hallwayDecorSvg = `
      <!-- Subtle warm diagonal floor light bars matching glass entrance -->
      <polygon points="360,655 1120,655 1380,825 260,825" fill="url(#hallSunGrad)" opacity="0.65"/>

      <!-- Framed Geometric Company Poster & Conference Room Sign on Right Wall (perspective skewed) -->
      <g transform="translate(1640, 395) skewY(12)">
        <rect x="-86" y="-108" width="172" height="216" rx="6" fill="rgba(22,32,44,0.10)" transform="translate(-8, 10)"/>
        <rect x="-86" y="-108" width="172" height="216" rx="6" fill="#2C3748" stroke="${INK}" stroke-width="3.6"/>
        <rect x="-74" y="-96" width="148" height="192" rx="3" fill="#FAF4E6"/>
        <!-- Editorial minimalist poster graphic -->
        <circle cx="0" cy="-28" r="36" fill="${CORAL}" opacity="0.82"/>
        <path d="M -52 60 L 0 -10 L 52 60 Z" fill="${TEAL}" opacity="0.78"/>
        <line x1="-46" y1="76" x2="46" y2="76" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      </g>

      <!-- Wall Directional Plaque: "اتاق جلسات ←" near back corridor -->
      <g transform="translate(1310, 405)">
        <rect x="-66" y="-22" width="132" height="44" rx="8" fill="#2A3B47" stroke="${INK}" stroke-width="3"/>
        <text x="0" y="6" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="16" fill="#FFFDF7">← اتاق جلسات</text>
      </g>

      <!-- Sleek Office Side Bench on Left-Mid Wall -->
      <g transform="translate(960, 720)">
        <ellipse cx="0" cy="30" rx="115" ry="12" fill="rgba(22,32,44,0.14)"/>
        <line x1="-88" y1="4" x2="-96" y2="28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <line x1="88" y1="4" x2="96" y2="28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="-105" y="-12" width="210" height="18" rx="6" fill="${TEAL}" stroke="${INK}" stroke-width="3.2"/>
        <line x1="-96" y1="-6" x2="96" y2="-6" stroke="#75A1AB" stroke-width="2.4" opacity="0.6"/>
      </g>
    `;

    // Dual floor skid streaks (charcoal sneaker rubber + faint red sock rub!) + friction smoke puffs
    const skidSvg = skidLen > 10 ? `
      <g>
        <path d="M 412 882 L ${(412 + skidLen).toFixed(1)} 882" stroke="#1E2633" stroke-width="8.5" stroke-linecap="round" opacity="0.34" stroke-dasharray="190 12 85 10"/>
        <path d="M 438 898 L ${(438 + skidLen).toFixed(1)} 898" stroke="#DE493B" stroke-width="5.5" stroke-linecap="round" opacity="0.28" stroke-dasharray="130 16 70 12"/>
        ${smokeAlpha > 0.05 ? `
          <g opacity="${(smokeAlpha * 0.65).toFixed(2)}">
            <circle cx="${(px - 36).toFixed(1)}" cy="${(878 - Math.sin(t * 16) * 8).toFixed(1)}" r="18" fill="#F8F4EC" stroke="${INK}" stroke-width="1.8"/>
            <circle cx="${(px - 68).toFixed(1)}" cy="${(864 - Math.cos(t * 14) * 10).toFixed(1)}" r="24" fill="#F8F4EC" stroke="${INK}" stroke-width="1.6" opacity="0.75"/>
          </g>` : ''}
      </g>` : '';

    // Aligned Glass Door Swing Overlay (matches bg_hallway.jpeg left glass entrance frame cleanly!)
    const doorPanelSvg = doorSwing > 0.02 ? `
      <g transform="translate(328, 132) skewY(-10) scale(${(1 - doorSwing * 0.72).toFixed(3)}, 1)">
        <rect x="0" y="0" width="132" height="695" fill="rgba(210, 236, 242, 0.34)" stroke="#2C3745" stroke-width="8"/>
        <polygon points="8,40 124,180 124,250 8,110" fill="#FFFFFF" opacity="0.28"/>
        <rect x="102" y="315" width="12" height="92" rx="5" fill="#CBD5E1" stroke="#2C3745" stroke-width="3"/>
      </g>
      ${t < 31.35 ? `
        <!-- Impact burst arcs when slamming open door -->
        <g transform="translate(460, 480)" opacity="${(1 - (t - 30.80) / 0.55).toFixed(2)}">
          <path d="M 0 -55 L 48 -85 M 10 0 L 68 -10 M 0 55 L 52 80" stroke="${GOLD}" stroke-width="5.5" stroke-linecap="round"/>
        </g>` : ''}` : '';

    // Multi-layered editorial hair sparkle burst on finger snap!
    const sparkleSvg = sparkleAlpha > 0.02 ? `
      <g transform="translate(${px.toFixed(1)}, 565)" opacity="${sparkleAlpha.toFixed(2)}">
        <path d="M -76 -22 L -68 -44 L -60 -22 L -38 -14 L -60 -6 L -68 16 L -76 -6 L -98 -14 Z" fill="#FFD23F" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M 78 -36 L 84 -54 L 90 -36 L 108 -30 L 90 -24 L 84 -6 L 78 -24 L 60 -30 Z" fill="#FFD23F" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M 10 -80 L 15 -96 L 20 -80 L 36 -75 L 20 -70 L 15 -54 L 10 -70 L -6 -75 Z" fill="${CREAM}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Subtle golden shine halo arc -->
        <path d="M -42 -64 Q 0 -92 42 -64" fill="none" stroke="#FFF4C2" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
      </g>` : '';

    const stageSvg = `
      ${hallwayDecorSvg}
      ${skidSvg}
      ${doorPanelSvg}
      ${RicksRig.renderPouya({
        t, x: px, y: 892, scale: 1.0,
        leanDeg, squashX, squashY,
        hoodieBackwards: true, oneSock: true, messyHair,
        eyeMode, browMode, mouthMode,
        legLAng, legLKnee, legRAng, legRKnee,
        armLAng, armLElbow: -25, armRAng, armRElbow: 45,
        propL: 'mug', propR: 'laptop',
        sweatBurst,
        rimColor: '#FFF5D6', rimOpacity: 0.6,
      })}
      ${sparkleSvg}
    `;

    return { bgId: 'hallway', bgX: 0, bgW: 1920, stageSvg, hudOverlay: '', camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // SCENE 4: CONFERENCE ROOM TWIST & OUTRO (40.40s - 64.00s)
  // =========================================================================
  function renderConferenceScene(t, frameIdx, audioData) {
    const pouyaTalk = audioData.pouyaMouth[frameIdx] || 0;
    const bossTalk = audioData.bossMouth[frameIdx] || 0;

    let camZoom = 1.0, camX = 960, camY = 540, shakeX = 0, shakeY = 0;

    if (t < 42.90) {
      camZoom = lerp(1.06, 1.0, easeOutCubic((t - 40.40) / 0.8));
    } else if (t < 44.90) {
      // Slow awkward pull-back realizing the room is completely empty
      camZoom = lerp(1.04, 0.99, clamp((t - 42.9) / 2.0, 0, 1));
    } else if (t < 51.00) {
      // Smooth zoom framing Google Meet wall monitor + cricket + Pouya
      const k = easeOutCubic((t - 44.90) / 0.45);
      camZoom = lerp(1.0, 1.44, k);
      camX = lerp(960, 985, k);
      camY = lerp(540, 442, k);
    } else if (t < 56.75) {
      // EXTREME DEADPAN CLOSEUP with subtle slow push-in tension!
      const creep = clamp((t - 51.00) / 5.75, 0, 1);
      camZoom = lerp(2.36, 2.48, creep);
      camX = 1365;
      camY = 648;
    } else {
      // Wide outro + seismic faceplant thud shake!
      const k = easeOutCubic((t - 56.75) / 0.42);
      camZoom = lerp(2.24, 1.02, k);
      camX = lerp(1365, 960, k);
      camY = lerp(648, 540, k);
      if (t >= 60.55 && t <= 61.15) {
        const dt = t - 60.55;
        shakeX = Math.sin(dt * 85) * 9 * Math.exp(-dt * 7.5);
        shakeY = Math.cos(dt * 95) * 13 * Math.exp(-dt * 7.5);
      }
    }

    const screenOn = t >= 41.5;
    const bossSpeaking = bossTalk > 0.08;

    // Pouya Pose in Conference Room
    let pCfg = {
      t, x: 1365, y: 888, scale: 1.02, flipX: true,
      hoodieBackwards: true, oneSock: true, messyHair: false,
      propL: 'mug', propR: 'laptop',
      screenGlow: screenOn ? 0.68 : 0,
    };

    if (t < 42.90) {
      const k = clamp((t - 40.40) / 1.1, 0, 1);
      pCfg.x = lerp(1660, 1365, easeOutCubic(k));
      pCfg.eyeMode = 'normal'; pCfg.browMode = 'normal';
      pCfg.mouthMode = 'happy_open'; pCfg.mouthOpen = pouyaTalk;
      pCfg.armLAng = -112; pCfg.armLElbow = -20;
      pCfg.armRAng = 108; pCfg.armRElbow = 20;
    } else if (t < 44.90) {
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'awkward_wavy'; pCfg.mouthOpen = pouyaTalk;
      pCfg.lookX = Math.sin((t - 42.9) * 4.8) * 7;
      pCfg.armLAng = -55; pCfg.armRAng = 45;
    } else if (t < 51.00) {
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.lookX = -7; pCfg.lookY = -4;
      pCfg.armLAng = -20; pCfg.armRAng = 22;
    } else if (t < 56.75) {
      pCfg.eyeMode = 'deadpan'; pCfg.browMode = 'flat';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.mouthOpen = pouyaTalk;
      pCfg.eyelidTwitch = t >= 52.10 && t <= 52.65;
      pCfg.singleSweat = clamp((t - 51.3) / 4.8, 0, 1);
      pCfg.blush = true;
      pCfg.armLAng = -18; pCfg.armRAng = 18;
    } else if (t < 60.55) {
      pCfg.eyeMode = 'closed'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.headTilt = -14;
      pCfg.armLAng = -10; pCfg.armRAng = 10;
      pCfg.propL = null; pCfg.propR = null;
    } else {
      pCfg.faceplant = true;
      pCfg.x = 1405;
      pCfg.y = 888;
    }

    // -----------------------------------------------------------------------
    // SLEEK WALL-MOUNTED GOOGLE MEET MONITOR (Aligned nicely inside teal wall)
    // -----------------------------------------------------------------------
    const monitorSvg = `
      <g transform="translate(920, 326)">
        <!-- Ambient Screen Light Wash cast onto wall & table -->
        ${screenOn ? `<ellipse cx="0" cy="85" rx="460" ry="260" fill="url(#monitorGlowGrad)"/>` : ''}
        <!-- Soft mount shadow -->
        <rect x="-346" y="-186" width="698" height="384" rx="16" fill="rgba(18,26,36,0.22)" transform="translate(8, 13)"/>
        <!-- Brushed dark-slate aluminum bezel -->
        <rect x="-348" y="-188" width="696" height="384" rx="15" fill="#1D2532" stroke="${INK}" stroke-width="4.5"/>
        <line x1="-336" y1="-184" x2="336" y2="-184" stroke="#475569" stroke-width="2" opacity="0.65"/>
        <!-- Inner LCD panel -->
        <rect x="-330" y="-170" width="660" height="330" rx="8" fill="${screenOn ? '#111827' : '#253140'}"/>
        ${screenOn ? `
          <!-- Meet Top Bar -->
          <rect x="-330" y="-170" width="660" height="38" rx="6" fill="#1E293B"/>
          <circle cx="-304" cy="-151" r="6" fill="${Math.floor(t * 2) % 2 === 0 ? '#EF4444' : '#991B1B'}"/>
          <text x="0" y="-146" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="16" fill="#F8FAFC">جلسه هفتگی تیم — آنلاین</text>
          <text x="290" y="-146" text-anchor="middle" font-family="monospace" font-weight="700" font-size="15" fill="#94A3B8">09:30</text>

          <!-- Tile 1: BOSS IN BATHROBE -->
          <g transform="translate(-164, -63)">
            ${RicksRig.renderMeetTileCharacter('boss', t, bossTalk)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="${bossSpeaking ? '#22C55E' : '#475569'}" stroke-width="${bossSpeaking ? 4.8 : 2.5}"/>
            <rect x="-74" y="31" width="108" height="21" rx="5" fill="rgba(15,23,42,0.80)"/>
            <text x="-20" y="45" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">آقای کریمی (رئیس)</text>
          </g>
          <!-- Tile 2: Sara -->
          <g transform="translate(10, -63)">
            ${RicksRig.renderMeetTileCharacter('sara', t, 0)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="#475569" stroke-width="2.5"/>
            <rect x="-74" y="31" width="52" height="21" rx="5" fill="rgba(15,23,42,0.80)"/>
            <text x="-48" y="45" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">سارا</text>
          </g>
          <!-- Tile 3: Reza -->
          <g transform="translate(-164, 62)">
            ${RicksRig.renderMeetTileCharacter('reza', t, 0)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="#475569" stroke-width="2.5"/>
            <rect x="-74" y="31" width="52" height="21" rx="5" fill="rgba(15,23,42,0.80)"/>
            <text x="-48" y="45" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">رضا</text>
          </g>
          <!-- Tile 4: Pouya Offline Slot -->
          <g transform="translate(10, 62)">
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="#1E293B" stroke="#F59E0B" stroke-width="2.6" stroke-dasharray="6 4"/>
            <circle cx="0" cy="-14" r="20" fill="#334155"/>
            <circle cx="0" cy="-19" r="7" fill="#64748B"/>
            <path d="M -12 -4 Q 0 -10 12 -4" fill="#64748B"/>
            <text x="0" y="28" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="13" fill="#FBBF24">پویا (آفلاین!)</text>
          </g>

          <!-- Live Meeting Chat Panel (Custom Vector Icons — zero raw emojis!) -->
          <g transform="translate(212, -2)">
            <rect x="-102" y="-118" width="204" height="236" rx="10" fill="#F8FAFC"/>
            <text x="0" y="-88" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="15" fill="${INK}">چت جلسه</text>
            <line x1="-88" y1="-76" x2="88" y2="-76" stroke="#E2E8F0" stroke-width="1.5"/>
            <rect x="-88" y="-66" width="176" height="60" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
            <text x="0" y="-42" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="13" fill="#92400E">امروز جلسه آنلاینه!</text>
            <text x="8" y="-21" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#B45309">همه از خونه وصلن</text>
            <!-- Cute tiny vector coffee cup inside chat bubble -->
            <g transform="translate(-62, -25)">
              <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#B45309"/>
              <path d="M 5 -2 C 9 -2 9 3 5 3" fill="none" stroke="#B45309" stroke-width="1.6"/>
            </g>
            <rect x="-88" y="8" width="176" height="44" rx="8" fill="#E2E8F0"/>
            <text x="0" y="35" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="13" fill="#334155">پویا کجایی؟!</text>
          </g>

          <!-- Bottom Meet Control Icons (Hang up, Mic, Cam) -->
          <circle cx="-42" cy="177" r="11" fill="#EF4444"/>
          <path d="M -47 178 Q -42 174 -37 178" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="0" cy="177" r="11" fill="#374151"/>
          <rect x="-2.5" y="172" width="5" height="8" rx="2.5" fill="#E2E8F0"/>
          <circle cx="42" cy="177" r="11" fill="#374151"/>
          <rect x="37" y="173.5" width="7" height="7" rx="1.5" fill="#E2E8F0"/>
          <polygon points="45,177 48.5,174 48.5,180" fill="#E2E8F0"/>

          <!-- Subtle diagonal glass reflection across monitor -->
          <polygon points="-328,-168 -140,-168 -328,25" fill="#FFFFFF" opacity="0.04"/>
        ` : ''}
      </g>`;

    // -----------------------------------------------------------------------
    // ERGONOMIC SWIVEL CHAIRS + BESPOKE OAK CONFERENCE TABLE + TABLE PROPS
    // -----------------------------------------------------------------------
    function drawChair(cx, cy) {
      return `
        <g transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="54" rx="38" ry="8" fill="rgba(22,32,44,0.16)"/>
          <!-- Chrome swivel base & casters -->
          <line x1="0" y1="16" x2="0" y2="48" stroke="#475569" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M -26 52 L 0 44 L 26 52" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-26" cy="54" r="4" fill="${INK}"/><circle cx="26" cy="54" r="4" fill="${INK}"/>
          <!-- Sculpted teal upholstered chair back with cushion stitch -->
          <rect x="-32" y="-56" width="64" height="62" rx="14" fill="${TEAL}" stroke="${INK}" stroke-width="3.6"/>
          <rect x="-24" y="-48" width="48" height="42" rx="8" fill="#5D8791" opacity="0.5"/>
          <rect x="-36" y="4" width="72" height="16" rx="7" fill="${TEAL_DARK}" stroke="${INK}" stroke-width="3.6"/>
        </g>`;
    }

    // Slight table jolt on faceplant impact at 60.55s
    const tableJolt = (t >= 60.55 && t < 60.85) ? Math.sin((t - 60.55) * 45) * 3.5 * Math.exp(-(t - 60.55) * 12) : 0;

    const tableSvg = `
      <!-- Potted corner plant on left wall framing conference room -->
      <g transform="translate(310, 815)">
        <ellipse cx="0" cy="14" rx="46" ry="11" fill="rgba(22,32,44,0.16)"/>
        <path d="M -32 -60 L 32 -60 L 25 10 Q 0 15 -25 10 Z" fill="#526570" stroke="${INK}" stroke-width="3.4"/>
        <path d="M 0 -60 Q -12 -125 -32 -162 M 0 -60 Q 10 -132 28 -168 M 0 -60 Q 2 -118 0 -180"
              fill="none" stroke="#536F5B" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="-32" cy="-164" rx="24" ry="12" fill="#6A8C72" stroke="${INK}" stroke-width="2.6" transform="rotate(-25, -32, -164)"/>
        <ellipse cx="30" cy="-168" rx="24" ry="12" fill="#5F8067" stroke="${INK}" stroke-width="2.6" transform="rotate(24, 30, -168)"/>
        <ellipse cx="0" cy="-185" rx="22" ry="13" fill="#779A7E" stroke="${INK}" stroke-width="2.6"/>
      </g>

      <!-- Back Row Empty Swivel Chairs -->
      ${drawChair(655, 672)}
      ${drawChair(860, 672)}
      ${drawChair(1065, 672)}

      <!-- Multi-layer Table Cast Floor Shadow -->
      <ellipse cx="900" cy="876" rx="475" ry="36" fill="rgba(22,32,44,0.16)"/>
      <ellipse cx="900" cy="872" rx="420" ry="22" fill="rgba(22,32,44,0.20)"/>

      <!-- Architectural Steel A-Frame Table Legs -->
      <g transform="translate(0, ${tableJolt.toFixed(1)})">
        <path d="M 526 752 L 502 872 L 524 872 L 548 752 Z" fill="#334155" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M 1274 752 L 1298 872 L 1276 872 L 1252 752 Z" fill="#334155" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="538" y1="818" x2="1262" y2="818" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
        <!-- Oak Tabletop with Wood Grain & Beveled Front Edge -->
        <polygon points="476,704 1314,704 1378,750 422,750" fill="${WOOD_LIGHT}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <!-- Subtle wood plank grain lines & screen reflection shimmer -->
        <line x1="510" y1="720" x2="1290" y2="720" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.32"/>
        <line x1="470" y1="735" x2="1335" y2="735" stroke="${WOOD_DARK}" stroke-width="2" opacity="0.28"/>
        ${screenOn ? `<polygon points="640,708 1170,708 1210,746 600,746" fill="#7DD3FC" opacity="0.11"/>` : ''}
        <rect x="422" y="750" width="956" height="24" rx="5" fill="${WOOD_DARK}" stroke="${INK}" stroke-width="4"/>
        <line x1="430" y1="756" x2="1370" y2="756" stroke="${WOOD_LIGHT}" stroke-width="2.4" opacity="0.45"/>

        <!-- Tabletop Storytelling Props: Glass Water Carafe, Drinking Glass & Speakerphone Puck -->
        <!-- Water Carafe & Glass (Left) -->
        <g transform="translate(555, 720)">
          <ellipse cx="0" cy="4" rx="18" ry="5" fill="rgba(22,32,44,0.16)"/>
          <path d="M -11 2 L -8 -28 L -5 -42 L 5 -42 L 8 -28 L 11 2 Z" fill="rgba(210,238,248,0.72)" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M -9 -14 L 9 -14 L 10 1 L -10 1 Z" fill="#93D4EC" opacity="0.55"/>
          <rect x="20" y="-16" width="14" height="18" rx="2" fill="rgba(210,238,248,0.75)" stroke="${INK}" stroke-width="2.2"/>
        </g>
        <!-- Conference Speakerphone Puck (Center) -->
        <g transform="translate(915, 726)">
          <ellipse cx="0" cy="3" rx="30" ry="9" fill="rgba(22,32,44,0.22)"/>
          <ellipse cx="0" cy="0" rx="28" ry="8" fill="#334155" stroke="${INK}" stroke-width="2.6"/>
          <ellipse cx="0" cy="-2" rx="18" ry="4.5" fill="#475569"/>
          <circle cx="0" cy="-2" r="2.2" fill="${screenOn ? '#22C55E' : '#94A3B8'}"/>
        </g>
      </g>

      <!-- Dropped Laptop & Spilled Coffee Mug on Floor when Pouya collapses (t >= 56.8s) -->
      ${t >= 56.8 ? `
        <g transform="translate(1455, 882)">
          <ellipse cx="0" cy="6" rx="44" ry="9" fill="rgba(22,32,44,0.18)"/>
          <rect x="-32" y="-8" width="64" height="14" rx="4" fill="#475569" stroke="${INK}" stroke-width="3"/>
          <ellipse cx="44" cy="4" rx="16" ry="5" fill="#5A361E" opacity="0.55"/>
          <rect x="34" y="-8" width="18" height="13" rx="3" fill="${CREAM}" stroke="${INK}" stroke-width="2.4" transform="rotate(78, 43, -1)"/>
        </g>` : ''}
    `;

    // Cricket hopping across oak table during awkward silence (44.8..51.0)
    const cricketSvg = (t >= 44.8 && t <= 51.0)
      ? RicksRig.renderCricket(795 - (t - 44.8) * 18, 704, t)
      : '';

    // Comedic impact dust puffs + flying pen on faceplant (60.55..61.4s)
    let faceplantDust = '';
    if (t >= 60.55 && t <= 61.45) {
      const k = clamp((t - 60.55) / 0.90, 0, 1);
      faceplantDust = `
        <g opacity="${(1 - k).toFixed(2)}">
          <circle cx="${(1150 - k * 68).toFixed(1)}" cy="${(702 - k * 32).toFixed(1)}" r="${(18 + k * 16).toFixed(1)}" fill="${CREAM}" stroke="${INK}" stroke-width="2.4"/>
          <circle cx="${(1320 + k * 54).toFixed(1)}" cy="${(702 - k * 24).toFixed(1)}" r="${(15 + k * 14).toFixed(1)}" fill="${CREAM}" stroke="${INK}" stroke-width="2.4"/>
          <path d="M 1220 682 L 1205 645 M 1265 680 L 1280 644" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>
        </g>`;
    }

    // Final Notification Bubble from Boss (62.15..64.00s)
    let hudOverlay = '';
    if (t >= 62.15) {
      const pop = easeOutBack(clamp((t - 62.15) / 0.25, 0, 1));
      hudOverlay += `
        <g transform="translate(1575, 168) scale(${pop.toFixed(3)})">
          <rect x="-258" y="-66" width="520" height="134" rx="22" fill="rgba(22,32,44,0.22)" transform="translate(5, 9)"/>
          <rect x="-258" y="-68" width="516" height="134" rx="22" fill="${CREAM}" stroke="${INK}" stroke-width="4.5"/>
          <!-- Mini Boss avatar badge on right (RTL start) -->
          <g transform="translate(206, -14)">
            <circle cx="0" cy="0" r="24" fill="#DDE8EA" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="0" cy="-2" r="12" fill="#FCEAD5" stroke="${INK}" stroke-width="2"/>
            <path d="M -11 -7 Q 0 -18 11 -7 Z" fill="#3B4554"/>
            <path d="M -6 3 Q 0 0 6 3" fill="none" stroke="#3B4554" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="17" cy="17" r="7" fill="#22C55E" stroke="${CREAM}" stroke-width="2.4"/>
          </g>
          <text x="-20" y="-18" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="21" fill="${INK}">پیام جدید از آقای کریمی</text>
          <text x="-20" y="28" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="24" fill="${CORAL}">باشه... ۵ دقیقه دیگه آنلاین شو!</text>
        </g>`;
    }

    const stageSvg = `
      ${monitorSvg}
      ${tableSvg}
      ${cricketSvg}
      ${RicksRig.renderPouya(pCfg)}
      ${faceplantDust}
    `;

    return { bgId: 'conference', bgX: 0, bgW: 1920, stageSvg, hudOverlay, camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // KINETIC EDITORIAL PERSIAN CAPTIONS (Crisp Estedad RTL Typography)
  // =========================================================================
  function renderCaptions(t, audioData) {
    const cap = audioData.captions.find(c => t >= c.start && t <= c.end);
    if (!cap) return '';
    const age = t - cap.start;
    const pop = easeOutBack(Math.min(age / 0.14, 1), 1.45);
    const fadeOut = clamp((cap.end - t) / 0.08, 0, 1);
    const hl = cap.highlight || '';

    let textHtml = cap.text;
    if (hl && cap.text.includes(hl)) {
      const color = cap.speaker === 'boss' ? '#FF785A' : '#FFD644';
      textHtml = cap.text.replace(
        hl,
        `<span style="color:${color}; display:inline-block; transform:scale(1.06); margin:0 3px;">${hl}</span>`
      );
    }

    const isBoss = cap.speaker === 'boss';
    const borderCol = isBoss ? '#FF5E42' : 'rgba(255, 253, 247, 0.24)';
    const accentShadow = isBoss ? '0 10px 30px rgba(220, 48, 28, 0.30)' : '0 12px 32px rgba(15, 23, 36, 0.36)';

    return `
      <div style="
        position:absolute; left:50%; bottom:46px;
        transform:translateX(-50%) scale(${pop.toFixed(3)});
        opacity:${fadeOut.toFixed(2)};
        max-width:1460px; padding:14px 36px 16px 36px;
        background:linear-gradient(180deg, rgba(24, 33, 47, 0.93) 0%, rgba(16, 23, 34, 0.95) 100%);
        border:3px solid ${borderCol};
        border-radius:18px;
        box-shadow:${accentShadow}, inset 0 1px 0 rgba(255,255,255,0.16);
        font-family:'Estedad', 'Tahoma', sans-serif;
        font-weight:900; font-size:43px; line-height:1.38;
        color:#FFFDF8; direction:rtl; text-align:center;
        white-space:nowrap;
        text-shadow:0 3px 0 rgba(10, 15, 24, 0.9);
      ">${textHtml}</div>`;
  }

  // =========================================================================
  // MASTER FRAME COMPOSITOR
  // =========================================================================
  function renderFrameState(t, frameIdx, audioData) {
    let scene;
    if (t < 18.80) scene = renderBedroomScene(t, frameIdx, audioData);
    else if (t < 30.80) scene = renderStreetScene(t, frameIdx, audioData);
    else if (t < 40.40) scene = renderHallwayScene(t, frameIdx, audioData);
    else scene = renderConferenceScene(t, frameIdx, audioData);

    // Snappy whip-flash transitions on major location cuts
    let flashOpacity = 0;
    for (const cutT of [18.80, 30.80, 40.40]) {
      const d = Math.abs(t - cutT);
      if (d < 0.09) flashOpacity = Math.max(flashOpacity, (1 - d / 0.09) * 0.38);
    }

    const { bgId, bgX, bgW, camZoom, camX, camY, shakeX, shakeY } = scene;
    const tx = 960 - camX * camZoom + shakeX;
    const ty = 540 - camY * camZoom + shakeY;

    const stageInner = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        ${STAGE_DEFS}
        ${scene.stageSvg}
        <!-- Unified tactile paper-tooth overlay blending coded SVGs into painted backgrounds -->
        <rect x="0" y="0" width="1920" height="1080" fill="url(#paperGrain)" pointer-events="none"/>
      </svg>`;

    const hudSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        ${STAGE_DEFS}
        ${scene.hudOverlay}
        <!-- Soft editorial filmic vignette + subtle paper border frame -->
        <rect x="0" y="0" width="1920" height="1080" fill="url(#stageVignette)"/>
        <rect x="0" y="0" width="1920" height="1080" fill="none" stroke="rgba(22,30,40,0.10)" stroke-width="22"/>
        ${flashOpacity > 0.01 ? `<rect x="0" y="0" width="1920" height="1080" fill="#FFFDF7" opacity="${flashOpacity.toFixed(2)}"/>` : ''}
      </svg>`;

    const captionHtml = renderCaptions(t, audioData);
    return {
      bgId, bgX, bgW,
      camTransform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${camZoom.toFixed(4)})`,
      stageInner, hudSvg, captionHtml,
    };
  }

  global.RicksScenes = { renderFrameState };
})(window);
