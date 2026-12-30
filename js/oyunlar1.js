/* Oyunlar 1: Karanlık orman, Sönük ev, Lunapark, Disko
   Her oyun: tur(st, o) bir tur oynatır ve tur kazanılınca biter. o = {sev:1-6, rng, i, n, c} */
const OYUN_SIRA = ['fener', 'devre', 'luna', 'disko', 'deniz', 'ayna', 'buka', 'araba'];
const OYUNLAR = {};

/* ===== 1. Karanlık orman: fener parmağın altında ===== */
OYUNLAR.fener = {
  ad: 'Karanlık orman', ne: 'Fenerle saklanan hayvanları bulur', giris: 'fener_giris', turSay: s => s < 2 ? 2 : 3,
  async tur(st, o) {
    const { W, H, ust, svg } = st, { rng, sev } = o, n = [3, 4, 5, 5, 6, 7][sev - 1], cap = [165, 150, 135, 120, 108, 100][sev - 1], sirali = sev >= 3;
    const alt = 104, ufuk = ust + (H - ust) * .3;
    st.ekle(`<rect width="${W}" height="${H}" fill="url(#gGok)"/>${gokYildizlari(W, ufuk, 40, rng)}<g transform="translate(${W * .82} ${ust + 40})"><circle r="34" fill="#fff3cf"/><circle cx="12" cy="-8" r="30" fill="#12505a"/></g>
      <path d="M0 ${ufuk}Q${W * .25} ${ufuk - 70} ${W * .5} ${ufuk}T${W} ${ufuk - 20}V${H}H0z" fill="#2c7a62"/><path d="M0 ${ufuk + (H - ufuk) * .3}Q${W * .3} ${ufuk + (H - ufuk) * .16} ${W * .6} ${ufuk + (H - ufuk) * .3}T${W} ${ufuk + (H - ufuk) * .24}V${H}H0z" fill="#3a9169"/><path d="M0 ${ufuk + (H - ufuk) * .64}Q${W * .3} ${ufuk + (H - ufuk) * .52} ${W * .55} ${ufuk + (H - ufuk) * .62}T${W} ${ufuk + (H - ufuk) * .58}V${H}H0z" fill="#4aa873"/>`);
    for (let x = 20; x < W; x += 90 + rng() * 60) st.ekle(rng() < .5 ? cam(x, ufuk + 14 + rng() * 20, .62 + rng() * .3, '#1f6b5a') : agac(x, ufuk + 16 + rng() * 20, .6 + rng() * .2, '#2f8f62'));
    /* saklanma yerleri: ızgarada gez, birbirine yapışmasın */
    const kol = Math.max(3, Math.round(W / 210)), sat = Math.max(2, Math.ceil(n / kol) + (H > W ? 1 : 0)), y0 = ufuk + 90, y1 = H - alt - 50, yerler = [];
    for (let s = 0; s < sat; s++) for (let k = 0; k < kol; k++) yerler.push({ x: kis((k + .5 + (rng() - .5) * .42) * W / kol, 75, W - 75), y: y0 + (y1 - y0) * (sat < 2 ? .5 : s / (sat - 1)) + (rng() - .5) * 26 });
    const turler = rng.kar(Object.keys(HAYVAN)), sec = rng.kar(yerler), av = sec.slice(0, n).map((p, i) => ({ ...p, t: turler[i], bul: false, sure: 0, dal: rng() * 6 })), bos = sec.slice(n, n + 3);
    [...av.map(a => ({ ...a, a })), ...bos].sort((a, b) => a.y - b.y).forEach(p => {
      const ortu = rng();
      if (p.a) p.a.g = st.ekle(hayvan(p.a.t, p.x, p.y, .82));
      st.ekle(ortu < .55 ? cali(p.x + (rng() - .5) * 50, p.y + 62, .72 + rng() * .15, rng.sec(['#2a7d5b', '#23704f', '#358f5e'])) : `<g>${mantar(p.x - 34, p.y + 62, 1.05, rng.sec(['#e8563f', '#e79a35', '#d9578f']))}${mantar(p.x + 34, p.y + 66, .8, '#f0a63a')}</g>`);
    });
    /* alttaki sıra: bulunacak hayvanların gölgesi */
    const hedefler = av.map(a => a), ara = Math.min(92, (W - 40) / n), bx = W / 2 - ara * (n - 1) / 2;
    const tuval = document.createElement('canvas'); tuval.className = 'karanlik'; const oran = Math.min(1, 700 / W); tuval.width = W * oran; tuval.height = H * oran; st.kutu.appendChild(tuval);
    const ust2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ust2.setAttribute('viewBox', `0 0 ${W} ${H}`); ust2.setAttribute('class', 'sahne ustkat'); ust2.setAttribute('preserveAspectRatio', 'none'); st.kutu.appendChild(ust2);
    st.ekle(`<rect x="${bx - ara / 2 - 8}" y="${H - alt + 6}" width="${ara * n + 16}" height="${alt - 16}" rx="40" fill="#062a30" opacity=".85"/>`, ust2);
    hedefler.forEach((a, i) => { a.rozet = st.ekle(`<g transform="translate(${bx + i * ara} ${H - alt / 2 + 4})"><circle class="halka" r="${ara * .44}" fill="none" stroke="#ffe9a3" stroke-width="5" opacity="0"/><g class="golge" style="filter:brightness(0) opacity(.55) invert(.35)">${hayvan(a.t, 0, 2, Math.min(.56, ara / 165))}</g></g>`, ust2); });
    const c2 = tuval.getContext('2d'); let bx2 = W * .3, by2 = H * .6, hx = bx2, hy = by2, basili = false, dokundu = false, koyu = 1, bitti = false, son = 0;
    const git = e => { const p = st.nokta(e); hx = p.x; hy = p.y - (e.pointerType === 'touch' ? 26 : 0); dokundu = true; son = performance.now(); };
    svg.addEventListener('pointerdown', e => { basili = true; git(e); try { svg.setPointerCapture(e.pointerId); } catch (_) { } }); svg.addEventListener('pointermove', e => { if (basili || e.pointerType === 'mouse') git(e); });
    svg.addEventListener('pointerup', () => basili = false);
    let hedef = null; const siradaki = () => { hedef = av.find(a => !a.bul); hedefler.forEach(a => a.rozet.querySelector('.halka').setAttribute('opacity', sirali && a === hedef ? 1 : 0)); return hedef; };
    st.ipucu(() => hedef && !bitti ? { x: hedef.x, y: hedef.y } : null, 1e9);
    siradaki(); if (sirali) o.giris.then(() => { if (st.canli && hedef && !bitti) st.soyle('bul_' + hedef.t); });
    await new Promise(coz => st.tik((dt, t) => {
      if (!dokundu) { hx = W * (.5 + .36 * Math.sin(t * .8)); hy = ufuk + (H - alt - ufuk) * (.5 + .34 * Math.sin(t * 1.27)); }
      bx2 += (hx - bx2) * Math.min(1, dt * 14); by2 += (hy - by2) * Math.min(1, dt * 14);
      if (bitti) koyu = Math.max(0, koyu - dt * 1.1);
      c2.setTransform(oran, 0, 0, oran, 0, 0); c2.globalCompositeOperation = 'source-over'; c2.clearRect(0, 0, W, H); c2.fillStyle = `rgba(4,24,30,${.955 * koyu})`; c2.fillRect(0, 0, W, H);
      c2.globalCompositeOperation = 'destination-out';
      const delik = (x, y, r, g) => { const q = c2.createRadialGradient(x, y, r * .25, x, y, r); q.addColorStop(0, `rgba(0,0,0,${g})`); q.addColorStop(.72, `rgba(0,0,0,${g * .82})`); q.addColorStop(1, 'rgba(0,0,0,0)'); c2.fillStyle = q; c2.beginPath(); c2.arc(x, y, r, 0, 7); c2.fill(); };
      for (const a of av) if (a.bul) { a.isik = Math.min(1, (a.isik || 0) + dt * 2.5); delik(a.x, a.y + 10, 105 * a.isik, .93); }
      delik(bx2, by2, cap, 1);
      c2.globalCompositeOperation = 'source-over';
      if (koyu > .1) { const q = c2.createRadialGradient(bx2, by2, 0, bx2, by2, cap); q.addColorStop(0, 'rgba(255,226,140,.2)'); q.addColorStop(1, 'rgba(255,226,140,0)'); c2.fillStyle = q; c2.fillRect(bx2 - cap, by2 - cap, cap * 2, cap * 2); }
      /* karanlıkta kırpışan gözler: okuma bilmeyene ipucu */
      const bosta = performance.now() - son > 5000;
      for (const a of av) if (!a.bul && !bitti && (sev < 3 || bosta) && Math.hypot(a.x - bx2, a.y - by2) > cap * .9) { const f = (t * .55 + a.dal) % 3; if (f < 1.5) { const ac = f < .12 || f > 1.38 || (f > .7 && f < .8) ? .12 : 1; c2.fillStyle = '#ffeeb0'; for (const s of [-13, 13]) { c2.beginPath(); c2.ellipse(a.x + s, a.y - 8, 6, 7 * ac, 0, 0, 7); c2.fill(); } } }
      if (bitti || !dokundu) return;
      for (const a of av) {
        if (a.bul) continue; const ic = Math.hypot(a.x - bx2, a.y - by2) < cap * .55; a.sure = ic ? a.sure + dt : 0;
        if (a.sure > .42) {
          a.sure = -2.4;
          if (sirali && a !== hedef) { st.salla(a.g); Ses.pof(); st.soyle('ad_' + a.t); st.hata(); setTimeout(() => st.canli && hedef && !bitti && st.soyle('bul_' + hedef.t), 1900); continue; }
          a.bul = true; st.zipla(a.g, 34); Ses.pop(); Ses.nota(660, .3, { ara: .08 }); a.rozet.querySelector('.golge').style.filter = 'none'; st.salla(a.rozet);
          const kaldi = siradaki();
          st.soyle('ad_' + a.t).then(() => { if (kaldi && sirali && st.canli && hedef === kaldi) st.soyle('bul_' + kaldi.t); });
          if (!kaldi) { bitti = true; Ses.parla(); setTimeout(() => av.forEach((a, i) => setTimeout(() => { if (st.canli) st.zipla(a.g, 30); }, i * 110)), 500); setTimeout(() => { if (st.canli) coz(); }, 2300); }
        }
      }
    }));
    tuval.remove(); ust2.remove();
    if (o.i === o.n - 1) await st.soyle('fener_son');
  }
};

