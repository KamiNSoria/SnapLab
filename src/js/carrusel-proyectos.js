/*
 * Carrusel 3D de concursos y proyectos (SnapLab)
 * Uso: <div class="carrusel" data-destino="pagina|detalle"></div>
 *  - pagina:  al tocar la tarjeta central se abre proyectos.html?id=...
 *  - detalle: se queda en la página y avisa con el evento "proyecto-elegido".
 */
(function () {
  'use strict';

  var cont = document.querySelector('.carrusel');
  if (!cont || !window.PROYECTOS) { return; }

  var datos = window.proyectosRecientes(Number(cont.dataset.max) || 5);
  var modo = cont.dataset.destino || 'pagina';
  var actual = 0;

  var escena = document.createElement('div');
  escena.className = 'carrusel-escena';
  var pista = document.createElement('div');
  pista.className = 'carrusel-pista';
  escena.appendChild(pista);

  var tarjetas = datos.map(function (p, i) {
    var a = document.createElement('a');
    a.className = 'pcard';
    a.href = 'proyectos.html?id=' + p.id;
    a.setAttribute('aria-label', p.nombre);

    var fig = document.createElement('div');
    fig.className = 'pcard-imagen';
    var img = document.createElement('img');
    img.src = p.imagen;
    img.alt = '';
    img.loading = 'lazy';
    img.draggable = false;
    fig.appendChild(img);
    var tag = document.createElement('span');
    tag.className = 'proyecto-tag';
    tag.textContent = p.categoria;
    fig.appendChild(tag);

    var cuerpo = document.createElement('div');
    cuerpo.className = 'pcard-cuerpo';
    var h = document.createElement('h3');
    h.textContent = p.nombre;
    var r = document.createElement('p');
    r.textContent = p.resumen;
    var g = document.createElement('small');
    g.textContent = p.grupo + ' · ' + p.anio;
    var ver = document.createElement('span');
    ver.className = 'pcard-ver';
    ver.textContent = 'Ver proyecto →';
    cuerpo.appendChild(h);
    cuerpo.appendChild(r);
    cuerpo.appendChild(g);
    cuerpo.appendChild(ver);

    a.appendChild(fig);
    a.appendChild(cuerpo);
    pista.appendChild(a);

    a.addEventListener('click', function (e) {
      if (arrastro) { e.preventDefault(); return; }
      if (i !== actual) { e.preventDefault(); ir(i); return; }
      if (modo === 'detalle') { e.preventDefault(); document.dispatchEvent(new CustomEvent('proyecto-elegido', { detail: datos[i] })); }
    });
    return a;
  });

  var prev = document.createElement('button');
  prev.type = 'button'; prev.className = 'carrusel-flecha carrusel-prev';
  prev.setAttribute('aria-label', 'Proyecto anterior'); prev.textContent = '‹';
  var next = document.createElement('button');
  next.type = 'button'; next.className = 'carrusel-flecha carrusel-next';
  next.setAttribute('aria-label', 'Proyecto siguiente'); next.textContent = '›';

  var puntos = document.createElement('div');
  puntos.className = 'carrusel-puntos';
  var botonesPunto = datos.map(function (p, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Ir a ' + p.nombre);
    b.addEventListener('click', function () { ir(i); });
    puntos.appendChild(b);
    return b;
  });

  cont.appendChild(escena);
  cont.appendChild(prev);
  cont.appendChild(next);
  cont.appendChild(puntos);

  function ir(i, silencioso) {
    actual = (i + datos.length) % datos.length;
    tarjetas.forEach(function (t, k) {
      var d = k - actual;
      // camino más corto en círculo
      if (d > datos.length / 2) { d -= datos.length; }
      if (d < -datos.length / 2) { d += datos.length; }
      var abs = Math.abs(d);
      t.style.setProperty('--d', d);
      t.style.zIndex = String(100 - abs);
      t.style.opacity = abs > 2 ? '0' : String(1 - abs * 0.22);
      t.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      t.classList.toggle('activa', d === 0);
      t.tabIndex = d === 0 ? 0 : -1;
    });
    botonesPunto.forEach(function (b, k) { b.classList.toggle('activo', k === actual); });
    if (!silencioso) {
      document.dispatchEvent(new CustomEvent('proyecto-centrado', { detail: datos[actual] }));
    }
  }

  prev.addEventListener('click', function () { ir(actual - 1); });
  next.addEventListener('click', function () { ir(actual + 1); });
  cont.tabIndex = 0;
  cont.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { ir(actual - 1); }
    if (e.key === 'ArrowRight') { ir(actual + 1); }
  });

  // Arrastrar con el mouse o el dedo
  var arrastro = false, x0 = null;
  escena.addEventListener('pointerdown', function (e) { x0 = e.clientX; arrastro = false; });
  escena.addEventListener('pointermove', function (e) {
    if (x0 === null) { return; }
    var dx = e.clientX - x0;
    if (Math.abs(dx) > 60) { arrastro = true; ir(actual + (dx < 0 ? 1 : -1)); x0 = e.clientX; }
  });
  function soltar() { x0 = null; setTimeout(function () { arrastro = false; }, 0); }
  escena.addEventListener('pointerup', soltar);
  escena.addEventListener('pointerleave', soltar);

  // Proyecto inicial (proyectos.html?id=...)
  var id = new URLSearchParams(window.location.search).get('id');
  var inicio = Math.max(0, datos.findIndex(function (p) { return p.id === id; }));
  ir(inicio, true);
  cont.irA = function (i) { ir(i); };
  cont.irAId = function (pid) {
    var k = datos.findIndex(function (p) { return p.id === pid; });
    if (k !== -1) { ir(k, true); }
  };
  document.dispatchEvent(new CustomEvent('proyecto-centrado', { detail: datos[inicio] }));
})();
