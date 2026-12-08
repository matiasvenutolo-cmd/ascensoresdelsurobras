/* ADS · Planos animados (fondo técnico)
   Uso:  mountPlanos(contenedor, { theme: 'dark' | 'light' | 'paper', fit: 'cover' | 'contain', crop: 'sheet' })
   crop:'sheet' recorta el lienzo a la hoja (para ponerlo en una columna, sin pisar texto).
   El contenedor necesita position:relative (o absolute) y tamaño propio.
   Respeta prefers-reduced-motion (muestra un plano estático) y se pausa fuera de pantalla.
   Integrado al sitio como módulo: lo monta el componente <Planos /> (src/components/Planos.tsx). */
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;
  const mk = (tag, a = {}, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const rectD = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
  const circD = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const rrD = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const CSS = `
.ads-bp{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.ads-bp svg{width:100%;height:100%;display:block}
.ads-bp .ln{fill:none;stroke:var(--bp-line);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1}
.ads-bp .hv{stroke-width:2.2}
.ads-bp .dm{stroke:var(--bp-dim);stroke-width:1}
.ads-bp .ac{stroke:var(--bp-dim)}
.ads-bp .ht{fill:none;stroke:var(--bp-hatch);stroke-width:1}
.ads-bp .ds{fill:none;stroke:var(--bp-line);stroke-width:1;stroke-dasharray:9 6;opacity:.8}
.ads-bp .tx{fill:var(--bp-text);font-family:var(--display,"Barlow Condensed","Arial Narrow",Arial,sans-serif);font-weight:500;letter-spacing:.06em}
.ads-bp .tb{font-weight:700}
.ads-bp .dt{fill:var(--bp-dim)}
.ads-bp .lg{fill:var(--bp-logo);font-family:var(--display,"Barlow Condensed","Arial Narrow",Arial,sans-serif);font-weight:700}
.ads-bp .hd{transition:transform .42s cubic-bezier(.5,0,.2,1)}
.ads-bp .hd *{fill:none;stroke:var(--bp-dim);stroke-width:1.4}
.ads-bp .sh{transition:opacity .8s ease}
.ads-bp-dark{--bp-line:rgba(255,255,255,.5);--bp-dim:#faa61a;--bp-text:rgba(255,255,255,.66);--bp-hatch:rgba(255,255,255,.16);--bp-logo:rgba(255,255,255,.9)}
.ads-bp-paper{--bp-line:rgba(3,78,162,.78);--bp-dim:#f29a00;--bp-text:#034ea2;--bp-hatch:rgba(3,78,162,.2);--bp-logo:#034ea2}
.ads-bp-light{--bp-line:rgba(3,78,162,.42);--bp-dim:#e0930c;--bp-text:rgba(3,78,162,.62);--bp-hatch:rgba(3,78,162,.13);--bp-logo:#034ea2}`;

  class Pen {
    constructor(g, hatch) { this.g = g; this.hatch = hatch; this.items = []; }
    _p(d, x, y, c = '') { const e = mk('path', { d, class: 'ln ' + c, pathLength: 1 }, this.g); this.items.push({ e, k: 's', x, y }); return e; }
    line(x1, y1, x2, y2, c) { return this._p(`M${x1} ${y1}L${x2} ${y2}`, x1, y1, c); }
    rect(x, y, w, h, c) { return this._p(rectD(x, y, w, h), x, y, c); }
    circ(cx, cy, r, c) { return this._p(circD(cx, cy, r), cx - r, cy, c); }
    path(d, c) { const m = d.match(/M\s*(-?[\d.]+)[ ,](-?[\d.]+)/); return this._p(d, +m[1], +m[2], c); }
    wall(x, y, w, h) { const e = this.rect(x, y, w, h); e.style.fill = `url(#${this.hatch})`; this.items[this.items.length - 1].fill = 1; return e; }
    dash(d) { const e = mk('path', { d, class: 'ds' }, this.g); this.items.push({ e, k: 't' }); }
    text(x, y, s, o = {}) {
      const e = mk('text', { x, y, class: 'tx ' + (o.c || ''), 'font-size': o.s || 12, 'text-anchor': o.a || 'middle' }, this.g);
      if (o.r) e.setAttribute('transform', `rotate(${o.r} ${x} ${y})`);
      e.textContent = s; this.items.push({ e, k: 't' }); return e;
    }
    dimH(x1, x2, y, l) { this.line(x1, y, x2, y, 'dm'); this.line(x1 - 5, y + 5, x1 + 5, y - 5, 'dm'); this.line(x2 - 5, y + 5, x2 + 5, y - 5, 'dm'); this.text((x1 + x2) / 2, y - 7, l, { c: 'dt', s: 13 }); }
    dimV(y1, y2, x, l) { this.line(x, y1, x, y2, 'dm'); this.line(x - 5, y1 + 5, x + 5, y1 - 5, 'dm'); this.line(x - 5, y2 + 5, x + 5, y2 - 5, 'dm'); this.text(x - 7, (y1 + y2) / 2, l, { c: 'dt', s: 13, r: -90 }); }
    zone(x, y, w, h, l) { this.wall(x, y, w, h); this.text(x + w / 2, y + h / 2 + 4, l, { s: 11, c: 'tb' }); }
  }

  /* ---------- Rótulo con logo ADS (fijo) ---------- */
  function frame(p) {
    p.rect(660, 40, 900, 820, 'hv');
    p.line(660, 770, 1560, 770, 'hv');
    p.line(860, 770, 860, 860); p.line(1260, 770, 1260, 860);
    p.line(860, 800, 1560, 800); p.line(860, 830, 1560, 830); p.line(1420, 830, 1420, 860);
    // Logo ADS
    p.path(rrD(676, 787, 56, 56, 8), 'hv');
    p.path('M692 806V794M687 799l5-5 5 5'); p.path('M716 794v12M711 801l5 5 5-5');
    p.rect(684, 811, 40, 26);
    [694, 704, 714].forEach(x => { p.circ(x, 817, 2.4); p.line(x, 821, x, 834); });
    const lg = p.text(744, 834, 'ADS', { a: 'start', s: 50 }); lg.setAttribute('class', 'lg');
    const tg = p.text(745, 851, 'ASCENSORES DEL SUR', { a: 'start', s: 8.5 }); tg.setAttribute('class', 'lg'); tg.style.letterSpacing = '.1em'; tg.style.fontWeight = 500;
    p.text(870, 790, 'DIBUJO', { a: 'start', s: 11 }); p.text(940, 790, 'INGENIERÍA ADS · PLANTA LANÚS', { a: 'start', s: 12, c: 'tb' });
    p.text(870, 820, 'OBRA', { a: 'start', s: 11 }); p.text(940, 820, 'PROYECTO DE INSTALACIÓN', { a: 'start', s: 12, c: 'tb' });
    p.text(1270, 790, 'PLANO', { a: 'start', s: 11 }); p.text(1270, 820, 'REVISIÓN  0', { a: 'start', s: 11 });
    p.text(1270, 850, 'ESCALA', { a: 'start', s: 11 }); p.text(1430, 850, 'HOJA', { a: 'start', s: 11 });
  }
  function rotulo(p, title, code, esc, n) {
    p.text(1060, 851, title, { s: 16, c: 'tb' });
    p.text(1320, 791, code, { a: 'start', s: 15, c: 'tb' });
    p.text(1332, 851, esc, { a: 'start', s: 13, c: 'tb' });
    p.text(1468, 851, `${n} / 4`, { a: 'start', s: 13, c: 'tb' });
  }

  /* ---------- Hojas ---------- */
  const SHEETS = [
    function planta(p) { // Planta de pasadizo – cabina
      p.wall(850, 115, 520, 35); p.wall(850, 150, 35, 525); p.wall(1335, 150, 35, 525);
      p.wall(850, 675, 140, 35); p.wall(1230, 675, 140, 35);
      p.dimH(885, 1335, 92, 'INTERIOR PASADIZO: 1500'); p.dimV(150, 675, 822, 'INTERIOR PASADIZO: 1750');
      p.rect(930, 162, 360, 34); p.line(945, 179, 1275, 179);
      p.rect(915, 170, 15, 18); p.rect(1290, 170, 15, 18);
      p.text(1110, 175, 'CONTRAPESO', { s: 11 });
      p.rect(945, 215, 330, 390, 'hv'); p.rect(953, 223, 314, 374);
      p.path('M900 392V428M900 410H932'); p.path('M1320 392V428M1320 410H1288');
      p.rect(955, 460, 14, 44);
      p.text(1110, 420, 'CABINA', { s: 30, c: 'tb' });
      p.dimH(953, 1267, 290, '1100'); p.dimV(223, 597, 1232, '1300');
      p.rect(1000, 612, 120, 8); p.rect(1100, 622, 120, 8);
      p.rect(1000, 650, 120, 8); p.rect(1100, 660, 120, 8);
      p.dimH(990, 1230, 735, 'AUTOMÁTICA 800 × 2000');
      p.path('M1110 690l-14 14h8v10h12v-10h8z', 'ac');
      p.dash('M885 410H1335'); p.dash('M1110 150V675');
      rotulo(p, 'PLANTA DE PASADIZO – CABINA', '0001-P-ADS-R.0', '1 : 12.5', 1);
    },
    function corte(p) { // Detalle claro superior
      p.wall(940, 240, 340, 22);
      p.wall(960, 262, 15, 488); p.wall(1245, 262, 15, 488);
      p.wall(915, 360, 45, 18); p.wall(1260, 360, 45, 18); p.wall(915, 650, 45, 18); p.wall(1260, 650, 45, 18);
      p.rect(1035, 205, 110, 35); p.rect(1140, 150, 55, 42);
      p.circ(1090, 170, 42, 'hv'); p.circ(1090, 170, 8);
      p.path('M1090 128V212M1048 170H1132M1060 140L1120 200M1120 140L1060 200');
      p.rect(1170, 215, 60, 25); p.circ(1200, 195, 28, 'hv'); p.circ(1200, 195, 5);
      p.path('M1040 118A72 72 0 0 1 1150 128', 'dm'); p.text(1094, 102, 'α', { s: 18, c: 'dt' });
      p.line(1090, 212, 1090, 330, 'ac'); p.line(1228, 195, 1228, 480, 'ac');
      p.rect(1213, 480, 30, 110); p.line(1213, 535, 1243, 535);
      p.rect(1083, 330, 14, 335);
      p.rect(1000, 410, 178, 240, 'hv'); p.line(990, 410, 990, 650); p.line(995, 410, 995, 650);
      p.wall(1120, 285, 70, 40); p.text(1155, 278, 'VOLUMEN DE RESGUARDO', { s: 9 });
      p.text(1045, 540, 'CABINA', { s: 18, c: 'tb', r: -90 }); p.text(1136, 560, 'BASTIDOR', { s: 13, r: -90 });
      p.text(1230, 640, 'CONTRAPESO', { s: 11, r: -90 });
      p.dimV(262, 650, 895, 'CLARO SUPERIOR 3600');
      p.line(1060, 150, 950, 135, 'dm'); p.text(948, 128, 'POLEA TRACCIÓN Ø520', { s: 12, a: 'end', c: 'dt' });
      p.line(1222, 182, 1290, 160, 'dm'); p.text(1294, 156, 'POLEA DESVÍO Ø400', { s: 12, a: 'start', c: 'dt' });
      p.text(910, 690, 'ÚLTIMA PARADA', { s: 11 });
      rotulo(p, 'DETALLE CLARO SUPERIOR', '0002-S-ADS-R.0', '1 : 30', 2);
    },
    function sala(p) { // Sala de máquinas
      p.wall(880, 80, 460, 25); p.wall(1315, 105, 25, 560); p.wall(880, 665, 460, 25);
      p.wall(880, 105, 25, 415); p.wall(880, 640, 25, 25);
      p.dimH(905, 1315, 60, '2200 (LADO MÍNIMO)'); p.dimV(105, 665, 1385, '(**) SEGÚN DISPOSICIÓN');
      p.dash('M990 150H1230V460H990Z');
      p.zone(925, 200, 80, 120, 'ÁREA 4'); p.zone(1215, 185, 85, 115, 'ÁREA 5');
      p.zone(1030, 385, 100, 85, 'ÁREA 3'); p.zone(1165, 400, 130, 140, 'ÁREA 2'); p.zone(1100, 565, 95, 80, 'ÁREA 1');
      p.rect(1060, 195, 70, 170, 'hv'); p.rect(1070, 215, 50, 130);
      p.rect(1135, 220, 24, 120); p.rect(1166, 240, 20, 80);
      p.text(1095, 280, 'MÁQUINA', { s: 18, c: 'tb', r: -90 });
      p.rect(1018, 230, 12, 60);
      p.path('M880 520H760'); p.path('M760 520A120 120 0 0 0 880 640', 'dm');
      p.circ(1000, 530, 12); p.path('M988 530H1012M1000 518V542');
      p.path('M912 590l16 9-16 9z', 'ac');
      p.text(925, 135, 'SALA DE MÁQUINAS', { s: 18, a: 'start', c: 'tb' });
      p.text(925, 152, 'ALTURA LIBRE 2100 · USO EXCLUSIVO', { s: 10, a: 'start' });
      p.text(820, 590, 'PUERTA 800 × 2000', { s: 11 }); p.text(820, 604, 'ABRE HACIA AFUERA', { s: 9 });
      p.text(1230, 575, 'TABLERO DE CONTROL', { s: 9 });
      rotulo(p, 'SALA DE MÁQUINAS ASCENSOR', '0003-S-ADS-R.0', '1 : 25', 3);
    },
    function puerta(p) { // Puertas de piso
      p.rect(930, 130, 220, 525, 'hv'); p.rect(930, 130, 220, 60);
      p.line(960, 190, 960, 650); p.line(1120, 190, 1120, 650);
      p.line(1040, 190, 1040, 645, 'hv'); p.line(960, 645, 1120, 645);
      p.path('M985 400h22v-6l12 10-12 10v-6h-22z', 'ac'); p.path('M1060 400h22v-6l12 10-12 10v-6h-22z', 'ac');
      p.rect(934, 395, 22, 16); p.circ(945, 428, 6);
      p.dash('M870 655H1440');
      p.dimV(130, 655, 898, 'DINTELES 2250'); p.dimV(190, 655, 1185, '2000'); p.dimH(930, 1150, 700, '1040');
      p.path('M1300 655V180M1310 655V180M1320 655V160');
      p.path('M1320 160h18v-28h-12v8'); p.line(1300, 180, 1320, 180);
      p.wall(1320, 655, 110, 35); p.line(1300, 655, 1300, 745); p.line(1300, 745, 1310, 750);
      p.dimV(160, 655, 1262, '2222'); p.dimV(655, 745, 1280, '700');
      p.text(1110, 168, 'INDICADOR · BOTÓN LLAMADA', { s: 10 }); p.text(1445, 650, 'NPT', { s: 11, a: 'start' });
      p.text(1380, 715, 'GUARDAPIÉ', { s: 10 });
      rotulo(p, 'DETALLE PUERTAS DE PISO', '0004-D-ADS-R.0', '1 : 20', 4);
    }
  ];

  class Blueprint {
    constructor(host, o) {
      this.o = Object.assign({ theme: 'dark', fit: 'cover', hold: 3200, draw: 4600 }, o);
      if (!document.getElementById('ads-bp-css')) { const s = document.createElement('style'); s.id = 'ads-bp-css'; s.textContent = CSS; document.head.appendChild(s); }
      this.box = document.createElement('div'); this.box.className = 'ads-bp ads-bp-' + this.o.theme; this.box.setAttribute('aria-hidden', 'true');
      host.appendChild(this.box);
      const sheet = this.o.crop === 'sheet';
      const svg = this.svg = mk('svg', { viewBox: sheet ? '648 28 924 844' : '0 0 1600 900', preserveAspectRatio: sheet ? 'xMidYMid meet' : this.o.fit === 'contain' ? 'xMaxYMid meet' : 'xMaxYMid slice' }, this.box);
      this.hid = 'ads-h' + (++uid);
      const pat = mk('pattern', { id: this.hid, patternUnits: 'userSpaceOnUse', width: 7, height: 7, patternTransform: 'rotate(45)' }, mk('defs', {}, svg));
      mk('line', { x1: 0, y1: 0, x2: 0, y2: 7, class: 'ht' }, pat);
      this.gFrame = mk('g', {}, svg); this.gSheet = mk('g', { class: 'sh' }, svg);
      this.head = mk('g', { class: 'hd' }, svg);
      mk('circle', { cx: 0, cy: 0, r: 7 }, this.head); mk('path', { d: 'M-14 0H-9M9 0H14M0 -14V-9M0 9V14' }, this.head);
      this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.visible = true; this.i = 0; this.alive = true;
      this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible && this._wake) { this._wake(); this._wake = null; } });
      this.io.observe(this.box);
      this.start();
    }
    waitVisible() { return (this.visible && !document.hidden) ? Promise.resolve() : new Promise(r => { this._wake = r; const v = () => { if (!document.hidden && this.visible) { document.removeEventListener('visibilitychange', v); r(); } }; document.addEventListener('visibilitychange', v); }); }
    play(items, total) {
      const dur = 700, n = items.length, ease = 'cubic-bezier(.6,0,.25,1)';
      items.forEach((it, idx) => {
        const delay = idx / n * total;
        if (it.k === 's') {
          it.e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: dur, delay, fill: 'both', easing: ease });
          if (it.fill) it.e.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 500, delay: delay + dur * .7, fill: 'both' });
          setTimeout(() => { this.head.style.transform = `translate(${it.x}px,${it.y}px)`; }, delay);
        } else {
          it.e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: delay + 120, fill: 'both' });
        }
      });
      return total + dur;
    }
    async start() {
      const fp = new Pen(this.gFrame, this.hid); frame(fp);
      if (this.still) { this.head.style.display = 'none'; SHEETS[0](new Pen(this.gSheet, this.hid)); return; }
      this.head.style.transform = 'translate(660px,40px)';
      await sleep(this.play(fp.items, 1600) * .6);
      while (this.alive) {
        await this.waitVisible();
        this.gSheet.replaceChildren(); this.gSheet.style.opacity = 1;
        const p = new Pen(this.gSheet, this.hid); SHEETS[this.i % SHEETS.length](p);
        await sleep(this.play(p.items, this.o.draw));
        this.head.style.transform = 'translate(1545px,855px)';
        await sleep(this.o.hold);
        this.gSheet.style.opacity = 0; await sleep(850);
        this.i++;
      }
    }
    destroy() { this.alive = false; this.io.disconnect(); this.box.remove(); }
  }

export const mountPlanos = (el, o) => new Blueprint(el, o)
