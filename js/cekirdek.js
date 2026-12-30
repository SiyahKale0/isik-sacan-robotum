/* Ortak parçalar: rastgelelik, kayıt, ses, sahne */
const $ = (s, k = document) => k.querySelector(s);
const kis = (v, a, b) => Math.max(a, Math.min(b, v));
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kacis = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* Tohumlu rastgelelik: aynı çocuk aynı bağlantıda aynı oyunları görür, yanındaki farklısını */
function zar(tohum) {
  let a = tohum >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.tam = (a, b) => a + Math.floor(f() * (b - a + 1));
  f.sec = d => d[Math.floor(f() * d.length)];
  f.kar = d => { d = [...d]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  return f;
}
const ozet = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

/* ---------- Kayıt: yalnızca bu cihazın tarayıcısında ---------- */
const LAKAP = ['Cızcız', 'Pırpır', 'Tıntın', 'Zıpzıp', 'Fırfır', 'Bipbip', 'Vızvız', 'Hophop', 'Çıtçıt', 'Lımlım', 'Pofpof', 'Gümgüm'];
const DEPO = 'isik-sacan-robotum-1';
const yeniTohum = () => 1 + Math.floor(Math.random() * 1679614);
let veri = null;
function ornekSinif() {
  return { ses: true, cocuklar: [
    { id: 11, ad: 'Cızcız', yas: 3, g: { renk: 1, kafa: 1, anten: 0, goz: 0 }, tohum: 1201 },
    { id: 12, ad: 'Pırpır', yas: 4, g: { renk: 0, kafa: 2, anten: 3, goz: 1 }, tohum: 2417 },
    { id: 13, ad: 'Tıntın', yas: 5, g: { renk: 3, kafa: 0, anten: 1, goz: 0 }, tohum: 3643 },
    { id: 14, ad: 'Zıpzıp', yas: 6, g: { renk: 5, kafa: 3, anten: 2, goz: 2 }, tohum: 4871 }
  ].map(cocukTamamla) };
}
function cocukTamamla(c) { return Object.assign({ isik: [], sev: {}, kez: {}, oyun: '' }, c); }
function yukle() {
  try { const v = JSON.parse(localStorage.getItem(DEPO)); if (v && Array.isArray(v.cocuklar)) { v.cocuklar = v.cocuklar.map(cocukTamamla); return v; } } catch (e) { }
  return ornekSinif();
}
function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(veri)); } catch (e) { } }
function yeniCocuk(o = {}) {
  const r = Math.random, dolu = veri.cocuklar.map(c => c.ad);
  const c = cocukTamamla(Object.assign({ id: Date.now() % 1e9 + Math.floor(r() * 999), ad: LAKAP.find(l => !dolu.includes(l)) || 'Robot ' + (dolu.length + 1), yas: 4, g: { renk: veri.cocuklar.length % 8, kafa: Math.floor(r() * 4), anten: Math.floor(r() * 4), goz: Math.floor(r() * 4) }, tohum: yeniTohum() }, o));
  veri.cocuklar.push(c); return c;
}
/* bağlantı kodu: c<yaş>-<görünüş>-<tohum>[-<oyun>] ; ad bağlantıya yazılmaz */
const kodYap = c => `c${c.yas}-${(c.g.renk * 64 + c.g.kafa * 16 + c.g.anten * 4 + c.g.goz).toString(36)}-${c.tohum.toString(36)}${c.oyun ? '-' + c.oyun : ''}`;
function kodCoz(h) {
  const m = /^#?c([3-6])-([0-9a-z]{1,2})-([0-9a-z]{1,5})(?:-([a-z]+))?$/.exec(h || ''); if (!m) return null;
  const n = parseInt(m[2], 36) % 512;
  return { yas: +m[1], g: { renk: n >> 6, kafa: n >> 4 & 3, anten: n >> 2 & 3, goz: n & 3 }, tohum: parseInt(m[3], 36), oyun: m[4] && OYUNLAR[m[4]] ? m[4] : '' };
}

