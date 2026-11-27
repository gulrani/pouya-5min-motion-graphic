// Scene Directors, Layered SVG Props, Camera Choreography & Kinetic Captions
(function (global) {
  const INK = '#232C3A';
  const TEAL = '#4C757D';
  const CREAM = '#FFFDF7';
  const GOLD = '#F0B43C';
  const CORAL = '#E86A33';

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * clamp(t, 0, 1); }
  function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { t = clamp(t, 0, 1); return t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2, 2)/2; }
  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  const BG_PATH = '../assets/backgrounds/';

  // Helper: floating morning dust motes
  function renderDustMotes(t) {
    let out = '';
    for (let i = 0; i < 12; i++) {
      const bx = 280 + ((i * 137 + t * 18) % 900);
      const by = 180 + ((i * 97 + Math.sin(t * 0.9 + i) * 35) % 420);
      const op = (0.25 + 0.25 * Math.sin(t * 2 + i)).toFixed(2);
      out += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${2.5 + (i % 3)}" fill="#FFFDF2" opacity="${op}"/>`;
    }
    return out;
  }

  // =========================================================================
  // SCENE 1: BEDROOM (0.00s - 18.80s)
  // =========================================================================
  function renderBedroomScene(t, frameIdx, audioData) {
    const pouyaTalk = (audioData.pouyaMouth[frameIdx] || 0);
    const bossTalk = (audioData.bossMouth[frameIdx] || 0);

    // Camera choreography across 4 bedroom beats
    let camZoom = 1.0, camX = 960, camY = 540, shakeX = 0, shakeY = 0;
    if (t < 0.55) {
      camZoom = 1.02; camX = 960; camY = 540;
    } else if (t < 4.55) {
      const k = easeOutCubic((t - 0.55) / 0.55);
      camZoom = lerp(1.02, 1.56, k);
      camX = lerp(960, 1180, k);
      camY = lerp(540, 620, k);
    } else if (t < 8.40) {
      const k = easeOutCubic((t - 4.55) / 0.35);
      camZoom = lerp(1.56, 1.72, k);
      camX = lerp(1180, 1140, k);
      camY = lerp(620, 610, k);
    } else if (t < 12.50) {
      const k = easeOutCubic((t - 8.40) / 0.25);
      camZoom = lerp(1.72, 2.08, k);
      camX = lerp(1140, 1125, k);
      camY = lerp(610, 585, k);
      if (t >= 8.55 && t < 12.0) {
        shakeX = Math.sin(t * 95) * (3 + bossTalk * 11);
        shakeY = Math.cos(t * 82) * (2 + bossTalk * 8);
      }
      if (t >= 11.98) {
        camZoom = 2.18;
        shakeX = Math.sin(t * 110) * 5 * Math.exp(-(t - 11.98) * 6);
      }
    } else {
      // Tactical wide shot
      const k = easeOutCubic((t - 12.50) / 0.35);
      camZoom = lerp(2.18, 1.05, k);
      camX = lerp(1125, 960, k);
      camY = lerp(585, 540, k);
    }

    // Bed + Nightstand anchor positions on stage
    const bedX = 1120, bedY = 835;
    const standX = 1525, standY = 825;

    // Phone vibration on nightstand (t < 4.55)
    const phoneInHand = t >= 4.55 && t < 12.55;
    const phoneBuzz = t < 4.55 ? Math.sin(t * 72) * 4 : 0;
    const alarmBuzz = t < 2.2 ? Math.sin(t * 58) * 3 : 0;
    const alarmTime = t < 14.2 ? '09:28' : '09:29';

    // Blanket flying away when Pouya launches at 12.6s
    let blanketX = 0, blanketY = 0, blanketRot = 0, blanketOp = 1;
    if (t >= 12.6) {
      const kt = clamp((t - 12.6) / 0.75, 0, 1);
      blanketX = -kt * 320;
      blanketY = -Math.sin(kt * Math.PI) * 260 + kt * 120;
      blanketRot = -kt * 58;
      blanketOp = clamp(1 - (t - 13.0) * 1.4, 0, 1);
    }

    // Pouya character state inside Bedroom
    let pCfg = {
      t, x: 1120, y: 842, scale: 1.05, inBed: true,
      hipY: -95, shoulderY: -175, headY: -235,
      messyHair: true, lookX: 4, lookY: 0,
    };

    if (t < 0.75) {
      // Buried under blanket, peeking out slowly
      pCfg.headY = lerp(-165, -210, easeOutCubic(t / 0.75));
      pCfg.eyeMode = 'sleepy'; pCfg.browMode = 'normal';
    } else if (t < 1.80) {
      // Groggy wake up looking at clock
      pCfg.headY = lerp(-210, -238, easeOutCubic((t - 0.75) / 0.45));
      pCfg.eyeMode = 'sleepy'; pCfg.browMode = 'worried';
      pCfg.lookX = 8; pCfg.lookY = 2;
      pCfg.armLAng = -35; pCfg.armLElbow = -65;
      pCfg.armRAng = 40; pCfg.armRElbow = 55;
    } else if (t < 4.55) {
      // SHOCKED seeing 09:28!
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'shock_drop';
      pCfg.lookX = 8; pCfg.sweatBurst = t > 2.2;
      pCfg.armLAng = -95; pCfg.armLElbow = -30;
      pCfg.armRAng = 95; pCfg.armRElbow = 30;
      pCfg.headTilt = Math.sin(t * 24) * 3;
    } else if (t < 8.40) {
      // Fake chill lie on phone!
      pCfg.eyeMode = 'smug'; pCfg.browMode = 'smug';
      pCfg.mouthMode = 'smug_grin'; pCfg.mouthOpen = pouyaTalk;
      pCfg.headTilt = -7 + Math.sin(t * 3) * 2;
      pCfg.armRAng = 75; pCfg.armRElbow = 122; // holding phone to right ear
      pCfg.propR = 'phone'; pCfg.phoneScreenColor = '#5BE3B6';
      pCfg.armLAng = -58 + Math.sin(t * 8) * 14; // casual hand gesture!
      pCfg.armLElbow = -45;
    } else if (t < 11.98) {
      // Boss yelling through phone! Nervous sweat & freeze
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'awkward_wavy'; pCfg.lookX = 5;
      pCfg.armRAng = 85; pCfg.armRElbow = 95;
      pCfg.propR = 'phone'; pCfg.phoneVibrate = true; pCfg.phoneScreenColor = '#FF5A36';
      pCfg.armLAng = -45; pCfg.armLElbow = -80;
      pCfg.sweatBurst = bossTalk > 0.1;
      pCfg.headTilt = Math.sin(t * 38) * 3;
    } else if (t < 12.50) {
      // 0.5s EYE-POP COMEDY HOLD!
      pCfg.eyeMode = 'bulge'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'shock_drop'; pCfg.sweatBurst = true;
      pCfg.propR = 'phone'; pCfg.phoneScreenColor = '#FF5A36';
      pCfg.armRAng = 100; pCfg.armRElbow = 55;
      pCfg.armLAng = -105; pCfg.armLElbow = -40;
      pCfg.squashX = 0.92; pCfg.squashY = 1.12;
    } else {
      // Beat 3: Tactical NASA Chaos (12.50..18.80)
      pCfg.inBed = false;
      pCfg.y = 875;
      pCfg.hipY = -112; pCfg.shoulderY = -186; pCfg.headY = -246;
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'furrowed';
      pCfg.sweatBurst = true;

      if (t < 13.7) {
        // Rocket out of bed onto floor!
        const k = clamp((t - 12.55) / 0.85, 0, 1);
        pCfg.x = lerp(1100, 740, easeOutCubic(k));
        pCfg.jumpY = -Math.sin(k * Math.PI) * 210;
        pCfg.leanDeg = -18;
        pCfg.squashX = k > 0.88 ? 1.24 : 0.90;
        pCfg.squashY = k > 0.88 ? 0.80 : 1.12;
        pCfg.armLAng = -115; pCfg.armRAng = 115;
        pCfg.legLAng = -32; pCfg.legRAng = 35;
      } else if (t < 15.2) {
        // Hopping sideways trying to pull pants up!
        const kt = t - 13.7;
        const hop = Math.abs(Math.sin(kt * 9.5));
        pCfg.x = lerp(740, 960, kt / 1.5);
        pCfg.jumpY = -hop * 58;
        pCfg.leanDeg = Math.sin(kt * 9.5) * 14;
        pCfg.legLAng = 18; pCfg.legLKnee = 45;
        pCfg.legRAng = -12; pCfg.legRKnee = 35;
        pCfg.armLAng = -35; pCfg.armLElbow = -75;
        pCfg.armRAng = 35; pCfg.armRElbow = 75;
        pCfg.mouthMode = 'awkward_wavy';
      } else if (t < 16.8) {
        // Hoodie goes on BACKWARDS + ONE SOCK ONLY!
        const kt = t - 15.2;
        pCfg.x = lerp(960, 1260, easeInOut(kt / 1.6));
        pCfg.hoodieBackwards = true;
        pCfg.oneSock = true;
        pCfg.jumpY = -Math.abs(Math.sin(kt * 12)) * 28;
        pCfg.armLAng = -95 + Math.sin(kt * 16) * 25;
        pCfg.armRAng = 95 - Math.sin(kt * 16) * 25;
        pCfg.legLAng = Math.sin(kt * 15) * 32;
        pCfg.legRAng = -Math.sin(kt * 15) * 32;
        pCfg.mouthMode = 'panting';
      } else {
        // Grab coffee mug & laptop and blast off frame right!
        const kt = t - 16.8;
        pCfg.x = lerp(1260, 2120, Math.pow(kt / 1.9, 1.35));
        pCfg.hoodieBackwards = true;
        pCfg.oneSock = true;
        pCfg.leanDeg = 26;
        pCfg.tornadoRun = kt > 0.35;
        pCfg.propL = 'mug'; pCfg.mugSpill = true;
        pCfg.propR = 'laptop';
        pCfg.armLAng = -60; pCfg.armLElbow = -45;
        pCfg.armRAng = 42; pCfg.armRElbow = 65;
        pCfg.mouthMode = 'shock_drop';
      }
    }

    // Bed + Nightstand SVG
    const bedSvg = `
      <!-- Soft Floor Contact Shadows -->
      <ellipse cx="${bedX}" cy="${bedY + 34}" rx="295" ry="26" fill="rgba(22,32,44,0.22)"/>
      <ellipse cx="${standX}" cy="${standY + 46}" rx="95" ry="18" fill="rgba(22,32,44,0.20)"/>

      <!-- Headboard & Mattress Frame -->
      <g transform="translate(${bedX}, ${bedY})">
        <rect x="-255" y="-170" width="510" height="175" rx="18" fill="#C99E6F" stroke="${INK}" stroke-width="4.5"/>
        <rect x="-235" y="-150" width="470" height="135" rx="10" fill="#D9B387" stroke="${INK}" stroke-width="3"/>
        <!-- Pillows -->
        <rect x="-200" y="-122" width="195" height="76" rx="22" fill="#FFFDF6" stroke="${INK}" stroke-width="3.8"/>
        <rect x="5" y="-122" width="195" height="76" rx="22" fill="#FFFDF6" stroke="${INK}" stroke-width="3.8"/>
        <!-- Mattress Base -->
        <rect x="-270" y="-42" width="540" height="65" rx="14" fill="#F2E9D8" stroke="${INK}" stroke-width="4.2"/>
        <rect x="-278" y="8" width="556" height="28" rx="8" fill="#B88B5B" stroke="${INK}" stroke-width="4.2"/>
      </g>`;

    const duvetSvg = `
      <g transform="translate(${(bedX + blanketX).toFixed(1)}, ${(bedY + blanketY).toFixed(1)}) rotate(${blanketRot.toFixed(1)})" opacity="${blanketOp.toFixed(2)}">
        <path d="M -274 -84 Q 0 -102 274 -84 L 278 16 Q 0 28 -278 16 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M -274 -84 Q 0 -100 274 -84 L 274 -56 Q 0 -70 -274 -56 Z" fill="#FFFDF6" stroke="${INK}" stroke-width="3.5"/>
        <path d="M -180 -34 Q -60 -20 40 -36 M 80 -28 Q 160 -38 220 -26" fill="none" stroke="#3B5D64" stroke-width="3.5" stroke-linecap="round"/>
      </g>`;

    const nightstandSvg = `
      <g transform="translate(${standX}, ${standY})">
        <rect x="-72" y="-65" width="144" height="110" rx="10" fill="#D2A778" stroke="${INK}" stroke-width="4.2"/>
        <rect x="-56" y="-48" width="112" height="36" rx="5" fill="#E3BE94" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="-30" r="5" fill="${INK}"/>
        <rect x="-56" y="-2" width="112" height="36" rx="5" fill="#E3BE94" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="16" r="5" fill="${INK}"/>
        <!-- Alarm Clock -->
        <g transform="translate(${(-25 + alarmBuzz).toFixed(1)}, -92)">
          <rect x="-38" y="-24" width="76" height="48" rx="10" fill="#2A3342" stroke="${INK}" stroke-width="3.8"/>
          <rect x="-30" y="-16" width="60" height="32" rx="5" fill="#131922"/>
          <text x="0" y="7" text-anchor="middle" font-family="monospace" font-weight="900" font-size="21"
                fill="${(t < 2.5 && Math.floor(t * 6) % 2 === 0) ? '#FF5A36' : '#FF8266'}">${alarmTime}</text>
          ${t < 2.2 ? `
            <path d="M -48 -14 Q -56 -26 -44 -34" fill="none" stroke="#FF5A36" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M 48 -14 Q 56 -26 44 -34" fill="none" stroke="#FF5A36" stroke-width="3.2" stroke-linecap="round"/>` : ''}
        </g>
        <!-- Vibrating Phone on Nightstand -->
        ${!phoneInHand && t < 12.5 ? `
          <g transform="translate(${(34 + phoneBuzz).toFixed(1)}, -75) rotate(-14)">
            <rect x="-18" y="-8" width="38" height="20" rx="4" fill="#1E293B" stroke="${INK}" stroke-width="3.2"/>
            <rect x="-13" y="-5" width="28" height="14" rx="2" fill="#34D399"/>
          </g>
          <!-- Incoming Call Bubble -->
          <g transform="translate(26, -152)">
            <rect x="-78" y="-32" width="156" height="52" rx="14" fill="#1E293B" stroke="${INK}" stroke-width="3.5"/>
            <circle cx="-48" cy="-6" r="13" fill="#22C55E"/>
            <text x="16" y="-10" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="16" fill="#FFFFFF">تماس ورودی</text>
            <text x="16" y="10" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="14" fill="#FBBF24">رئیس</text>
          </g>` : ''}
      </g>`;

    // Extra Beat 2A thought bubble (Fake traffic) & Beat 2B Soundwave blasts
    let beatOverlay = '';
    if (t >= 4.9 && t < 8.3) {
      const pop = easeOutBack((t - 4.9) / 0.25);
      beatOverlay += `
        <g transform="translate(885, 360) scale(${pop.toFixed(3)})">
          <circle cx="85" cy="95" r="9" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
          <circle cx="58" cy="65" r="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
          <rect x="-95" y="-42" width="190" height="82" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
          <text x="0" y="-10" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="18" fill="${INK}">ترافیک سنگین!</text>
          <!-- Tiny vector cars -->
          <rect x="-56" y="6" width="38" height="18" rx="6" fill="#E86A33" stroke="${INK}" stroke-width="2.5"/>
          <rect x="-6" y="6" width="38" height="18" rx="6" fill="#F0B43C" stroke="${INK}" stroke-width="2.5"/>
          <rect x="44" y="6" width="38" height="18" rx="6" fill="#4C757D" stroke="${INK}" stroke-width="2.5"/>
        </g>`;
    }

    if (t >= 8.55 && t < 12.1) {
      const spk = 0.7 + bossTalk * 1.4;
      beatOverlay += `
        <g transform="translate(1245, 515) scale(${spk.toFixed(2)})">
          <path d="M 0 -22 L 26 -42 L 16 -8 L 46 -12 L 18 12 L 34 38 L 0 18" fill="none" stroke="#FF5A36" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M 18 -14 Q 36 0 18 14 M 32 -24 Q 56 0 32 24" fill="none" stroke="#F0B43C" stroke-width="3.6" stroke-linecap="round"/>
        </g>`;
    }

    // Tactical NASA HUD Overlay during Beat 3 (12.50..18.80)
    let hudOverlay = '';
    if (t >= 12.50) {
      const fade = clamp((t - 12.50) / 0.25, 0, 1);
      const c1 = t >= 14.4 ? '✓' : '...';
      const c2 = t >= 15.6 ? 'برعکس!' : '...';
      const c3 = t >= 16.3 ? 'یکیش!' : '...';
      hudOverlay = `
        <g opacity="${(fade * 0.92).toFixed(2)}">
          <rect x="28" y="28" width="1864" height="1024" fill="none" stroke="#E53E3E" stroke-width="5" stroke-dasharray="28 18" opacity="0.55"/>
          <!-- Top-Left Tactical Mission Banner -->
          <g transform="translate(60, 56)">
            <rect x="0" y="0" width="380" height="156" rx="16" fill="rgba(22, 30, 42, 0.90)" stroke="#FF5A36" stroke-width="4"/>
            <circle cx="32" cy="36" r="10" fill="${Math.floor(t * 4) % 2 === 0 ? '#FF5A36' : '#7F1D1D'}"/>
            <text x="200" y="44" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="24" fill="#FFD23F">عملیات نجات شغلی</text>
            <text x="190" y="80" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="20" fill="#E2E8F0">شلوار: ${c1}</text>
            <text x="190" y="109" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="20" fill="${t >= 15.6 ? '#FF8A65' : '#E2E8F0'}">هودی: ${c2}</text>
            <text x="190" y="138" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="20" fill="${t >= 16.3 ? '#FF8A65' : '#E2E8F0'}">کفش: ${c3}</text>
          </g>
        </g>`;
    }

    const stageSvg = `
      ${renderDustMotes(t)}
      ${bedSvg}
      ${nightstandSvg}
      ${RicksRig.renderPouya(pCfg)}
      ${t < 13.7 ? duvetSvg : duvetSvg}
      ${beatOverlay}
    `;

    return { bgId: 'bedroom', bgX: 0, bgW: 1920, stageSvg, hudOverlay, camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // SCENE 2: CITY STREET SPRINT & OBSTACLES (18.80s - 30.80s)
  // =========================================================================
  function renderStreetScene(t, frameIdx, audioData) {
    const progress = clamp((t - 18.80) / 12.00, 0, 1);
    // 4:1 seamless panorama (2064x512) -> at height=1080, width = 4354px
    const panoW = 4354;
    const scrollX = lerp(0, -(panoW - 1920), progress);

    // Camera dynamics (slow-mo puddle leap zoom around 25.55..27.15!)
    let camZoom = 1.04, camX = 960, camY = 540, shakeX = 0, shakeY = 0;
    if (t >= 25.50 && t <= 27.30) {
      const k = Math.sin(((t - 25.50) / 1.80) * Math.PI);
      camZoom = 1.04 + k * 0.16;
      camY = 540 + k * 55;
    }

    // World objects anchored to street coordinates (move left as scrollX shifts!)
    const puddleWorldX = 2135;
    const coneWorldX = 2475;
    const catWorldX = 2640;
    const puddleScreenX = puddleWorldX + scrollX;
    const coneScreenX = coneWorldX + scrollX;
    const catScreenX = catWorldX + scrollX;

    // Pouya runs at screenX ≈ 460 -> 600 across 18.8..27.15, then sprints into office entrance
    let px = lerp(460, 600, clamp((t - 18.80) / 6.75, 0, 1));
    let jumpY = 0;
    let tornado = true;
    let leanDeg = 22;
    let eyeMode = 'bloodshot';
    let mouthMode = 'panting';
    let legLAng = -10, legRAng = 10, legLKnee = 10, legRKnee = 10;

    // Puddle jump window: 25.55..27.15
    if (t >= 25.55 && t <= 27.15) {
      const jk = (t - 25.55) / 1.60;
      jumpY = -Math.sin(jk * Math.PI) * 215;
      tornado = false;
      leanDeg = lerp(-8, 24, jk);
      legLAng = -48; legLKnee = 32;
      legRAng = 54; legRKnee = 22;
      eyeMode = 'bulge';
      mouthMode = 'shock_drop';
      px = 600;
    } else if (t > 27.15) {
      px = lerp(600, 1480, Math.pow(clamp((t - 27.15) / 3.65, 0, 1), 1.15));
    }

    // Cat panic jump when Pouya passes nearby (~27.55..28.45)
    const catJump = (t >= 27.55 && t <= 28.45) ? clamp((t - 27.55) / 0.9, 0, 1) : 0;

    // Dust puffs & coffee splashes behind Pouya
    let fxSvg = '';
    if (tornado) {
      for (let i = 0; i < 4; i++) {
        const age = ((t * 4.5 + i * 0.25) % 1);
        const dx = px - 45 - age * 140;
        const dy = 885 - age * 35 + Math.sin(i * 3) * 10;
        const r = 14 + age * 16;
        fxSvg += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${r.toFixed(1)}" fill="#F4EDE1" stroke="${INK}" stroke-width="2.2" opacity="${(0.75 * (1 - age)).toFixed(2)}"/>`;
      }
      // Speed lines
      for (let i = 0; i < 6; i++) {
        const lx = px - 120 - ((t * 600 + i * 180) % 450);
        const ly = 640 + i * 44;
        fxSvg += `<line x1="${lx}" y1="${ly}" x2="${lx - 95}" y2="${ly}" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
      }
    }

    // Water puddle + slow-mo frozen splash droplets!
    const puddleSvg = `
      <g transform="translate(${puddleScreenX.toFixed(1)}, 912)">
        <ellipse cx="0" cy="0" rx="135" ry="28" fill="#6BB6D6" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="-24" cy="-5" rx="68" ry="11" fill="#A8DCF0" opacity="0.7"/>
        <ellipse cx="32" cy="7" rx="34" ry="6" fill="#A8DCF0" opacity="0.55"/>
        ${(t >= 25.55 && t <= 27.25) ? `
          <circle cx="-65" cy="-48" r="8" fill="#6BB6D6" stroke="${INK}" stroke-width="2.2"/>
          <circle cx="-25" cy="-76" r="11" fill="#6BB6D6" stroke="${INK}" stroke-width="2.4"/>
          <circle cx="28" cy="-64" r="9" fill="#6BB6D6" stroke="${INK}" stroke-width="2.2"/>
          <circle cx="72" cy="-38" r="7" fill="#6BB6D6" stroke="${INK}" stroke-width="2"/>` : ''}
      </g>`;

    const coneSvg = `
      <g transform="translate(${coneScreenX.toFixed(1)}, 895)">
        <ellipse cx="0" cy="8" rx="34" ry="9" fill="rgba(22,32,44,0.22)"/>
        <polygon points="-24,6 24,6 10,-64 -10,-64" fill="#F97316" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="-16,-20 16,-20 13,-38 -13,-38" fill="#FFFDF7"/>
        <rect x="-28" y="2" width="56" height="10" rx="4" fill="#EA580C" stroke="${INK}" stroke-width="3.2"/>
      </g>`;

    // UI Overlays: Snapp/Taxi App Card (20.3..24.5) & Stopwatch (27.8..30.8)
    let hudOverlay = '';
    if (t >= 20.3 && t <= 24.5) {
      const pop = easeOutBack(Math.min((t - 20.3) / 0.25, (24.5 - t) / 0.20));
      const carMove = ((t - 20.3) * 45) % 140;
      hudOverlay += `
        <g transform="translate(1480, 210) scale(${pop.toFixed(3)})">
          <rect x="-240" y="-105" width="480" height="210" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
          <rect x="-240" y="-105" width="480" height="54" rx="18" fill="#1F2937"/>
          <text x="0" y="-70" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="23" fill="#34D399">تاکسی اینترنتی 🚕</text>
          <text x="0" y="-12" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="25" fill="${INK}">راننده در حال دور شدن...</text>
          <text x="0" y="26" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="28" fill="#E53E3E">۱۲ دقیقه تا رسیدن!</text>
          <!-- Road line & tiny car driving AWAY to the right -->
          <line x1="-180" y1="68" x2="180" y2="68" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-150" cy="68" r="9" fill="#34D399" stroke="${INK}" stroke-width="2.5"/>
          <g transform="translate(${(-20 + carMove).toFixed(1)}, 56)">
            <rect x="-24" y="-14" width="48" height="20" rx="7" fill="#F0B43C" stroke="${INK}" stroke-width="2.8"/>
            <circle cx="-12" cy="8" r="6" fill="${INK}"/><circle cx="12" cy="8" r="6" fill="${INK}"/>
          </g>
        </g>`;
    }

    if (t >= 27.6 && t <= 30.8) {
      const pop = easeOutBack((t - 27.6) / 0.22);
      const sec = Math.min(59, 44 + Math.floor((t - 27.6) * 4.5));
      const pulse = 1 + 0.05 * Math.sin(t * 24);
      hudOverlay += `
        <g transform="translate(310, 175) scale(${(pop * pulse).toFixed(3)})">
          <rect x="-170" y="-66" width="340" height="132" rx="22" fill="#1E293B" stroke="#FF5A36" stroke-width="5"/>
          <text x="0" y="-18" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="20" fill="#FCA5A5">زمان باقی‌مانده تا اخراج</text>
          <text x="0" y="34" text-anchor="middle" font-family="monospace" font-weight="900" font-size="44" fill="#FF5A36">09:29:${String(sec).padStart(2, '0')}</text>
        </g>`;
    }

    const stageSvg = `
      <!-- Subtle painted curb & road dashes matching background -->
      <line x1="0" y1="882" x2="1920" y2="882" stroke="rgba(35,44,58,0.12)" stroke-width="3"/>
      ${puddleSvg}
      ${coneSvg}
      ${RicksRig.renderStreetCat(catScreenX, 888, t, catJump)}
      ${fxSvg}
      ${RicksRig.renderPouya({
        t, x: px, y: 895, scale: 0.98,
        jumpY, leanDeg, tornadoRun: tornado,
        hoodieBackwards: true, oneSock: true, messyHair: true,
        eyeMode, browMode: 'furrowed', mouthMode,
        legLAng, legLKnee, legRAng, legRKnee,
        armLAng: -75, armLElbow: -45, armRAng: 65, armRElbow: 65,
        propL: 'mug', mugSpill: true, propR: 'laptop',
        sweatBurst: true,
      })}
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

    if (t < 31.35) {
      // Bursting through glass door on left
      const k = clamp((t - 30.80) / 0.55, 0, 1);
      doorSwing = easeOutBack(k);
      px = lerp(180, 480, k);
      leanDeg = 22;
      armLAng = -110; armRAng = 110;
      shakeX = Math.sin(t * 90) * 6 * (1 - k);
    } else if (t < 35.40) {
      // Long floor skid across hallway!
      const k = easeOutCubic((t - 31.35) / 4.05);
      doorSwing = clamp(1 - (t - 31.35) * 0.8, 0, 1);
      px = lerp(480, 1180, k);
      skidLen = px - 420;
      leanDeg = lerp(-26, 0, k);
      legLAng = -32; legRAng = 30;
      armLAng = -95 + Math.sin(t * 20) * 28;
      armRAng = 95 - Math.sin(t * 20) * 28;
      eyeMode = 'wince'; mouthMode = 'awkward_wavy';
    } else if (t < 37.45) {
      // Deep breath + finger snap -> MAGIC HAIR COMB SPARKLE!
      px = 1180;
      skidLen = 760;
      const snap = t >= 36.15;
      messyHair = !snap;
      sweatBurst = !snap;
      eyeMode = snap ? 'smug' : 'closed';
      browMode = snap ? 'smug' : 'normal';
      mouthMode = snap ? 'smug_grin' : 'neutral';
      armRAng = snap ? 115 : 42;
      armLAng = -28;
      squashY = snap ? 1.0 + 0.08 * Math.exp(-(t - 36.15) * 6) : 1.0 - 0.04 * Math.sin((t - 35.4) * 3);
      if (t >= 36.15 && t <= 37.35) {
        sparkleAlpha = Math.sin(((t - 36.15) / 1.20) * Math.PI);
      }
      camZoom = lerp(1.0, 1.22, easeInOut((t - 35.4) / 2.0));
      camX = lerp(960, 1150, easeInOut((t - 35.4) / 2.0));
    } else {
      // Cool guy swagger strut toward conference door in back!
      const k = clamp((t - 37.45) / 2.95, 0, 1);
      px = lerp(1180, 1480, k);
      skidLen = 760;
      messyHair = false; sweatBurst = false;
      eyeMode = 'smug'; browMode = 'smug'; mouthMode = 'smug_grin';
      const walk = Math.sin(t * 9);
      legLAng = walk * 24; legRAng = -walk * 24;
      armLAng = -walk * 22 - 15; armRAng = walk * 22 + 20;
      camZoom = lerp(1.22, 1.38, k);
      camX = lerp(1150, 1280, k);
    }

    const skidSvg = skidLen > 10 ? `
      <path d="M 410 882 L ${(410 + skidLen).toFixed(1)} 882" stroke="#1E2633" stroke-width="8" stroke-linecap="round" opacity="0.32" stroke-dasharray="180 12 80 8"/>
      <path d="M 435 896 L ${(435 + skidLen).toFixed(1)} 896" stroke="#E84B3C" stroke-width="5" stroke-linecap="round" opacity="0.25"/>` : '';

    const doorPanelSvg = `
      <g transform="translate(320, 115) skewY(-8) scale(${(1 - doorSwing * 0.65).toFixed(3)}, 1)">
        <rect x="0" y="0" width="125" height="765" fill="rgba(186, 224, 232, 0.30)" stroke="#334155" stroke-width="7"/>
        <rect x="96" y="355" width="12" height="84" rx="5" fill="#94A3B8" stroke="#334155" stroke-width="3"/>
      </g>`;

    const sparkleSvg = sparkleAlpha > 0.02 ? `
      <g transform="translate(${px}, 565)" opacity="${sparkleAlpha.toFixed(2)}">
        <path d="M -70 -20 L -64 -38 L -58 -20 L -40 -14 L -58 -8 L -64 10 L -70 -8 L -88 -14 Z" fill="#FFD23F" stroke="${INK}" stroke-width="2.5"/>
        <path d="M 75 -35 L 80 -50 L 85 -35 L 100 -30 L 85 -25 L 80 -10 L 75 -25 L 60 -30 Z" fill="#FFD23F" stroke="${INK}" stroke-width="2.5"/>
        <path d="M 10 -75 L 14 -88 L 18 -75 L 31 -71 L 18 -67 L 14 -54 L 10 -67 L -3 -71 Z" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2"/>
      </g>` : '';

    const stageSvg = `
      ${skidSvg}
      ${doorPanelSvg}
      ${RicksRig.renderPouya({
        t, x: px, y: 890, scale: 1.0,
        leanDeg, squashX, squashY,
        hoodieBackwards: true, oneSock: true, messyHair,
        eyeMode, browMode, mouthMode,
        legLAng, legLKnee, legRAng, legRKnee,
        armLAng, armLElbow: -25, armRAng, armRElbow: 45,
        propL: 'mug', propR: 'laptop',
        sweatBurst,
      })}
      ${sparkleSvg}
    `;

    return { bgId: 'hallway', bgX: 0, bgW: 1920, stageSvg, hudOverlay: '', camZoom, camX, camY, shakeX, shakeY };
  }

  // =========================================================================
  // SCENE 4: CONFERENCE ROOM TWIST & OUTRO (40.40s - 64.00s)
  // =========================================================================
  function renderConferenceScene(t, frameIdx, audioData) {
    const pouyaTalk = (audioData.pouyaMouth[frameIdx] || 0);
    const bossTalk = (audioData.bossMouth[frameIdx] || 0);

    let camZoom = 1.0, camX = 960, camY = 540, shakeX = 0, shakeY = 0;

    if (t < 42.90) {
      camZoom = lerp(1.06, 1.0, easeOutCubic((t - 40.40) / 0.8));
    } else if (t < 44.90) {
      // Slow awkward pull-back on empty room
      camZoom = lerp(1.04, 0.98, clamp((t - 42.9) / 2.0, 0, 1));
    } else if (t < 51.00) {
      // Zoom toward Google Meet wall monitor + cricket on table
      const k = easeOutCubic((t - 44.90) / 0.45);
      camZoom = lerp(1.0, 1.44, k);
      camX = lerp(960, 995, k);
      camY = lerp(540, 445, k);
    } else if (t < 56.75) {
      // EXTREME RICKS-CLIPS DEADPAN FACE CLOSEUP!
      camZoom = 2.42;
      camX = 1365;
      camY = 635;
    } else {
      // Wide outro + faceplant thud shake!
      const k = easeOutCubic((t - 56.75) / 0.4);
      camZoom = lerp(2.20, 1.02, k);
      camX = lerp(1365, 960, k);
      camY = lerp(635, 540, k);
      if (t >= 60.55 && t <= 61.0) {
        const dt = t - 60.55;
        shakeX = Math.sin(dt * 85) * 9 * Math.exp(-dt * 8);
        shakeY = Math.cos(dt * 95) * 12 * Math.exp(-dt * 8);
      }
    }

    // Pouya Pose in Conference Room
    let pCfg = {
      t, x: 1365, y: 885, scale: 1.02, flipX: true,
      hoodieBackwards: true, oneSock: true, messyHair: false,
      propL: 'mug', propR: 'laptop',
    };

    if (t < 42.90) {
      // Struts in arms wide cheering "Salam be hame!"
      const k = clamp((t - 40.40) / 1.1, 0, 1);
      pCfg.x = lerp(1660, 1365, easeOutCubic(k));
      pCfg.eyeMode = 'normal'; pCfg.browMode = 'normal';
      pCfg.mouthMode = 'happy_open'; pCfg.mouthOpen = pouyaTalk;
      pCfg.armLAng = -110; pCfg.armLElbow = -20;
      pCfg.armRAng = 105; pCfg.armRElbow = 20;
    } else if (t < 44.90) {
      // Frozen stunned realizing room is empty!
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'skyhigh';
      pCfg.mouthMode = 'awkward_wavy'; pCfg.mouthOpen = pouyaTalk;
      pCfg.lookX = Math.sin((t - 42.9) * 5) * 7;
      pCfg.armLAng = -55; pCfg.armRAng = 45;
    } else if (t < 51.00) {
      // Staring up at screen while Boss asks why he's at the office
      pCfg.eyeMode = 'bloodshot'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.lookX = -7; pCfg.lookY = -4;
      pCfg.armLAng = -20; pCfg.armRAng = 22;
    } else if (t < 56.75) {
      // Extreme tight deadpan + twitch + single sweat drop!
      pCfg.eyeMode = 'deadpan'; pCfg.browMode = 'flat';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.mouthOpen = pouyaTalk;
      pCfg.eyelidTwitch = t >= 52.10 && t <= 52.65;
      pCfg.singleSweat = clamp((t - 51.3) / 4.8, 0, 1);
      pCfg.blush = true;
      pCfg.armLAng = -18; pCfg.armRAng = 18;
    } else if (t < 60.55) {
      // Defeated slump
      pCfg.eyeMode = 'closed'; pCfg.browMode = 'worried';
      pCfg.mouthMode = 'flat_deadpan'; pCfg.headTilt = -12;
      pCfg.armLAng = -12; pCfg.armRAng = 12;
      pCfg.propL = null; pCfg.propR = null;
    } else {
      // FACEPLANT ONTO TABLE! Feet planted right beside table right edge (1405, 885)
      pCfg.faceplant = true;
      pCfg.x = 1405;
      pCfg.y = 885;
    }

    // Giant Google Meet Wall Monitor (centered cleanly on teal back wall!)
    const screenOn = t >= 41.5;
    const bossSpeaking = bossTalk > 0.08;
    const monitorSvg = `
      <g transform="translate(940, 325)">
        <!-- Screen mount shadow -->
        <rect x="-350" y="-190" width="700" height="390" rx="16" fill="rgba(22,32,44,0.18)" transform="translate(8, 12)"/>
        <!-- Sleek bezel -->
        <rect x="-350" y="-190" width="700" height="390" rx="14" fill="#1E2530" stroke="${INK}" stroke-width="5"/>
        <rect x="-332" y="-172" width="664" height="332" rx="8" fill="${screenOn ? '#111827' : '#263140'}"/>
        ${screenOn ? `
          <!-- Top Google Meet Header -->
          <rect x="-332" y="-172" width="664" height="38" rx="6" fill="#1F2937"/>
          <circle cx="-304" cy="-153" r="6" fill="#EF4444"/>
          <text x="0" y="-148" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="16" fill="#F8FAFC">جلسه هفتگی تیم — آنلاین</text>
          <text x="290" y="-148" text-anchor="middle" font-family="monospace" font-weight="700" font-size="15" fill="#94A3B8">09:30</text>

          <!-- 4 Video Call Tiles -->
          <!-- Tile 1: BOSS IN BATHROBE -->
          <g transform="translate(-164, -64)">
            ${RicksRig.renderMeetTileCharacter('boss', t, bossTalk, frameIdx)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="${bossSpeaking ? '#22C55E' : '#475569'}" stroke-width="${bossSpeaking ? 5 : 2.5}"/>
            <rect x="-72" y="32" width="102" height="20" rx="5" fill="rgba(15,23,42,0.75)"/>
            <text x="-21" y="46" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">آقای کریمی (رئیس)</text>
          </g>
          <!-- Tile 2: Sara -->
          <g transform="translate(10, -64)">
            ${RicksRig.renderMeetTileCharacter('sara', t, 0, frameIdx)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="#475569" stroke-width="2.5"/>
            <rect x="-72" y="32" width="52" height="20" rx="5" fill="rgba(15,23,42,0.75)"/>
            <text x="-46" y="46" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">سارا</text>
          </g>
          <!-- Tile 3: Reza -->
          <g transform="translate(-164, 62)">
            ${RicksRig.renderMeetTileCharacter('reza', t, 0, frameIdx)}
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="none" stroke="#475569" stroke-width="2.5"/>
            <rect x="-72" y="32" width="52" height="20" rx="5" fill="rgba(15,23,42,0.75)"/>
            <text x="-46" y="46" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#FFFDF7">رضا</text>
          </g>
          <!-- Tile 4: Empty Pouya slot -->
          <g transform="translate(10, 62)">
            <rect x="-80" y="-56" width="160" height="112" rx="10" fill="#1E293B" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6 4"/>
            <circle cx="0" cy="-12" r="20" fill="#334155"/>
            <text x="0" y="28" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="13" fill="#FBBF24">پویا (آفلاین!)</text>
          </g>
          <!-- Right side Live Chat Alert -->
          <g transform="translate(212, -2)">
            <rect x="-102" y="-118" width="204" height="236" rx="10" fill="#F8FAFC"/>
            <text x="0" y="-88" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="15" fill="${INK}">چت جلسه</text>
            <rect x="-88" y="-66" width="176" height="58" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
            <text x="0" y="-42" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="13" fill="#92400E">امروز جلسه آنلاینه!</text>
            <text x="0" y="-22" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#B45309">همه از خونه وصلن ☕</text>
            <rect x="-88" y="8" width="176" height="44" rx="8" fill="#E2E8F0"/>
            <text x="0" y="35" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="700" font-size="12" fill="#334155">پویا کجایی؟ 🤔</text>
          </g>
          <!-- Bottom Meet Control Bar -->
          <circle cx="-40" cy="179" r="11" fill="#EF4444"/><circle cx="0" cy="179" r="11" fill="#374151"/><circle cx="40" cy="179" r="11" fill="#374151"/>
        ` : ''}
      </g>`;

    // Sleek 2D Faux-3D Oak Conference Table + Empty Chairs
    function drawChair(cx, cy) {
      return `
        <g transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="48" rx="34" ry="8" fill="rgba(22,32,44,0.18)"/>
          <line x1="-18" y1="14" x2="-22" y2="46" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <line x1="18" y1="14" x2="22" y2="46" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <rect x="-26" y="-48" width="52" height="54" rx="10" fill="${TEAL}" stroke="${INK}" stroke-width="3.6"/>
          <rect x="-30" y="2" width="60" height="16" rx="6" fill="#3D5F66" stroke="${INK}" stroke-width="3.6"/>
        </g>`;
    }

    const tableSvg = `
      <!-- Back row empty chairs -->
      ${drawChair(680, 675)}
      ${drawChair(860, 675)}
      ${drawChair(1040, 675)}
      <!-- Conference Table Shadow -->
      <ellipse cx="900" cy="872" rx="450" ry="34" fill="rgba(22,32,44,0.24)"/>
      <!-- Table Legs -->
      <rect x="520" y="740" width="22" height="128" rx="6" fill="#334155" stroke="${INK}" stroke-width="4"/>
      <rect x="1250" y="740" width="22" height="128" rx="6" fill="#334155" stroke="${INK}" stroke-width="4"/>
      <!-- Tabletop -->
      <polygon points="480,705 1310,705 1370,748 430,748" fill="#DCBA8E" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>
      <rect x="430" y="748" width="940" height="22" rx="5" fill="#BE9664" stroke="${INK}" stroke-width="4.2"/>
      <!-- Tiny forgotten laptop & water bottle on floor if dropped -->
      ${t >= 56.8 ? `<rect x="1420" y="868" width="56" height="14" rx="4" fill="#374151" stroke="${INK}" stroke-width="3"/>` : ''}
    `;

    // Cricket hopping during awkward silence (44.8..51.0)
    const cricketSvg = (t >= 44.8 && t <= 51.0)
      ? RicksRig.renderCricket(790 - (t - 44.8) * 18, 704, t)
      : '';

    // Impact dust puff when Pouya faceplants at 60.55
    let faceplantDust = '';
    if (t >= 60.55 && t <= 61.4) {
      const k = (t - 60.55) / 0.85;
      faceplantDust = `
        <g opacity="${(1 - k).toFixed(2)}">
          <circle cx="${1160 - k*60}" cy="${705 - k*25}" r="${18 + k*14}" fill="#FFFDF7" stroke="${INK}" stroke-width="2.5"/>
          <circle cx="${1320 + k*50}" cy="${705 - k*20}" r="${15 + k*12}" fill="#FFFDF7" stroke="${INK}" stroke-width="2.5"/>
        </g>`;
    }

    // Final Notification Bubble & Outro Stamp
    let hudOverlay = '';
    if (t >= 62.15) {
      const pop = easeOutBack((t - 62.15) / 0.25);
      hudOverlay += `
        <g transform="translate(1585, 165) scale(${pop.toFixed(3)})">
          <rect x="-250" y="-65" width="500" height="130" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
          <circle cx="204" cy="-22" r="15" fill="#22C55E"/>
          <text x="0" y="-15" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="900" font-size="22" fill="${INK}">پیام جدید از رئیس</text>
          <text x="0" y="28" text-anchor="middle" font-family="Estedad, Tahoma" font-weight="800" font-size="23" fill="#E86A33">باشه... ۵ دقیقه دیگه آنلاین شو!</text>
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
  // KINETIC RICKS-CLIPS PERSIAN CAPTIONS
  // =========================================================================
  function renderCaptions(t, audioData) {
    const cap = audioData.captions.find(c => t >= c.start && t <= c.end);
    if (!cap) return '';
    const age = t - cap.start;
    const pop = easeOutBack(Math.min(age / 0.14, 1));
    const fadeOut = clamp((cap.end - t) / 0.08, 0, 1);
    const hl = cap.highlight || '';

    let textHtml = cap.text;
    if (hl && cap.text.includes(hl)) {
      const color = cap.speaker === 'boss' ? '#FF6B4A' : '#FFD23F';
      textHtml = cap.text.replace(
        hl,
        `<span style="color:${color}; font-size:1.12em; display:inline-block; transform:scale(1.06);">${hl}</span>`
      );
    }

    const borderCol = cap.speaker === 'boss' ? '#FF5A36' : '#232C3A';
    return `
      <div style="
        position:absolute; left:50%; bottom:52px;
        transform:translateX(-50%) scale(${pop.toFixed(3)});
        opacity:${fadeOut.toFixed(2)};
        max-width:1420px; padding:12px 30px;
        background:rgba(20, 27, 38, 0.86);
        border:3.5px solid ${borderCol};
        border-radius:20px;
        box-shadow:0 10px 28px rgba(0,0,0,0.34);
        font-family:'Estedad', 'Tahoma', sans-serif;
        font-weight:900; font-size:44px; line-height:1.35;
        color:#FFFDF8; direction:rtl; text-align:center;
        white-space:nowrap;
        text-shadow:0 3px 0 #0F172A;
      ">${textHtml}</div>`;
  }

  function renderFrameState(t, frameIdx, audioData) {
    let scene;
    if (t < 18.80) scene = renderBedroomScene(t, frameIdx, audioData);
    else if (t < 30.80) scene = renderStreetScene(t, frameIdx, audioData);
    else if (t < 40.40) scene = renderHallwayScene(t, frameIdx, audioData);
    else scene = renderConferenceScene(t, frameIdx, audioData);

    // Subtle global scene fade transitions only on major location jumps (3 frames ~ 0.1s whip fade)
    let flashOpacity = 0;
    for (const cutT of [18.80, 30.80, 40.40]) {
      const d = Math.abs(t - cutT);
      if (d < 0.09) flashOpacity = Math.max(flashOpacity, (1 - d / 0.09) * 0.35);
    }

    const { bgId, bgX, bgW, camZoom, camX, camY, shakeX, shakeY } = scene;
    const tx = 960 - camX * camZoom + shakeX;
    const ty = 540 - camY * camZoom + shakeY;

    const stageInner = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        ${scene.stageSvg}
      </svg>`;

    const hudSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
        ${scene.hudOverlay}
        <rect x="0" y="0" width="1920" height="1080" fill="none" stroke="rgba(20,28,38,0.10)" stroke-width="26"/>
        ${flashOpacity > 0.01 ? `<rect x="0" y="0" width="1920" height="1080" fill="#FFFDF7" opacity="${flashOpacity.toFixed(2)}"/>` : ''}
      </svg>`;

    const captionHtml = renderCaptions(t, audioData);
    return {
      bgId, bgX, bgW,
      camTransform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${camZoom.toFixed(4)})`,
      stageInner, hudSvg, captionHtml
    };
  }

  global.RicksScenes = { renderFrameState };
})(window);
