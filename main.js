(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = matchMedia('(max-width: 800px)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  gsap.registerPlugin(ScrollTrigger);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  document.getElementById('yr').textContent = '© ' + new Date().getFullYear() + ' Oravond';

  /* ---------- split text ---------- */
  /* screen readers get the plain heading text; animated letters are hidden from them */
  document.querySelectorAll('h1, h2').forEach(hd => {
    if (!hd.querySelector('.split')) return;
    const full = [...hd.querySelectorAll('.split')].map(s => s.textContent.trim()).join(' ');
    hd.querySelectorAll('.line').forEach(l => l.setAttribute('aria-hidden', 'true'));
    hd.insertAdjacentHTML('afterbegin', `<span class="sr-only">${full}</span>`);
  });
  document.querySelectorAll('.split').forEach(el => {
    const t = el.textContent;
    el.innerHTML = t.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join('<span class="ch">&nbsp;</span>');
  });
  document.querySelectorAll('.word').forEach(el => { el.innerHTML = [...el.textContent].map(c => `<span class="ch">${c}</span>`).join(''); });
  document.querySelectorAll('.scrub-words').forEach(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  });

  /* ---------- particles (WebGL2) ---------- */
  const canvas = document.getElementById('gl');
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: false });
  const N = mobile ? 9000 : 22000;
  const Z = { v: 0 };
  const S = { morph: 0, target: 0, dim: mobile ? .75 : 1, dimT: mobile ? .75 : 1, ox: .38, oy: .12, oxT: .38, oyT: .12, mx: 0, my: 0, mxT: 0, myT: 0, burst: 0 };

  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const R = rnd(7);
  const g = () => (R() + R() + R() - 1.5) / 1.5; // soft gaussian-ish

  function shapes() {
    const A = [0, 1, 2, 3, 4].map(() => new Float32Array(N * 3));
    const rr = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      rr[i] = R();
      const k = i * 3;
      // 0: ring logo + dot
      if (R() < .09) {
        const u = R() * Math.PI * 2, v = Math.acos(2 * R() - 1), r = .26 * Math.cbrt(R());
        A[0][k] = 1.02 + r * Math.sin(v) * Math.cos(u); A[0][k + 1] = 1.02 + r * Math.sin(v) * Math.sin(u); A[0][k + 2] = r * Math.cos(v);
      } else {
        const t = R() * Math.PI * 2, p = R() * Math.PI * 2, rm = .2 * Math.sqrt(R());
        A[0][k] = (1.05 + rm * Math.cos(p)) * Math.cos(t); A[0][k + 1] = (1.05 + rm * Math.cos(p)) * Math.sin(t); A[0][k + 2] = rm * Math.sin(p);
      }
      // 1: three floating documents with text lines
      {
        const d = Math.floor(R() * 3), w = 1.0, h = 1.36;
        let x = (R() - .5) * w, y = (R() - .5) * h;
        if (R() < .72) { // snap to text rows
          const row = Math.floor((y / h + .5) * 14); y = (row / 14 - .5) * h + .02;
          const len = .3 + .65 * ((row * 37 + d * 11) % 10) / 10; x = -w / 2 + .1 + R() * (w - .2) * len;
          if (row === 12) x = -w / 2 + .1 + R() * .35;
        }
        const ang = (d - 1) * .32, ox = (d - 1) * .62, oz = (d - 1) * -.35, oy = (d - 1) * -.12;
        A[1][k] = ox + x * Math.cos(ang); A[1][k + 1] = oy + y; A[1][k + 2] = oz + x * Math.sin(ang) + g() * .01;
      }
      // 2: data lattice
      {
        const n = 13, ix = Math.floor(R() * n), iy = Math.floor(R() * n), iz = Math.floor(R() * n);
        A[2][k] = (ix / (n - 1) - .5) * 2.1 + g() * .012; A[2][k + 1] = (iy / (n - 1) - .5) * 2.1 + g() * .012; A[2][k + 2] = (iz / (n - 1) - .5) * 2.1 + g() * .012;
      }
      // 3: phone
      {
        const w = .9, h = 1.85;
        if (R() < .45) { // outline
          const s = R() * 2 * (w + h);
          let x, y;
          if (s < w) { x = s - w / 2; y = h / 2; } else if (s < w + h) { x = w / 2; y = h / 2 - (s - w); } else if (s < 2 * w + h) { x = w / 2 - (s - w - h); y = -h / 2; } else { x = -w / 2; y = -h / 2 + (s - 2 * w - h); }
          A[3][k] = x; A[3][k + 1] = y; A[3][k + 2] = g() * .03;
        } else { // screen ui blocks
          const blk = Math.floor(R() * 5);
          const bx = [[-.32, .32], [-.32, .1], [-.32, .25], [-.32, .2], [-.12, .12]][blk];
          const by = [.62, .38, .18, -.02, -.66][blk];
          A[3][k] = bx[0] + R() * (bx[1] - bx[0]); A[3][k + 1] = by + (R() - .5) * (blk === 0 ? .3 : .06); A[3][k + 2] = 0;
        }
      }
      // 4: galaxy
      {
        const arm = Math.floor(R() * 3), r = Math.pow(R(), .6) * 1.8, a = arm * 2.094 + r * 2.4 + g() * .35;
        A[4][k] = Math.cos(a) * r; A[4][k + 1] = g() * .07 * (2 - r); A[4][k + 2] = Math.sin(a) * r;
      }
    }
    return { A, rr };
  }

  let prog = null, uni = {};
  if (gl) {
    const vs = `#version 300 es
    in vec3 a0; in vec3 a1; in vec3 a2; in vec3 a3; in vec3 a4; in float aR;
    uniform float uMorph, uTime, uScroll, uAspect, uPR, uDim, uBurst, uZoom;
    uniform vec2 uOff, uMouse;
    out float vA; out float vHot;
    vec3 pick(float k){ return k<.5?a0:k<1.5?a1:k<2.5?a2:k<3.5?a3:a4; }
    mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
    mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
    void main(){
      float i = floor(uMorph), f = fract(uMorph);
      float st = smoothstep(0., 1., clamp((f - aR*.35) / .65, 0., 1.));
      vec3 p = mix(pick(i), pick(min(i+1., 4.)), st);
      float wob = sin(st*3.14159);               // particles scatter mid-transition
      p += wob * .55 * normalize(vec3(sin(aR*91.), cos(aR*57.), sin(aR*23.)+.01)) * aR;
      float t = uTime;
      p += .025 * vec3(sin(t*.9 + aR*40.), cos(t*.7 + aR*33.), sin(t*.8 + aR*27.));
      p += uBurst * normalize(p + .001) * (.4 + aR);
      float keep = 1. - uZoom;
      p = ry((t*.08 + uScroll*3.6 + uMouse.x*.35) * keep) * rx((.25 + uMouse.y*.25 + sin(uScroll*6.28)*.15) * keep) * p;
      float z = p.z - 4.2 + uZoom*4.9;
      if (-z < .12) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vA = 0.; vHot = 0.; return; }
      vec4 c = vec4(p.x * 2.1 / uAspect, p.y * 2.1, 0., -z);
      vec2 ndc = c.xy / c.w + uOff;
      vec2 d = ndc - uMouse; float L = length(d * vec2(uAspect, 1.));
      ndc += normalize(d + .0001) * .09 * exp(-L*L*18.);
      gl_Position = vec4(ndc * c.w, 0., c.w);
      gl_PointSize = min(uPR * (1.2 + 2.2*aR) * (4.2 / -z) * 1.35, uPR * 9.);
      vA = uDim * (.35 + .65*aR) * clamp(1.6 - (-z-3.)*.5, .25, 1.);
      vHot = step(.86, aR) + wob*.6;
    }`;
    const fs = `#version 300 es
    precision mediump float;
    in float vA; in float vHot; out vec4 o;
    void main(){
      float d = length(gl_PointCoord - .5);
      float a = smoothstep(.5, .0, d) * vA;
      vec3 ink = vec3(.95,.93,.89), ember = vec3(1.,.36,.12);
      o = vec4(mix(ink, ember, clamp(vHot,0.,1.)), a);
    }`;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog); gl.useProgram(prog);
    const { A, rr } = shapes();
    A.forEach((arr, j) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'a' + j); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); });
    { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, rr, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'aR'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 0, 0); }
    ['uMorph', 'uTime', 'uScroll', 'uAspect', 'uPR', 'uDim', 'uBurst', 'uZoom', 'uOff', 'uMouse'].forEach(n => uni[n] = gl.getUniformLocation(prog, n));
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.clearColor(0, 0, 0, 0);
  } else canvas.style.display = 'none';

  function resize() {
    const pr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * pr; canvas.height = innerHeight * pr;
    if (gl) { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform1f(uni.uPR, pr); gl.uniform1f(uni.uAspect, innerWidth / innerHeight); }
  }
  addEventListener('resize', resize); resize();

  addEventListener('pointermove', e => { S.mxT = e.clientX / innerWidth * 2 - 1; S.myT = -(e.clientY / innerHeight * 2 - 1); });

  let last = performance.now(), T = 0;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now; T += reduce ? dt * .2 : dt;
    const k = 1 - Math.pow(.02, dt);
    S.morph += (S.target - S.morph) * (reduce ? 1 : k * .9);
    S.dim += (S.dimT - S.dim) * k; S.ox += (S.oxT - S.ox) * k; S.oy += (S.oyT - S.oy) * k;
    S.mx += (S.mxT - S.mx) * k; S.my += (S.myT - S.my) * k; S.burst *= Math.pow(.15, dt);
    if (gl) {
      const max = document.documentElement.scrollHeight - innerHeight;
      gl.uniform1f(uni.uMorph, S.morph); gl.uniform1f(uni.uTime, T); gl.uniform1f(uni.uScroll, max > 0 ? scrollY / max : 0);
      gl.uniform1f(uni.uZoom, Z.v); gl.uniform1f(uni.uDim, S.dim + Z.v * .4); gl.uniform1f(uni.uBurst, S.burst); gl.uniform2f(uni.uOff, (mobile ? 0 : S.ox) * (1 - Z.v), (mobile ? .05 : S.oy) * (1 - Z.v)); gl.uniform2f(uni.uMouse, S.mx, S.my);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: .14, wheelMultiplier: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    lenis.stop();
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id === '#top' ? 0 : id, { offset: 0, duration: 1.6 }); } }));
  }

  /* hero zoom-through: fly into the O, signature writes itself */
  if (!reduce) {
    const ht = gsap.timeline({ scrollTrigger: { trigger: '.hero', pin: true, start: 'top top', end: '+=160%', scrub: .6 } });
    ht.to('.hero .mega', { y: -80, opacity: 0, ease: 'power1.in', duration: .22 }, .1)
      .to('.hero .eyebrow, .hero-foot', { opacity: 0, y: -40, ease: 'power1.in', duration: .14 }, .08)
      .to(Z, { v: 1, ease: 'power2.in', duration: .62 }, 0)
      .to('.sig-wrap', { opacity: 1, duration: .06 }, .4)
      .to('.mark .ring', { strokeDashoffset: 0, ease: 'none', duration: .22 }, .42)
      .to('.mark .dot', { attr: { r: 11 }, ease: 'back.out(3)', duration: .07 }, .62)
      .to('.word .ch', { opacity: 1, y: 0, stagger: .015, ease: 'power3.out', duration: .08 }, .58)
      .fromTo('.sig-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .08 }, .88)
      .to({}, { duration: .12 });
  }

  /* caption names what the particles show */
  const capEl = document.querySelector('.scene-cap'), capTx = capEl.querySelector('span');
  function setCap(t) { if (!t || capTx.textContent === t) return; capEl.classList.add('swap'); setTimeout(() => { capTx.textContent = t; capEl.classList.remove('swap'); }, 300); }

  /* ---------- sections -> shapes ---------- */
  document.querySelectorAll('[data-shape]').forEach(sec => {
    const s = +sec.dataset.shape;
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 45%',
      onToggle: self => { if (!self.isActive) return; setCap(sec.dataset.cap); S.target = s; const L = (sec.dataset.look || '0,0,1').split(',').map(Number); S.oxT = L[0]; S.oyT = L[1]; S.dimT = mobile ? L[2] * .75 : L[2]; }
    });
  });

  /* ---------- loader + intro ---------- */
  const countEl = document.getElementById('count');
  const heroChars = document.querySelectorAll('.hero .ch');
  function intro() {
    document.body.classList.remove('loading');
    lenis && lenis.start();
    const tl = gsap.timeline();
    tl.to('.loader-word span', { yPercent: -110, duration: .6, stagger: .04, ease: 'power3.in' })
      .to('.loader', { yPercent: -100, duration: .9, ease: 'expo.inOut' }, '-=.2')
      .from(heroChars, { yPercent: 115, rotate: 8, duration: 1.1, stagger: .025, ease: 'expo.out' }, '-=.45')
      .to('.hero .reveal-up', { opacity: 1, y: 0, duration: .9, stagger: .1, ease: 'power3.out' }, '-=.8')
      .add(() => { S.burst = 1.4; }, '-=1.4')
      .set('.loader', { display: 'none' });
  }
  if (reduce) { document.querySelector('.loader').style.display = 'none'; document.body.classList.remove('loading'); gsap.set('.reveal-up', { opacity: 1, y: 0 }); }
  else {
    gsap.to('.loader-word span', { yPercent: 0, duration: .9, stagger: .05, ease: 'expo.out' });
    const o = { v: 0 };
    gsap.to(o, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => countEl.textContent = String(Math.round(o.v)).padStart(3, '0'), onComplete: intro });
  }

  if (!reduce) {
    /* headings reveal */
    document.querySelectorAll('main section:not(.hero) .line').forEach(line => {
      gsap.from(line.querySelectorAll('.ch'), { yPercent: 115, rotate: 6, duration: 1, stagger: .022, ease: 'expo.out', scrollTrigger: { trigger: line, start: 'top 88%' } });
    });
    gsap.utils.toArray('.tag, .beta, .svc li, .plist li, .prod-lead, .step, .prod-grid .pill, .prod-note, .brief, .cta-row').forEach(el => {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    /* manifesto words light up */
    gsap.to('.scrub-words .w', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 60%', scrub: true } });
    /* process lines fill in sequence */
    gsap.utils.toArray('.p4').forEach((el, i) => {
      gsap.fromTo(el, { '--fill': '0%' }, { '--fill': '100%', ease: 'none', scrollTrigger: { trigger: '.steps4', start: `top ${80 - i * 8}%`, end: `top ${55 - i * 8}%`, scrub: true } });
      gsap.from(el, { y: 60, opacity: 0, duration: 1, delay: i * .08, ease: 'power3.out', scrollTrigger: { trigger: '.steps4', start: 'top 85%' } });
    });
    gsap.from('.app-win', { y: 80, rotateX: 18, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.app-win', start: 'top 85%' } });
  }

  /* project index: floating preview follows the pointer */
  if (finePointer) {
    const peek = document.querySelector('.peek'), pimg = peek.querySelector('img');
    let px = 0, py = 0, qx = 0, qy = 0;
    gsap.ticker.add(() => { qx += (px - qx) * .15; qy += (py - qy) * .15; peek.style.left = (qx + 28) + 'px'; peek.style.top = (qy - 90) + 'px'; });
    document.querySelectorAll('.plist [data-img]').forEach(el => {
      el.addEventListener('pointerenter', () => { const k = el.dataset.img; peek.dataset.k = k.includes('.') ? '' : k; if (k.includes('.')) pimg.src = k; peek.classList.add('on'); });
      el.addEventListener('pointerleave', () => peek.classList.remove('on'));
      el.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; });
    });
  }

  /* cursor + magnetic */
  if (finePointer && !reduce) {
    document.querySelectorAll('.magnet').forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }));
    });
    document.querySelector('.orb').addEventListener('pointerenter', () => { S.burst = 1.2; });
  }

  /* mobile menu */
  const mb = document.querySelector('.menu-btn'), mn = document.getElementById('m-nav');
  const setMenu = open => { mn.hidden = !open; mb.setAttribute('aria-expanded', open); mb.textContent = open ? 'Close' : 'Menu'; open ? lenis && lenis.stop() : lenis && lenis.start(); };
  mb.addEventListener('click', () => setMenu(mn.hidden));
  mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false), { capture: true }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) { setMenu(false); mb.focus(); } });

  /* enquiry brief pre-fills WhatsApp */
  const wa = document.getElementById('waBtn');
  document.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === ch));
    wa.href = 'https://wa.me/27835078601?text=' + encodeURIComponent(`Hi Oravond, I'd like to talk about ${ch.dataset.need}. Here's a bit about the project:`);
  }));

  addEventListener('load', () => ScrollTrigger.refresh());
})();