/* ===== 2. Sönük ev: kabloları çevir, halkayı kapat ===== */
const YON = [[0, -1], [1, 0], [0, 1], [-1, 0]];
function halkaBul(c, r, enaz, encok, rng) {
  for (let d = 0; d < 400; d++) {
    const bas = [rng.tam(0, c - 1), rng.tam(0, r - 1)], yol = [bas], gor = new Set([bas + '']); let adim = 0;
    const ara = () => {
      if (++adim > 1500) return false; const [x, y] = yol[yol.length - 1];
      for (const q of rng.kar([0, 1, 2, 3])) {
        const n = [x + YON[q][0], y + YON[q][1]]; if (n[0] < 0 || n[1] < 0 || n[0] >= c || n[1] >= r) continue;
        if (yol.length >= enaz && n + '' === bas + '') return true;
        if (gor.has(n + '') || yol.length >= encok) continue;
        gor.add(n + ''); yol.push(n); if (ara()) return true; yol.pop(); gor.delete(n + '');
      } return false;
    };
    if (ara()) return yol;
  }
  return [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
}
OYUNLAR.devre = {
  ad: 'Sönük ev', ne: 'Kabloları çevirip devreyi tamamlar', giris: 'devre_giris', turSay: s => s < 2 ? 3 : 4,
  async tur(st, o) {
    const { W, H, ust } = st, { rng, sev, i } = o, z = sev - 1 + (i > 1 ? 1 : 0);
    let [c, r] = [[3, 3], [3, 3], [4, 3], [4, 4], [4, 4], [5, 4], [5, 4]][z]; if (!st.yatay && c > r) [c, r] = [r, c];
    const bozuk = [i + 1, 2 + i, 3 + i, 6, 8, 20, 20][z];
    let yol, duz; for (let d = 0; d < 60; d++) { yol = halkaBul(c, r, Math.min(c * r - 1, [8, 8, 8, 10, 12, 12, 14][z]), c * r - 1, rng); const L = yol.length; duz = yol.map((_, k) => k).filter(k => { const a = yol[(k + L - 1) % L], b = yol[(k + 1) % L]; return a[0] === b[0] || a[1] === b[1]; }); if (duz.length >= 2) break; }
    const L = yol.length, pil = duz.reduce((a, b) => yol[b][1] > yol[a][1] ? b : a), lamba = duz.filter(k => k !== pil).reduce((a, b) => { const u = k => Math.min((k - pil + L) % L, (pil - k + L) % L); return u(b) > u(a) ? b : a; });
    const s = Math.min((W - 150) / c, (H - ust - 60) / (r + .95), 168), gx = W / 2 - c * s / 2, cati = s * .72, gy = ust + 20 + cati + Math.max(0, (H - ust - 40 - cati - r * s) / 2);
    st.ekle(`<rect width="${W}" height="${H}" fill="url(#gGok)"/>${gokYildizlari(W, H * .6, 46, rng)}<path d="M0 ${H * .7}Q${W * .25} ${H * .58} ${W * .55} ${H * .7}T${W} ${H * .66}V${H}H0z" fill="#14504c"/><path d="M0 ${H * .86}Q${W * .3} ${H * .78} ${W * .6} ${H * .86}T${W} ${H * .82}V${H}H0z" fill="#1d6a5c"/>`);
    [[.07, .95, .9], [.93, .97, 1.05]].forEach(([x, y, k]) => { if (gx > 150) st.ekle(cam(W * x, H * y, k, '#1f6b5a')); });
    const m = 22, ex = gx - m, ey = gy - m, ew = c * s + 2 * m, eh = r * s + 2 * m;
    st.ekle(`<g><rect x="${ex + ew * .72}" y="${ey - cati * .95}" width="${s * .32}" height="${cati * .8}" fill="#a63a2b"/><path d="M${ex - 34} ${ey + 4}L${ex + ew * .5} ${ey - cati}L${ex + ew + 34} ${ey + 4}z" fill="#d9513b"/><path d="M${ex + ew * .5} ${ey - cati}L${ex + ew + 34} ${ey + 4}H${ex + ew * .68}z" fill="#b23b2b"/><rect x="${ex}" y="${ey}" width="${ew}" height="${eh}" fill="#e9cf9b"/><rect class="oda" x="${gx - 6}" y="${gy - 6}" width="${c * s + 12}" height="${r * s + 12}" rx="14" fill="#123f45"/></g>`);
    const oda = st.q('.oda'), P = (x, y) => [gx + (x + .5) * s, gy + (y + .5) * s], hucre = {}, ad = p => p[0] + ',' + p[1];
    /* boş odalarda uyuyan hayvanlar */
    const uyuyan = [], hayv = rng.kar(Object.keys(HAYVAN)), dolu = new Set(yol.map(ad)); const tuzak = [];
    for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) if (!dolu.has(x + ',' + y)) { if (z >= 5 && tuzak.length < 2 && uyuyan.length) { tuzak.push([x, y]); continue; } const [px, py] = P(x, y), g = st.ekle(`<g>${hayvan(hayv[uyuyan.length % 9], px, py + s * .04, s / 165)}<rect class="gece" x="${px - s / 2 + 3}" y="${py - s / 2 + 3}" width="${s - 6}" height="${s - 6}" rx="12" fill="#0c343a" opacity=".78"/><g class="zz" fill="#cfe9ea"><path transform="translate(${px + s * .2} ${py - s * .28})" d="M0 0h16l-10 13h10v4H-2l10-13H0z"/><path transform="translate(${px + s * .33} ${py - s * .4}) scale(.6)" d="M0 0h16l-10 13h10v4H-2l10-13H0z"/></g></g>`); uyuyan.push(g); }
    const kablo = (d, k = '') => `<path d="${d}" fill="none" stroke="#06252a" stroke-width="${s * .2}" stroke-linecap="butt" opacity=".35" transform="translate(0 3)"/><path class="kablo ${k}" d="${d}" fill="none" stroke-width="${s * .155}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${s * .03}" opacity=".35"/>`;
    const h = s / 2, dI = `M0 ${-h}V${h}`, dL = `M0 ${-h}V${-h * .1}Q0 0 ${h * .1} 0H${h}`;
    const kare = (p, tip, rot, sabit) => { const [x, y] = P(...p), g = st.ekle(`<g transform="translate(${x} ${y})">${sabit ? '' : `<rect x="${-h + 4}" y="${-h + 4}" width="${s - 8}" height="${s - 8}" rx="${s * .14}" fill="#1f6468"/><rect x="${-h + 4}" y="${-h + 4}" width="${s - 8}" height="${s - 14}" rx="${s * .14}" fill="#2b7d80"/>`}<g class="don">${kablo(tip === 'I' ? dI : dL)}</g></g>`); const q = { p, tip, rot, sabit, g, don: g.querySelector('.don') }; st.koy(q.don, 0, 0, 1, rot * 90); hucre[ad(p)] = q; return q; };
    const yon = (a, b) => YON.findIndex(q => a[0] + q[0] === b[0] && a[1] + q[1] === b[1]);
    const kareler = yol.map((p, k) => { const a = yon(p, yol[(k + L - 1) % L]), b = yon(p, yol[(k + 1) % L]), I = (a + 2) % 4 === b, dogru = I ? a % 2 : ((a + 1) % 4 === b ? a : b), sb = k === pil || k === lamba; const q = kare(p, I ? 'I' : 'L', dogru, sb); q.dogru = dogru; return q; });
    tuzak.forEach(p => { const q = kare(p, 'L', rng.tam(0, 3), false); q.tuzak = 1; });
    const bag = (q, d) => q.tip === 'I' ? (d - q.rot) % 2 === 0 : (((d - q.rot) % 4 + 4) % 4 < 2);
    const cikis = (q, g) => q.tip === 'I' ? (g + 2) % 4 : [0, 1].map(k => (q.rot + k) % 4).find(d => d !== g);
    const oyn = rng.kar(kareler.map((_, k) => k).filter(k => k !== pil && k !== lamba)).slice(0, bozuk);
    oyn.forEach(k => { const q = kareler[k]; q.rot += q.tip === 'I' ? 1 : rng.tam(1, 3); st.koy(q.don, 0, 0, 1, q.rot * 90); });
    /* pil ve ampul */
    { const [x, y] = P(...yol[pil]), dik = kareler[pil].rot % 2 === 0; st.ekle(`<g transform="translate(${x} ${y}) rotate(${dik ? 0 : 90}) scale(${s / 150})"><rect x="-13" y="-62" width="26" height="14" rx="4" fill="#cfd9dc"/><rect x="-32" y="-52" width="64" height="104" rx="13" fill="#f2553d"/><path d="M10-52h9a13 13 0 0 1 13 13v78a13 13 0 0 1-13 13H4q12-50 6-104z" fill="#c63c28"/><rect x="-32" y="14" width="64" height="24" fill="#22363b"/><path d="M6-40l-20 32h14l-6 24 22-34H2z" fill="#ffe28a"/></g>`); }
    const [lx, ly] = P(...yol[lamba]), amp = st.ekle(`<g>${`<circle cx="${lx}" cy="${ly}" r="${s * .4}" fill="#123f45"/>`}${ampul(lx, ly - s * .04, s / 118, false)}</g>`).querySelector('.ampul');
    const kiv = st.ekle(`<g class="kopuk" pointer-events="none"><path d="${yildizYol(s * .15, .4)}" fill="#fff3c4"/><path d="${yildizYol(s * .08, .5)}" fill="#f2a030"/></g>`);
    let son = null;
    const izle = () => {
      const gor = [kareler[pil]]; let q = kareler[pil], d = yon(yol[pil], yol[(pil + 1) % L]), tam = false;
      for (let k = 0; k < 40; k++) { const p = [q.p[0] + YON[d][0], q.p[1] + YON[d][1]], n = hucre[ad(p)], g = (d + 2) % 4; if (!n || !bag(n, g)) break; if (n === kareler[pil]) { tam = true; break; } if (gor.includes(n)) break; gor.push(n); q = n; d = cikis(n, g); }
      Object.values(hucre).forEach(q => q.don.querySelector('.kablo').classList.toggle('dolu', gor.includes(q)));
      const [x, y] = P(...q.p); st.koy(kiv, x + YON[d][0] * h, y + YON[d][1] * h); kiv.style.display = tam ? 'none' : ''; son = { q, d }; return tam;
    };
    izle();
    await new Promise(coz => {
      let kilit = false, dokunus = 0;
      Object.values(hucre).forEach(q => st.bas(q.g, async () => {
        if (kilit) return; if (q.sabit) { Ses.tokmak(); q.g.animate([{ opacity: 1 }, { opacity: .6 }, { opacity: 1 }], 260); return; }
        q.rot++; dokunus++; Ses.tik(); st.git(q.don, { r: q.rot * 90 }, 200);
        const onceki = son.q, tam = izle(); if (!tam && son.q !== onceki) Ses.nota(440 + Object.values(hucre).filter(q => q.don.querySelector('.dolu')).length * 45, .18, { v: .12 });
        if (!tam && dokunus % 9 === 0) { st.soyle('devre_kopuk'); st.hata(); }
        if (tam) {
          kilit = true; st.ipucu(() => null, 1e9); await st.bekle(180);
          const m2 = [...yol.slice(pil), ...yol.slice(0, pil), yol[pil]].map(p => P(...p)), top = [0, .25, .5, .75].map(() => st.ekle(`<g pointer-events="none"><circle r="${s * .13}" fill="#ffe9a3" opacity=".5"/><circle r="${s * .07}" fill="#fff"/></g>`));
          let u = 0; const dur = st.tik(dt => { u += dt * L / 1.5; top.forEach((g, k) => { const v = (u + k * L / 4) % L, a = Math.floor(v), f = v - a, A = m2[a], B = m2[a + 1]; st.koy(g, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f); }); });
          Ses.cizt(); await st.bekle(520); amp.classList.add('yanar'); oda.style.fill = '#f7c55a'; Ses.parla();
          uyuyan.forEach((g, k) => { g.querySelector('.gece').style.opacity = 0; g.querySelector('.zz').style.opacity = 0; setTimeout(() => st.canli && st.zipla(g, s * .16), 250 + k * 160); });
          st.kivilcim(lx, ly, 16); st.soyle(i === 0 ? 'devre_son' : 'kutla' + rng.tam(1, 5)); await st.bekle(2500); dur(); if (i === o.n - 1 && o.sev > 1) await st.soyle('devre_priz'); coz();
        }
      }));
      st.ipucu(() => { const q = kareler.find(q => !q.sabit && (q.tip === 'I' ? (q.rot - q.dogru) % 2 : (q.rot - q.dogru) % 4)); if (!q) return null; const [x, y] = P(...q.p); return { x, y }; }, sev > 3 ? 11000 : 5500);
    });
  }
};

