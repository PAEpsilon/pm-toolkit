/* ============ Carrusel ============ */
// Se apoya en el scroll nativo: sin JavaScript las fichas se siguen pudiendo recorrer y abrir
(() => {
  const pista = document.getElementById('pista'), indice = document.getElementById('indice'), flechas = document.getElementById('flechas');
  const fichas = [...pista.children];
  const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  const pasos = [...flechas.children];
  let activa = -1, enCamino = false, reloj;

  document.documentElement.classList.add('js');
  flechas.hidden = false;
  indice.innerHTML = fichas.map((f, i) => `<button type="button" data-ir="${i}">${f.dataset.corto}</button>`).join('');
  const botones = [...indice.children];

  function marcar(i) {
    if (i === activa) return;
    activa = i;
    fichas.forEach((f, n) => { f.classList.toggle('activa', n === i); f.inert = n !== i; });
    botones.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    const b = botones[i];
    indice.scrollTo({left: b.offsetLeft - indice.offsetLeft - (indice.clientWidth - b.offsetWidth) / 2, behavior: suave()});
    // El botón que se desactiva perdería el foco: pasa al otro
    const fuera = i === 0 ? pasos[0] : i === fichas.length - 1 ? pasos[1] : null;
    if (fuera && document.activeElement === fuera) pasos.find(p => p !== fuera).focus();
    pasos[0].disabled = i === 0;
    pasos[1].disabled = i === fichas.length - 1;
  }
  const centro = f => f.offsetLeft + f.offsetWidth / 2 - pista.clientWidth / 2;
  const cercana = x => fichas.reduce((m, f, i) => Math.abs(centro(f) - x) < Math.abs(centro(fichas[m]) - x) ? i : m, 0);

  function ir(i, behavior = suave()) {
    i = Math.max(0, Math.min(fichas.length - 1, i));
    enCamino = true;
    clearTimeout(reloj);
    reloj = setTimeout(() => { enCamino = false; }, 900);
    marcar(i);
    pista.scrollTo({left: centro(fichas[i]), behavior});
  }

  pista.addEventListener('scroll', () => { if (!enCamino && !arrastre) marcar(cercana(pista.scrollLeft)); }, {passive: true});
  pista.addEventListener('scrollend', () => { if (!arrastre) enCamino = false; });
  indice.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) ir(+b.dataset.ir); });
  flechas.addEventListener('click', e => { const b = e.target.closest('[data-paso]'); if (b) ir(activa + +b.dataset.paso); });
  document.getElementById('caja').addEventListener('keydown', e => {
    if (e.target.closest('.demo') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    ir(activa + (e.key === 'ArrowRight' ? 1 : -1));
    if (e.target.closest('.indice')) botones[activa].focus({preventScroll: true});
  });

  // Con ratón se puede arrastrar la ficha; en pantallas táctiles ya lo hace el navegador
  let arrastre = null;
  pista.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button || e.target.closest('.demo, a')) return;
    arrastre = {x: e.clientX, desde: pista.scrollLeft, movido: false};
  });
  addEventListener('pointermove', e => {
    if (!arrastre) return;
    const d = e.clientX - arrastre.x;
    if (!arrastre.movido && Math.abs(d) < 5) return;
    arrastre.movido = true;
    pista.classList.add('arrastrando');
    pista.scrollLeft = arrastre.desde - d;
  });
  const soltar = e => {
    if (!arrastre) return;
    const {x, movido} = arrastre, d = e.clientX - x;
    arrastre = null;
    if (movido) {
      const cerca = cercana(pista.scrollLeft);
      ir(cerca === activa && Math.abs(d) > 60 ? activa - Math.sign(d) : cerca);
      pista.classList.remove('arrastrando');
    } else if (e.type === 'pointerup') { // clic en una ficha que asoma por el lado
      const i = fichas.findIndex(f => { const r = f.getBoundingClientRect(); return x >= r.left && x <= r.right; });
      if (i >= 0 && i !== activa) ir(i);
    }
  };
  addEventListener('pointerup', soltar);
  addEventListener('pointercancel', soltar);
  // En táctil, el toque en una ficha lateral también la trae al centro
  pista.addEventListener('click', e => {
    if (e.target !== pista) return;
    const i = fichas.findIndex(f => { const r = f.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right; });
    if (i >= 0 && i !== activa && !enCamino) ir(i);
  });

  new ResizeObserver(() => ir(activa, 'instant')).observe(pista);
  ir(fichas.findIndex(f => 'inicial' in f.dataset), 'instant');
})();

