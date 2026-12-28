/*
 * Catálogo de equipos (SnapLab)
 * Filtra y ordena las fichas en el navegador. Por ahora lee los datos fijos
 * del HTML (data-*); en la fase funcional vendrán de Supabase.
 */
(function () {
  'use strict';

  var cont = document.getElementById('equipos');
  if (!cont) { return; }

  var fichas = Array.prototype.slice.call(cont.querySelectorAll('.equipo'));
  var buscar = document.getElementById('buscar');
  var orden = document.getElementById('orden');
  var conteo = document.getElementById('conteo');
  var resumen = document.getElementById('resumen');
  var vacio = document.getElementById('sin-resultados');
  var panel = document.getElementById('filtros-panel');
  var btnFiltros = document.getElementById('abrir-filtros');
  var MAX_STOCK = Math.max.apply(null, fichas.map(function (f) { return Number(f.dataset.unidades); }));

  var ESTADOS = {
    disponible: { nombre: 'Disponible', clase: 'insignia-disponible' },
    pocas: { nombre: 'Pocas unidades', clase: 'insignia-pocas' },
    sin: { nombre: 'Sin unidades', clase: 'insignia-sin' }
  };

  function estadoDe(u) { return u === 0 ? 'sin' : (u <= 2 ? 'pocas' : 'disponible'); }
  function textoUnidades(u) { return u + (u === 1 ? ' unidad' : ' unidades'); }

  // Estado de cada ficha: insignia, barra de stock y botón
  fichas.forEach(function (f) {
    var u = Number(f.dataset.unidades);
    var e = estadoDe(u);
    f.dataset.estado = e;
    var ins = f.querySelector('.insignia');
    ins.className = 'insignia ' + ESTADOS[e].clase;
    ins.textContent = u === 0 ? ESTADOS[e].nombre : ESTADOS[e].nombre + ' · ' + textoUnidades(u);
    f.querySelector('.stock span').style.width = Math.max(6, Math.round(u / MAX_STOCK * 100)) + '%';
    if (u === 0) { f.querySelector('.btn').classList.add('deshabilitado'); }
  });

  // Conteos junto a cada opción
  function contar(campo, valor) {
    return fichas.filter(function (f) {
      return campo === 'disp' ? ESTADOS[f.dataset.estado].nombre === valor : f.dataset[campo] === valor;
    }).length;
  }
  document.querySelectorAll('[data-conteo]').forEach(function (s) {
    var p = s.dataset.conteo.split(':');
    s.textContent = contar(p[0], p[1]);
  });

  function marcados(nombre) {
    return Array.prototype.map.call(
      document.querySelectorAll('input[name="' + nombre + '"]:checked'),
      function (i) { return i.value; });
  }

  function normalizar(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function aplicar() {
    var q = normalizar(buscar.value.trim());
    var tipos = marcados('tipo');
    var disps = marcados('disp');
    var usos = marcados('uso');

    var visibles = fichas.filter(function (f) {
      var d = f.dataset;
      if (q && normalizar(d.nombre + ' ' + d.tipo + ' ' + d.uso + ' ' + f.textContent).indexOf(q) === -1) { return false; }
      if (tipos.length && tipos.indexOf(d.tipo) === -1) { return false; }
      if (disps.length && disps.indexOf(ESTADOS[d.estado].nombre) === -1) { return false; }
      if (usos.length && usos.indexOf(d.uso) === -1) { return false; }
      return true;
    });

    visibles.sort(function (a, b) {
      if (orden.value === 'mas') { return b.dataset.unidades - a.dataset.unidades; }
      if (orden.value === 'menos') { return a.dataset.unidades - b.dataset.unidades; }
      return a.dataset.nombre.localeCompare(b.dataset.nombre, 'es');
    });

    fichas.forEach(function (f) { f.hidden = visibles.indexOf(f) === -1; });
    visibles.forEach(function (f) { cont.appendChild(f); });

    var unidades = visibles.reduce(function (t, f) { return t + Number(f.dataset.unidades); }, 0);
    conteo.innerHTML = '<strong>' + visibles.length + '</strong> ' + (visibles.length === 1 ? 'tipo de equipo' : 'tipos de equipo') + ' · ' + textoUnidades(unidades);
    resumen.textContent = fichas.length + ' tipos de equipo · ' + fichas.reduce(function (t, f) { return t + Number(f.dataset.unidades); }, 0) + ' unidades';
    vacio.hidden = visibles.length !== 0;
  }

  function limpiar() {
    buscar.value = '';
    document.querySelectorAll('.filtros-panel input[type="checkbox"]').forEach(function (i) { i.checked = false; });
    orden.value = 'nombre';
    aplicar();
  }

  buscar.addEventListener('input', aplicar);
  orden.addEventListener('change', aplicar);
  panel.addEventListener('change', aplicar);
  document.getElementById('limpiar').addEventListener('click', limpiar);
  document.getElementById('limpiar-2').addEventListener('click', limpiar);
  btnFiltros.addEventListener('click', function () {
    var abierto = panel.classList.toggle('abierto');
    btnFiltros.setAttribute('aria-expanded', String(abierto));
  });

  aplicar();
})();
