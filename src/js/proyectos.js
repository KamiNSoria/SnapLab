/*
 * Ficha del proyecto elegido en proyectos.html (SnapLab)
 * Muestra el detalle y enlaza con la ficha de cada equipo usado.
 */
(function () {
  'use strict';

  // Se guarda antes de que el carrusel cambie la dirección
  var idInicial = new URLSearchParams(window.location.search).get('id');
  var caja = document.getElementById('detalle-proyecto');
  if (!caja || !window.PROYECTOS) { return; }

  var IMAGEN_EQUIPO = {
    'Apple iPad': 'img/ipad.png',
    'Tablet Samsung Galaxy Tab': 'img/recorte-tablet.png',
    'LEGO Mindstorms Robot Inventor': 'img/robot-inventor.png',
    'LEGO Mindstorms EV3': 'img/recorte-robot.png',
    'KAT Walk C2 Plus': 'img/kat-walk.png',
    'Emotiv EPOC': 'img/emotiv-epoc.png',
    'Volante con pedales': 'img/volante-pedales.png',
    'Laptop gaming HP Victus': 'img/laptop-gaming-1.png',
    'Laptop gaming Samsung Odyssey': 'img/laptop-gaming-2.png',
    'Laptop gaming AVA Direct': 'img/laptop-gaming-3.png'
  };

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) { n.className = clase; }
    if (texto) { n.textContent = texto; }
    return n;
  }

  function mostrar(p) {
    caja.textContent = '';

    var fig = el('div', 'dp-imagen');
    var img = el('img');
    img.src = p.imagen;
    img.alt = p.nombre;
    fig.appendChild(img);

    var info = el('div', 'dp-info');
    info.appendChild(el('span', 'dp-categoria', p.categoria));
    info.appendChild(el('h2', '', p.nombre));

    var meta = el('div', 'dp-meta');
    [['Grupo', p.grupo], ['Año', String(p.anio)]].forEach(function (par) {
      var s = el('span', '', par[0] + ': ');
      s.appendChild(el('strong', '', par[1]));
      meta.appendChild(s);
    });
    info.appendChild(meta);
    info.appendChild(el('p', 'dp-desc', p.descripcion));
    info.appendChild(el('p', 'dp-resultado', p.resultado));

    info.appendChild(el('h3', '', 'Equipos utilizados'));
    var lista = el('div', 'dp-equipos');
    p.equipos.forEach(function (nombre) {
      var a = el('a', 'dp-equipo');
      a.href = 'catalogo.html?ver=' + encodeURIComponent(nombre);
      var im = el('img');
      im.src = IMAGEN_EQUIPO[nombre];
      im.alt = '';
      a.appendChild(im);
      a.appendChild(el('span', '', nombre));
      lista.appendChild(a);
    });
    info.appendChild(lista);

    var botones = el('div', 'dp-botones');
    var sol = el('a', 'btn btn-oscuro', 'Solicitar estos equipos →');
    sol.href = 'solicitar.html?equipo=' + encodeURIComponent(p.equipos[0]);
    var cat = el('a', 'btn btn-borde', 'Ver el catálogo');
    cat.href = 'catalogo.html';
    botones.appendChild(sol);
    botones.appendChild(cat);
    info.appendChild(botones);

    caja.appendChild(fig);
    caja.appendChild(info);
    caja.style.animation = 'none';
    void caja.offsetWidth;
    caja.style.animation = '';
  }

  function elegir(p, bajar) {
    mostrar(p);
    history.replaceState(null, '', 'proyectos.html?id=' + p.id);
    var c = document.querySelector('.carrusel');
    if (c && c.irAId) { c.irAId(p.id); }
    if (bajar) { caja.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  // Al centrar un proyecto en el carrusel se actualiza la ficha y la URL
  document.addEventListener('proyecto-centrado', function (e) {
    mostrar(e.detail);
    history.replaceState(null, '', 'proyectos.html?id=' + e.detail.id);
  });
  // Al tocar la tarjeta central se baja a la ficha
  document.addEventListener('proyecto-elegido', function () {
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- Todos los proyectos: filtro por categoría y año ---------- */
  var grid = document.getElementById('pgrid');
  var vacio = document.getElementById('pgrid-vacio');
  var conteo = document.getElementById('todos-conteo');
  var filtro = { categoria: '', anio: '' };

  function unicos(campo) {
    return window.PROYECTOS.map(function (p) { return p[campo]; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; });
  }

  function chips(idCont, campo, valores) {
    var c = document.getElementById(idCont);
    ['Todos'].concat(valores).forEach(function (v, i) {
      var b = el('button', 'chip' + (i === 0 ? ' activo' : ''), String(v));
      b.type = 'button';
      b.addEventListener('click', function () {
        filtro[campo] = i === 0 ? '' : v;
        c.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('activo', x === b); });
        pintarLista();
      });
      c.appendChild(b);
    });
  }

  function pintarLista() {
    grid.textContent = '';
    var lista = window.PROYECTOS.filter(function (p) {
      return (!filtro.categoria || p.categoria === filtro.categoria) &&
             (!filtro.anio || p.anio === filtro.anio);
    }).sort(function (a, b) { return b.anio - a.anio; });

    lista.forEach(function (p) {
      var a = el('a', 'pitem');
      a.href = 'proyectos.html?id=' + p.id;
      var fig = el('div', 'pitem-imagen');
      var im = el('img');
      im.src = p.imagen; im.alt = ''; im.loading = 'lazy';
      fig.appendChild(im);
      fig.appendChild(el('span', 'proyecto-tag', p.categoria));
      var cu = el('div', 'pitem-cuerpo');
      cu.appendChild(el('h3', '', p.nombre));
      cu.appendChild(el('p', '', p.resumen));
      cu.appendChild(el('small', '', p.grupo + ' · ' + p.anio));
      a.appendChild(fig);
      a.appendChild(cu);
      a.addEventListener('click', function (e) { e.preventDefault(); elegir(p, true); });
      grid.appendChild(a);
    });
    vacio.hidden = lista.length !== 0;
    conteo.textContent = lista.length + (lista.length === 1 ? ' proyecto' : ' proyectos');
  }

  chips('chips-categoria', 'categoria', unicos('categoria'));
  chips('chips-anio', 'anio', unicos('anio').sort(function (a, b) { return b - a; }));
  pintarLista();

  // Si llegas con ?id=... (desde la portada o desde la ficha de un equipo),
  // se abre ese proyecto y la página baja directo a su ficha
  document.addEventListener('DOMContentLoaded', function () {
    var p = window.PROYECTOS.filter(function (x) { return x.id === idInicial; })[0];
    if (!p) { return; }
    elegir(p, false);
    window.addEventListener('load', function () {
      caja.scrollIntoView({ block: 'start' });
    });
  });
})();
