/* Oyunlar 2: Deniz feneri, Yıldız tepesi, Bukalemun */

/* ===== 5. Deniz feneri: ışığı say, kayığı çağır ===== */
const SAYI = ['', 'bir', 'iki', 'uc', 'dort', 'bes'];
OYUNLAR.deniz = {
  ad: 'Deniz feneri', ne: 'Işık sayısıyla kayık çağırır, mesaj çözer', giris: 'deniz_giris', turSay: s => s < 2 ? 3 : 4,
  async tur(st, o) {
    const { W, H, ust, yatay } = st, { rng, sev, i } = o, n = [2, 3, 3, 4, 5, 5][sev - 1], coz_ = sev >= 3 && i % 2 === 1;
    const kisi = zar(o.c.tohum), hepsi = ['kedi', 'kopek', 'kus', 'tavsan', 'aslan'], tay = kisi.kar(hepsi).slice(0, n), hs = kisi.kar([...Array(n)].map((_, k) => k)), hk = hs[(i + (o.c.kez.deniz || 0)) % n];
    const du = Math.min(170, H * .2), dy = H - du * .56, ufuk = ust + (H - ust) * (yatay ? .3 : .34);
    st.ekle(`<rect width="${W}" height="${H}" fill="url(#gGok)"/>${gokYildizlari(W, ufuk, 60, rng)}<g transform="translate(${W * .16} ${ust + 46})"><circle r="60" fill="#fff3cf" opacity=".12"/><circle r="32" fill="#fff3cf"/><circle cx="-9" cy="-6" r="6" fill="#ecdca6"/><circle cx="8" cy="9" r="8" fill="#ecdca6"/></g><rect y="${ufuk}" width="${W}" height="${H - ufuk}" fill="url(#gDeniz)"/><path d="M${W * .16 - 40} ${ufuk}h80l30 ${H * .3}h-140z" fill="#fff3cf" opacity=".07"/>`);
    const dalga = (y, r, a, hz) => st.ekle(`<g transform="translate(0 ${y})"><path class="dalga2" style="animation-duration:${hz}s" d="M-200 0${'q25-16 50 0t50 0'.repeat(Math.ceil(W / 100) + 4)}V${H}H-200z" fill="${r}" opacity="${a}"/></g>`);
    dalga(ufuk + (H - ufuk) * .1, '#1a6d78', .7, 9);
    /* fener */
    const fs = yatay ? Math.min(1.7, (H - ust) / 330) : 1.45, fx = W - (yatay ? 100 : 82) * fs * .9, fy = ufuk + (yatay ? 150 : 96), lx = fx, ly = fy - 142 * fs;
    const huzme = st.ekle(`<g class="huzme" opacity="0"><path d="M${lx} ${ly}L${-60} ${ly + (H - ly) * .18}V${H * .92}z" fill="url(#gHuzme2)"/><circle cx="${lx}" cy="${ly}" r="110" fill="url(#gHale)"/></g>`);
    st.q('defs').insertAdjacentHTML('beforeend', `<linearGradient id="gHuzme2" gradientUnits="userSpaceOnUse" x1="${lx}" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a3" stop-opacity=".12"/></linearGradient>`);
    st.ekle(`<g transform="translate(${fx} ${fy}) scale(${fs})"><path d="M-78 20q20-44 52-38 30-16 70 0 46 4 60 50-90 34-182-12z" fill="#6b7f7c"/><path d="M20-22q70-4 84 50-40 18-90 16 26-26 6-66z" fill="#52625f"/><path d="M-26-6l10-108h32l10 108z" fill="#fbf1da"/><path d="M4-114h12l10 108H2z" fill="#dcccaa"/><path d="M-18.500-84h37l2.500 24h-42zM-22.700-40h45.400l2.200 24h-49.800z" fill="#f2553d"/><path d="M5-84h13.500l2.500 24H4zM3-40h19.700l2.200 24H2z" fill="#c63c28"/><rect x="-26" y="-122" width="52" height="9" rx="4" fill="#22424a"/><rect class="fenerCam" x="-17" y="-152" width="34" height="30" fill="#5b7f83"/><path d="M-17-152v30M0-152v30M17-152v30" stroke="#22424a" stroke-width="3"/><path d="M-24-150Q0-186 24-150z" fill="#f2553d"/><circle cy="-172" r="5" fill="#fbf1da"/><path d="M-9-6v-16a9 9 0 0 1 18 0v16z" fill="#22424a"/></g>`);
    /* kayıklar */
    const ikiSira = !yatay && n > 3 && H / W > 1.6, bw = yatay ? (fx - 110 * fs * .55) / n : W / (ikiSira ? 3 : n), bs = Math.min(1.12, bw / 165), dipY = H - du * 1.12;
    const yer = k => yatay ? [bw * (k + .5) + 6, ufuk + (H - du - ufuk) * (k % 2 ? .7 : .42)] : ikiSira ? [bw * (k % 3 + .5) + (k > 2 ? bw / 2 : 0), fy + 90 + (H - du - fy - 120) * (k > 2 ? .92 : .42)] : [bw * (k + .5), (fy + 60 + dipY) / 2 + (n > 3 ? (k % 2 ? 34 : -20) : 20)];
    const sira = rng.kar([...Array(n)].map((_, k) => k));
    const kayik = sira.map((k, a) => { const [x, y] = yer(a), r = GOVDE[(k * 3 + 1) % 7], nk = k + 1; const noktalar = { 1: [[0, 0]], 2: [[-12, 0], [12, 0]], 3: [[0, -13], [-13, 11], [13, 11]], 4: [[-12, -12], [12, -12], [-12, 12], [12, 12]], 5: [[-14, -14], [14, -14], [0, 0], [-14, 14], [14, 14]] }[nk];
      const g = st.ekle(`<g><rect x="-80" y="-140" width="160" height="190" fill="transparent"/><g class="yuzer" style="animation-delay:${-a * .7}s"><circle class="secHale" cy="-40" r="104" fill="url(#gHale)" opacity="0"/><path d="M8-128v132" stroke="#8a5a36" stroke-width="7" stroke-linecap="round"/><path d="M14-126q62 40 58 96H14z" fill="#fff6e2"/><path d="M14-126q62 40 58 96H50q-2-60-36-96z" fill="#e8d9b6"/><g transform="translate(37 -56) scale(.92)" fill="${ton(r, -.3)}">${noktalar.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8.500"/>`).join('')}</g>${hayvan(tay[k], -30, -34, .62)}<path d="M-76-4H80q-8 44-40 44h-74q-34 0-42-44z" fill="${r}"/><path d="M44-4h36q-8 44-40 44H14q26-12 30-44z" fill="${ton(r, -.22)}"/><path d="M-76-4H80l-2 10H-74z" fill="${ton(r, .35)}"/></g></g>`); st.koy(g, x, y, bs); return { k, nk, g, x, y, t: tay[k] }; });
    const hedef = kayik.find(q => q.k === hk); st.adet = hedef.nk;
    dalga(H - du * 1.12, '#0e4a54', .96, 7);
    /* düğme */
    const br = du * .43, dug = st.ekle(`<g class="dugme" transform="translate(${W / 2} ${dy})"><ellipse cy="${br * .18}" rx="${br * 1.12}" ry="${br * 1.05}" fill="#04252b"/><g class="ust"><circle r="${br}" fill="#c98524"/><circle cy="${-br * .1}" r="${br * .94}" fill="#ffc933"/><g transform="translate(0 ${-br * .16}) scale(${br / 66})">${coz_ ? '<path d="M-24-10a27 27 0 1 1-2 22" fill="none" stroke="#12262b" stroke-width="9" stroke-linecap="round"/><path d="M-36-22l8 22 20-10z" fill="#12262b"/>' : '<path d="M0-32c19 0 30 13 30 29 0 13-11 17-15 28h-30C-19 14-30 10-30-3c0-16 11-29 30-29zM-13 29h26v10q-13 8-26 0z" fill="#fff8e0"/><path d="M-9 24l-3-22 6 6 6-6 6 6 6-6-3 22" fill="none" stroke="#c98524" stroke-width="4" stroke-linejoin="round"/>'}</g></g></g>`), sayac = st.ekle(`<g transform="translate(${W / 2} ${dy - br - 26})"></g>`);
    const cam_ = st.q('.fenerCam'); let sayi = 0, zam = 0, kilit = true, sonBas = 0;
    const parla = async (ses = true) => { huzme.classList.add('acik'); cam_.setAttribute('fill', '#fff3c4'); if (ses) { Ses.nota(523 + sayi * 60, .3, { v: .2 }); } await st.bekle(300); huzme.classList.remove('acik'); cam_.setAttribute('fill', '#5b7f83'); };
    const say = () => { sayac.innerHTML = [...Array(sayi)].map((_, k) => `<circle cx="${(k - (sayi - 1) / 2) * 32}" r="12" fill="#ffe9a3"/>`).join(''); };
    const gelsin = async (q, dogru) => {
      const [tx, ty] = yatay ? [fx - 130 * fs * .7, fy + 52] : [fx - 118 * fs * .75, fy + 40]; q.g.querySelector('.secHale').setAttribute('opacity', .9); Ses.dut();
      if (dogru) { q.g.parentNode.insertBefore(q.g, dug); await st.git(q.g, { x: tx, y: ty, s: bs * 1.08 }, 1300); Ses.parla(); st.kivilcim(tx, ty - 60, 16); st.zipla(q.g, 24); }
      else { await st.git(q.g, { x: q.x + (tx - q.x) * .3, y: q.y - 6 }, 700); await st.bekle(900); st.git(q.g, { x: q.x, y: q.y }, 700); q.g.querySelector('.secHale').setAttribute('opacity', 0); }
    };
    await new Promise(async coz => {
      const bitir = async q => { kilit = true; st.ipucu(() => null, 1e9); st.soyle(i === 0 || coz_ ? 'deniz_geldi' : 'kutla' + rng.tam(1, 5)); await gelsin(q, true); await st.bekle(1500); coz(); };
      if (!coz_) {
        hedef.g.querySelector('.secHale').setAttribute('opacity', .8); st.zipla(hedef.g, 22);
        const degerlendir = async () => { kilit = true; const q = kayik.find(q => q.nk === sayi), kac = sayi; sayi = 0; if (q === hedef) return bitir(q); st.hata(); if (q) { st.soyle('deniz_baska'); await gelsin(q, false); } else { st.soyle('tekrar'); st.salla(dug); await st.bekle(900); } say(); st.soyle('cagir_' + hedef.t); kilit = false; };
        st.bas(dug, () => { const t = performance.now(); if (kilit || t - sonBas < 230) return; sonBas = t; sayi++; say(); dug.classList.add('bas'); setTimeout(() => dug.classList.remove('bas'), 140); parla(); if (SAYI[sayi]) st.soyle(SAYI[sayi], { pay: 0 }); clearTimeout(zam); if (sayi >= 6) return degerlendir(); zam = setTimeout(() => st.canli && degerlendir(), sev < 3 ? 1700 : 1350); });
        kayik.forEach(q => st.bas(q.g, () => { if (!kilit) { Ses.pop(); st.zipla(q.g, 18); st.soyle('ad_' + q.t); } }));
        st.ipucu(() => kilit || sayi ? null : { x: W / 2, y: dy }, 6500);
        await o.giris; await st.soyle('cagir_' + hedef.t); kilit = false;
      } else {
        let gost = false; const mesaj = async () => { if (gost) return; gost = true; kilit = true; await st.bekle(350); for (let k = 0; k < hedef.nk; k++) { sayi = k + 1; await parla(); await st.bekle(420); } sayi = 0; gost = false; kilit = false; };
        st.bas(dug, () => { dug.classList.add('bas'); setTimeout(() => dug.classList.remove('bas'), 140); Ses.tik(); mesaj(); });
        kayik.forEach(q => st.bas(q.g, async () => { if (kilit) return; if (q === hedef) return bitir(q); kilit = true; st.hata(); Ses.pof(); st.salla(q.g.querySelector('.yuzer')); await st.soyle('tekrar'); mesaj(); }));
        st.ipucu(() => kilit ? null : { x: hedef.x, y: hedef.y - 40 }, 12000);
        await o.giris; await mesaj(); st.soyle('deniz_coz');
      }
    });
  }
};

/* ===== 6. Yıldız tepesi: aynaları çevir, ışığı yıldıza yolla ===== */
const AYNA_D = { '/': [1, 0, 3, 2], '\\': [3, 2, 1, 0] }; /* gelen yön -> giden yön (0 yukarı 1 sağ 2 aşağı 3 sol) */
function aynaKur(c, r, n, rng) {
  for (let d = 0; d < 4000; d++) {
    let x = -1, y = rng.tam(0, r - 1), yon = 1; const y0 = y, yol = new Set(), ay = []; let ok = true;
    for (let k = 0; k <= n && ok; k++) {
      let en = 0, a = x, b = y; while (true) { a += YON[yon][0]; b += YON[yon][1]; if (a < 0 || b < 0 || a >= c || b >= r || yol.has(a + ',' + b)) break; en++; }
      if (en < 1) { ok = false; break; } const m = rng.tam(1, en);
      for (let q = 0; q < m; q++) { x += YON[yon][0]; y += YON[yon][1]; yol.add(x + ',' + y); }
      if (k < n) { const yeni = (yon + (rng() < .5 ? 1 : 3)) % 4, tip = AYNA_D['/'][yon] === yeni ? '/' : '\\'; ay.push({ x, y, dogru: tip }); yon = yeni; }
    }
    if (ok && yol.size >= n + 2) return { y0, ay, yildiz: [x, y], yol };
  }
}
OYUNLAR.ayna = {
  ad: 'Yıldız tepesi', ne: 'Aynaları çevirip ışığı yıldıza yollar', giris: 'ayna_giris', turSay: s => s < 2 ? 3 : 4,
  async tur(st, o) {
    const { W, H, ust, yatay } = st, { rng, sev, i } = o, n = Math.min(6, [1, 1, 2, 3, 4, 5][sev - 1] + (i > 1 ? 1 : 0)); let [c, r] = n < 2 ? [3, 3] : n < 3 ? [4, 3] : n < 5 ? [5, 4] : [6, 4]; if (!yatay && c > r) [c, r] = [r, c];
    const b = aynaKur(c, r, n, rng), s = Math.min((W - 60) / (c + 1.05), (H - ust - 50) / r, 172), gx = (W - (c - .75) * s) / 2, gy = ust + 10 + (H - ust - 20 - r * s) / 2, P = (x, y) => [gx + (x + .5) * s - s * .1, gy + (y + .5) * s];
    st.ekle(`<rect width="${W}" height="${H}" fill="url(#gGok)"/>${gokYildizlari(W, H * .8, 90, rng)}<path d="M0 ${H * .5}Q${W * .3} ${H * .3} ${W * .62} ${H * .46}T${W} ${H * .4}V${H}H0z" fill="#1a5a5c"/><path d="M0 ${H * .72}Q${W * .35} ${H * .5} ${W * .7} ${H * .68}T${W} ${H * .62}V${H}H0z" fill="#1f6b64"/><path d="M0 ${H * .92}Q${W * .3} ${H * .8} ${W * .6} ${H * .92}T${W} ${H * .88}V${H}H0z" fill="#26796a"/>`);
    st.ekle(`<g>${[...Array(c * r)].map((_, k) => { const [x, y] = P(k % c, k / c | 0); return `<rect x="${x - s * .46}" y="${y - s * .46}" width="${s * .92}" height="${s * .92}" rx="${s * .2}" fill="#0a3239" opacity=".5"/>`; }).join('')}</g>`);
    const bos = rng.kar([...Array(c * r)].map((_, k) => [k % c, k / c | 0]).filter(p => !b.yol.has(p + ''))), kaya = {}, kayaN = sev < 2 ? 1 : 3;
    bos.slice(0, kayaN).forEach(p => { const [x, y] = P(...p); kaya[p + ''] = 1; st.ekle(rng() < .5 ? `<g transform="translate(${x} ${y + s * .32}) scale(${s / 150})"><path d="M-58 4q-6-44 24-52 14-30 44-18 40 6 46 70z" fill="#7d918f"/><path d="M10-66q40 6 46 70H8q26-30 2-70z" fill="#5c706f"/><path d="M-34-34q6-8 16-9" stroke="#b9c9c6" stroke-width="6" stroke-linecap="round" fill="none"/></g>` : cali(x + s * .06, y + s * .34, s / 165, '#2f8f62')); });
    /* fener */
    const [f0, fy] = P(-1, b.y0), fx = f0 + s * .22;
    st.ekle(`<g transform="translate(${fx} ${fy}) scale(${s / 130})"><rect x="-46" y="-17" width="58" height="34" rx="9" fill="#f2553d"/><rect x="-46" y="3" width="58" height="14" rx="7" fill="#c63c28"/><path d="M8-17l24-13v60L8 17z" fill="#ffc933"/><path d="M8 4l24 6v20L8 17z" fill="#dc9a1c"/><ellipse cx="32" rx="7" ry="30" fill="#fff6d6"/><rect x="-26" y="-23" width="18" height="9" rx="4" fill="#22424a"/></g>`);
    const isik = st.ekle(`<g fill="none" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"><path class="i1" stroke="#ffe08a" stroke-width="${s * .24}" opacity=".2"/><path class="i2" stroke="#ffe9a3" stroke-width="${s * .12}" opacity=".55"/><path class="i3" stroke="#fffdf2" stroke-width="${s * .055}"/></g>`);
    const uyku = `<path d="M-15-4q6 6 12 0M3-4q6 6 12 0" fill="none" stroke="#3c4a2f" stroke-width="4" stroke-linecap="round"/><ellipse cy="10" rx="4" ry="3" fill="#3c4a2f"/>`, uyanik = `<circle cx="-10" cy="-5" r="5.500" fill="#4a2f10"/><circle cx="10" cy="-5" r="5.500" fill="#4a2f10"/><circle cx="-12" cy="-7" r="1.900" fill="#fff"/><circle cx="8" cy="-7" r="1.900" fill="#fff"/><path d="M-9 7q9 10 18 0z" fill="#4a2f10"/><circle cx="-20" cy="5" r="4.500" fill="#f2553d" opacity=".5"/><circle cx="20" cy="5" r="4.500" fill="#f2553d" opacity=".5"/>`;
    const yp = P(...b.yildiz), yz = st.ekle(`<g class="yildiz"><circle class="yh" r="96" fill="url(#gHale)" opacity="0"/><g class="ic"><path class="yg" d="${yildizYol(48, .56)}" fill="#8f9a77" stroke="#8f9a77" stroke-width="16" stroke-linejoin="round"/><g class="yy">${uyku}</g></g></g>`); st.koy(yz, ...yp, s / 150);
    const ay = {}; b.ay.forEach(m => { const [x, y] = P(m.x, m.y), g = st.ekle(`<g><rect x="-70" y="-70" width="140" height="140" fill="transparent"/><circle r="50" fill="#123f45"/><circle r="50" fill="none" stroke="#4b8d8f" stroke-width="5"/><g class="don"><rect x="-54" y="-3" width="108" height="15" rx="7" fill="#8a5a36"/><rect x="-54" y="-12" width="108" height="15" rx="6" fill="#d6f0f4"/><path d="M-46-8h44M8-8h14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><circle r="8" fill="#ffc933"/></g>`); st.koy(g, x, y, s / 150); ay[m.x + ',' + m.y] = Object.assign(m, { g, don: g.querySelector('.don'), px: x, py: y, tip: m.dogru, r: m.dogru === '/' ? -45 : 45 }); });
    const izle = () => { let x = -1, y = b.y0, yon = 1; const p = [[fx + s * .28, fy]]; let vur = false; for (let k = 0; k < 60; k++) { x += YON[yon][0]; y += YON[yon][1]; if (x < 0 || y < 0 || x >= c || y >= r) { const [a, e] = P(x, y); p.push([a + YON[yon][0] * s * 9, e + YON[yon][1] * s * 9]); break; } if (kaya[x + ',' + y]) { const [a, e] = P(x, y); p.push([a - YON[yon][0] * s * .3, e - YON[yon][1] * s * .3]); break; } if (x === b.yildiz[0] && y === b.yildiz[1]) { p.push(P(x, y)); vur = true; break; } const m = ay[x + ',' + y]; if (m) { p.push(P(x, y)); yon = AYNA_D[m.tip][yon]; } } return { p, vur }; };
    const ciz = hizli => { const { p, vur } = izle(), d = 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'); [...isik.children].forEach(e => { e.setAttribute('d', d); if (!hizli) { const L = e.getTotalLength(); e.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L * .55 }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 260, easing: 'ease-out' }); } }); return vur; };
    const cevir = m => { m.tip = m.tip === '/' ? '\\' : '/'; m.r += 90; };
    { const L = rng.kar(b.ay), k0 = sev < 3 ? 1 : Math.ceil(n * .6); L.slice(0, k0).forEach(cevir); if (izle().vur) cevir(L[0]); b.ay.forEach(m => st.koy(m.don, 0, 0, 1, m.r)); }
    ciz(true);
    await new Promise(coz => {
      let kilit = false, t = 0;
      b.ay.forEach(m => st.bas(m.g, async () => {
        if (kilit) return; cevir(m); t++; Ses.tik(); Ses.nota(880, .2, { v: .07, tip: 'sine' }); st.git(m.don, { r: m.r }, 220, 'zipla'); if (t > n * 5) { st.hata(); t = 0; }
        if (ciz()) {
          kilit = true; st.ipucu(() => null, 1e9); await st.bekle(320); st.q('.yg').setAttribute('fill', '#ffd23f'); st.q('.yg').setAttribute('stroke', '#ffd23f'); st.q('.yy').innerHTML = uyanik; st.q('.yh').setAttribute('opacity', 1); Ses.parla(); st.zipla(yz, 30); st.kivilcim(...yp, 16, ['#ffd23f', '#fff3c4', '#ffb347']);
          st.soyle(i === 0 ? 'ayna_son' : 'kutla' + rng.tam(1, 5)); await st.bekle(1100); isik.style.opacity = .35; yz.parentNode.appendChild(yz); [784, 988, 1175].forEach((f, k) => Ses.nota(f, .4, { ara: .3 + k * .14, v: .1, tip: 'sine' })); await st.git(yz, { x: W * (.3 + rng() * .4), y: ust + 30, s: s / 230, r: 360 }, 1300); await st.bekle(500); coz();
        }
      }));
      st.bas(yz, () => { if (!kilit) { st.salla(yz); Ses.nota(330, .3, { v: .1, tip: 'sine' }); } });
      st.ipucu(() => { const m = b.ay.find(m => m.tip !== m.dogru); return m ? { x: m.px, y: m.py } : null; }, sev > 3 ? 10000 : 5500);
    });
  }
};

/* ===== 7. Bukalemun: kırmızı, yeşil, mavi ışığı karıştır ===== */
const KARIS = { 0: '#3d6a66', 1: '#ff4b3b', 2: '#36d868', 4: '#3f86ff', 3: '#ffdc2e', 5: '#ff6fd2', 6: '#2fe3e3', 7: '#fffbee' };
const KSOZ = { 1: 'kirmizi', 2: 'yesil', 4: 'mavi', 3: 'buka_sari', 5: 'buka_pembe', 6: 'buka_turkuaz', 7: 'buka_beyaz' };
OYUNLAR.buka = {
  ad: 'Bukalemun', ne: 'Renkli ışıkları karıştırıp aynı rengi bulur', giris: 'buka_giris', turSay: s => s < 3 ? 3 : 4,
  async tur(st, o) {
    const { W, H, ust, yatay } = st, { rng, sev, i } = o, kisi = zar(o.c.tohum + (o.c.kez.buka || 0));
    const havuz = [kisi.kar([1, 2, 4]), [...kisi.kar([1, 2, 4]).slice(0, 2), 3], [...kisi.kar([3, 5, 6]), 7], [...kisi.kar([3, 5, 6]), 7], kisi.kar([1, 3, 5, 6, 7]).slice(0, 4), kisi.kar([2, 3, 5, 6, 7]).slice(0, 4)][sev - 1], hedef = havuz[i % havuz.length];
    const bs = yatay ? Math.min(1.55, (H - ust) / 340, W / 640) : Math.min(1.75, (H - ust) / 470), bx = W * .5 + 10, by = ust + (H - ust) * (yatay ? .66 : .62);
    st.ekle(`<rect width="${W}" height="${H}" fill="#0d3f41"/><path d="M0 0H${W}V${H * .5}H0z" fill="#0b3439"/>`);
    [[-20, .9, 1.7, '#14544c'], [W * .16, .98, 1.35, '#1a6355'], [W * .88, .94, 1.75, '#14544c'], [W * .74, 1, 1.2, '#1a6355']].forEach(([x, y, k, r]) => st.ekle(agac(x, H * y, k * (yatay ? 1.5 : 1.9), r)));
    st.ekle(`<path d="M0 ${H * .9}Q${W * .3} ${H * .83} ${W * .6} ${H * .9}T${W} ${H * .87}V${H}H0z" fill="#1f7058"/>`); [.08, .3, .72, .94].forEach((x, k) => st.ekle(cali(W * x, H * (.955 + (k % 2) * .03), 1, '#2a8a63')));
    st.ekle(`<g><path d="M${-20} ${by + 74 * bs}Q${bx} ${by + 44 * bs} ${W + 20} ${by + 66 * bs}" stroke="#6b4632" stroke-width="${26 * bs}" fill="none"/><path d="M${-20} ${by + 69 * bs}Q${bx} ${by + 39 * bs} ${W + 20} ${by + 61 * bs}" stroke="#8a5a36" stroke-width="${15 * bs}" fill="none"/>${[[.12, -1], [.86, 1], [.95, -1]].map(([x, d]) => `<path transform="translate(${W * x} ${by + 58 * bs}) scale(${bs * d} ${bs})" d="M0 0q10-46 54-44-4 40-54 44z" fill="#3a9a6a"/>`).join('')}</g>`);
    /* lambalar */
    const lx = [0, 1, 2].map(k => W / 2 + (k - 1) * Math.min(250, W * .31)), ly = ust + (yatay ? 34 : 66), ls = yatay ? Math.min(1.12, (H - ust) / 460) : 1.18, bit = [1, 2, 4];
    const huz = st.ekle(`<g style="isolation:isolate" pointer-events="none">${bit.map((b, k) => `<g class="koni" style="mix-blend-mode:screen;opacity:0"><path d="M${lx[k] - 26 * ls} ${ly + 40 * ls}L${bx - 175 * bs} ${by + 30 * bs}A${175 * bs} ${62 * bs} 0 0 0 ${bx + 165 * bs} ${by + 30 * bs}L${lx[k] + 26 * ls} ${ly + 40 * ls}z" fill="${['#ff2a1a', '#12c43c', '#1f4cff'][k]}" opacity=".3"/><ellipse cx="${bx - 5}" cy="${by + 30 * bs}" rx="${172 * bs}" ry="${62 * bs}" fill="${['#e81c10', '#0fb032', '#1a3cf0'][k]}" opacity=".8"/></g>`).join('')}</g>`);
    st.ekle(`<rect x="0" y="${ly - 44 * ls}" width="${W}" height="${13 * ls}" fill="#22424a"/>`);
    const lam = bit.map((b, k) => st.ekle(`<g transform="translate(${lx[k]} ${ly}) scale(${ls})" class="lamba"><rect x="-74" y="-50" width="148" height="140" fill="transparent"/><path d="M0-40v22" stroke="#22424a" stroke-width="10"/><g class="ic"><path d="M-30-24h60l16 58h-92z" fill="${['#a62c20', '#1f7d42', '#234f9e'][k]}"/><path d="M8-24h22l16 58H18z" fill="${['#7f2017', '#165e31', '#1a3c7b'][k]}"/><ellipse class="lcam" cy="36" rx="48" ry="17" fill="${KARIS[b]}"/><g transform="translate(0 4) scale(.62)" fill="#fff">${DAVUL[[0, 3, 1][k]].s}</g></g></g>`));
    const buka = st.ekle(bukalemunCiz(KARIS[0], bs, bx + 6 * bs, by - 6 * bs)); buka.style.setProperty('--b', KARIS[0]); st.koy(buka, bx + 6 * bs, by - 6 * bs, bs);
    /* kelebek: hedef renk */
    const kk = KARIS[hedef], kex = yatay ? Math.max(82 * bs, bx - 235 * bs) : bx - 100 * bs, key = yatay ? by - 60 * bs : Math.max(ly + 68 * ls + 66 * bs, by - 150 * bs);
    const kel = st.ekle(`<g pointer-events="none"><circle r="86" fill="#062a30" opacity=".55"/><circle r="86" fill="none" stroke="#fbf1da" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round" opacity=".8"/><g class="ic"><g class="kanat">${[-1, 1].map(d => `<g transform="scale(${d} 1)"><path d="M4-6C18-58 66-54 60-16 56 8 24 8 4 2z" fill="${kk}"/><path d="M4 2c22 0 44 10 38 32C34 56 8 40 4 8z" fill="${ton(kk, -.15)}"/><circle cx="40" cy="-24" r="8" fill="#fff" opacity=".55"/></g>`).join('')}</g><path d="M0-22v50" stroke="#2a1c28" stroke-width="10" stroke-linecap="round"/><path d="M-2-24q-6-18-16-20M2-24q6-18 16-20" stroke="#2a1c28" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="-24" r="8" fill="#2a1c28"/></g></g>`); const ks = bs * .74; st.koy(kel, kex, key, ks);
    let durum = 0, kilit = false, ucus = st.tik((dt, t) => { if (!kilit) st.koy(kel, kex + Math.sin(t * 1.3) * 7, key + Math.sin(t * 2.1) * 9, ks, Math.sin(t) * 5); });
    const uygula = () => { bit.forEach((b, k) => { huz.children[k].style.opacity = durum & b ? 1 : 0; lam[k].classList.toggle('yanik', !!(durum & b)); }); buka.style.setProperty('--b', KARIS[durum]); };
    if (sev >= 5) { const d = rng.kar([1, 2, 4, 3, 5, 6].filter(x => x !== hedef))[0]; durum = d; } uygula();
    await new Promise(coz => {
      let say = 0; lam.forEach((g, k) => st.bas(g, async () => {
        if (kilit) return; durum ^= bit[k]; say++; uygula(); st.zipla(g, 6); Ses.tik(); Ses.nota([262, 330, 392][k], .35, { v: .14 }); if (say > 8) { say = 0; st.hata(); }
        if (durum !== hedef) return; await st.bekle(420); if (durum !== hedef || kilit) return;
        kilit = true; ucus(); st.ipucu(() => null, 1e9); Ses.parla(); st.soyle(KSOZ[hedef]); kel.children[0].style.opacity = kel.children[1].style.opacity = 0;
        await st.git(kel, { x: bx - 92 * bs, y: by - 52 * bs, s: ks * .72, r: -12, kavis: 50 }, 900); st.zipla(kel, 14); buka.animate([{ opacity: 1 }, { opacity: 1 }], 1); st.git(buka, { y: by - 18 * bs, s: bs * 1.06 }, 200).then(() => st.git(buka, { y: by - 6 * bs, s: bs }, 260)); st.kivilcim(bx - 40 * bs, by - 40 * bs, 18, [KARIS[hedef], '#fff', ton(KARIS[hedef], .4)]);
        await st.bekle(hedef === 1 || hedef === 2 || hedef === 4 ? 1900 : 3300); coz();
      }));
      st.bas(buka, () => { Ses.pop(); st.git(buka, { s: bs * 1.04 }, 110).then(() => st.git(buka, { s: bs }, 140)); });
      st.ipucu(() => { const k = bit.findIndex(b => (durum & b) !== (hedef & b)); return k < 0 ? null : { x: lx[k], y: ly + 12 }; }, sev > 3 ? 11000 : 6000);
    });
  }
};