/* ---------- Ses ---------- */
const Ses = {
  ctx: null, ana: null, bellek: {}, simdi: null,
  ac() {
    if (!this.ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.ctx = new A(); this.ana = this.ctx.createGain(); this.ana.connect(this.ctx.destination); } catch (e) { return; } }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => { });
  },
  nota(f, sure = .3, o = {}) {
    if (!veri.ses || !this.ctx) return; const c = this.ctx, t = c.currentTime + (o.ara || 0), os = c.createOscillator(), g = c.createGain();
    os.type = o.tip || 'triangle'; os.frequency.setValueAtTime(f, t); if (o.kay) os.frequency.exponentialRampToValueAtTime(o.kay, t + sure);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .22, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + sure);
    os.connect(g).connect(this.ana); os.start(t); os.stop(t + sure + .03);
  },
  hisirti(sure = .25, o = {}) {
    if (!veri.ses || !this.ctx) return; const c = this.ctx, t = c.currentTime + (o.ara || 0), n = c.sampleRate * sure, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = o.f || 2400; f.Q.value = o.q || 1.2; g.gain.value = o.v || .16;
    s.connect(f).connect(g).connect(this.ana); s.start(t);
  },
  tik() { this.nota(520, .09, { v: .16, kay: 700 }); },
  pop() { this.nota(300, .14, { v: .24, kay: 760, tip: 'sine' }); },
  tokmak() { this.nota(180, .16, { v: .2, kay: 90, tip: 'sine' }); this.hisirti(.05, { f: 900, v: .12 }); },
  pof() { this.nota(240, .34, { v: .16, kay: 110, tip: 'sine' }); },
  cizt() { this.hisirti(.18, { f: 4200, v: .14 }); this.nota(1900, .07, { v: .05, tip: 'square', kay: 700 }); },
  parla() { [523, 659, 784, 1047, 1319].forEach((f, i) => { this.nota(f, .5, { ara: i * .075, v: .15 }); this.nota(f * 2, .3, { ara: i * .075, v: .04, tip: 'sine' }); }); },
  senlik() { [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => this.nota(f, .32, { ara: [0, .15, .3, .45, .62, .77, .94][i], v: .17 })); [262, 330, 392].forEach(f => this.nota(f, 1.1, { ara: .94, v: .09, tip: 'sine' })); },
  dut() { this.nota(392, .16, { tip: 'square', v: .07 }); this.nota(392, .2, { tip: 'square', v: .07, ara: .2 }); this.nota(494, .2, { tip: 'square', v: .05, ara: .2 }); }
};
const sozleriHazirla = d => d.forEach(k => { if (SOZ[k] && !Ses.bellek[k]) Ses.bellek[k] = fetch('ses/' + k + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => null); });
let _sozNo = 0;
/* Robot konuşur: balonda yazar, ağzı oynar, bitince söz verir */
async function soyle(k, o = {}) {
  const [metin, sn] = SOZ[k] || [k, 1], no = ++_sozNo; susturSes();
  const balon = $('#balon'), yuz = document.querySelectorAll('.konusan');
  if (balon) { balon.textContent = metin; balon.classList.add('acik'); }
  yuz.forEach(y => y.classList.add('konusuyor'));
  let calindi = false;
  if (veri.ses && Ses.ctx) {
    sozleriHazirla([k]);
    try {
      const ham = await Promise.race([Ses.bellek[k], new Promise(r => setTimeout(r, 2500, null))]);
      if (no !== _sozNo) return;
      if (ham) {
        const b = ham.numberOfChannels ? ham : await Ses.ctx.decodeAudioData(ham.slice(0));
        if (no !== _sozNo) return;
        Ses.bellek[k] = Promise.resolve(b);
        const s = Ses.ctx.createBufferSource(); s.buffer = b; s.connect(Ses.ana); s.start(); Ses.simdi = s; calindi = true;
      }
    } catch (e) { }
  }
  if (!calindi && veri.ses && window.speechSynthesis) { try { const u = new SpeechSynthesisUtterance(metin); u.lang = 'tr-TR'; u.pitch = 1.3; speechSynthesis.speak(u); } catch (e) { } }
  await new Promise(r => setTimeout(r, (sn + (o.pay ?? .15)) * 1000));
  if (no === _sozNo) { yuz.forEach(y => y.classList.remove('konusuyor')); setTimeout(() => { if (no === _sozNo && balon) balon.classList.remove('acik'); }, 700); }
}
function susturSes() { if (Ses.simdi) { try { Ses.simdi.stop(); } catch (e) { } Ses.simdi = null; } try { window.speechSynthesis?.cancel(); } catch (e) { } }
function sus() { _sozNo++; susturSes(); $('#balon')?.classList.remove('acik'); document.querySelectorAll('.konusuyor').forEach(y => y.classList.remove('konusuyor')); }

