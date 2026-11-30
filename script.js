/* =====================================================================
   A Little Place for Malak — script.js
   Vanilla JS, no dependencies.

   Sections
   01 Helpers            05 Modal manager       09 Journey
   02 Content            06 Typewriter          10 Secret surprise
   03 Particle engine    07 Welcome / reveal    11 Envelope
   04 Scene (stars…)     08 Cards + surprises   12 Music
   ===================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ------------------------------------------------------------------
     01 Helpers
     ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReduced = () => reducedQuery.matches;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /** Returns a function that gives the next item, never repeating the same one back to back. */
  function makeDeck(list) {
    let bag = [];
    let last = null;
    return () => {
      if (!bag.length) {
        bag = shuffle(list.slice());
        if (bag.length > 1 && bag[bag.length - 1] === last) {
          [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
        }
      }
      last = bag.pop();
      return last;
    };
  }

  function restartClass(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth; // reflow so the animation replays
    el.classList.add(cls);
  }

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  /* ------------------------------------------------------------------
     02 Content
     ------------------------------------------------------------------ */
  const COMPLIMENTS = [
    'ضحكتك لحالها بتقدر تغيّر يوم كامل.',
    'إنتِ أجمل من كل الكلام اللي ممكن ينحكى.',
    'وجودك بالدنيا إشي بستاهل الحمد.',
    'يا حظ الأيام اللي بتشوف ابتسامتك.',
    'إنتِ حلوة حتى بأيام تعبك.',
    'قلبي دايمًا بتمنالك الخير والفرحة.',
    'في إشي بعيونك بيخلي الدنيا أهدى.',
    'حتى لو الطريق صعب، إنتِ أقوى منه بكتير.',
    'طيبة قلبك أحلى من أي زينة.',
    'كل ما بفكر فيكي، بحس إنو الدنيا لسا بخير.',
    'إنتِ مش بس جميلة.. إنتِ مريحة وبتشبهي الأمان.',
    'ذكاءك بيخليني أفتخر فيكي أكتر كل يوم.',
    'صوتك لحالو بيهدّي أصعب الأيام.',
    'الدنيا بتحلى لما بتضحكي.',
    'تعبك مش رح يروح هدر، وكل سهرة بتسهريها بتقرّبك من حلمك.',
    'إنتِ الصدفة اللي ما كنت بحلم فيها.. بس ربنا أكرمني فيها.',
    'لو بإيدي أعطيكي كل الراحة بالدنيا، لعطيتك ياها.',
    'عيونك بتحكي أحلى من ألف كلمة.',
    'إنتِ هدية حلوة إجت بوقتها الصح.',
    'اسمك بيشبهك.. ملاك بكل معنى الكلمة.',
    'بتستاهلي كل إشي حلو بهالدنيا.',
    'إنتِ السبب إنو أيامي بتحلى.'
  ];

  const SECRET_NOTES = [
    'إنتِ أحلى إشي صار معي.. وبس.',
    'كل تعب بتتعبيه بحس فيه، وكل نجاح إلك بحس إنو إلي.',
    'حتى وإنتِ مرهقة، بتضلي أجمل شخص بعيني.',
    'ما بدي منك إشي.. بس تكوني بخير وتضلي تضحكي.',
    'إنتِ بيتي لما الدنيا بتصير زحمة.',
    'اسمك لحالو بيطلع منه الدفا.',
    'خليكي متأكدة.. في قلب بيدعيلك كل يوم.',
    'لو الدنيا كلها تعبت، إنتِ بتضلي الراحة.',
    'وجودك بحياتي نعمة، وبشكر ربنا عليها كل يوم.',
    'إنتِ الحلم اللي بتمنى أضل أحميه.'
  ];

  const STEP_NOTES = [
    'خطوة حلوة.. كمّلي 💗',
    'شايفتك وإنتِ بتتقدمي، وفخور فيكي.',
    'مش لازم تركضي.. المهم ما توقفي.',
    'قربتي أكتر مما بتتخيلي ✨',
    'كمان شوي وبتشوفي حلمك قدامك.',
    'هاي الرحلة بقلبي وصلتيها من زمان.. والباقي بس وقت 🎓'
  ];

  const MESSAGES = {
    rose: 'لو الورد بيعرف يحكي، كان كل يوم حكى عن جمالك يا ملك.',
    kiss: 'هاي بوسة صغيرة، والباقي محفوظ لوقت ما نتلاقى ❤️',
    hug: 'يا ريت المسافة تختفي للحظة، وأقدر أحضنك وأحكيلك إن كل إشي رح يكون بخير.',
    secret: 'من بين كل تفاصيل يومي، إنتِ من أجمل الأشياء اللي بتخليني أبتسم.',
    hugSection: 'اعتبري هاد حضن طويل مني إلك.. لحد ما يخف التعب وترجع ابتسامتك. ❤️'
  };

  // The big secret lives only here — it is never in the HTML before the button is pressed.
  const SECRET_MAIN = 'بحبك يا أم أحمد ❤️';
  const SECRET_SUB = 'ويا أجمل صدفة وأحلى حكاية بحياتي.. ربنا يخليكي لقلبي يا ملك. ❤️';

  const nextCompliment = makeDeck(COMPLIMENTS);
  const nextSecretNote = makeDeck(SECRET_NOTES);

  /* ------------------------------------------------------------------
     03 Particle engine (two canvases: background + front)
     Pre-rendered sprites + a hard particle cap keep it light.
     ------------------------------------------------------------------ */
  const FX = (() => {
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif';
    const HEART_PATH = new Path2D('M50 88 C20 62 6 44 6 28 C6 14 17 6 29 6 C38 6 46 11 50 19 C54 11 62 6 71 6 C83 6 94 14 94 28 C94 44 80 62 50 88Z');
    const COLORS = {
      heart: ['#ff8fb8', '#ff5c9a', '#ffc2dd', '#d9a6ff', '#f7c6a8', '#ff7fb2'],
      sparkle: ['#fff6c9', '#ffd6ec', '#ffffff', '#e8d4ff'],
      petal: ['#ff9ec4', '#ff6fa3', '#ffc2dd', '#f58bb5'],
      dot: ['#ffd6ec', '#ffe9a8', '#e0ccff']
    };
    const cache = new Map();

    function makeSprite(kind, color) {
      const key = kind + '|' + color;
      if (cache.has(key)) return cache.get(key);
      const size = 64;
      const c = document.createElement('canvas');
      c.width = c.height = size * DPR;
      const g = c.getContext('2d');
      g.scale(DPR, DPR);
      g.translate(size / 2, size / 2);

      if (kind === 'heart') {
        g.shadowColor = color; g.shadowBlur = 10; g.fillStyle = color;
        g.save(); g.scale(0.4, 0.4); g.translate(-50, -47); g.fill(HEART_PATH); g.restore();
        g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.4)';
        g.beginPath(); g.ellipse(-8, -9, 5, 3, -0.6, 0, Math.PI * 2); g.fill();
      } else if (kind === 'sparkle') {
        const r = 22;
        g.shadowColor = color; g.shadowBlur = 12; g.fillStyle = color;
        g.beginPath();
        g.moveTo(0, -r);
        g.quadraticCurveTo(r * 0.12, -r * 0.12, r, 0);
        g.quadraticCurveTo(r * 0.12, r * 0.12, 0, r);
        g.quadraticCurveTo(-r * 0.12, r * 0.12, -r, 0);
        g.quadraticCurveTo(-r * 0.12, -r * 0.12, 0, -r);
        g.fill();
      } else if (kind === 'petal') {
        const r = 20;
        g.shadowColor = color; g.shadowBlur = 4; g.fillStyle = color;
        g.beginPath();
        g.moveTo(0, -r);
        g.bezierCurveTo(r * 0.95, -r * 0.5, r * 0.7, r * 0.75, 0, r);
        g.bezierCurveTo(-r * 0.7, r * 0.75, -r * 0.95, -r * 0.5, 0, -r);
        g.fill();
        g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(0, -r * 0.7); g.lineTo(0, r * 0.7); g.stroke();
      } else if (kind === 'dot') {
        const grad = g.createRadialGradient(0, 0, 0, 0, 0, 18);
        grad.addColorStop(0, color); grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad; g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill();
      } else if (kind === 'emoji') {
        g.font = '38px ' + EMOJI_FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(color, 0, 2);
      }
      cache.set(key, c);
      return c;
    }

    function spriteFor(kind) {
      if (kind.indexOf('e:') === 0) return makeSprite('emoji', kind.slice(2));
      const arr = COLORS[kind];
      return makeSprite(kind, arr ? pick(arr) : '#ffffff');
    }

    function makeLayer(id, max) {
      const canvas = document.getElementById(id);
      return { canvas, ctx: canvas.getContext('2d'), list: [], max, w: 0, h: 0, dirty: false };
    }
    const back = makeLayer('fxBack', 90);
    const front = makeLayer('fxFront', 720);
    const layers = [back, front];

    function resize() {
      layers.forEach((L) => {
        L.w = window.innerWidth;
        L.h = window.innerHeight;
        L.canvas.width = Math.round(L.w * DPR);
        L.canvas.height = Math.round(L.h * DPR);
        L.dirty = true;
      });
    }

    function spawn(L, o) {
      if (L.list.length >= L.max) return;
      o.t = 0;
      o.rot = o.rot || 0; o.vr = o.vr || 0; o.vx = o.vx || 0; o.vy = o.vy || 0;
      o.g = o.g || 0; o.drag = o.drag || 0; o.ph = o.ph || 0;
      o.alpha = o.alpha === undefined ? 1 : o.alpha;
      o.fadeIn = o.fadeIn || 0.2; o.fadeOut = o.fadeOut || 0.6;
      L.list.push(o);
      L.dirty = true;
    }

    /* ---- spawners ---- */
    function floater(L, kind, { alpha = 0.6, size = [14, 28], speed = [35, 80] } = {}) {
      const sp = rand(speed[0], speed[1]);
      const s = rand(size[0], size[1]);
      spawn(L, {
        sp: spriteFor(kind), size: s, x: rand(0, L.w), y: L.h + s, vy: -sp,
        life: (L.h + s * 2) / sp, rot: rand(-0.4, 0.4), vr: rand(-0.4, 0.4),
        sway: rand(10, 28), swayF: rand(0.8, 1.8), ph: rand(0, 6.28), alpha, fadeIn: 1, fadeOut: 1.5
      });
    }
    function faller(L, kind, { alpha = 0.8, size = [16, 26], speed = [40, 90] } = {}) {
      const sp = rand(speed[0], speed[1]);
      const s = rand(size[0], size[1]);
      spawn(L, {
        sp: spriteFor(kind), size: s, x: rand(0, L.w), y: -s, vy: sp, vx: rand(-12, 18),
        life: (L.h + s * 2) / sp, rot: rand(0, 6.28), vr: rand(-2, 2),
        sway: rand(18, 40), swayF: rand(1, 2.2), ph: rand(0, 6.28), alpha, fadeIn: 0.6, fadeOut: 1
      });
    }
    function twinkle(L) {
      spawn(L, {
        sp: spriteFor('sparkle'), size: rand(8, 18), x: rand(0, L.w), y: rand(0, L.h * 0.8),
        life: rand(1.6, 3), alpha: 0.8, fadeIn: 0.7, fadeOut: 0.9, pulse: true, vr: rand(-0.5, 0.5)
      });
    }

    function burst(x, y, o = {}) {
      const {
        count = 60, kinds = ['heart', 'sparkle'], speed = [120, 420], size = [14, 32], life = [1.6, 3],
        g = -25, drag = 1.4, spread = Math.PI * 2, angle = -Math.PI / 2, alpha = 1, layer = front
      } = o;
      let n = count; let sp = speed;
      if (isReduced()) { n = Math.min(n, 6); sp = [0, 20]; }
      for (let i = 0; i < n; i++) {
        const a = angle + (Math.random() - 0.5) * spread;
        const v = rand(sp[0], sp[1]);
        const l = rand(life[0], life[1]);
        spawn(layer, {
          sp: spriteFor(pick(kinds)), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g, drag,
          size: rand(size[0], size[1]), life: l, rot: rand(-0.5, 0.5), vr: rand(-1.5, 1.5),
          alpha, fadeIn: 0.08, fadeOut: Math.min(1, l * 0.5), pulse: Math.random() < 0.25
        });
      }
    }
    const explosion = (x, y, o = {}) => burst(x, y, Object.assign(
      { count: 140, kinds: ['heart', 'heart', 'heart', 'sparkle', 'dot'], speed: [140, 560], size: [14, 36] }, o));

    /* ---- emitters (continuous effects) ---- */
    const emitters = [];
    function emit(duration, rate, fn) {
      if (isReduced()) return { stop() {} };
      const e = { left: duration, rate, acc: 0, fn, dead: false };
      emitters.push(e);
      return { stop() { e.dead = true; } };
    }
    const rateScale = () => (window.innerWidth < 640 ? 0.6 : 1);

    function rise({ duration = 3, rate = 20, kinds = ['heart'], alpha = 0.9, size = [14, 32], speed = [70, 170] } = {}) {
      return emit(duration, rate * rateScale(), () => floater(front, pick(kinds), { alpha, size, speed }));
    }
    function rain({ duration = 4, rate = 6, kinds = ['petal'] } = {}) {
      return emit(duration, rate * rateScale(), () => faller(front, pick(kinds), { alpha: 0.9, size: [16, 28], speed: [70, 150] }));
    }
    function fountain(x, y, { duration = 3, rate = 24, kinds = ['heart', 'sparkle'] } = {}) {
      return emit(duration, rate * rateScale(), () => {
        const l = rand(1.6, 2.8);
        spawn(front, {
          sp: spriteFor(pick(kinds)), x: x + rand(-24, 24), y, vx: rand(-70, 70), vy: -rand(140, 300), g: 60,
          size: rand(14, 30), life: l, rot: rand(-0.5, 0.5), vr: rand(-1, 1), fadeIn: 0.1, fadeOut: l * 0.5
        });
      });
    }

    /* ---- ambient (background layer) ---- */
    let mode = 'off';
    const acc = { h: 0, p: 0, s: 0 };
    function setAmbient(m) { mode = m; }
    function ambientTick(dt) {
      if (mode === 'off' || isReduced()) return;
      const k = window.innerWidth < 640 ? 0.6 : 1;
      acc.h += dt * k; acc.s += dt * k; acc.p += dt * k;
      if (acc.h > (mode === 'welcome' ? 0.9 : 1.1)) { acc.h = 0; floater(back, 'heart'); }
      if (acc.s > 0.55) { acc.s = 0; twinkle(back); }
      if (mode === 'site' && acc.p > 1.4) { acc.p = 0; faller(back, 'petal', { alpha: 0.7 }); }
    }

    /* ---- main loop ---- */
    function stepLayer(L, dt) {
      const ctx = L.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, L.canvas.width, L.canvas.height);
      const list = L.list;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.t += dt;
        if (p.t >= p.life) { list[i] = list[list.length - 1]; list.pop(); continue; }
        if (p.drag) { const k = Math.max(0, 1 - p.drag * dt); p.vx *= k; p.vy *= k; }
        p.vy += p.g * dt;
        p.x += p.vx * dt + (p.sway ? Math.sin(p.t * p.swayF + p.ph) * p.sway * dt : 0);
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        const a = p.alpha * Math.min(1, p.t / p.fadeIn) * Math.min(1, (p.life - p.t) / p.fadeOut);
        if (a <= 0.01) continue;
        const sz = p.size * (p.pulse ? 1 + 0.15 * Math.sin(p.t * 7) : 1);
        const cs = Math.cos(p.rot) * DPR; const sn = Math.sin(p.rot) * DPR;
        ctx.globalAlpha = a;
        ctx.setTransform(cs, sn, -sn, cs, p.x * DPR, p.y * DPR);
        ctx.drawImage(p.sp, -sz / 2, -sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
      L.dirty = list.length > 0;
    }

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        ambientTick(dt);
        for (let i = emitters.length - 1; i >= 0; i--) {
          const e = emitters[i];
          e.left -= dt; e.acc += dt * e.rate;
          while (e.acc >= 1) { e.acc -= 1; e.fn(); }
          if (e.left <= 0 || e.dead) emitters.splice(i, 1);
        }
        layers.forEach((L) => { if (L.list.length || L.dirty) stepLayer(L, dt); });
      }
      requestAnimationFrame(frame);
    }

    function init() {
      resize();
      let t;
      window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(resize, 150); });
      requestAnimationFrame(frame);
    }

    return { init, burst, explosion, rise, rain, fountain, setAmbient };
  })();

  /* ------------------------------------------------------------------
     04 Scene: stars + butterflies
     ------------------------------------------------------------------ */
  function buildStars() {
    const wrap = $('#stars');
    const n = window.innerWidth < 640 ? 45 : 85;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.style.cssText =
        '--s:' + rand(1, 3).toFixed(1) + 'px;--d:' + rand(2.5, 6).toFixed(1) + 's;--dl:-' + rand(0, 6).toFixed(1) + 's;' +
        'left:' + rand(0, 100).toFixed(1) + '%;top:' + rand(0, 78).toFixed(1) + '%';
      frag.appendChild(s);
    }
    wrap.appendChild(frag);
  }

  const BF_COLORS = [['#ffb3d9', '#ff7fb8'], ['#d8c2ff', '#a98bff'], ['#ffe0ec', '#ffa9cf'], ['#ffd9a8', '#ffb28a'], ['#c9b3ff', '#ff9ccf']];
  const WING = '<path d="M32 24C20 4 2 6 6 22C8 32 22 34 32 26Z" fill="var(--c1)"/><path d="M32 26C22 34 12 46 22 44C30 42 32 34 32 26Z" fill="var(--c2)"/>';
  const BUTTERFLY_SVG =
    '<svg viewBox="0 0 64 48" aria-hidden="true" focusable="false">' +
    '<g><g class="wing">' + WING + '</g></g>' +
    '<g transform="translate(64 0) scale(-1 1)"><g class="wing">' + WING + '</g></g>' +
    '<rect x="31" y="14" width="2" height="22" rx="1" fill="#6a3fb0"/></svg>';
  let butterflyCount = 0;

  function spawnButterflies(n) {
    const wrap = $('#butterflies');
    const flies = ['flyA', 'flyB', 'flyC'];
    for (let i = 0; i < n; i++) {
      const c = pick(BF_COLORS);
      const b = document.createElement('div');
      b.className = 'butterfly';
      b.style.cssText =
        '--c1:' + c[0] + ';--c2:' + c[1] + ';--sz:' + Math.round(rand(26, 46)) + 'px;--top:' + Math.round(rand(14, 66)) + 'vh;' +
        '--dur:' + Math.round(rand(16, 30)) + 's;--delay:-' + Math.round(rand(0, 20)) + 's;--fly:' + flies[(butterflyCount++) % 3];
      b.innerHTML = BUTTERFLY_SVG;
      wrap.appendChild(b);
    }
  }

  function observeReveals() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in-view')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     05 Modal manager (focus trap, ESC, backdrop click, focus restore)
     ------------------------------------------------------------------ */
  const Modal = (() => {
    let active = null;
    let lastFocus = null;
    let onCloseCb = null;
    let closing = false;

    const dialogOf = (el) => (el.matches('[role="dialog"]') ? el : $('[role="dialog"]', el));

    function open(el, trigger, onClose) {
      if (active) finish(active, true);
      lastFocus = trigger || document.activeElement;
      onCloseCb = onClose || null;
      closing = false;
      el.hidden = false;
      el.classList.remove('is-closing');
      void el.offsetWidth;
      el.classList.add('is-open');
      document.body.classList.add('modal-open');
      active = el;
      const d = dialogOf(el);
      if (d) d.focus({ preventScroll: true });
    }

    function finish(el, immediate) {
      el.hidden = true;
      el.classList.remove('is-open', 'is-closing');
      document.body.classList.remove('modal-open');
      const cb = onCloseCb; onCloseCb = null;
      if (cb) cb();
      if (!immediate && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      if (active === el) active = null;
      closing = false;
    }

    function close() {
      if (!active || closing) return;
      closing = true;
      const el = active;
      el.classList.remove('is-open');
      el.classList.add('is-closing');
      setTimeout(() => finish(el, false), isReduced() ? 0 : 340);
    }

    document.addEventListener('click', (e) => {
      if (active && e.target.closest('[data-close]') && active.contains(e.target)) close();
    });
    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        const d = dialogOf(active);
        const f = $$('button:not([disabled]):not([hidden]), [href], [tabindex]:not([tabindex="-1"])', active)
          .filter((n) => n.offsetParent !== null || n === d);
        if (!f.length) { e.preventDefault(); return; }
        const first = f[0]; const lastEl = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === d)) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });

    return { open, close, isOpen: () => !!active };
  })();

  /* ------------------------------------------------------------------
     06 Typewriter (slices the string, so Arabic letters keep joining correctly)
     ------------------------------------------------------------------ */
  function graphemes(s) {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment(s), (x) => x.segment);
    }
    return Array.from(s);
  }

  function typeText(el, text, { speed = 60, startDelay = 0 } = {}) {
    const g = graphemes(text);
    let i = 0; let timer = null; let resolve;
    const done = new Promise((r) => { resolve = r; });
    el.textContent = '';
    if (isReduced()) { el.textContent = text; resolve(true); return { done, cancel() {} }; }
    el.classList.add('is-typing');
    const tick = () => {
      i++;
      el.textContent = g.slice(0, i).join('');
      if (i >= g.length) { el.classList.remove('is-typing'); resolve(true); return; }
      timer = setTimeout(tick, speed * rand(0.7, 1.3));
    };
    timer = setTimeout(tick, startDelay);
    return { done, cancel() { clearTimeout(timer); el.classList.remove('is-typing'); resolve(false); } };
  }

  /** Builds a "ghost + live" pair so the layout is reserved before typing starts. */
  function prepTyped(el, fullText) {
    el.textContent = '';
    const ghost = document.createElement('span'); ghost.className = 'ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.textContent = fullText;
    const live = document.createElement('span'); live.className = 'live';
    el.append(ghost, live);
    return live;
  }

  /* ------------------------------------------------------------------
     07 Welcome → reveal main site
     ------------------------------------------------------------------ */
  const welcome = $('#welcome');
  const site = $('#site');
  const enterBtn = $('#enterBtn');
  let entered = false;

  async function enterSite() {
    if (entered) return;
    entered = true;
    enterBtn.disabled = true;
    const c = centerOf(enterBtn);

    welcome.classList.add('is-leaving');
    FX.explosion(c.x, c.y, { count: 150 });
    FX.rise({ duration: 3.5, rate: 26 });
    FX.rain({ duration: 5, rate: 7 });
    $('#flowers').classList.add('is-bloom');
    spawnButterflies(6);
    FX.setAmbient('site');

    await wait(isReduced() ? 0 : 750);
    welcome.hidden = true;
    site.hidden = false;
    window.scrollTo(0, 0);
    void site.offsetWidth;
    site.classList.add('is-in');
    site.focus({ preventScroll: true });
    observeReveals();
  }
  enterBtn.addEventListener('click', enterSite);

  /* ------------------------------------------------------------------
     08 Cards + romantic surprise buttons
     ------------------------------------------------------------------ */
  const modalEl = $('#modal');
  const CARD_FX = [
    { kinds: ['heart', 'sparkle', 'heart'], rise: ['heart', 'sparkle'] },
    { kinds: ['heart', 'heart', 'e:❤️', 'sparkle'], rise: ['heart'] },
    { kinds: ['petal', 'sparkle', 'e:🌷', 'heart'], rise: ['petal', 'heart'] },
    { kinds: ['e:😂', 'heart', 'sparkle', 'e:🤭'], rise: ['e:😂', 'heart'] },
    { kinds: ['e:💌', 'heart', 'heart', 'sparkle'], rise: ['heart', 'e:💌'] }
  ];

  $$('.card').forEach((card, idx) => {
    card.addEventListener('click', () => {
      $('#modalIcon').textContent = card.dataset.icon;
      $('#modalTitle').textContent = card.dataset.title;
      $('#modalText').textContent = card.dataset.text;
      modalEl.dataset.variant = String(idx + 1);
      Modal.open(modalEl, card);

      const cfg = CARD_FX[idx];
      const { x, y } = centerOf($('.modal__dialog', modalEl));
      setTimeout(() => {
        FX.burst(x, y, { count: 56, kinds: cfg.kinds, speed: [120, 380], size: [16, 34] });
        FX.rise({ duration: 3, rate: 12, kinds: cfg.rise });
      }, isReduced() ? 0 : 250);
    });
  });

  /* ---- surprise stage ---- */
  const stage = $('#stage');
  const stageArt = $('#stageArt');
  const stageMsg = $('#stageMsg');
  let stageTyper = null;

  function ensureVisible(el) {
    const r = el.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight - 20) {
      el.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'center' });
    }
  }

  function setStage(artHTML, msg, { type = false } = {}) {
    if (stageTyper) { stageTyper.cancel(); stageTyper = null; }
    stageArt.innerHTML = artHTML;
    stageMsg.classList.remove('is-typing', 'swap');
    if (type) stageTyper = typeText(stageMsg, msg, { speed: 62, startDelay: 300 });
    else { stageMsg.textContent = msg; restartClass(stageMsg, 'swap'); }
    ensureVisible(stage);
  }

  function roseSVG() {
    const ring = (n, offset, cy, rx, ry, fill, start) => {
      let s = '';
      for (let k = 0; k < n; k++) {
        const a = offset + (360 / n) * k;
        s += '<g transform="rotate(' + a + ' 100 90)"><ellipse class="pt" style="--i:' + (start + k * 0.4).toFixed(1) +
          '" cx="100" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + fill + ')"/></g>';
      }
      return s;
    };
    return '<svg class="rose" viewBox="0 0 200 250" aria-hidden="true" focusable="false">' +
      '<path class="stem" pathLength="1" d="M100 120C96 170 106 205 100 248" stroke="#79b08f" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse class="leaf" cx="102" cy="190" rx="26" ry="9" fill="#79b08f" transform="rotate(-28 102 190)"/>' +
      '<ellipse class="leaf" cx="98" cy="214" rx="24" ry="8" fill="#6aa583" transform="rotate(205 98 214)"/>' +
      ring(5, 0, 52, 30, 40, 'rg1', 0) + ring(5, 36, 62, 24, 32, 'rg2', 2) + ring(3, 0, 72, 17, 24, 'rg3', 4) +
      '<g transform="rotate(0 100 90)"><circle class="pt" style="--i:6" cx="100" cy="90" r="11" fill="url(#rg3)"/></g>' +
      '<g transform="rotate(0 100 90)"><path class="pt" style="--i:6.5" d="M94 90a6 6 0 1 1 6 6" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '</svg>';
  }

  function kissHTML() {
    let s = '<div class="kiss-wrap"><div class="kiss-main">😘</div>';
    for (let i = 0; i < 8; i++) {
      s += '<span class="kiss-pop" style="--dx:' + Math.round(rand(-110, 110)) + 'px;--dl:' + (0.2 + i * 0.22).toFixed(2) + 's;--rot:' + Math.round(rand(-25, 25)) + 'deg">' + (i % 2 ? '💋' : '💗') + '</span>';
    }
    return s + '</div>';
  }

  const HEART_MINI = '<svg class="mini-heart" viewBox="0 0 100 94" aria-hidden="true" focusable="false"><path d="M50 88C20 62 6 44 6 28C6 14 17 6 29 6C38 6 46 11 50 19C54 11 62 6 71 6C83 6 94 14 94 28C94 44 80 62 50 88Z" fill="url(#hg)"/><ellipse cx="29" cy="25" rx="10" ry="5.5" transform="rotate(-35 29 25)" fill="#fff" opacity=".45"/></svg>';

  const SURPRISES = {
    rose() {
      setStage(roseSVG(), MESSAGES.rose);
      const { x, y } = centerOf(stageArt);
      FX.rain({ duration: 4.5, rate: 9, kinds: ['petal'] });
      setTimeout(() => FX.burst(x, y, { count: 36, kinds: ['petal', 'sparkle'], speed: [80, 260], g: 60 }), isReduced() ? 0 : 1500);
    },
    kiss() {
      setStage(kissHTML(), MESSAGES.kiss);
      const { x, y } = centerOf(stageArt);
      FX.burst(x, y, { count: 36, kinds: ['e:💋', 'heart', 'heart', 'e:😘'], speed: [120, 380], size: [20, 38] });
      FX.rise({ duration: 3, rate: 18, kinds: ['heart', 'heart', 'e:💋'] });
    },
    hug() {
      setStage(HEART_MINI, MESSAGES.hug);
      const { x, y } = centerOf(stageArt);
      FX.fountain(x, y, { duration: 3.2, rate: 24 });
      FX.rise({ duration: 3, rate: 14 });
    },
    secret() {
      setStage('<span class="sparkle-big">✨</span>', MESSAGES.secret, { type: true });
      const { x, y } = centerOf(stageArt);
      FX.burst(x, y, { count: 34, kinds: ['sparkle', 'sparkle', 'dot', 'heart'], speed: [60, 260], g: -10 });
    },
    again() {
      setStage('<span class="pulse-emoji">💗</span>', nextCompliment());
      const { x, y } = centerOf(stageArt);
      FX.burst(x, y, { count: 18, kinds: ['heart', 'sparkle'], speed: [80, 300] });
    }
  };

  $$('[data-surprise]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fn = SURPRISES[btn.dataset.surprise];
      if (fn) fn();
    });
  });

  /* ---- special hug section ---- */
  const hugStage = $('#hugStage');
  const hugMsg = $('#hugMsg');
  let hugTimer = null;

  $('#hugBtn').addEventListener('click', () => {
    const { x, y } = centerOf($('#hugBtn'));
    hugMsg.textContent = MESSAGES.hugSection;
    restartClass(hugMsg, 'show');
    hugStage.classList.add('is-hugging');
    FX.fountain(x, y, { duration: 4, rate: 26 });
    FX.burst(x, y, { count: 40, kinds: ['heart', 'sparkle', 'dot'], speed: [100, 340] });
    clearTimeout(hugTimer);
    hugTimer = setTimeout(() => hugStage.classList.remove('is-hugging'), 6500);
  });

  /* ------------------------------------------------------------------
     09 Journey (symbolic steps only — no dates, no percentages)
     ------------------------------------------------------------------ */
  (() => {
    const fill = $('#trackFill');
    const stars = $$('#milestones span');
    const noteEl = $('#stepNote');
    const btn = $('#stepBtn');
    const cap = $('#cap');
    const TOTAL = stars.length;
    let step = 0;

    function render() {
      fill.style.setProperty('--p', (8 + (step / TOTAL) * 92) + '%');
      stars.forEach((s, i) => s.classList.toggle('on', i < step));
      btn.textContent = step >= TOTAL ? 'ابدئي رحلة جديدة 🔁' : 'خدي خطوة صغيرة 👣';
    }
    render();

    btn.addEventListener('click', () => {
      if (step >= TOTAL) { step = 0; noteEl.textContent = ''; render(); return; }
      step++;
      render();
      noteEl.textContent = STEP_NOTES[step - 1];
      restartClass(noteEl, 'swap');
      restartClass(cap, 'is-toss');
      const { x, y } = centerOf(fill);
      const edge = fill.getBoundingClientRect();
      const ex = document.dir === 'rtl' || getComputedStyle(document.body).direction === 'rtl' ? edge.left : edge.right;
      FX.burst(ex || x, y, { count: step >= TOTAL ? 120 : 22, kinds: step >= TOTAL ? ['e:🎓', 'heart', 'sparkle', 'dot'] : ['sparkle', 'heart'], speed: [80, step >= TOTAL ? 520 : 240] });
    });
  })();

  /* ------------------------------------------------------------------
     10 The secret love surprise
     ------------------------------------------------------------------ */
  (() => {
    const overlay = $('#secret');
    const mainEl = $('#secretMain');
    const subEl = $('#secretSub');
    const moreBtn = $('#secretMore');
    const noteEl = $('#secretNote');
    let run = 0;
    let typers = [];
    let emitter = null;

    function stop() {
      run++;
      typers.forEach((t) => t.cancel());
      typers = [];
      if (emitter) { emitter.stop(); emitter = null; }
    }

    async function openSecret(trigger) {
      stop();
      const my = run;
      const alive = () => my === run;

      mainEl.classList.remove('is-done');
      const liveMain = prepTyped(mainEl, SECRET_MAIN);
      const liveSub = prepTyped(subEl, SECRET_SUB);
      noteEl.textContent = '';
      moreBtn.hidden = true;

      Modal.open(overlay, trigger, stop);

      await wait(isReduced() ? 0 : 900);
      if (!alive()) return;

      FX.explosion(window.innerWidth / 2, window.innerHeight * 0.47, { count: 280, speed: [160, 700], size: [14, 40], life: [2, 4.5] });
      emitter = FX.rise({ duration: Infinity, rate: 34, kinds: ['heart', 'heart', 'heart', 'sparkle', 'dot'], alpha: 0.95, size: [12, 34], speed: [80, 220] });

      const t1 = typeText(liveMain, SECRET_MAIN, { speed: 150 });
      typers.push(t1);
      if (!(await t1.done) || !alive()) return;
      mainEl.classList.add('is-done');
      FX.burst(window.innerWidth / 2, window.innerHeight * 0.47, { count: 60, kinds: ['sparkle', 'heart'], speed: [100, 420] });

      await wait(isReduced() ? 0 : 500);
      if (!alive()) return;
      const t2 = typeText(liveSub, SECRET_SUB, { speed: 58 });
      typers.push(t2);
      if (!(await t2.done) || !alive()) return;

      await wait(isReduced() ? 0 : 350);
      if (!alive()) return;
      moreBtn.hidden = false;
    }

    $('#secretBtn').addEventListener('click', (e) => openSecret(e.currentTarget));

    moreBtn.addEventListener('click', () => {
      noteEl.textContent = nextSecretNote();
      restartClass(noteEl, 'swap');
      const { x, y } = centerOf(moreBtn);
      FX.burst(x, y, { count: 40, kinds: ['heart', 'sparkle', 'heart'], speed: [100, 380] });
    });
  })();

  /* ------------------------------------------------------------------
     11 Secret envelope
     ------------------------------------------------------------------ */
  (() => {
    const env = $('#envelopeBtn');
    const letter = $('#letterModal');
    let petals = null;
    let opening = false;

    function showLetter() {
      Modal.open(letter, env, () => { if (petals) { petals.stop(); petals = null; } });
      petals = FX.rain({ duration: Infinity, rate: 5, kinds: ['petal', 'petal', 'heart'] });
      FX.rise({ duration: 3, rate: 16, kinds: ['heart', 'sparkle'] });
    }

    env.addEventListener('click', async () => {
      if (opening) return;
      if (env.classList.contains('is-open')) { showLetter(); return; }
      opening = true;
      env.classList.add('is-open');
      const { x, y } = centerOf(env);
      FX.burst(x, y, { count: 70, kinds: ['heart', 'petal', 'sparkle'], speed: [120, 420] });
      FX.rain({ duration: 3, rate: 10, kinds: ['petal'] });
      await wait(isReduced() ? 0 : 1500);
      opening = false;
      showLetter();
    });
  })();

  /* ------------------------------------------------------------------
     12 Background music (optional; never autoplays; hides itself if no file)
     ------------------------------------------------------------------ */
  (() => {
    const MUSIC_SRC = 'assets/music/romantic.mp3';
    const audio = $('#bgm');
    const dock = $('#music');
    const toggle = $('#musicToggle');
    const mute = $('#musicMute');

    audio.src = MUSIC_SRC;
    audio.volume = 0.55;

    const hide = () => { dock.hidden = true; };
    audio.addEventListener('error', hide);
    if (/^https?:$/.test(location.protocol) && window.fetch) {
      fetch(MUSIC_SRC, { method: 'HEAD' }).then((r) => { if (!r.ok) hide(); }).catch(() => {});
    }

    function sync() {
      const playing = !audio.paused;
      toggle.classList.toggle('is-on', playing);
      toggle.setAttribute('aria-pressed', String(playing));
      toggle.setAttribute('aria-label', playing ? 'إيقاف الموسيقى مؤقتًا' : 'تشغيل الموسيقى');
      mute.classList.toggle('is-on', audio.muted);
      mute.setAttribute('aria-pressed', String(audio.muted));
      mute.setAttribute('aria-label', audio.muted ? 'تشغيل الصوت' : 'كتم الصوت');
    }

    toggle.addEventListener('click', async () => {
      try {
        if (audio.paused) await audio.play(); else audio.pause();
      } catch (err) { hide(); }
      sync();
    });
    mute.addEventListener('click', () => { audio.muted = !audio.muted; sync(); });
    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    sync();
  })();

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  buildStars();
  spawnButterflies(3);
  FX.init();
  FX.setAmbient('welcome');
})();
