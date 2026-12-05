(() => {
  const canvas = document.getElementById("studio-bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;

  const PALETTES = {
    dark: {
      starColors: [
        [255, 255, 255], // diamond white
        [204, 228, 255], // Vega blue-white
        [255, 228, 186], // warm champagne gold
        [176, 236, 224], // celestial mint-cyan
        [226, 214, 255]  // soft starlight lavender
      ],
      constellation: [198, 224, 255],
      ambientConstellationAlpha: 0.13,
      hoverConstellationAlpha: 0.36,
      arcPrimary: "rgba(186, 214, 255, 0.11)",
      arcSecondary: "rgba(232, 198, 152, 0.095)",
      arcTick: "rgba(202, 224, 255, 0.16)",
      orbColor: [232, 206, 162],
      meteorHead: "rgba(255, 255, 255, 0.98)",
      meteorMid: "rgba(196, 224, 255, 0.55)",
      meteorTail: "rgba(156, 198, 255, 0)",
      glintColor: "rgba(234, 244, 255, ",
      nebulaA: "rgba(42, 88, 162, 0.24)",
      nebulaB: "rgba(34, 122, 126, 0.18)",
      nebulaC: "rgba(138, 102, 174, 0.14)",
      nebulaGold: "rgba(210, 158, 96, 0.09)",
      starAlphaScale: 1
    },
    light: {
      starColors: [
        [26, 48, 66],
        [36, 86, 76],
        [146, 94, 62],
        [56, 78, 112],
        [44, 56, 68]
      ],
      constellation: [44, 78, 88],
      ambientConstellationAlpha: 0.11,
      hoverConstellationAlpha: 0.28,
      arcPrimary: "rgba(44, 78, 88, 0.11)",
      arcSecondary: "rgba(146, 94, 62, 0.095)",
      arcTick: "rgba(44, 78, 88, 0.16)",
      orbColor: [146, 94, 62],
      meteorHead: "rgba(31, 75, 64, 0.8)",
      meteorMid: "rgba(31, 75, 64, 0.35)",
      meteorTail: "rgba(31, 75, 64, 0)",
      glintColor: "rgba(44, 86, 78, ",
      nebulaA: "rgba(120, 168, 204, 0.15)",
      nebulaB: "rgba(108, 168, 152, 0.14)",
      nebulaC: "rgba(198, 162, 134, 0.12)",
      nebulaGold: "rgba(196, 156, 112, 0.08)",
      starAlphaScale: 0.72
    }
  };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let ambientEdges = [];
  let meteors = [];
  let meteorSparks = [];
  let rafId = null;
  let lastTime = 0;
  let elapsed = 0;
  let nextMeteorIn = 2.2;

  const pointer = {
    x: -9999,
    y: -9999,
    tx: -9999,
    ty: -9999,
    normX: 0,
    normY: 0,
    targetNormX: 0,
    targetNormY: 0,
    active: false,
    strength: 0
  };

  function isDark() {
    return document.documentElement.dataset.theme !== "light";
  }

  function getPalette() {
    return isDark() ? PALETTES.dark : PALETTES.light;
  }

  function createStars() {
    const area = width * height;
    const total = Math.max(150, Math.min(320, Math.round(area / 4300)));
    const next = [];

    for (let i = 0; i < total; i += 1) {
      const roll = Math.random();
      const layer = roll < 0.5 ? 0 : roll < 0.84 ? 1 : 2;
      const depth =
        layer === 0
          ? 0.2 + Math.random() * 0.24
          : layer === 1
            ? 0.5 + Math.random() * 0.28
            : 0.82 + Math.random() * 0.18;
      const radius =
        layer === 0
          ? 0.5 + Math.random() * 0.55
          : layer === 1
            ? 0.95 + Math.random() * 0.8
            : 1.55 + Math.random() * 1.1;

      let x = Math.random() * width;
      let y = Math.random() * height;
      // Richer diagonal Milky Way clustering
      if (Math.random() < 0.38) {
        const u = Math.random();
        const bandY = height * (0.88 - u * 0.76);
        const spread = (Math.random() - 0.5 + (Math.random() - 0.5)) * height * 0.24;
        x = u * width;
        y = (bandY + spread + height) % height;
      }

      next.push({
        baseX: x,
        baseY: y,
        x,
        y,
        depth,
        layer,
        radius,
        driftX: (Math.random() - 0.5) * 0.03 * depth,
        driftY: (-0.012 - Math.random() * 0.022) * depth,
        twinkleSpeed: 0.75 + Math.random() * 2.0,
        twinklePhase: Math.random() * Math.PI * 2,
        baseAlpha:
          layer === 0
            ? 0.34 + Math.random() * 0.34
            : layer === 1
              ? 0.56 + Math.random() * 0.34
              : 0.82 + Math.random() * 0.18,
        colorIdx: Math.floor(Math.random() * 5),
        hasGlint: layer === 2 && Math.random() < 0.68
      });
    }

    stars = next;

    // Pre-build a few poetic ambient constellations from bright/mid stars
    const candidates = stars
      .map((star, idx) => ({ star, idx }))
      .filter(({ star }) => star.layer >= 1);
    const edges = [];
    const degree = new Map();
    const minDist = 48;
    const maxDist = 132;

    for (let i = 0; i < candidates.length && edges.length < 28; i += 1) {
      const a = candidates[i];
      if ((degree.get(a.idx) || 0) >= 2) continue;

      let best = null;
      let bestD = Infinity;
      for (let j = i + 1; j < candidates.length; j += 1) {
        const b = candidates[j];
        if ((degree.get(b.idx) || 0) >= 2) continue;
        // Prefer same depth tier so parallax stays cohesive
        if (Math.abs(a.star.depth - b.star.depth) > 0.26) continue;
        const d = Math.hypot(a.star.baseX - b.star.baseX, a.star.baseY - b.star.baseY);
        if (d >= minDist && d <= maxDist && d < bestD) {
          bestD = d;
          best = b;
        }
      }

      if (best) {
        edges.push({ a: a.idx, b: best.idx, phase: Math.random() * Math.PI * 2 });
        degree.set(a.idx, (degree.get(a.idx) || 0) + 1);
        degree.set(best.idx, (degree.get(best.idx) || 0) + 1);
      }
    }

    ambientEdges = edges;
  }

  function spawnMeteor(originX, originY) {
    const startX = typeof originX === "number" ? originX : width * (0.08 + Math.random() * 0.82);
    const startY = typeof originY === "number" ? originY : height * (0.04 + Math.random() * 0.34);
    const angle = Math.PI * (0.14 + Math.random() * 0.14);
    const speed = 760 + Math.random() * 320;
    const length = 135 + Math.random() * 95;

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length,
      age: 0,
      maxAge: 0.82 + Math.random() * 0.42
    });

    if (meteors.length > 4) meteors.shift();
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
    if (reducedMotion) {
      drawFrame(0);
    }
  }

  // Layer 1: Richer cosmic Milky Way nebula veil
  function drawNebula(palette, t) {
    const driftX = Math.sin(t * 0.07) * width * 0.032;
    const driftY = Math.cos(t * 0.055) * height * 0.025;
    const scale = Math.max(width, height);

    const clouds = [
      { x: width * 0.14 + driftX, y: height * 0.2 + driftY, r: scale * 0.44, color: palette.nebulaA },
      { x: width * 0.86 - driftX, y: height * 0.78 - driftY, r: scale * 0.46, color: palette.nebulaB },
      { x: width * 0.82 + driftX * 0.5, y: height * 0.18 - driftY * 0.6, r: scale * 0.36, color: palette.nebulaC },
      { x: width * 0.18 - driftX * 0.4, y: height * 0.82 + driftY * 0.5, r: scale * 0.34, color: palette.nebulaGold }
    ];

    for (let i = 0; i < clouds.length; i += 1) {
      const c = clouds[i];
      const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      grad.addColorStop(0, c.color);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
  }

  // Layer 2: Swiss Observatory Astrolabe / Celestial Coordinate Arcs
  function drawCelestialArcs(palette, t) {
    const px = -pointer.normX * 12;
    const py = -pointer.normY * 12;
    const baseR = Math.min(width, height) * 0.56;

    const systems = [
      {
        cx: width * 0.04 + px,
        cy: height * 0.54 + py,
        r1: baseR * 0.72,
        r2: baseR * 0.94,
        rot: t * 0.018,
        tickStart: -0.95,
        tickEnd: 0.95,
        orbAngle: -0.45 + Math.sin(t * 0.14) * 0.55
      },
      {
        cx: width * 0.96 + px * 0.85,
        cy: height * 0.46 + py * 0.85,
        r1: baseR * 0.66,
        r2: baseR * 0.88,
        rot: -t * 0.015,
        tickStart: Math.PI - 0.95,
        tickEnd: Math.PI + 0.95,
        orbAngle: Math.PI + 0.38 + Math.cos(t * 0.12) * 0.5
      }
    ];

    ctx.save();
    for (let i = 0; i < systems.length; i += 1) {
      const sys = systems[i];

      // Outer fine solid celestial ring
      ctx.beginPath();
      ctx.arc(sys.cx, sys.cy, sys.r2, 0, Math.PI * 2);
      ctx.strokeStyle = palette.arcPrimary;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Inner delicate dashed ecliptic ring
      ctx.save();
      ctx.setLineDash([3, 7]);
      ctx.lineDashOffset = -t * (i === 0 ? 5 : -4);
      ctx.beginPath();
      ctx.arc(sys.cx, sys.cy, sys.r1, 0, Math.PI * 2);
      ctx.strokeStyle = palette.arcSecondary;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      // Precision observatory degree tick marks along the visible arc
      const tickCount = 26;
      ctx.strokeStyle = palette.arcTick;
      for (let k = 0; k <= tickCount; k += 1) {
        const a = sys.tickStart + ((sys.tickEnd - sys.tickStart) * k) / tickCount + sys.rot * 0.35;
        const isMajor = k % 5 === 0;
        const len = isMajor ? 7.5 : 3.5;
        const x1 = sys.cx + Math.cos(a) * (sys.r2 - len);
        const y1 = sys.cy + Math.sin(a) * (sys.r2 - len);
        const x2 = sys.cx + Math.cos(a) * sys.r2;
        const y2 = sys.cy + Math.sin(a) * sys.r2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = isMajor ? 1.0 : 0.65;
        ctx.stroke();
      }

      // Tiny luminous celestial pearl gliding gently along the inner orbital ring
      const ox = sys.cx + Math.cos(sys.orbAngle) * sys.r1;
      const oy = sys.cy + Math.sin(sys.orbAngle) * sys.r1;
      const [or, og, ob] = palette.orbColor;

      if (isDark()) {
        const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, 11);
        glow.addColorStop(0, `rgba(${or}, ${og}, ${ob}, 0.45)`);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ox, oy, 11, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(ox, oy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${or}, ${og}, ${ob}, 0.88)`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(ox, oy, 5.2, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${or}, ${og}, ${ob}, 0.32)`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGlint(x, y, size, alpha, colorPrefix) {
    ctx.save();
    ctx.strokeStyle = `${colorPrefix}${(alpha * 0.62).toFixed(3)})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
    ctx.restore();
  }

  function updateAndDrawMeteors(palette, dt) {
    if (!reducedMotion && dt > 0) {
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        spawnMeteor();
        nextMeteorIn = 3.5 + Math.random() * 4.0;
      }
    }

    // Update & draw stardust sparks shed by meteors
    for (let i = meteorSparks.length - 1; i >= 0; i -= 1) {
      const sp = meteorSparks[i];
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        meteorSparks.splice(i, 1);
        continue;
      }
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      const a = (1 - sp.age / sp.maxAge) * 0.65;
      ctx.fillStyle = isDark()
        ? `rgba(224, 238, 255, ${a.toFixed(3)})`
        : `rgba(31, 75, 64, ${(a * 0.7).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = meteors.length - 1; i >= 0; i -= 1) {
      const m = meteors[i];
      m.age += dt;
      if (m.age >= m.maxAge) {
        meteors.splice(i, 1);
        continue;
      }

      m.x += m.vx * dt;
      m.y += m.vy * dt;

      if (!reducedMotion && Math.random() < 0.38 && meteorSparks.length < 36) {
        meteorSparks.push({
          x: m.x,
          y: m.y,
          vx: (Math.random() - 0.5) * 18,
          vy: (Math.random() - 0.5) * 18,
          r: 0.6 + Math.random() * 0.7,
          age: 0,
          maxAge: 0.35 + Math.random() * 0.3
        });
      }

      const progress = m.age / m.maxAge;
      const fade = Math.sin(progress * Math.PI);
      const spd = Math.hypot(m.vx, m.vy) || 1;
      const tailX = m.x - (m.vx / spd) * m.length * (0.68 + 0.32 * fade);
      const tailY = m.y - (m.vy / spd) * m.length * (0.68 + 0.32 * fade);

      const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, palette.meteorHead);
      grad.addColorStop(0.32, palette.meteorMid);
      grad.addColorStop(1, palette.meteorTail);

      ctx.save();
      ctx.globalAlpha = fade;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.fillStyle = palette.meteorHead;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 1.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawFrame(dt) {
    const palette = getPalette();
    elapsed += dt;

    if (pointer.active) {
      pointer.strength += (1 - pointer.strength) * Math.min(1, dt * 6);
      if (pointer.x < -5000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      } else {
        const lerp = Math.min(1, dt * 10);
        pointer.x += (pointer.tx - pointer.x) * lerp;
        pointer.y += (pointer.ty - pointer.y) * lerp;
      }
      pointer.normX += (pointer.targetNormX - pointer.normX) * Math.min(1, dt * 4.5);
      pointer.normY += (pointer.targetNormY - pointer.normY) * Math.min(1, dt * 4.5);
    } else {
      pointer.strength += (0 - pointer.strength) * Math.min(1, dt * 2.8);
      pointer.normX += (0 - pointer.normX) * Math.min(1, dt * 2);
      pointer.normY += (0 - pointer.normY) * Math.min(1, dt * 2);
    }

    ctx.clearRect(0, 0, width, height);
    drawNebula(palette, elapsed);
    drawCelestialArcs(palette, elapsed);

    const stepScale = dt * 60;
    const parallaxMax = 28;
    const revealRadius = 210;
    const revealRadiusSq = revealRadius * revealRadius;
    const activeStars = [];

    // Update & project 3-depth parallax stars
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      if (!reducedMotion && dt > 0) {
        s.baseX += s.driftX * stepScale;
        s.baseY += s.driftY * stepScale;
        if (s.baseX < -20) s.baseX = width + 20;
        if (s.baseX > width + 20) s.baseX = -20;
        if (s.baseY < -20) s.baseY = height + 20;
        if (s.baseY > height + 20) s.baseY = -20;
      }

      s.x = s.baseX - pointer.normX * parallaxMax * s.depth;
      s.y = s.baseY - pointer.normY * parallaxMax * s.depth;
    }

    // Draw permanent gentle ambient constellations first (brighten smoothly near cursor)
    const [cr, cg, cb] = palette.constellation;
    ctx.lineWidth = 0.65;
    for (let i = 0; i < ambientEdges.length; i += 1) {
      const e = ambientEdges[i];
      const sa = stars[e.a];
      const sb = stars[e.b];
      if (!sa || !sb) continue;
      // Skip wrapped edges across viewport seam
      if (Math.abs(sa.x - sb.x) > 190 || Math.abs(sa.y - sb.y) > 190) continue;

      const breath = 0.65 + 0.35 * Math.sin(elapsed * 0.6 + e.phase);
      let boost = 0;
      if (pointer.strength > 0.02) {
        const mx = (sa.x + sb.x) * 0.5;
        const my = (sa.y + sb.y) * 0.5;
        const d = Math.hypot(mx - pointer.x, my - pointer.y);
        if (d < revealRadius) {
          boost = (1 - d / revealRadius) * pointer.strength * 0.24;
        }
      }
      const alpha = palette.ambientConstellationAlpha * breath + boost;
      ctx.beginPath();
      ctx.moveTo(sa.x, sa.y);
      ctx.lineTo(sb.x, sb.y);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
      ctx.stroke();
    }

    // Draw stars + collect cursor-awakened stars
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      let proximity = 0;
      if (pointer.strength > 0.02 && s.layer >= 1) {
        const dx = s.x - pointer.x;
        const dy = s.y - pointer.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < revealRadiusSq) {
          proximity = Math.pow(1 - Math.sqrt(dSq) / revealRadius, 1.3) * pointer.strength;
          activeStars.push({ star: s, proximity });
        }
      }

      const twinkle = 0.66 + 0.34 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase);
      const alpha = Math.min(1, (s.baseAlpha * twinkle + proximity * 0.45) * palette.starAlphaScale);
      const [r, g, b] = palette.starColors[s.colorIdx];
      const drawR = s.radius * (1 + proximity * 0.35);

      if ((s.layer === 2 || proximity > 0.22) && isDark()) {
        const glowR = drawR * (3.6 + proximity * 2.4);
        const glowGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowR);
        glowGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.44).toFixed(3)})`);
        glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, drawR, 0, Math.PI * 2);
      ctx.fill();

      if (s.hasGlint || proximity > 0.5) {
        const glintSize = (s.hasGlint ? 5.2 + twinkle * 2.8 : 4) + proximity * 5;
        drawGlint(s.x, s.y, glintSize, alpha * (s.hasGlint ? 0.8 : proximity), palette.glintColor);
      }
    }

    // Hover-awakened fine silver constellation filaments (only star-to-star)
    if (activeStars.length >= 2) {
      const maxEdge = 148;
      const maxEdgeSq = maxEdge * maxEdge;
      ctx.lineWidth = 0.72;

      for (let i = 0; i < activeStars.length; i += 1) {
        const a = activeStars[i];
        let links = 0;
        for (let j = i + 1; j < activeStars.length && links < 3; j += 1) {
          const b = activeStars[j];
          const dx = a.star.x - b.star.x;
          const dy = a.star.y - b.star.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxEdgeSq) {
            const distFade = 1 - Math.sqrt(dSq) / maxEdge;
            const alpha = distFade * Math.min(a.proximity, b.proximity) * palette.hoverConstellationAlpha * 2.1;
            if (alpha > 0.01) {
              ctx.beginPath();
              ctx.moveTo(a.star.x, a.star.y);
              ctx.lineTo(b.star.x, b.star.y);
              ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(0.5, alpha).toFixed(3)})`;
              ctx.stroke();
              links += 1;
            }
          }
        }
      }
    }

    updateAndDrawMeteors(palette, dt);
  }

  function loop(now) {
    if (document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    drawFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotion || document.hidden || rafId !== null) return;
    lastTime = 0;
    rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("resize", resize);

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
      pointer.targetNormX = (event.clientX / Math.max(1, width) - 0.5) * 2;
      pointer.targetNormY = (event.clientY / Math.max(1, height) - 0.5) * 2;
      pointer.active = true;
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  window.addEventListener("blur", () => {
    pointer.active = false;
  });

  window.addEventListener(
    "pointerdown",
    (event) => {
      if (reducedMotion) return;
      if (event.target.closest(".cv-sheet, .studio-bar, .page-dock")) return;
      spawnMeteor(event.clientX, event.clientY);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  reducedMotionQuery.addEventListener?.("change", (event) => {
    reducedMotion = event.matches;
    if (reducedMotion) {
      stop();
      drawFrame(0);
    } else {
      start();
    }
  });

  new MutationObserver(() => {
    if (reducedMotion) {
      drawFrame(0);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  resize();
  if (reducedMotion) {
    drawFrame(0);
  } else {
    start();
  }
})();