/* ---------- Sahne: kısa kenarı 600 birim olan, ekranı tam dolduran SVG ---------- */
const TANIM = `<defs><radialGradient id="gHale"><stop offset="0" stop-color="#fff1bd" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe08a" stop-opacity=".38"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
<linearGradient id="gGok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07323a"/><stop offset="1" stop-color="#1d6a6b"/></linearGradient>
<linearGradient id="gDeniz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c7580"/><stop offset="1" stop-color="#073840"/></linearGradient>
<linearGradient id="gHuzme" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></linearGradient></defs>`;
function sahneKur(kutu, ustPx) {
  const b = kutu.getBoundingClientRect(), k = 600 / Math.max(200, Math.min(b.width, b.height)), W = b.width * k, H = b.height * k;
  kutu.innerHTML = `<svg class="sahne" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${TANIM}</svg>`;
  const svg = kutu.firstChild, tikler = new Set(); let son = performance.now(), cerceve = 0, sonDokunus = performance.now(), ipucuFn = null, ipucuEl = null;
  const st = {
    kutu, svg, W, H, k, ust: ustPx * k, yatay: W > H, canli: true, hataSay: 0,
    q: s => svg.querySelector(s), hepsi: s => [...svg.querySelectorAll(s)],
    ekle(html, kok = svg) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'g'); t.innerHTML = html; const ilk = t.firstElementChild; while (t.firstChild) kok.appendChild(t.firstChild); return ilk; },
    nokta(e) { const r = svg.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; },
    bekle: ms => new Promise(r => setTimeout(() => { if (st.canli) r(); }, ms)),
    tik(fn) { tikler.add(fn); return () => tikler.delete(fn); },
    koy(g, x, y, s = 1, r = 0) { g._t = { x, y, s, r }; g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`); return g; },
    git(g, h, ms = 400, yay = 'yumusak') {
      const a = { ...g._t }, b = { ...a, ...h }, t0 = performance.now(), no = g._g = (g._g || 0) + 1;
      return new Promise(coz => { const dur = st.tik(() => {
        if (g._g !== no) { dur(); return; }
        const t = kis((performance.now() - t0) / ms, 0, 1), e = yay === 'zipla' ? 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2 : yay === 'duz' ? t : t * t * (3 - 2 * t);
        const yy = h.kavis ? -Math.sin(t * Math.PI) * h.kavis : 0;
        st.koy(g, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + yy, a.s + (b.s - a.s) * e, a.r + (b.r - a.r) * e);
        if (t >= 1) { dur(); coz(); }
      }); });
    },
    bas(g, fn) { g.classList.add('dokun'); g.addEventListener('pointerdown', e => { e.preventDefault(); if (st.canli) fn(e); }); return g; },
    zipla(g, guc = 26) { const i = g.querySelector('.hyv,.ic') || g; i.animate([{ transform: 'none' }, { transform: `translateY(${-guc}px) scale(.96,1.06)`, offset: .35 }, { transform: 'translateY(0) scale(1.08,.9)', offset: .7 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }); },
    salla(g) { const i = g.querySelector('.hyv,.ic') || g; i.animate([0, -9, 9, -6, 6, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 420 }); },
    kivilcim(x, y, n = 14, r = LED) {
      if (sakin) n = Math.min(n, 5);
      for (let i = 0; i < n; i++) {
        const t = Math.PI * 2 * i / n + Math.random() * .5, u = 70 + Math.random() * 110, c = r[i % r.length], p = st.ekle(`<g transform="translate(${x} ${y})" pointer-events="none"><g>${i % 3 ? `<circle r="${4 + Math.random() * 6}" fill="${c}"/>` : `<path d="${yildizYol(12)}" fill="${c}"/>`}</g></g>`);
        p.firstChild.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(t) * u}px,${Math.sin(t) * u - 30}px) scale(1.1) rotate(160deg)`, opacity: 1, offset: .55 }, { transform: `translate(${Math.cos(t) * u * 1.15}px,${Math.sin(t) * u + 70}px) scale(.2) rotate(300deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => p.remove();
      }
    },
    /* sahne kapandıysa eski oyunun sözü duyulmasın */
    soyle: (...a) => st.canli ? soyle(...a) : new Promise(() => { }),
    hata() { st.hataSay++; },
    ipucu(fn, sure = 6500) { ipucuFn = fn; st._ipSure = sure; ipucuGizle(); sonDokunus = performance.now(); },
    robot(c, x, y, h, o = {}) { const w = h * 200 / 286; return `<g transform="translate(${x} ${y})" class="srobot"><g class="ic">${robot(c.g, { led: c.isik.map(k => OYUN_SIRA.indexOf(k)), ...o }).replace('<svg ', `<svg x="${-w / 2}" y="${-h}" width="${w}" height="${h}" overflow="visible" `)}</g></g>`; },
    oneri: () => ipucuFn && ipucuFn(),
    kapat() { st.canli = false; cancelAnimationFrame(cerceve); tikler.clear(); svg.removeEventListener('pointerdown', dokundu, true); }
  };
  function ipucuGizle() { ipucuEl?.remove(); ipucuEl = null; }
  function dokundu() { sonDokunus = performance.now(); ipucuGizle(); }
  svg.addEventListener('pointerdown', dokundu, true);
  svg.addEventListener('pointermove', e => { if (e.buttons) { sonDokunus = performance.now(); } });
  sahneKur.son = st;
  (function dongu(t) {
    if (!st.canli) return; const dt = kis((t - son) / 1000, 0, .05); son = t;
    for (const f of [...tikler]) f(dt, t / 1000);
    if (ipucuFn && !ipucuEl && t - sonDokunus > st._ipSure) { const h = ipucuFn(); if (h) { ipucuEl = st.ekle(`<g transform="translate(${h.x} ${h.y})" pointer-events="none"><g class="elGoster ${h.x2 !== undefined ? 'suru' : ''}" style="--dx:${(h.x2 ?? h.x) - h.x}px;--dy:${(h.y2 ?? h.y) - h.y}px"><circle class="dalga" r="40" fill="none" stroke="#fff" stroke-width="6"/><g transform="translate(4 22) scale(1.35)">${el_}</g></g></g>`); } else sonDokunus = t; }
    cerceve = requestAnimationFrame(dongu);
  })(son);
  return st;
}