/* ===== 3. Lunapark: hangisi elektriği geçirir? ===== */
OYUNLAR.luna = {
  ad: 'Lunapark', ne: 'Hangi eşya elektriği geçirir, dener', giris: 'luna_giris', turSay: s => s < 3 ? 2 : 3,
  async tur(st, o) {
    const { W, H, ust, yatay } = st, { rng, sev, i } = o, n = [3, 4, 4, 5, 5, 6][sev - 1], tahmin = sev >= 3 && (i > 0 || sev > 3);
    const karma = zar(o.c.tohum + (o.c.kez.luna || 0) * 7), met = karma.kar(Object.keys(ESYA).filter(k => ESYA[k].m)), yal = karma.kar(Object.keys(ESYA).filter(k => !ESYA[k].m)), nm = Math.ceil(n / 2) - (i % 2 && n > 3 && n % 2 ? 1 : 0);
    const al = (d, a, k) => [...Array(k)].map((_, q) => d[(a + q) % d.length]), esyalar = rng.kar([...al(met, i * 3, nm), ...al(yal, i * 3, n - nm)]);
    const tep = 128, ty = H - tep / 2 - 8, bolge = H - tep - ust;
    const R = yatay ? Math.min(W * .2, bolge * .39) : Math.min(205, bolge * .27), cx = yatay ? W * .28 : W / 2, cy = yatay ? ust + bolge * .5 - 6 : ust + R + 34;
    const kx = yatay ? W * .7 : W / 2, ky = yatay ? ust + bolge * .33 : cy + R + (H - tep - cy - R) * .5 + 8, ks = yatay ? Math.min(1.25, W / 860) : 1.1, bosluk = 76 * ks;
    const sep = yatay ? [[kx - 72 * ks, ky + bolge * .4], [kx + 92 * ks, ky + bolge * .4]] : [[82, ky + 34], [W - 82, ky + 34]];
    st.ekle(`<rect width="${W}" height="${H}" fill="url(#gGok)"/>${gokYildizlari(W, H * .5, 50, rng)}<path d="M0 ${H * .72}Q${W * .3} ${H * .62} ${W * .6} ${H * .72}T${W} ${H * .69}V${H}H0z" fill="#17575a"/>`);
    [...Array(6)].forEach((_, k) => { const x = W * (k + .5) / 6; st.ekle(`<g transform="translate(${x} ${H * .74})" opacity=".85"><path d="M-46 0v-34l46-34 46 34V0z" fill="${k % 2 ? '#1f6a6b' : '#22777a'}"/><path d="M-46-34L0-68l46 34z" fill="${['#8c3f3a', '#7a6a2c', '#2f7f68'][k % 3]}"/></g>`); });
    st.ekle(`<rect y="${H * .735}" width="${W}" height="${H}" fill="#1b5f5b"/>`);
    /* kablo hattı */
    const kose = (p, r = 26) => p.map((q, k) => { if (!k) return `M${q[0]} ${q[1]}`; const n = p[k + 1]; if (!n) return `L${q[0]} ${q[1]}`; const o = p[k - 1], f = (u, v) => { const L = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, m = Math.min(r, L / 2); return [u[0] + (v[0] - u[0]) * m / L, u[1] + (v[1] - u[1]) * m / L]; }, g = f(q, o), c = f(q, n); return `L${g[0]} ${g[1]}Q${q[0]} ${q[1]} ${c[0]} ${c[1]}`; }).join('');
    const sx = kx - bosluk - 108 * ks, hat1 = kose(yatay ? [[cx, cy + R + 14], [cx, cy + R + 40], [sx, cy + R + 40], [sx, ky], [kx - bosluk, ky]] : [[cx, cy + R + 14], [cx, ky - 92], [152, ky - 92], [152, ky], [kx - bosluk, ky]]);
    const hat2 = kose(yatay ? [[kx + bosluk, ky], [W - 26, ky], [W - 26, ust + 16], [cx, ust + 16], [cx, cy]] : [[kx + bosluk, ky], [W - 152, ky], [W - 152, ky - 92], [W - 38, ky - 92], [W - 38, cy], [cx, cy]]);
    st.ekle(`<g>${[hat1, hat2].map(d => `<path d="${d}" fill="none" stroke="#06252a" stroke-width="15" opacity=".4" transform="translate(0 4)"/><path class="kablo hat" d="${d}" fill="none" stroke-width="12"/>`).join('')}</g>`);
    { const x = yatay ? W - 78 : W - 38, y = yatay ? ky : (cy + ky - 92) / 2; st.ekle(`<g transform="translate(${x} ${y}) rotate(${yatay ? 90 : 0}) scale(.72)"><rect x="-13" y="-62" width="26" height="14" rx="4" fill="#cfd9dc"/><rect x="-32" y="-52" width="64" height="104" rx="13" fill="#f2553d"/><path d="M10-52h9a13 13 0 0 1 13 13v78a13 13 0 0 1-13 13H4q12-50 6-104z" fill="#c63c28"/><rect x="-32" y="14" width="64" height="24" fill="#22363b"/><path d="M6-40l-20 32h14l-6 24 22-34H2z" fill="#ffe28a"/></g>`); }
    /* dönme dolap */
    const binenler = rng.kar(Object.keys(HAYVAN)), carkK = 6;
    st.ekle(`<g><path d="M${cx} ${cy}L${cx - R * .62} ${cy + R + 22}h${R * .14}L${cx} ${cy + R * .3}L${cx + R * .48} ${cy + R + 22}h${R * .14}z" fill="#e9dcc0"/><rect x="${cx - R * .8}" y="${cy + R + 16}" width="${R * 1.6}" height="14" rx="7" fill="#c9a86a"/></g>`);
    const cark = st.ekle(`<g class="cark"><circle r="${R}" fill="none" stroke="#f2553d" stroke-width="11"/><circle r="${R * .72}" fill="none" stroke="#f7c948" stroke-width="6"/>${[...Array(12)].map((_, k) => { const t = k * Math.PI / 6; return `<path d="M0 0L${R * Math.cos(t)} ${R * Math.sin(t)}" stroke="#fbf1da" stroke-width="${k % 2 ? 2.5 : 5}"/><circle class="carkIsik" cx="${R * .72 * Math.cos(t)}" cy="${R * .72 * Math.sin(t)}" r="7" style="--r:${LED[k % 8]}"/><circle class="carkIsik" cx="${R * Math.cos(t + .26)}" cy="${R * Math.sin(t + .26)}" r="7" style="--r:${LED[(k + 3) % 8]}"/>`; }).join('')}<circle r="${R * .16}" fill="#fbf1da"/><path d="${yildizYol(R * .11)}" fill="#f2553d"/></g>`);
    const kabin = [...Array(carkK)].map((_, k) => st.ekle(`<g><path d="M0-14V0" stroke="#fbf1da" stroke-width="4"/><g transform="translate(0 ${R * .14})">${hayvan(binenler[k], 0, -R * .05, R / 420)}<path d="M${-R * .17} 0h${R * .34}q0 ${R * .19}-${R * .17} ${R * .19}T${-R * .17} 0z" fill="${GOVDE[k]}"/><path d="M${R * .04} 0h${R * .13}q0 ${R * .19}-${R * .17} ${R * .19}q${R * .06}-${R * .06} ${R * .04}-${R * .19}z" fill="${ton(GOVDE[k], -.2)}"/></g></g>`));
    let aci = 0, hiz = 0, ist = 0; const diz = () => { cark.setAttribute('transform', `translate(${cx} ${cy}) rotate(${aci})`); kabin.forEach((g, k) => { const t = (aci + k * 60) * Math.PI / 180; g.setAttribute('transform', `translate(${cx + R * Math.cos(t)} ${cy + R * Math.sin(t)}) rotate(${Math.sin(t * 2) * hiz * .06})`); }); }; diz();
    st.tik(dt => { hiz += (ist - hiz) * dt * 1.8; if (Math.abs(hiz) > .3) { aci += hiz * dt; diz(); } });
    /* kıskaçlar */
    const kiskac = (x, y, d) => `<g transform="translate(${x} ${y}) scale(${d * ks} ${ks})"><rect x="-34" y="-11" width="34" height="22" rx="8" fill="#f2553d"/><path d="M0-15l34-6 6 8-34 11zM0 15l34 6 6-8L6 2z" fill="#aebfc6"/><path d="M12-8l4 7 5-9 4 7 5-9" fill="none" stroke="#6d818a" stroke-width="3"/></g>`;
    st.ekle(`<g>${kiskac(kx - bosluk + 4, ky, 1)}${kiskac(kx + bosluk - 4, ky, -1)}<ellipse class="yuva" cx="${kx}" cy="${ky}" rx="${bosluk * .72}" ry="${bosluk * .5}" fill="#ffe9a3" opacity=".16"/></g>`);
    /* iki sepet: yanar / yanmaz */
    const sepet = sep.map(([x, y], k) => st.ekle(`<g transform="translate(${x} ${y})"><g class="ic"><path d="M-62-14h124l-12 58h-100z" fill="${k ? '#35565c' : '#e9a83a'}"/><path d="M28-14h34l-12 58H22z" fill="${k ? '#284247' : '#c98524'}"/><rect x="-68" y="-24" width="136" height="16" rx="8" fill="${k ? '#436a71' : '#f7c55a'}"/><g transform="translate(0 16) scale(.4)">${k ? `<path d="M0-34c20 0 32 14 32 31 0 14-12 18-16 30h-32C-20 15-32 11-32-3c0-17 12-31 32-31zM-14 30h28v12q-14 8-28 0z" fill="#16343a"/><path d="M-40-40L40 40" stroke="#f2553d" stroke-width="11" stroke-linecap="round"/>` : `<g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M0-62v-14M46-46l10-10M-46-46l-10-10M58 0h14M-58 0h-14"/></g><path d="M0-34c20 0 32 14 32 31 0 14-12 18-16 30h-32C-20 15-32 11-32-3c0-17 12-31 32-31zM-14 30h28v12q-14 8-28 0z" fill="#fff"/>`}</g></g></g>`));
    /* tepsi ve eşyalar */
    st.ekle(`<rect x="14" y="${H - tep - 2}" width="${W - 28}" height="${tep - 8}" rx="34" fill="#0b3a40"/><rect x="14" y="${H - tep - 2}" width="${W - 28}" height="${tep - 18}" rx="34" fill="#c08a52"/><rect x="24" y="${H - tep + 6}" width="${W - 48}" height="${tep - 34}" rx="26" fill="#a87340"/>`);
    const olc = Math.min(1.12, (W - 60) / n / 132), kutuda = [0, 0]; let mesgul = false, kaldi = n;
    const par = esyalar.map((t, k) => { const g = st.ekle(`<g><rect x="-66" y="-52" width="132" height="104" fill="transparent"/><g class="ic">${ESYA[t].c}</g></g>`), ev = { x: 34 + (W - 68) * (k + .5) / n, y: ty - 6, s: olc, r: 0 }; st.koy(g, ev.x, ev.y, olc); return { t, g, ev, bitti: false }; });
    await new Promise(coz => {
      const hatlar = st.hepsi('.hat');
      const dene = async q => {
        mesgul = true; const m = ESYA[q.t].m; Ses.tokmak(); await st.git(q.g, { x: kx, y: ky, s: ks * 1.02, r: 0 }, 260, 'zipla');
        let tah = null;
        if (tahmin) {
          st.soyle('luna_tahmin'); sepet.forEach(g => g.classList.add('sorar'));
          tah = await new Promise(r => { sepet.forEach((g, k) => { g._sec = () => r(k); }); st.ipucu(() => ({ x: sep[0][0], y: sep[0][1] }), 9000); }); sepet.forEach(g => { g._sec = null; g.classList.remove('sorar'); }); Ses.pop(); st.zipla(sepet[tah], 14); await st.bekle(350);
        }
        if (m) {
          hatlar.forEach(h => h.classList.add('dolu', 'akar')); cark.classList.add('yanar'); Ses.cizt(); ist = 105; st.soyle(q.t);
          [392, 494, 587, 784, 587, 494, 392, 494, 587, 784].forEach((f, k) => Ses.nota(f, .24, { ara: .15 + k * .2, v: .08 })); st.kivilcim(kx, ky, 12, ['#fff3c4', '#ffd23f', '#ffe9a3']);
          await st.bekle(2700); ist = 0; hatlar.forEach(h => h.classList.remove('dolu', 'akar')); cark.classList.remove('yanar');
        } else { Ses.pof(); st.salla(q.g); cark.animate([{ opacity: 1 }, { opacity: .75 }, { opacity: 1 }], 400); await st.soyle(q.t); }
        if (tah !== null) { if ((tah === 0) === !!m) { Ses.parla(); st.kivilcim(...sep[tah], 10); } else st.hata(); }
        const k = m ? 0 : 1, a = kutuda[k]++; q.bitti = true; q.g.style.pointerEvents = 'none'; Ses.pop();
        await st.git(q.g, { x: sep[k][0] - 34 + (a % 3) * 34, y: sep[k][1] - 34 - (a > 2 ? 24 : 0), s: .5, r: (a - 1) * 14, kavis: 60 }, 480);
        st.zipla(sepet[k], 10); mesgul = false; if (!--kaldi) { ist = 160; cark.classList.add('yanar'); Ses.senlik(); st.kivilcim(cx, cy, 22); if (i === 0 || i === o.n - 1) st.soyle('luna_son'); else st.soyle('kutla' + rng.tam(1, 5)); await st.bekle(2700); coz(); } else ip();
      };
      const ip = () => st.ipucu(() => { const q = par.find(q => !q.bitti); return q && !mesgul ? { x: q.ev.x, y: q.ev.y, x2: kx, y2: ky } : null; }, 5500);
      sepet.forEach(g => st.bas(g, () => g._sec && g._sec()));
      par.forEach(q => { st.bas(q.g, e => {
        if (mesgul || q.bitti || q.tut) return; q.tut = true; q.g.parentNode.appendChild(q.g); Ses.tik(); const p0 = st.nokta(e), t0 = { ...q.g._t }; let uzak = 0; st.git(q.g, { s: olc * 1.15 }, 120);
        const hareket = e => { const p = st.nokta(e); uzak = Math.max(uzak, Math.hypot(p.x - p0.x, p.y - p0.y)); q.g._g = (q.g._g || 0) + 1; st.koy(q.g, t0.x + p.x - p0.x, t0.y + p.y - p0.y, olc * 1.15, kis((p.x - p0.x) * .02, -8, 8)); };
        const birak = () => { removeEventListener('pointermove', hareket); removeEventListener('pointerup', birak); removeEventListener('pointercancel', birak); q.tut = false; if (!st.canli) return; const t = q.g._t; if (uzak < 16 || Math.hypot(t.x - kx, t.y - ky) < 150 || t.y < ty - 190) dene(q); else st.git(q.g, q.ev, 300); };
        addEventListener('pointermove', hareket); addEventListener('pointerup', birak); addEventListener('pointercancel', birak);
      }); }); ip();
    });
  }
};

/* ===== 4. Disko: karnındaki ışığın sırasını hatırla ===== */
const DAVUL = [
  { r: '#f04a3c', f: 262, s: '<circle r="20"/>', k: 'kirmizi' }, { r: '#3b8fe0', f: 330, s: '<rect x="-18" y="-18" width="36" height="36" rx="5"/>', k: 'mavi' },
  { r: '#ffc933', f: 392, s: `<path d="${yildizYol(25)}"/>`, k: 'sari' }, { r: '#3fbf6b', f: 523, s: '<path d="M0-23l24 41h-48z" stroke-linejoin="round"/>', k: 'yesil' }];
OYUNLAR.disko = {
  ad: 'Disko', ne: 'Işık sırasını aklında tutar, tekrarlar', giris: 'disko_giris', turSay: s => s < 2 ? 3 : 4,
  async tur(st, o) {
    const { W, H, ust, yatay } = st, { rng, sev, i, c } = o, n = [2, 3, 4, 4, 4, 4][sev - 1], boy = [[1, 2, 2], [2, 2, 3, 3], [2, 3, 3, 4], [3, 3, 4, 4], [3, 4, 4, 5], [4, 4, 5, 6]][sev - 1][i];
    const dar = !yatay && n === 4 && H / W > 1.5, dsat = dar ? 2 : 1, dkol = Math.ceil(n / dsat), ps = Math.min(150, (W - 50) / dkol - 14, (H - ust) * .24), py = H - ps * dsat * .82 - 16;
    const rh = Math.min((py - ust) * .8, 420), rx = W / 2, ry = py - 26;
    st.ekle(`<rect width="${W}" height="${H}" fill="#3a1738"/><path d="M0 0H${W}V${ry - rh * .2}H0z" fill="#4c1f49"/>`);
    let kar = ''; const kw = W / 8; for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) kar += `<path d="M${x * kw - kw / 2} ${ry - rh * .2 + y * y * 13}h${kw * .96}v${(2 * y + 1) * 13 - 3}h${-kw * .96}z" fill="${(x + y) % 2 ? '#5e2a5a' : '#6d3268'}"/>`; st.ekle(`<g>${kar}</g>`);
    const isinlar = st.ekle(`<g class="isinlar" transform="translate(${W / 2} ${ust - 20})">${LED.slice(0, 6).map((r, k) => `<path d="M0 0L${(k - 3) * 170} ${H}h150z" fill="${r}"/>`).join('')}</g>`);
    st.ekle(`<g transform="translate(${W * .16} ${ust + 10})"><path d="M0-200V0" stroke="#fbf1da" stroke-width="3"/><circle cy="40" r="42" fill="#cfe3ea"/><path d="M-40 26h80M-42 42h84M-36 60h72M0-2v84M-20 2q-16 38 0 76M20 2q16 38 0 76" stroke="#86a8b4" stroke-width="3" fill="none"/><path d="M-26 22q6-14 18-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`);
    [[.86, 1], [.94, .75]].forEach(([x, k]) => st.ekle(`<g transform="translate(${W * x} ${ry + 6}) scale(${k * Math.min(1, W / 800)})"><rect x="-44" y="-150" width="88" height="150" rx="10" fill="#1c0d1f"/><circle cy="-104" r="22" fill="#5e2a5a"/><circle cy="-104" r="9" fill="#1c0d1f"/><circle cy="-46" r="34" fill="#5e2a5a"/><circle cy="-46" r="15" fill="#1c0d1f"/></g>`));
    const hale = st.ekle(`<circle cx="${rx}" cy="${ry - rh * .33}" r="${rh * .62}" class="buyukHale" fill="#fff" opacity="0"/>`);
    const rb = st.ekle(st.robot(c, rx, ry + 14, rh)), karin = rb.querySelector('.karin'), kh = rb.querySelector('.karinHale'), sonuk = karin.getAttribute('fill'); st.bas(rb, () => { if (bekler) goster(); });
    const renkler = rng.kar([0, 1, 2, 3]).slice(0, n).sort(), pad = renkler.map((k, a) => {
      const d = DAVUL[k], x = W / 2 + ((a % dkol) - (dkol - 1) / 2) * (ps + 14), y = py + ps * .4 + Math.floor(a / dkol) * ps * .82;
      const g = st.ekle(`<g transform="translate(${x} ${y})"><ellipse cy="${ps * .12}" rx="${ps * .5}" ry="${ps * .34}" fill="#1c0d1f" opacity=".6"/><path d="M${-ps * .48} 0v${ps * .13}a${ps * .48} ${ps * .31} 0 0 0 ${ps * .96} 0V0z" fill="${ton(d.r, -.38)}"/><g class="ust"><ellipse rx="${ps * .48}" ry="${ps * .31}" fill="${d.r}"/><ellipse class="parlak" rx="${ps * .48}" ry="${ps * .31}" fill="#fff"/><g transform="scale(${ps / 150} ${ps / 200})" fill="#fff" opacity=".92">${d.s}</g></g></g>`); return { d, g, x, y };
    });
    /* aynı renk üç kez üst üste gelmesin */
    const dizi = []; while (dizi.length < boy) { const a = rng.tam(0, n - 1); if (dizi.length > 1 && dizi.at(-1) === a && dizi.at(-2) === a) continue; if (sev === 1 && dizi.at(-1) === a) continue; dizi.push(a); }
    let bekler = false, el = [], yanlis = 0, gosteriyor = false;
    const yak = async (a, ms, davul) => { const p = pad[a]; karin.setAttribute('fill', p.d.r); kh.setAttribute('fill', p.d.r); kh.setAttribute('opacity', .55); hale.setAttribute('fill', p.d.r); hale.setAttribute('opacity', .3); if (davul) p.g.classList.add('bas'); Ses.nota(p.d.f, ms / 1000 + .1, { v: .24 }); Ses.nota(p.d.f * 2, ms / 1000, { v: .06, tip: 'sine' }); await st.bekle(ms); karin.setAttribute('fill', sonuk); kh.setAttribute('opacity', 0); hale.setAttribute('opacity', 0); p.g.classList.remove('bas'); };
    const goster = async () => { if (gosteriyor) return; gosteriyor = true; bekler = false; el = []; await st.bekle(300); for (const a of dizi) { await yak(a, sev < 4 ? 720 : 560, yanlis > 1); await st.bekle(sev < 4 ? 320 : 240); } gosteriyor = false; bekler = true; if (i === 0 && yanlis === 0) st.soyle('sira'); st.ipucu(() => bekler ? { x: pad[dizi[el.length]].x, y: pad[dizi[el.length]].y } : null, 8000); };
    await o.giris; await st.soyle('bak'); goster();
    await new Promise(coz => pad.forEach((p, a) => st.bas(p.g, async () => {
      if (!bekler) { p.g.classList.add('bas'); Ses.nota(p.d.f, .12, { v: .06 }); setTimeout(() => p.g.classList.remove('bas'), 130); return; }
      const dogru = dizi[el.length] === a; el.push(a);
      if (!dogru) { bekler = false; yanlis++; st.hata(); p.g.classList.add('bas'); Ses.pof(); st.salla(rb); setTimeout(() => p.g.classList.remove('bas'), 200); await st.soyle('olsun'); goster(); return; }
      if (el.length === dizi.length) {
        bekler = false; st.ipucu(() => null, 1e9); yak(a, 260, true); await st.bekle(480); isinlar.classList.add('acik'); st.svg.classList.add('dans'); st.kivilcim(rx, ry - rh * .5, 18);
        if (i === o.n - 1) st.soyle('disko_dans'); else st.soyle('kutla' + rng.tam(1, 5));
        for (let t = 0; t < 2; t++) for (const b of dizi) { yak(b, 230, true); await st.bekle(boy > 3 ? 270 : 340); }
        Ses.senlik(); await st.bekle(1500); coz();
      } else yak(a, 240, true);
    })));
  }
};