/* ============ Demostraciones ============ */
// Versiones reducidas de cada herramienta, con las mismas reglas y el mismo ejemplo. No guardan nada.
(() => {
  const demo = n => document.querySelector(`[data-demo=${n}] .demo`);
  const fmt = (n, d = 0) => new Intl.NumberFormat('es-ES', {maximumFractionDigits: d, useGrouping: 'always'}).format(n);
  const OK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.500 4 4 8-9"/></svg>';
  const MAL = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.500v8.500M10 14.500v2.500"/></svg>';
  const flecha = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d < 0 ? 'M16 10H4m5-5-5 5 5 5' : 'M4 10h12m-5-5 5 5-5 5'}"/></svg>`;

  /* ---- RICE ---- */
  {
    const items = [
      {n: 'Recordatorio antes del partido', base: 5000 * 1 * 1, e: 1},
      {n: 'Invitar con un enlace', base: 3000 * 2 * .8, e: 2},
      {n: 'Pago online al reservar', base: 4000 * 2 * .8, e: 4},
      {n: 'Recomendador de rivales', base: 2000 * 3 * .5, e: 5}
    ];
    const el = demo('rice');
    el.innerHTML = `<p class="guion">Cambia el esfuerzo y mira cómo se reordena</p><ol class="rice">${items.map((x, i) => `<li>
      <span class="puesto num"></span>
      <span class="nom"><span>${x.n}</span><span class="num" data-p></span></span>
      <label><span>Esfuerzo <b class="num" data-e></b></span><input type="range" min="0.5" max="8" step="0.5" value="${x.e}" data-i="${i}" aria-label="Esfuerzo de ${x.n}, en personas-mes"></label>
      <div class="barra-p"><i></i></div></li>`).join('')}</ol>`;
    const filas = [...el.querySelectorAll('li')];
    const pintar = () => {
      const orden = items.map((x, i) => ({i, p: x.base / x.e})).sort((a, b) => b.p - a.p || a.i - b.i);
      orden.forEach(({i, p}, pos) => {
        const f = filas[i];
        f.style.setProperty('--pos', pos);
        f.querySelector('.puesto').textContent = pos + 1;
        f.querySelector('[data-p]').textContent = fmt(p);
        f.querySelector('[data-e]').textContent = fmt(items[i].e, 1);
        f.querySelector('i').style.transform = `scaleX(${p / orden[0].p})`;
      });
    };
    el.addEventListener('input', e => { items[e.target.dataset.i].e = +e.target.value; pintar(); });
    pintar();
  }

  /* ---- Matriz valor / esfuerzo ---- */
  {
    const items = [
      {n: 'Recordatorio', x: 14, y: 30}, {n: 'Pago online', x: 68, y: 20},
      {n: 'Modo oscuro', x: 24, y: 76}, {n: 'Chat entre clubes', x: 82, y: 66}
    ];
    const zonas = [
      ['Quick wins', 'quick win. Hazla ya.', 0, 0], ['Grandes apuestas', 'gran apuesta. Planifícala.', 50, 0],
      ['Rellenos', 'relleno. Solo si sobra tiempo.', 0, 50], ['Pozos de tiempo', 'pozo de tiempo. Evítala o replantéala.', 50, 50]
    ];
    const el = demo('matriz');
    el.innerHTML = `<p class="guion">Arrastra una iniciativa a otro cuadrante</p>
      <p class="ejes">Más valor ↑</p>
      <div class="matriz">${zonas.map(z => `<div class="zona" style="left:${z[2]}%;top:${z[3]}%">${z[0]}</div>`).join('')}
      ${items.map((x, i) => `<button type="button" data-i="${i}">${x.n}</button>`).join('')}</div>
      <p class="ejes">Más esfuerzo →</p><p class="aviso" role="status"></p>`;
    const caja = el.querySelector('.matriz'), bs = [...caja.querySelectorAll('button')], zs = [...caja.querySelectorAll('.zona')], aviso = el.querySelector('.aviso');
    let sel = 0, cogida = false;
    const pintar = () => {
      items.forEach((x, i) => {
        bs[i].style.left = x.x + '%'; bs[i].style.top = x.y + '%';
        bs[i].classList.toggle('izq', x.x > 60);
        bs[i].classList.toggle('sel', i === sel);
      });
      const z = (items[sel].x > 50 ? 1 : 0) + (items[sel].y > 50 ? 2 : 0);
      zs.forEach((q, i) => q.classList.toggle('on', i === z));
      const t = `${items[sel].n}: ${zonas[z][1]}`;
      if (aviso.textContent !== t) aviso.textContent = t;
    };
    const poner = (x, y) => { items[sel].x = Math.max(3, Math.min(97, x)); items[sel].y = Math.max(5, Math.min(95, y)); pintar(); };
    caja.addEventListener('pointerdown', e => {
      const b = e.target.closest('button');
      if (!b) return;
      sel = +b.dataset.i; cogida = true;
      caja.setPointerCapture(e.pointerId);
      pintar();
    });
    caja.addEventListener('pointermove', e => {
      if (!cogida) return;
      const r = caja.getBoundingClientRect();
      poner((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
    });
    for (const t of ['pointerup', 'pointercancel']) caja.addEventListener(t, () => { cogida = false; });
    caja.addEventListener('focusin', e => { if (e.target.dataset.i) { sel = +e.target.dataset.i; pintar(); } });
    caja.addEventListener('keydown', e => {
      const d = {ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5]}[e.key];
      if (!d) return;
      e.preventDefault();
      poner(items[sel].x + d[0], items[sel].y + d[1]);
    });
    pintar();
  }

  /* ---- Jobs to be Done ---- */
  {
    const palabras = l => new RegExp(`(?:^|[^\\p{L}])(${l})(?=$|[^\\p{L}])`, 'iu');
    const SOLUCION = palabras('apps?|aplicación|web|plataforma|botón|pantalla|herramienta|software|menú|notificación|notificaciones|clic|formulario|chatbot|dashboard');
    const CRITERIO = palabras('rápid[oa]|rápidamente|fácil|fácilmente|sencill[oa]|cómod[oa]|barat[oa]|mejor|eficiente');
    const VAGO = ['gestionar', 'mejorar', 'optimizar', 'facilitar', 'hacer', 'tener', 'usar', 'utilizar', 'manejar', 'administrar'];
    const el = demo('jtbd');
    el.innerHTML = `<p class="guion">Escribe qué intenta conseguir la persona</p>
      <div class="frase"><label for="jtbd-frase">Verbo, objeto y contexto</label><input id="jtbd-frase" maxlength="120" autocomplete="off" value="Encontrar pista rápido desde la app"></div>
      <ul class="revision" aria-live="polite"></ul>
      <button type="button" class="sec">Ver una versión corregida</button>`;
    const campo = el.querySelector('input'), lista = el.querySelector('.revision');
    const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const pintar = () => {
      const t = campo.value.trim(), v = (t.split(/\s+/)[0] || ''), r = [];
      const infinitivo = /^\p{L}+(ar|er|ir|ír)(se|me|te|lo|la|los|las)?$/iu.test(v), vago = VAGO.includes(v.toLowerCase());
      if (!t) r.push([0, 'Empieza por un verbo en infinitivo: encontrar, elegir, conseguir…']);
      else {
        r.push(!infinitivo ? [0, `«${esc(v)}» no parece un infinitivo.`] : vago ? [0, `«${esc(v)}» es un verbo poco concreto.`] : [1, 'Empieza por un verbo concreto.']);
        const s = t.match(SOLUCION), c = t.match(CRITERIO);
        r.push(s ? [0, `«${esc(s[1])}» es una solución. Describe qué quiere conseguir, no cómo.`] : [1, 'No menciona ninguna solución.']);
        r.push(c ? [0, `«${esc(c[1])}» es un criterio de éxito. Apúntalo aparte.`] : [1, 'No mezcla criterios de éxito.']);
      }
      lista.innerHTML = r.map(([ok, m]) => `<li class="${ok ? 'bien' : 'mal'}">${ok ? OK : MAL}<span>${m}</span></li>`).join('');
    };
    campo.addEventListener('input', pintar);
    el.querySelector('.sec').addEventListener('click', () => { campo.value = 'Encontrar pista libre cuando el grupo ya ha quedado'; pintar(); });
    pintar();
  }

  /* ---- OKRs ---- */
  {
    const krs = [
      {n: 'Jugadores que reservan cada mes', de: 1200, a: 2000, v: 1640, min: 1200, max: 2000, paso: 20, u: ''},
      {n: 'Reservas que se cancelan', de: 18, a: 10, v: 15, min: 10, max: 18, paso: .5, u: ' %'}
    ];
    const el = demo('okr');
    // El segundo resultado mejora al bajar, así que su control va al revés: avanzar siempre es ir a la derecha
    el.innerHTML = `<p class="guion">Mueve el valor actual de cada resultado clave</p>
      <div class="objetivo"><p>Que reservar pista sea lo primero que hacen los jugadores al quedar</p><output class="num"></output></div>
      ${krs.map((k, i) => `<div class="kr"><div><span>${k.n}</span><span class="num" data-v></span></div>
        <input type="range" min="0" max="100" step="${k.paso / Math.abs(k.a - k.de) * 100}" value="${(k.v - k.de) / (k.a - k.de) * 100}" data-i="${i}" aria-label="${k.n}, valor actual">
        <small class="num"><span>Desde ${fmt(k.de)}${k.u}</span><span>Meta ${fmt(k.a)}${k.u}</span></small></div>`).join('')}
      <p class="aviso">El progreso del objetivo es la media de sus resultados clave.</p>`;
    const cs = [...el.querySelectorAll('input')], vs = [...el.querySelectorAll('[data-v]')];
    const pintar = () => {
      cs.forEach((c, i) => {
        const k = krs[i], t = fmt(k.de + (k.a - k.de) * c.value / 100, 1) + k.u;
        vs[i].textContent = t;
        c.setAttribute('aria-valuetext', t);
      });
      el.querySelector('output').textContent = Math.round(cs.reduce((s, c) => s + +c.value, 0) / cs.length) + ' %';
    };
    el.addEventListener('input', pintar);
    pintar();
  }

  /* ---- Lean Inception: secuenciador ---- */
  {
    const fs = [
      {n: 'Reservar pista', c: 'green', e: 2, b: 3, ux: 3, ola: 1}, {n: 'Pago online', c: 'yellow', e: 3, b: 3, ux: 2, ola: 1},
      {n: 'Recordatorio', c: 'green', e: 1, b: 2, ux: 2, ola: 1}, {n: 'Recomendador de rivales', c: 'red', e: 3, b: 2, ux: 3, ola: 2}
    ];
    const COLOR = {green: 'alta', yellow: 'media', red: 'baja'};
    const el = demo('lean');
    el.innerHTML = '<p class="guion">Pulsa una tarjeta para cambiarla de ola hasta cumplir las reglas</p><div class="cols" style="--n:2"></div><div class="aviso" role="status"></div>';
    const suma = (a, k) => a.reduce((s, f) => s + f[k], 0);
    const reglas = ola => {
      const a = fs.filter(f => f.ola === ola), r = [];
      if (!a.length) return r;
      if (a.length > 3) r.push('más de 3 tarjetas');
      if (a.filter(f => f.c !== 'green').length >= 3) r.push('3 tarjetas amarillas o rojas');
      if (suma(a, 'e') > 5) r.push(`esfuerzo ${suma(a, 'e')}, el máximo es 5`);
      if (suma(a, 'b') < 4) r.push(`valor de negocio ${suma(a, 'b')}, el mínimo es 4`);
      if (suma(a, 'ux') < 4) r.push(`valor de UX ${suma(a, 'ux')}, el mínimo es 4`);
      return r;
    };
    const pintar = () => {
      el.querySelector('.cols').innerHTML = [1, 2].map(o => {
        const a = fs.filter(f => f.ola === o);
        return `<section class="colu"><h3>Ola ${o}<span class="num">Esfuerzo ${suma(a, 'e')}</span></h3>${a.map(f => `<button type="button" class="tarj" data-i="${fs.indexOf(f)}" aria-label="${f.n}, confianza ${COLOR[f.c]}. Mover a la ola ${3 - o}"><b>${f.n}</b>
          <small class="num"><i class="luz ${f.c}"></i><span>E ${f.e}</span><span>$ ${f.b}</span><span>♥ ${f.ux}</span></small></button>`).join('')}</section>`;
      }).join('');
      const mal = [1, 2].map(o => [o, reglas(o)]).filter(x => x[1].length), av = el.querySelector('.aviso');
      av.className = 'aviso ' + (mal.length ? 'mal' : 'bien');
      av.innerHTML = mal.length ? `<ul>${mal.map(([o, r]) => `<li>Ola ${o}: ${r.join('; ')}.</li>`).join('')}</ul>` : 'Las dos olas cumplen las reglas.';
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      const f = fs[b.dataset.i];
      f.ola = 3 - f.ola;
      pintar();
      el.querySelector(`[data-i="${b.dataset.i}"]`).focus({preventScroll: true});
    });
    pintar();
  }

  /* ---- Roadmap ---- */
  {
    const cols = ['Now', 'Next', 'Later'], nota = ['Ahora', 'Después', 'Más adelante'];
    const ts = [
      {n: 'Recordatorio antes del partido', r: 'Que nadie olvide su reserva', c: 0},
      {n: 'Pago online', r: 'Que nadie adelante el dinero', c: 1},
      {n: 'Recomendador de rivales', r: '', c: 2}
    ];
    const el = demo('roadmap');
    el.innerHTML = '<p class="guion">Mueve las tarjetas entre columnas</p><div class="cols tres" style="--n:3"></div><p class="aviso" role="status"></p>';
    const pintar = () => {
      el.querySelector('.cols').innerHTML = cols.map((c, ci) => `<section class="colu"><h3>${c}<span>${nota[ci]}</span></h3>${ts.map((t, i) => t.c !== ci ? '' : `<div class="tarj"><b>${t.n}</b><small>${t.r || 'Sin resultado escrito'}</small>
        <div class="mover">${[-1, 1].map(d => `<button type="button" data-i="${i}" data-d="${d}" aria-label="Mover ${t.n} a ${cols[ci + d] || 'otra columna'}" ${cols[ci + d] ? '' : 'disabled'}>${flecha(d)}</button>`).join('')}</div></div>`).join('')}</section>`).join('');
      const falta = ts.find(t => !t.r && t.c < 2), av = el.querySelector('.aviso');
      av.className = 'aviso' + (falta ? ' mal' : '');
      av.textContent = falta ? `${falta.n}: falta el resultado. ¿Qué tiene que cambiar gracias a esto?` : 'Cuanto más a la derecha, menos certeza.';
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-d]');
      if (!b) return;
      const {i, d} = b.dataset;
      ts[i].c += +d;
      pintar();
      const mismo = el.querySelector(`[data-i="${i}"][data-d="${d}"]`);
      (mismo.disabled ? el.querySelector(`[data-i="${i}"][data-d="${-d}"]`) : mismo).focus({preventScroll: true});
    });
    pintar();
  }
})();
