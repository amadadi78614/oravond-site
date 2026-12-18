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
  const N = mobile ? 6000 : 22000;
  const Z = { v: 0 };
  const S = { sc: mobile ? .8 : 1, scT: mobile ? .8 : 1, morph: 0, target: 0, dim: mobile ? .75 : 1, dimT: mobile ? .75 : 1, ox: .38, oy: .12, oxT: .38, oyT: .12, mx: 0, my: 0, mxT: 0, myT: 0, burst: 0 };

  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const R = rnd(7); let NODES = null;
  const g = () => (R() + R() + R() - 1.5) / 1.5; // soft gaussian-ish

  function shapes() {
    const A = [0, 1, 2, 3, 4, 5].map(() => new Float32Array(N * 3));
    const fl = new Float32Array(N);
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
      // 5: AI core: neural sphere of nodes + links + two orbit rings (no glow flags)
      {
        if (!NODES) { NODES = []; const M = 140; for (let j = 0; j < M; j++) { const yy = 1 - 2 * (j + .5) / M, rr2 = Math.sqrt(1 - yy * yy), th = j * 2.39996; NODES.push([Math.cos(th) * rr2 * .82, yy * .82, Math.sin(th) * rr2 * .82]); } }
        const q = R(); let x, y, z;
        if (q < .45) { const n = NODES[Math.floor(R() * NODES.length)]; x = n[0] + g() * .018; y = n[1] + g() * .018; z = n[2] + g() * .018; }
        else if (q < .75) { const j = Math.floor(R() * NODES.length), n = NODES[j], m = NODES[(j + (R() < .5 ? 1 : 21)) % NODES.length], t = R(); x = n[0] + (m[0] - n[0]) * t; y = n[1] + (m[1] - n[1]) * t; z = n[2] + (m[2] - n[2]) * t; }
        else { const ring = R() < .5 ? 0 : 1, a = R() * 6.283, r = 1.18 + g() * .01, tl = ring ? .5 : -.35; const cx = Math.cos(a) * r, cz = Math.sin(a) * r; x = cx; y = cz * Math.sin(tl); z = cz * Math.cos(tl); }
        A[5][k] = x; A[5][k + 1] = y; A[5][k + 2] = z; fl[i] = 0;
      }
    }
    return { A, rr, fl };
  }

  let prog = null, uni = {};
  if (gl) {
    const vs = `#version 300 es
    in vec3 a0; in vec3 a1; in vec3 a2; in vec3 a3; in vec3 a4; in vec3 a5; in float aR; in float aF;
    uniform float uMorph, uTime, uScroll, uAspect, uPR, uDim, uBurst, uZoom, uScale;
    uniform vec2 uOff, uMouse;
    out float vA; out float vHot;
    vec3 wave(vec3 q){ vec2 pv = vec2(.5, -.03); float an = sin(uTime*4.)*.45; vec2 r = q.xy - pv; return vec3(pv + mat2(cos(an), sin(an), -sin(an), cos(an)) * r, q.z); }
    vec3 pick(float k){ return k<.5?a0:k<1.5?a1:k<2.5?a2:k<3.5?a3:k<4.5?a4:(aF>.5&&aF<1.5?wave(a5):a5); }
    mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
    mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
    void main(){
      float i = floor(uMorph), f = fract(uMorph);
      float st = smoothstep(0., 1., clamp((f - aR*.35) / .65, 0., 1.));
      vec3 p = mix(pick(i), pick(min(i+1., 5.)), st);
      float w5 = (i > 4.5 ? 1. - st : 0.) + (i + 1. > 4.5 && i < 4.5 ? st : 0.);
      float wob = sin(st*3.14159);               // particles scatter mid-transition
      p += wob * .55 * normalize(vec3(sin(aR*91.), cos(aR*57.), sin(aR*23.)+.01)) * aR;
      float t = uTime;
      p += .025 * vec3(sin(t*.9 + aR*40.), cos(t*.7 + aR*33.), sin(t*.8 + aR*27.));
      p += uBurst * normalize(p + .001) * (.4 + aR);
      float keep = 1. - uZoom;
      float face = 1.;
      p *= 1. + w5 * .15;
      p = ry(((t*.08 + uScroll*3.6) * face + uMouse.x*.45) * keep) * rx(((.25 + sin(uScroll*6.28)*.15) * face + uMouse.y*.25) * keep) * p;
      float z = p.z - 4.2 + uZoom*4.9;
      if (-z < .12) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; vA = 0.; vHot = 0.; return; }
      vec4 c = vec4(p.x * 2.1 * uScale / uAspect, p.y * 2.1 * uScale, 0., -z);
      vec2 ndc = c.xy / c.w + uOff;
      vec2 d = ndc - uMouse; float L = length(d * vec2(uAspect, 1.));
      ndc += normalize(d + .0001) * .09 * exp(-L*L*18.);
      gl_Position = vec4(ndc * c.w, 0., c.w);
      gl_PointSize = min(uPR * (1.2 + 2.2*aR) * (4.2 / -z) * 1.35, uPR * 9.);
      vA = uDim * (.35 + .65*aR) * clamp(1.6 - (-z-3.)*.5, .25, 1.);
      vHot = step(.86, aR) * (1. - w5) + wob*.6 + (aF > 1.5 ? w5 * 1.2 : 0.);
      if (aF > 1.5) { vA = max(vA, w5 * uDim); gl_PointSize *= 1. + w5 * .4; }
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
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao); S.vao = vao;
    const { A, rr, fl } = shapes();
    A.forEach((arr, j) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'a' + j); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); });
    { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, rr, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'aR'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 0, 0); }
    { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, fl, gl.STATIC_DRAW); const l = gl.getAttribLocation(prog, 'aF'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 1, gl.FLOAT, false, 0, 0); }
    ['uMorph', 'uTime', 'uScroll', 'uAspect', 'uPR', 'uDim', 'uBurst', 'uZoom', 'uScale', 'uOff', 'uMouse'].forEach(n => uni[n] = gl.getUniformLocation(prog, n));
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.clearColor(0, 0, 0, 0);
  } else canvas.style.display = 'none';


  /* ---------- project pictures drawn in particles ---------- */
  const IMG = { prog: null, u: {}, tex: [], cur: 0, reveal: 0, revealT: 0, swap: 0, next: -1, count: 0 };
  if (gl) {
    const GW = mobile ? 120 : 210, GH = Math.round(GW * .6);
    IMG.count = GW * GH;
    const uv = new Float32Array(IMG.count * 2), rn = new Float32Array(IMG.count);
    for (let y = 0, n = 0; y < GH; y++) for (let x = 0; x < GW; x++, n++) { uv[n * 2] = (x + .5) / GW; uv[n * 2 + 1] = (y + .5) / GH; rn[n] = R(); }
    const vs2 = `#version 300 es
    in vec2 aUV; in float aR;
    uniform sampler2D uTex; uniform float uReveal, uTime, uAspect, uPR; uniform vec2 uOff, uMouse;
    out vec3 vC; out float vA;
    void main(){
      vec3 col = texture(uTex, vec2(aUV.x, 1. - aUV.y)).rgb;
      float lum = dot(col, vec3(.3,.59,.11));
      float on = smoothstep(aR * .7, aR * .7 + .3, uReveal);
      vec3 plane = vec3((aUV.x - .5) * 2.3, (aUV.y - .5) * 1.38, lum * .18);
      vec3 sc = vec3(sin(aR*91.)*2.4, cos(aR*57.)*1.6, sin(aR*23.)*1.5);
      vec3 p = mix(sc, plane, on);
      p += .01 * vec3(sin(uTime*1.3 + aR*40.), cos(uTime + aR*33.), 0.);
      float ay = -.28 + uMouse.x * .12, ax = .08 - uMouse.y * .08;
      p = vec3(p.x*cos(ay) + p.z*sin(ay), p.y, -p.x*sin(ay) + p.z*cos(ay));
      p = vec3(p.x, p.y*cos(ax) - p.z*sin(ax), p.y*sin(ax) + p.z*cos(ax));
      float z = p.z - 4.2;
      vec4 c = vec4(p.x * 2.1 / uAspect, p.y * 2.1, 0., -z);
      gl_Position = vec4((c.xy / c.w + uOff) * c.w, 0., c.w);
      gl_PointSize = uPR * ${mobile ? '2.4' : '2.1'};
      vC = col; vA = on * (.35 + .65 * smoothstep(.02, .25, lum + .1));
    }`;
    const fs2 = `#version 300 es
    precision mediump float; in vec3 vC; in float vA; out vec4 o;
    void main(){ float d = length(gl_PointCoord - .5); o = vec4(vC, smoothstep(.5, .15, d) * vA); }`;
    const sh2 = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
    const p2 = gl.createProgram(); gl.attachShader(p2, sh2(gl.VERTEX_SHADER, vs2)); gl.attachShader(p2, sh2(gl.FRAGMENT_SHADER, fs2)); gl.linkProgram(p2);
    IMG.prog = p2; IMG.vao = gl.createVertexArray(); gl.bindVertexArray(IMG.vao);
    [['aUV', uv, 2], ['aR', rn, 1]].forEach(([nm, arr, sz]) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); const l = gl.getAttribLocation(p2, nm); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, gl.FLOAT, false, 0, 0); });
    gl.bindVertexArray(S.vao);
    ['uTex', 'uReveal', 'uTime', 'uAspect', 'uPR', 'uOff', 'uMouse'].forEach(n => IMG.u[n] = gl.getUniformLocation(p2, n));
    const mkTex = src => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 22, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const up = el => { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el); };
      if (typeof src === 'string') { const im = new Image(); im.onload = () => up(im); im.src = src; } else up(src);
      return t; };
    const phoneArt = (kind) => { const cv = document.createElement('canvas'); cv.width = 640; cv.height = 384; const x = cv.getContext('2d');
      const bg = x.createRadialGradient(320, 230, 20, 320, 230, 380); bg.addColorStop(0, kind === 'sawt' ? '#3a2214' : '#1c3a26'); bg.addColorStop(1, '#0d0d0e'); x.fillStyle = bg; x.fillRect(0, 0, 640, 384);
      x.save(); x.translate(320, 200); x.rotate(-.08); x.fillStyle = kind === 'sawt' ? '#140f0b' : '#f5f1e6'; x.strokeStyle = '#2b2b30'; x.lineWidth = 10; x.beginPath(); x.roundRect(-85, -170, 170, 340, 26); x.fill(); x.stroke();
      if (kind === 'sawt') { x.fillStyle = '#ff5b1f'; x.font = 'bold 54px serif'; x.textAlign = 'center'; x.fillText('صوت', 0, -70); for (let b = 0; b < 13; b++) { const hh = 14 + Math.abs(Math.sin(b * 1.7)) * 46; x.fillRect(-60 + b * 9.5, -10 - hh / 2, 5, hh); } x.fillStyle = '#5a4a3e'; x.fillRect(-55, 50, 110, 8); x.fillRect(-55, 68, 80, 8); x.fillStyle = '#ff5b1f'; x.beginPath(); x.arc(0, 125, 22, 0, 6.3); x.fill(); }
      else { const gr = x.createLinearGradient(-70, -140, 70, -40); gr.addColorStop(0, '#e9a23b'); gr.addColorStop(1, '#c9653a'); x.fillStyle = gr; x.beginPath(); x.roundRect(-70, -145, 140, 100, 14); x.fill(); x.fillStyle = '#5aa36b'; x.beginPath(); x.arc(30, -95, 22, 0, 6.3); x.fill(); x.fillStyle = '#1d3a26'; x.font = 'bold 17px Inter, sans-serif'; x.fillText('Trending today', -68, -15); for (let r = 0; r < 4; r++) { x.fillStyle = '#5aa36b'; x.fillRect(-68, 5 + r * 34, 22, 22); x.fillStyle = '#c9c1ad'; x.fillRect(-38, 12 + r * 34, 90 - r * 12, 8); } }
      x.restore(); return cv; };
    IMG.tex = [mkTex('lowveld.jpg'), mkTex('packery.jpg'), mkTex('vis.jpg'), mkTex(phoneArt('sawt')), mkTex(phoneArt('delights'))];
  }
  function showProject(n) { if (!IMG.prog || n === IMG.cur) return; IMG.next = n; IMG.revealT = 0; }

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
    S.dim += (S.dimT - S.dim) * k; S.sc += (S.scT - S.sc) * k; S.ox += (S.oxT - S.ox) * k; S.oy += (S.oyT - S.oy) * k;
    S.mx += (S.mxT - S.mx) * k; S.my += (S.myT - S.my) * k; S.burst *= Math.pow(.15, dt);
    if (gl) {
      const max = document.documentElement.scrollHeight - innerHeight;
      gl.uniform1f(uni.uMorph, S.morph); gl.uniform1f(uni.uTime, T); gl.uniform1f(uni.uScroll, max > 0 ? scrollY / max : 0);
      gl.uniform1f(uni.uZoom, Z.v); gl.uniform1f(uni.uScale, mobile ? S.sc + (1 - S.sc) * Z.v : 1); gl.uniform1f(uni.uDim, S.dim + Z.v * .4); gl.uniform1f(uni.uBurst, S.burst); gl.uniform2f(uni.uOff, S.ox * (1 - Z.v), S.oy * (1 - Z.v)); gl.uniform2f(uni.uMouse, S.mx, S.my);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(S.vao); gl.drawArrays(gl.POINTS, 0, N);
      if (false && IMG.prog) {
        if (IMG.next >= 0 && IMG.reveal < .03) { IMG.cur = IMG.next; IMG.next = -1; IMG.revealT = S.work ? 1 : 0; }
        if (IMG.next < 0) IMG.revealT = S.work ? 1 : 0;
        IMG.reveal += (IMG.revealT - IMG.reveal) * (1 - Math.pow(.04, dt));
        if (IMG.reveal > .01) {
          gl.useProgram(IMG.prog); gl.bindVertexArray(IMG.vao); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, IMG.tex[IMG.cur]);
          gl.uniform1i(IMG.u.uTex, 0); gl.uniform1f(IMG.u.uReveal, IMG.reveal); gl.uniform1f(IMG.u.uTime, T); gl.uniform1f(IMG.u.uAspect, innerWidth / innerHeight); gl.uniform1f(IMG.u.uPR, Math.min(devicePixelRatio || 1, 2));
          gl.uniform2f(IMG.u.uOff, mobile ? 0 : .42, mobile ? .3 : -.02); gl.uniform2f(IMG.u.uMouse, S.mx, S.my);
          gl.drawArrays(gl.POINTS, 0, IMG.count);
          gl.useProgram(prog); gl.bindVertexArray(S.vao); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: .14, wheelMultiplier: 1.1, smoothWheel: true }); window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    lenis.stop();
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id === '#top' ? 0 : id, { offset: 0, duration: 1.6 }); } }));
  }

  /* hero zoom-through: fly into the O, signature writes itself */
  if (!reduce) {
    const ht = gsap.timeline({ scrollTrigger: { trigger: '.hero', pin: true, start: 'top top', end: '+=160%', scrub: .6, refreshPriority: 2 } });
    ht.to('.hero .mega', { y: -80, opacity: 0, ease: 'power1.in', duration: .22 }, .1)
      .to('.hero .eyebrow, .hero-foot', { opacity: 0, y: -40, ease: 'power1.in', duration: .14 }, .08)
      .to(Z, { v: 1, ease: 'power2.in', duration: .62 }, 0)
      .to('.sig-wrap', { opacity: 1, duration: .06 }, .4)
      .to('.mark .ring', { strokeDashoffset: 0, ease: 'none', duration: .22 }, .42)
      .to('.mark .dot', { attr: { r: 11 }, ease: 'back.out(3)', duration: .07 }, .62)
      .to('.word .ch', { opacity: 1, y: 0, stagger: .015, ease: 'power3.out', duration: .08 }, .58)
      .fromTo('.sig-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .08 }, .88)
      .to({}, { duration: .1 })
      .to(Z, { v: 0, ease: 'none', duration: .02 });
  }

  /* caption names what the particles show */
  const capEl = document.querySelector('.scene-cap'), capTx = capEl.querySelector('span');
  function setCap(t) { if (!t || capTx.textContent === t) return; capEl.classList.add('swap'); setTimeout(() => { capTx.textContent = t; capEl.classList.remove('swap'); }, 300); }
  /* step aside when the footer is on screen, so it never covers the footer text */
  const footEl = document.querySelector('.foot');
  if (footEl) new IntersectionObserver(([e]) => capEl.classList.toggle('off', e.isIntersecting)).observe(footEl);

  /* ---------- sections -> shapes ---------- */
  document.querySelectorAll('[data-shape]').forEach(sec => {
    const s = +sec.dataset.shape;
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 45%',
      onToggle: self => { if (sec.id === 'work') S.work = self.isActive; if (!self.isActive) return; setCap(sec.dataset.cap); S.target = s; const L = ((mobile && sec.dataset.lookM) || sec.dataset.look || '0,0,1').split(',').map(Number); S.oxT = L[0]; S.oyT = L[1]; S.dimT = L[2]; S.scT = L[3] || 1; }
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
    gsap.utils.toArray('.tag, .beta, .svc > li, .prod-lead, .step, .prod-grid .pill, .prod-note, .planner, .cta-row').forEach(el => {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    /* manifesto words light up */
    gsap.to('.scrub-words .w', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 60%', scrub: true } });
    gsap.from('.app-win', { y: 80, rotateX: 18, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.app-win', start: 'top 85%' } });
  }

  /* work showcase: project tabs, prev/next, minimise. No forced scroll-jacking. */
  const slides = [...document.querySelectorAll('.jb-slide')];
  const track = document.querySelector('.jb-track'), dotsOld = document.querySelector('.jb-dots');
  let cur = -1;
  const nav = document.createElement('div'); nav.className = 'jb-nav';
  const tabs = document.createElement('div'); tabs.className = 'jb-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Projects');
  const btns = slides.map((sl, i) => {
    sl.id = sl.id || 'work-' + (i + 1); sl.setAttribute('role', 'tabpanel');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'jb-tab'; b.id = 'work-tab-' + (i + 1);
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', sl.id);
    b.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + '</span>' + sl.querySelector('h3').textContent;
    sl.setAttribute('aria-labelledby', b.id);
    b.addEventListener('click', () => { if (track.hidden) setMin(false); setSlide(i, true); });
    tabs.appendChild(b); return b;
  });
  tabs.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return;
    e.preventDefault(); const n = (cur + k + slides.length) % slides.length; setSlide(n, true); btns[n].focus();
  });
  const ctl = document.createElement('div'); ctl.className = 'jb-ctl';
  const mk = (label, svg) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'jb-btn'; b.setAttribute('aria-label', label); b.innerHTML = svg; ctl.appendChild(b); return b; };
  const prev = mk('Previous project', '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>');
  const next = mk('Next project', '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>');
  const min = document.createElement('button'); min.type = 'button'; min.className = 'jb-min'; min.setAttribute('aria-controls', track.id = 'work-track'); ctl.appendChild(min);
  prev.addEventListener('click', () => setSlide((cur - 1 + slides.length) % slides.length, true));
  next.addEventListener('click', () => setSlide((cur + 1) % slides.length, true));
  nav.append(tabs, ctl);
  document.querySelector('.work .sec-head').after(nav);
  if (dotsOld) dotsOld.remove();

  function setMin(on) {
    track.hidden = on; document.querySelector('.work').classList.toggle('jb-collapsed', on);
    min.textContent = on ? 'Show projects' : 'Minimise'; min.setAttribute('aria-expanded', String(!on));
    prev.hidden = next.hidden = on;
    try { sessionStorage.setItem('ov-work-min', on ? '1' : '0'); } catch (e) {}
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
  }
  min.addEventListener('click', () => setMin(!track.hidden));

  function setSlide(n, user) {
    if (n === cur && !user) return;
    const changed = n !== cur; cur = n;
    slides.forEach((s, i) => { s.classList.toggle('on', i === n); s.toggleAttribute('inert', !mobile && i !== n); });
    btns.forEach((b, i) => { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; });
    if (mobile || reduce) { if (user) slides[n].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest', inline: 'start' }); }
    else if (changed) {
      const scr = slides[n].querySelector('.jb-screen');
      if (scr) { scr.classList.remove('switching'); void scr.offsetWidth; scr.classList.add('switching'); setTimeout(() => scr.classList.remove('switching'), 520); }
    }
    S.burst = .5;
  }
  if (!mobile && !reduce) {
    document.querySelectorAll('.jb-stage').forEach(st => {
      st.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(); st.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); st.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
      st.addEventListener('pointerleave', () => { st.style.setProperty('--mx', 0); st.style.setProperty('--my', 0); });
    });
  } else {
    slides.forEach(s => s.classList.add('on'));
    track.addEventListener('scroll', () => { const n = Math.round(track.scrollLeft / (slides[0].offsetWidth + 16)); if (n !== cur && slides[n]) { cur = n; btns.forEach((b, i) => { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; }); } }, { passive: true });
  }
  setSlide(0);
  let startMin = false; try { startMin = sessionStorage.getItem('ov-work-min') === '1'; } catch (e) {}
  setMin(startMin);

  /* cursor + magnetic */
  if (finePointer && !reduce) {
    document.querySelectorAll('.magnet').forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' }); });
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }));
    });
    document.querySelector('.orb')?.addEventListener('pointerenter', () => { S.burst = 1.2; });
  }

  /* nav gets a solid backing once the page scrolls */
  const navEl = document.querySelector('.nav');
  const navTick = () => navEl.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', navTick, { passive: true }); navTick();

  /* mobile menu */
  const mb = document.querySelector('.menu-btn'), mn = document.getElementById('m-nav');
  const setMenu = open => { mn.hidden = !open; mb.setAttribute('aria-expanded', open); mb.textContent = open ? 'Close' : 'Menu'; open ? lenis && lenis.stop() : lenis && lenis.start(); };
  mb.addEventListener('click', () => setMenu(mn.hidden));
  mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false), { capture: true }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) { setMenu(false); mb.focus(); } });

  /* ---------- Ora, the chat helper ---------- */
  (() => {
    const root = document.getElementById('ora'); if (!root) return;
    const btn = root.querySelector('.ora-btn'), panel = root.querySelector('.ora-panel'), log = root.querySelector('.ora-log'),
      chips = root.querySelector('.ora-chips'), form = root.querySelector('.ora-form'), input = form.querySelector('input');
    const WA = t => 'https://wa.me/27835078601?text=' + encodeURIComponent(t);
    const A = {
      build: ["We design and build websites, web apps, Android and mobile apps, bespoke business software and automation with AI.", ['Pricing', 'Timelines', 'See our work']],
      price: ["Every project gets a fixed quote after a free 20-minute call, so you know the cost before we start. No hourly surprises.", ['Book the free call', 'Timelines']],
      time: ["Simple websites usually take 1 to 3 weeks. Web apps and mobile apps take longer, depending on features. We agree the timeline upfront.", ['Book the free call', 'Pricing']],
      capture: ["Oravond Capture turns a batch of PDF invoices into clean data for Excel in seconds. Your invoices are read on your own device and never uploaded. It's in beta and free to try.", ['Try it now', 'What else do you build?']],
      work: ["Have a look at Lowveld Padel, S Packery Inc. and Valencia Islamic School, all live. Scroll to Shipped & Live, or I can take you there.", ['Take me there', 'Book the free call']],
      human: ["Sure. Tap below and you'll be chatting with Mohamed on WhatsApp.", []]
    };
    const KEY = [[/price|cost|how much|quote|rand|budget|fee/i, 'price'], [/time|long|weeks|when|deadline/i, 'time'], [/capture|invoice|receipt|extract|beta/i, 'capture'], [/work|portfolio|example|client|built/i, 'work'], [/what (do|can) you (build|make|do)|your services|what services/i, 'build'], [/human|person|call|talk|whatsapp|contact|mohamed/i, 'human']];
    let greeted = false;
    const add = (txt, who) => { const m = document.createElement('div'); m.className = 'ora-msg ' + who; m.textContent = txt; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
    const addLink = (label, href) => { const a = document.createElement('a'); a.className = 'ora-msg bot link'; a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = label + ' ↗'; log.appendChild(a); log.scrollTop = log.scrollHeight; };
    const setChips = list => { chips.innerHTML = ''; list.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = t; b.addEventListener('click', () => choose(t)); chips.appendChild(b); }); };
    const say = (txt, next) => { const t = add('…', 'bot typing'); setTimeout(() => { t.classList.remove('typing'); t.textContent = txt; next && next(); log.scrollTop = log.scrollHeight; }, 550); };
    function answer(k, q) {
      const [txt, next] = A[k];
      say(txt, () => { if (k === 'human') addLink('Chat with Mohamed on WhatsApp', WA(q ? `Hi Oravond, Ora sent me. My question: ${q}` : 'Hi Oravond, Ora sent me.')); setChips(next.length ? next : ['What do you build?', 'Pricing']); });
    }
    function choose(t) {
      add(t, 'me');
      const map = { 'What do you build?': 'build', 'What else do you build?': 'build', 'Pricing': 'price', 'Timelines': 'time', 'Oravond Capture': 'capture', 'See our work': 'work', 'Talk to a human': 'human' };
      if (t === 'Book the free call') { say("Great. I'll open WhatsApp with a message ready to send.", () => { addLink('Book the free 20-minute call', WA("Hi Oravond, I'd like to book the free 20-minute call.")); setChips(['Pricing', 'Timelines']); }); return; }
      if (t === 'Try it now') { say("Here you go. Drop a few invoices in, or try the samples.", () => { addLink('Open Oravond Capture', 'capture.html'); setChips(['What do you build?']); }); return; }
      if (t === 'Take me there') { close(); const w = document.getElementById('work'); lenis ? lenis.scrollTo(w) : w.scrollIntoView(); return; }
      answer(map[t] || 'build');
    }
    form.addEventListener('submit', e => {
      e.preventDefault(); const q = input.value.trim(); if (!q) return; input.value = ''; add(q, 'me');
      const hit = KEY.find(([re]) => re.test(q));
      if (hit) answer(hit[1], q);
      else if (/website|web ?app|\bapp|android|software|system|automat|\bbot|\bai\b|portal|dashboard|shop|store|booking/i.test(q)) say("Yes, that's the kind of thing we build. Every project starts with a free 20-minute call and a fixed quote. Send Mohamed the details:", () => { addLink('Send your idea on WhatsApp', WA(`Hi Oravond, Ora sent me. I'd like: ${q}`)); setChips(['Pricing', 'Timelines', 'See our work']); });
      else say("Good question. I'm a simple helper, so let me pass that straight to Mohamed.", () => { addLink('Send your question on WhatsApp', WA(`Hi Oravond, Ora sent me. My question: ${q}`)); setChips(['What do you build?', 'Pricing']); });
    });
    function open() {
      panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); root.classList.add('open');
      if (!greeted) { greeted = true; const hr = new Date().getHours(); say(`${hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening'}! I'm Ora, Oravond's helper bot. What can I help you with?`, () => setChips(['What do you build?', 'Pricing', 'Oravond Capture', 'Talk to a human'])); }
      setTimeout(() => input.focus({ preventScroll: true }), 50);
    }
    function close() { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); root.classList.remove('open'); }
    btn.addEventListener('click', () => panel.hidden ? open() : close());
    root.querySelector('.ora-x').addEventListener('click', () => { close(); btn.focus(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    panel.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
    log.setAttribute('data-lenis-prevent', ''); panel.setAttribute('data-lenis-prevent', '');
    setTimeout(() => root.classList.add('hello'), 6000);
  })();

  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* services accordion with live demos */
(() => {
  const items = document.querySelectorAll('.svc > li');
  const count = li => li.querySelectorAll('[data-n]').forEach(el => { const n = +el.dataset.n, s = el.dataset.s || ''; const t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString('en-ZA') + s; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const open = li => { if (li.classList.contains('on')) { li.classList.remove('on'); if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 300); return; } const y0 = li.getBoundingClientRect().top; items.forEach(x => x.classList.remove('on')); li.classList.add('on'); count(li);
    const y1 = li.getBoundingClientRect().top, L = window.__lenis, dest = scrollY + y1 - 96;
    if (Math.abs(y1 - y0) > 2) { if (L) L.scrollTo(scrollY + (y1 - y0), { immediate: true, force: true }); else scrollTo(0, scrollY + (y1 - y0)); }
    requestAnimationFrame(() => { if (L) L.scrollTo(dest, { duration: .7, force: true }); else scrollTo({ top: dest, behavior: 'smooth' }); }); if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 650); };
  /* each heading becomes a real disclosure button; the row stays clickable for mouse users */
  const sync = () => items.forEach(x => { const b = x.querySelector('.svc-t'); if (b) b.setAttribute('aria-expanded', x.classList.contains('on') ? 'true' : 'false'); });
  items.forEach((li, i) => {
    const h = li.querySelector('h3'), demo = li.querySelector('.demo');
    if (demo && !demo.id) demo.id = 'svc-demo-' + (i + 1);
    if (h && !h.querySelector('.svc-t')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'svc-t'; b.innerHTML = h.innerHTML; if (demo) b.setAttribute('aria-controls', demo.id); h.textContent = ''; h.appendChild(b); }
    li.addEventListener('click', e => { if (e.target.closest('a, input, select, textarea') || (e.target.closest('.demo') && li.classList.contains('on'))) return; open(li); sync(); });
  });
  sync();
  const setW = () => document.querySelectorAll('.gsite').forEach(g => g.style.setProperty('--w', g.clientWidth - 24 + 'px')); setW(); addEventListener('resize', setW); items.forEach(li => li.addEventListener('click', () => setTimeout(setW, 50)));
  const first = document.querySelector('.svc > li.on'); if (first) count(first);
})();

/* project planner: decision tree that builds a blueprint */
(() => {
  const root = document.getElementById('planner'); if (!root) return;
  const stage = root.querySelector('.pl-stage'), back = root.querySelector('.pl-back'), bars = root.querySelectorAll('.pl-prog i');
  const IC = {
    web: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="22" rx="3"/><path d="M3 11h26M7 8h.01M10 8h.01"/></svg>',
    app: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="22" rx="3"/><path d="M11 5v22M15 21v-5M20 21v-9M25 21v-7"/></svg>',
    mob: '<svg viewBox="0 0 32 32"><rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 25h4"/></svg>',
    bot: '<svg viewBox="0 0 32 32"><rect x="6" y="10" width="20" height="15" rx="4"/><path d="M16 10V5M12 17h.01M20 17h.01"/></svg>',
    q: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M12.5 12.5a3.5 3.5 0 1 1 4.5 3.4c-.7.3-1 .9-1 1.6v1M16 23h.01"/></svg>'
  };
  const TYPES = {
    web: { t: 'Website', s: 'Get found, show what you do, win enquiries', demo: 0, base: 3, per: .5, label: 'Website',
      f: ['Show services & prices', 'Take bookings', 'Sell online (shop)', 'Capture quote requests', 'Blog or news', 'Gallery & reviews'] },
    app: { t: 'Web app / portal', s: 'Logins, dashboards, your data in one place', demo: 1, base: 5, per: 1, label: 'Web application',
      f: ['User logins & roles', 'Dashboards & reports', 'Online payments', 'Upload & manage files', 'Client portal', 'Replace a spreadsheet'] },
    mob: { t: 'Mobile app', s: 'Android & iPhone, in your customers’ pockets', demo: 2, base: 6, per: 1, label: 'Mobile app',
      f: ['Bookings or orders', 'Push notifications', 'Payments in the app', 'Works offline', 'Loyalty or points', 'Staff-only app'] },
    bot: { t: 'Automate admin', s: 'Let AI do the repetitive paperwork', demo: 4, base: 3, per: .75, label: 'Automation with AI',
      f: ['Read invoices & receipts', 'Sort incoming emails', 'Reconcile statements', 'Auto-send reports', 'Chat assistant for customers', 'Capture into Excel or ERP'] },
    q: { t: 'Not sure yet', s: 'Tell us the problem, we’ll suggest the build' }
  };
  const PROB = [['Customers can’t find us online', 'web', 'Show services & prices'], ['Bookings happen by phone or WhatsApp', 'web', 'Take bookings'], ['I want to sell online', 'web', 'Sell online (shop)'],
    ['Too much paperwork and capturing', 'bot', 'Read invoices & receipts'], ['Spreadsheets everywhere', 'app', 'Replace a spreadsheet'], ['My team needs a tool on their phones', 'mob', 'Staff-only app']];
  const S = { step: 0, type: null, feats: [], who: 'My customers', when: 'In 1–2 months', idea: '', name: '' };
  const hist = [];
  const go = (n, push = true) => { if (push) hist.push(S.step); S.step = n; render(); };
  back.onclick = () => { if (hist.length) { S.step = hist.pop(); render(); } };
  const chips = (list, sel, multi) => `<div class="pl-chips">${list.map(x => `<button type="button" class="pl-chip${(multi ? sel.includes(x) : sel === x) ? ' on' : ''}" data-v="${x}" aria-pressed="${multi ? sel.includes(x) : sel === x}">${x}</button>`).join('')}</div>`;
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function render() {
    bars.forEach((b, i) => b.classList.toggle('on', i <= Math.min(S.step, 3)));
    back.hidden = S.step === 0;
    let h = '';
    if (S.step === 0) {
      h = `<h3 class="pl-q">What are you building?</h3><p class="pl-sub">Pick the closest one.</p><div class="pl-tiles">${Object.entries(TYPES).map(([k, v]) => `<button type="button" class="pl-tile" data-k="${k}">${IC[k]}<b>${v.t}</b><small>${v.s}</small></button>`).join('')}</div>`;
    } else if (S.step === 1) {
      if (S.type === 'q') h = `<h3 class="pl-q">What’s the problem?</h3><p class="pl-sub">Pick the one that hurts most.</p>${chips(PROB.map(p => p[0]), '', false)}`;
      else { const T = TYPES[S.type]; h = `<h3 class="pl-q">What must it do?</h3><p class="pl-sub">Tap all that apply.</p>${chips(T.f, S.feats, true)}<button type="button" class="pl-next" ${S.feats.length ? '' : 'disabled'}>Next &rarr;</button>`; }
    } else if (S.step === 2) {
      h = `<h3 class="pl-q">Who and when?</h3><p class="pl-label">Who will use it</p>${chips(['My customers', 'My staff', 'Both'], S.who, false)}<p class="pl-label">When do you need it</p>${chips(['As soon as possible', 'In 1–2 months', 'No rush'], S.when, false)}<button type="button" class="pl-next">Next &rarr;</button>`;
    } else if (S.step === 3) {
      h = `<h3 class="pl-q">Your idea in one line</h3><p class="pl-sub">Optional, but it helps us come back with something specific.</p><label class="pl-lab" for="plName">Business or project name (optional)</label><input class="pl-in" id="plName" placeholder="Business name" value="${esc(S.name)}" autocomplete="organization"><label class="pl-lab" for="plIdea">Describe your idea in one line (optional)</label><textarea class="pl-in" id="plIdea" rows="3" placeholder="e.g. A booking site for my salon with deposits paid online">${esc(S.idea)}</textarea><button type="button" class="pl-next">Show my blueprint &rarr;</button>`;
    } else {
      const T = TYPES[S.type];
      const extra = { web: ['Mobile-first design', 'Set up for Google search'], app: ['Secure hosting & backups', 'Works on phone and desktop'], mob: ['Published to Google Play', 'Ready for the App Store'], bot: ['Runs day and night', 'You approve anything unusual'] }[S.type];
      let wk = T.base + T.per * S.feats.length; if (S.who === 'Both') wk += 1; if (S.when === 'As soon as possible') wk = Math.max(T.base, wk - 1);
      const lo = Math.max(2, Math.round(wk)), hi = lo + (lo > 5 ? 2 : 1);
      const ph = [['Discover', 1], ['Design', Math.max(1, Math.round(lo * .25))], ['Build', Math.max(1, Math.round(lo * .55))], ['Launch', 1]];
      const tot = ph.reduce((a, p) => a + p[1], 0);
      const title = (S.name ? S.name + ' ' : '') + T.label;
      h = `<div class="bp"><div><span class="bp-tag">Your blueprint</span><h3>${esc(title)}</h3>${S.idea ? `<p class="bp-idea">“${esc(S.idea)}”</p>` : ''}<ul class="bp-list">${[...S.feats, ...extra].map((f, i) => `<li style="animation-delay:${i * .08}s">${esc(f)}</li>`).join('')}</ul>
        <p class="bp-time">Estimated timeline</p><div class="bp-weeks">${lo}–${hi} weeks</div><div class="bp-bar">${ph.map(p => `<span style="flex:${p[1] / tot}">${p[0]}</span>`).join('')}</div>
        <p class="bp-note">For ${S.who === "Both" ? "customers and staff" : S.who.replace("My ", "your ")} · ${S.when.toLowerCase()}. Fixed quote after a free 20-minute call, no surprises later.</p>
        <div class="bp-acts"><a class="pl-next" id="bpWa" target="_blank" rel="noopener">Send this blueprint on WhatsApp</a><a class="alt" id="bpMail">Email it</a><button type="button" class="alt" id="bpAgain">Start over</button></div></div>
        </div>`;
      const msg = `Hi Oravond, here's my project blueprint:\n\n${title}\nMust do: ${S.feats.join(', ')}\nFor: ${S.who}\nTiming: ${S.when}\n${S.idea ? 'Idea: ' + S.idea + '\n' : ''}Your estimate: ${lo}–${hi} weeks`;
      stage.innerHTML = h;
      stage.querySelector('#bpWa').href = 'https://wa.me/27835078601?text=' + encodeURIComponent(msg);
      stage.querySelector('#bpMail').href = 'mailto:hello@oravond.com?subject=' + encodeURIComponent('Project blueprint: ' + title) + '&body=' + encodeURIComponent(msg);
      stage.querySelector('#bpAgain').onclick = () => { Object.assign(S, { type: null, feats: [], idea: '', name: '' }); hist.length = 0; go(0, false); };
      const k = stage.querySelectorAll('[data-n]'); k.forEach(el => el.textContent = (+el.dataset.n).toLocaleString('en-ZA') + (el.dataset.s || ''));
      done(); return;
    }
    stage.innerHTML = h; done();
  }
  function done() {
    stage.style.animation = 'none'; void stage.offsetWidth; stage.style.animation = '';
    if (window.ScrollTrigger) clearTimeout(done.t), done.t = setTimeout(() => ScrollTrigger.refresh(), 500);
  }
  stage.addEventListener('click', e => {
    const tile = e.target.closest('.pl-tile'), chip = e.target.closest('.pl-chip'), next = e.target.closest('.pl-next');
    if (tile) { S.type = tile.dataset.k; S.feats = []; go(1); return; }
    if (chip) {
      const v = chip.dataset.v, wrap = chip.parentElement;
      if (S.step === 1 && S.type === 'q') { const p = PROB.find(x => x[0] === v); S.type = p[1]; S.feats = [p[2]]; S.step = 1; go(1); return; }
      if (S.step === 1) { S.feats = S.feats.includes(v) ? S.feats.filter(x => x !== v) : [...S.feats, v]; chip.classList.toggle('on'); chip.setAttribute('aria-pressed', chip.classList.contains('on')); const n = stage.querySelector('.pl-next'); if (n) n.disabled = !S.feats.length; return; }
      if (S.step === 2) { const label = wrap.previousElementSibling.textContent; if (/use/.test(label)) S.who = v; else S.when = v; wrap.querySelectorAll('.pl-chip').forEach(c => { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', c === chip); }); return; }
    }
    if (next && next.tagName === 'BUTTON') {
      if (S.step === 3) { S.name = stage.querySelector('#plName').value.trim().slice(0, 60); S.idea = stage.querySelector('#plIdea').value.trim().slice(0, 240); }
      go(S.step + 1);
    }
  });
  render();
  document.querySelectorAll('.plan-go').forEach(a => a.addEventListener('click', e => { e.stopPropagation(); S.type = a.dataset.plan; S.feats = []; hist.length = 0; hist.push(0); S.step = 1; render(); }));
})();
