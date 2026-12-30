/* Ekranlar: sınıf, atölye, kasaba, oyun, ödül, öğretmen */
{
  const SAYFA = location.origin + location.pathname; /* çocuk bağlantılarının başı */
  const IK = {
    ev: '<svg viewBox="0 0 40 40"><path d="M4 20L20 5l16 15h-5v14H9V20z" fill="#f2553d"/><rect x="16" y="22" width="8" height="12" rx="2" fill="#fbf1da"/></svg>',
    sinif: '<svg viewBox="0 0 40 40"><path d="M25 7L11 20l14 13" fill="none" stroke="#12262b" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tekrar: '<svg viewBox="0 0 40 40"><path d="M9 14a14 14 0 1 1-2 11" fill="none" stroke="#12262b" stroke-width="5.500" stroke-linecap="round"/><path d="M3 9l5 12 11-6z" fill="#12262b"/></svg>',
    kilit: '<svg viewBox="0 0 40 40"><path d="M12 19v-6a8 8 0 0 1 16 0v6" fill="none" stroke="currentColor" stroke-width="4.500"/><rect x="8" y="18" width="24" height="17" rx="5" fill="currentColor"/></svg>',
    degis: '<svg viewBox="0 0 40 40"><path d="M7 16a14 14 0 0 1 25-3M33 24a14 14 0 0 1-25 3" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M35 5v12H23zM5 35V23h12z" fill="currentColor"/></svg>',
    ampul: '<svg viewBox="-20 -22 40 46"><path d="M0-20c11 0 17 8 17 16 0 7-6 10-8 16H-9c-2-6-8-9-8-16 0-8 6-16 17-16zM-8 14H8v5q-8 5-16 0z"/></svg>'
  };
  let cocuk = null, oyunNo = 0, cikis = () => { }, ekranAdi = '';
  const ledler = c => c.isik.map(k => OYUN_SIRA.indexOf(k)).filter(k => k >= 0);
  const ekran = ad => { ekranAdi = ad; document.querySelectorAll('.ekran').forEach(e => e.classList.toggle('acik', e.id === ad)); $('#odul').classList.remove('acik', 'final'); };
  const adresYaz = h => { if (location.hash.replace('#', '') !== h) try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { location.hash = h; } };
  const hazirSes = () => { Ses.ac(); };
  addEventListener('pointerdown', hazirSes, true); addEventListener('keydown', hazirSes, true);
  addEventListener('contextmenu', e => { if (!e.target.closest('#ogretmen')) e.preventDefault(); });

  /* ---------- gece fonu ---------- */
  function fon(tohum, evler = true) {
    const r = zar(tohum), W = 1200, H = 800; let s = `<rect width="${W}" height="${H}" fill="url(#gFon${tohum})"/>${gokYildizlari(W, 430, 90, r)}<circle cx="1010" cy="120" r="120" fill="#fff3cf" opacity=".07"/><circle cx="1010" cy="120" r="54" fill="#fff3cf"/><circle cx="994" cy="108" r="10" fill="#ecdca6"/><circle cx="1026" cy="138" r="14" fill="#ecdca6"/><circle cx="1022" cy="98" r="6" fill="#ecdca6"/>`;
    s += `<path d="M0 470Q180 350 400 440T800 420T1200 400V800H0z" fill="#16545a"/>`; for (let x = 20; x < W; x += 60 + r() * 90) s += cam(x, 456 + Math.sin(x / 130) * 20, .3 + r() * .25, '#1b6163');
    s += `<path d="M0 580Q260 450 560 560T1200 520V800H0z" fill="#1b6561"/>`; if (evler) [150, 420, 700, 980].forEach((x, k) => { const y = 565 - (k % 2) * 26; s += `<g transform="translate(${x} ${y}) scale(.5)"><path d="M-60 0v-70h120V0z" fill="#134b50"/><path d="M-76-66L0-130l76 64z" fill="#0f4046"/><rect x="-36" y="-52" width="26" height="28" rx="4" fill="${k % 2 ? '#ffe28a' : '#0b3a40'}"/><rect x="12" y="-52" width="26" height="28" rx="4" fill="#0b3a40"/></g>`; });
    s += `<path d="M0 690Q300 580 640 670T1200 640V800H0z" fill="#23766a"/><path d="M0 760Q340 690 700 750T1200 735V800H0z" fill="#2c8a74"/>`;
    return `<svg class="fon" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gFon${tohum}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06303a"/><stop offset="1" stop-color="#20716f"/></linearGradient></defs>${s}</svg>`;
  }

  /* ---------- sınıf ---------- */
  function sinif() {
    cik(); sus(); cocuk = null; adresYaz(''); ekran('sinif');
    $('#robotlar').innerHTML = veri.cocuklar.map(c => `<button class="cocuk" data-id="${c.id}" aria-label="${kacis(c.ad)}, ${c.yas} yaş">${c.isik.length ? '<span class="isikli"></span>' : ''}${robot(c.g, { led: ledler(c), ruh: c.isik.length ? 'mutlu' : 'normal' })}<i>${c.yas}</i><b>${kacis(c.ad)}</b></button>`).join('') +
      `<button class="cocuk ekle" id="ekle" aria-label="Yeni robot yap"><svg viewBox="0 -12 200 286"><g fill="none" stroke="#ffe9a3" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round"><rect x="42" y="42" width="116" height="84" rx="26"/><rect x="52" y="136" width="96" height="86" rx="24"/><path d="M100 42V18M56 152q-28 8-26 38M144 152q28 8 26 38M80 222v34M120 222v34"/></g><path d="M100 158v42M79 179h42" stroke="#ffe9a3" stroke-width="13" stroke-linecap="round"/></svg><b>Yeni robot</b></button>`;
  }
  $('#robotlar').addEventListener('click', e => { const b = e.target.closest('.cocuk'); if (!b) return; hazirSes(); Ses.pop(); if (b.id === 'ekle') { const c = yeniCocuk(); atolye(c, true); return; } const c = veri.cocuklar.find(c => c.id == b.dataset.id); if (c) ac(c); });
  function ac(c) { c.oyun ? oyna(c, c.oyun) : kasaba(c); }

  /* ---------- atölye: robotunu yap ---------- */
  function atolye(c, yeni, donus) {
    cik(); cocuk = c; ekran('atolye'); $('#yapTamam').onclick = () => { kaydet(); Ses.parla(); donus ? donus() : ac(c); };
    $('#yapGeri').onclick = () => { if (yeni) { veri.cocuklar = veri.cocuklar.filter(q => q !== c); } kaydet(); Ses.tik(); donus ? donus() : sinif(); };
    const ciz = () => {
      $('#yapRobot').innerHTML = robot(c.g, { led: ledler(c) }).replace('class="robot', 'class="robot konusan') + `<button class="bAnten" aria-label="Anteni değiştir"></button><button class="bKafa" aria-label="Kafayı ve gözleri değiştir"></button><button class="bGovde" aria-label="Rengi değiştir"></button><span class="oneri" style="right:2%;top:2%">${IK.degis}</span><span class="oneri" style="left:-3%;top:24%">${IK.degis}</span>`;
      $('#boyalar').innerHTML = GOVDE.map((r, k) => `<button data-k="${k}" class="${k === c.g.renk ? 'secili' : ''}" style="background:${r}" aria-label="Renk ${k + 1}"></button>`).join(''); $('#yapYas').innerHTML = [3, 4, 5, 6].map(y => `<button data-y="${y}" class="${y === c.yas ? 'secili' : ''}" aria-label="${y} yaş">${y}</button>`).join('');
      const d = (s, f) => $('#yapRobot ' + s).onclick = () => { f(); Ses.pop(); ciz(); $('#yapRobot .robot').animate([{ transform: 'none' }, { transform: 'scale(1.05,.94)' }, { transform: 'scale(.97,1.04)' }, { transform: 'none' }], 320); };
      d('.bAnten', () => c.g.anten = (c.g.anten + 1) % 4); d('.bKafa', () => { c.g.kafa = (c.g.kafa + 1) % 4; if (c.g.kafa === 0) c.g.goz = (c.g.goz + 1) % 4; else c.g.goz = (c.g.goz + 1) % 4; }); d('.bGovde', () => c.g.renk = (c.g.renk + 1) % 8);
    };
    $('#boyalar').onclick = e => { const b = e.target.closest('button'); if (b) { c.g.renk = +b.dataset.k; Ses.nota(330 + c.g.renk * 60, .25); ciz(); } }; $('#yapYas').onclick = e => { const b = e.target.closest('button'); if (b) { c.yas = +b.dataset.y; c.sev = {}; Ses.pop(); ciz(); } };
    ciz(); if (yeni) soyle('yap');
  }

  /* ---------- kasaba ---------- */
  function kasaba(c, sessiz) {
    cik(); cocuk = c; c.oyun = c.oyun || ''; adresYaz(kodYap({ ...c, oyun: '' })); ekran('kasaba');
    const kalan = OYUN_SIRA.filter(k => !c.isik.includes(k)), on = kalan.length ? kalan[c.tohum % kalan.length] : null;
    $('#kasaba .icerik').innerHTML = `<div class="yerler">${OYUN_SIRA.map(k => `<button class="yer ${c.isik.includes(k) ? 'yandi' : ''} ${k === on ? 'oner' : ''}" data-o="${k}"><svg class="bina" viewBox="0 0 200 190" aria-hidden="true">${YER[k]}</svg><span>${OYUNLAR[k].ad}</span></button>`).join('')}</div><button class="kahraman ${c.isik.length > 7 ? 'sevinc' : ''}" aria-label="${kacis(c.ad)}">${robot(c.g, { led: ledler(c), ruh: c.isik.length ? 'mutlu' : 'normal' }).replace('class="robot', 'class="robot konusan')}</button>`;
    $('#kasaba .kahraman').onclick = () => { Ses.dut(); soyle(c.isik.length ? 'sec' : 'sonuk'); $('#kasaba .robot').animate([{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], 380); };
    if (!sessiz) (async () => { const no = oyunNo; if (!c.isik.length) { await soyle('merhaba'); if (no === oyunNo && ekranAdi === 'kasaba') await soyle('sonuk'); } if (no === oyunNo && ekranAdi === 'kasaba') soyle('sec'); })();
  }
  $('#kasaba .icerik').addEventListener('click', e => { const b = e.target.closest('.yer'); if (b && cocuk) { hazirSes(); Ses.pop(); oyna(cocuk, b.dataset.o); } });

  /* ---------- oyun ---------- */
  function cik() { oyunNo++; cikis(); cikis = () => { }; sus(); }
  async function oyna(c, k) {
    cik(); const no = ++oyunNo, G = OYUNLAR[k]; cocuk = c; ekran('oyun'); adresYaz(kodYap({ ...c, oyun: k }));
    const sev = kis(c.sev[k] ?? c.yas - 2, 1, 6), n = G.turSay(sev), tohum = ozet(c.tohum + k + (c.kez[k] || 0)); let hata = 0, anlatildi = false;
    $('#yuz').innerHTML = robot(c.g, { led: ledler(c) }).replace('viewBox="0 -12 200 286"', 'viewBox="22 -4 156 156"').replace('class="robot', 'class="robot konusan'); $('#yuz').onclick = () => { hazirSes(); soyle(G.giris); };
    $('#turlar').innerHTML = Array(n).fill(IK.ampul).join('');
    for (let i = 0; i < n;) {
      const kutu = $('#sahne'), uzun = kutu.clientHeight / kutu.clientWidth, st = sahneKur(kutu, uzun > 1.6 ? 168 : uzun > 1.2 ? 128 : 86); let boyut = [kutu.clientWidth, kutu.clientHeight], zam = 0, coz;
      const kesinti = new Promise(r => coz = r), olc = () => { clearTimeout(zam); zam = setTimeout(() => { if (Math.abs(kutu.clientWidth - boyut[0]) > 24 || Math.abs(kutu.clientHeight - boyut[1]) > 60) coz('boyut'); }, 300); };
      addEventListener('resize', olc); cikis = () => { coz('cik'); st.kapat(); };
      let sonuc; try {
        const giris = i === 0 && !anlatildi ? soyle(G.giris) : Promise.resolve(); anlatildi = true;
        sonuc = await Promise.race([G.tur(st, { sev, i, n, c, giris, rng: zar(tohum + i * 977) }), kesinti]);
      } catch (e) { console.error(k, e); sonuc = 'cik'; if (no === oyunNo) setTimeout(() => c.oyun ? sinif() : kasaba(c, true)); }
      removeEventListener('resize', olc); hata += st.hataSay; st.kapat();
      if (sonuc === 'cik' || no !== oyunNo) return; if (sonuc === 'boyut') continue;
      $('#turlar').children[i].classList.add('oldu'); Ses.nota(1047, .3, { v: .1 }); i++;
    }
    cikis = () => { }; c.kez[k] = (c.kez[k] || 0) + 1; c.sev[k] = kis(sev + (hata / n <= .34 ? 1 : hata / n >= 2 ? -1 : 0), 1, 6);
    const yeni = !c.isik.includes(k); if (yeni) c.isik.push(k); kaydet(); odul(c, k, yeni);
  }
  function odul(c, k, yeni) {
    const son = yeni && c.isik.length === OYUN_SIRA.length, no = oyunNo, eski = ledler(c).filter(q => !yeni || q !== OYUN_SIRA.indexOf(k)), o = $('#odul');
    o.classList.add('acik', 'sevinc'); o.classList.toggle('final', son);
    o.innerHTML = `<div class="isin"></div>${son ? `<div id="konuklar">${Object.keys(HAYVAN).slice(0, 6).map(h => `<svg viewBox="-70 -100 140 165">${hayvan(h)}</svg>`).join('')}</div>` : ''}<div class="rob">${robot(c.g, { led: eski })}</div><div class="dug"><button class="yuvarlak" id="odTekrar" aria-label="Bir daha oyna">${IK.tekrar}</button><button class="yuvarlak" id="odEv" aria-label="${c.oyun ? 'Sınıfa dön' : 'Kasabaya dön'}">${c.oyun ? IK.sinif : IK.ev}</button></div>`;
    $('#odTekrar').onclick = () => { Ses.pop(); oyna(c, k); }; $('#odEv').onclick = () => { Ses.pop(); c.oyun ? sinif() : kasaba(c); };
    Ses.senlik(); setTimeout(() => {
      if (no !== oyunNo) return; $('#odul .rob').innerHTML = robot(c.g, { led: ledler(c), karin: LED[OYUN_SIRA.indexOf(k)] }).replace('class="robot', 'class="robot konusan'); Ses.parla();
      if (son && !sakin) document.querySelectorAll('#konuklar .hyv').forEach((h, i) => h.animate([{ transform: 'none' }, { transform: 'translateY(-26px)' }, { transform: 'none' }], { duration: 620, delay: i * 90, iterations: 14 })); soyle(son ? 'final' : yeni ? 'isik' : 'kutla' + (1 + Math.floor(Math.random() * 5)));
    }, 700);
  }

  /* ---------- öğretmen ---------- */
  let kapiZam = 0; const kilit = $('#kilit'), kapiAc = () => { kilit.classList.add('tutuluyor'); $('#kilitNot').classList.add('acik'); clearTimeout(kapiZam); kapiZam = setTimeout(() => { kapiBirak(); ogretmen(); }, 1200); }, kapiBirak = () => { clearTimeout(kapiZam); kilit.classList.remove('tutuluyor'); setTimeout(() => $('#kilitNot').classList.remove('acik'), 1500); };
  kilit.innerHTML = IK.kilit; kilit.addEventListener('pointerdown', kapiAc);['pointerup', 'pointerleave', 'pointercancel'].forEach(k => kilit.addEventListener(k, kapiBirak)); kilit.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ogretmen(); } });
  let tostZam = 0; function tost(m, geri) { $('#tost')?.remove(); const d = document.createElement('div'); d.id = 'tost'; d.setAttribute('role', 'status'); d.textContent = m; if (geri) { const b = document.createElement('button'); b.textContent = 'Geri al'; b.onclick = () => { geri(); d.remove(); }; d.append(b); } document.body.append(d); clearTimeout(tostZam); tostZam = setTimeout(() => d.remove(), 6000); }
  function ogretmen() {
    cik(); cocuk = null; ekran('ogretmen');
    $('#ogSes').textContent = veri.ses ? 'Ses açık' : 'Ses kapalı'; $('#ogSes').setAttribute('aria-pressed', veri.ses);
    $('#ogListe').innerHTML = veri.cocuklar.map(c => `<div class="satir" data-id="${c.id}"><button data-e="yap" aria-label="Robotu değiştir">${robot(c.g, { led: ledler(c) })}</button><div><input id="ad-${c.id}" data-e="ad" maxlength="16" value="${kacis(c.ad)}" aria-label="Ad ya da takma ad" autocomplete="off"><small>${c.isik.length} / 8 ışık yandı</small></div><div class="yas_" role="group" aria-label="Yaş">${[3, 4, 5, 6].map(y => `<button data-e="yas" data-y="${y}" aria-pressed="${y === c.yas}" class="${y === c.yas ? 'secili' : ''}">${y}</button>`).join('')}</div><select id="oy-${c.id}" data-e="oyun" aria-label="Açılacak oyun"><option value="">Kasaba (bütün oyunlar)</option>${OYUN_SIRA.map(k => `<option value="${k}" ${c.oyun === k ? 'selected' : ''}>Yalnız: ${OYUNLAR[k].ad}</option>`).join('')}</select><div class="alt_"><button data-e="ac">Oyunu aç</button><button data-e="bag">Bağlantıyı kopyala</button><button data-e="sifir">Işıkları sıfırla</button><button data-e="sil" class="sil">Sil</button></div></div>`).join('');
    $('#ogOyun').innerHTML = OYUN_SIRA.map(k => `<button data-o="${k}"><svg viewBox="0 0 200 190" aria-hidden="true">${YER[k]}</svg><span><b>${OYUNLAR[k].ad}</b><span>${OYUNLAR[k].ne}</span></span></button>`).join('');
  }
  const bul = e => { const s = e.target.closest('.satir'); return s && veri.cocuklar.find(c => c.id == s.dataset.id); };
  $('#ogListe').addEventListener('input', e => { const c = bul(e); if (!c) return; if (e.target.dataset.e === 'ad') c.ad = e.target.value.trim() || 'Robot'; if (e.target.dataset.e === 'oyun') c.oyun = e.target.value; kaydet(); });
  $('#ogListe').addEventListener('click', e => {
    const b = e.target.closest('button'), c = bul(e); if (!b || !c) return; const n = b.dataset.e;
    if (n === 'yas') { c.yas = +b.dataset.y; c.sev = {}; kaydet(); b.parentNode.querySelectorAll('button').forEach(q => { q.classList.toggle('secili', q === b); q.setAttribute('aria-pressed', q === b); }); }
    if (n === 'yap') atolye(c, false, ogretmen); if (n === 'ac') ac(c);
    if (n === 'sifir') { const es = [c.isik, c.sev, c.kez]; c.isik = []; c.sev = {}; c.kez = {}; kaydet(); ogretmen(); tost(c.ad + ' baştan başlayacak.', () => { [c.isik, c.sev, c.kez] = es; kaydet(); ogretmen(); }); }
    if (n === 'sil') { const y = veri.cocuklar.indexOf(c); veri.cocuklar.splice(y, 1); kaydet(); ogretmen(); tost(c.ad + ' silindi.', () => { veri.cocuklar.splice(y, 0, c); kaydet(); ogretmen(); }); }
    if (n === 'bag') { const u = (SAYFA || location.href.split('#')[0]) + '#' + kodYap(c); const ok = () => tost(c.ad + ' için bağlantı kopyalandı.'); (navigator.clipboard?.writeText(u) || Promise.reject()).then(ok).catch(() => tost(u)); }
  });
  $('#ogOyun').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const c = veri.cocuklar[0] || yeniCocuk(); oyna(c, b.dataset.o); } });
  $('#ogDagit').onclick = () => { const r = zar(Date.now()); let d = []; veri.cocuklar.forEach(c => { if (!d.length) d = r.kar(OYUN_SIRA); c.oyun = d.pop(); }); kaydet(); ogretmen(); tost(veri.cocuklar.length > 8 ? '8 oyun sırayla dağıtıldı.' : 'Her çocuğa farklı bir oyun verildi.'); };
  $('#ogKasaba').onclick = () => { veri.cocuklar.forEach(c => c.oyun = ''); kaydet(); ogretmen(); tost('Herkese bütün oyunlar açıldı.'); };
  $('#ogEkle').onclick = () => { const c = yeniCocuk(); kaydet(); ogretmen(); const i = $('#ad-' + c.id); i.scrollIntoView({ block: 'center' }); i.focus(); i.select(); };
  $('#ogSes').onclick = () => { veri.ses = !veri.ses; kaydet(); ogretmen(); }; $('#ogKapat').onclick = sinif; $('#ogKapat').innerHTML = IK.sinif;
  $('#oyunEv').innerHTML = IK.ev; $('#oyunEv').onclick = () => { Ses.tik(); cocuk?.oyun ? sinif() : cocuk ? kasaba(cocuk, true) : sinif(); };
  $('#kasabaGeri').innerHTML = IK.sinif; $('#kasabaGeri').onclick = () => { Ses.tik(); sinif(); }; $('#yapGeri').innerHTML = IK.sinif;

  /* ---------- bağlantıyla açılış: robot uyuyor, dokununca uyanır ---------- */
  function bagla() {
    const k = kodCoz(location.hash); if (!k) return false; let c = veri.cocuklar.find(c => c.tohum === k.tohum); if (!c) c = yeniCocuk(k); else c.oyun = k.oyun || c.oyun; kaydet();
    ekran('uyandir'); const u = $('#uyandir'); u.innerHTML = fon(43) + robot(c.g, { led: ledler(c), ruh: 'uykulu' }) + `<svg class="el" viewBox="-50 -50 100 110" width="110" style="left:54%;top:58%"><g class="elGoster">${el_}</g></svg>`; u.onclick = () => { hazirSes(); Ses.dut(); ac(c); }; return true;
  }
  addEventListener('hashchange', () => { const k = kodCoz(location.hash); if (k && (!cocuk || cocuk.tohum !== k.tohum)) { cik(); bagla(); } });
  addEventListener('visibilitychange', () => { if (document.hidden) sus(); });

  function basla(d) {
    veri = yukle(); $('#sinif .fon').outerHTML = fon(7); $('#kasaba .fon').outerHTML = fon(19); $('#atolye .fon').outerHTML = fon(31, false);
    const c = d && veri.cocuklar.find(c => c.id === d.id);
    if (d?.ekran === 'ogretmen') ogretmen(); else if (c) kasaba(c, true); else if (!bagla()) sinif();
    /* sesleri sırayla önden indir */
    (async () => { for (const k of Object.keys(SOZ)) { sozleriHazirla([k]); await Ses.bellek[k]; } })();
  }
  basla();
}
