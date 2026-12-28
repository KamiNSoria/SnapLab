/*
 * Formulario de solicitud de equipos (SnapLab)
 * - Asistente por secciones con vista previa en vivo del formato en papel.
 * - Validaciones amigables en el frontend.
 * - Por ahora la solicitud se guarda en el navegador (localStorage);
 *   en la fase funcional se guardará en Supabase con estado y seguimiento.
 */
(function () {
  'use strict';

  var CLAVE_GUARDADO = 'snaplab_solicitudes';
  var TOTAL_PASOS = 7;
  var MAX_FILAS = 12;

  // Unidades disponibles por equipo (las mismas del catálogo)
  var INVENTARIO = {
    'Apple iPad': 10,
    'Tablet Samsung Galaxy Tab': 12,
    'LEGO Mindstorms Robot Inventor': 10,
    'LEGO Mindstorms EV3': 8,
    'KAT Walk C2 Plus': 1,
    'Emotiv EPOC': 1,
    'Volante con pedales': 2,
    'Laptop gaming HP Victus': 1,
    'Laptop gaming Samsung Odyssey': 1,
    'Laptop gaming AVA Direct': 1
  };

  var IMAGENES = {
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

  var form = document.getElementById('formulario');
  if (!form) { return; }

  var hoja = document.getElementById('hoja');
  var avisos = document.getElementById('avisos');
  var progreso = document.getElementById('progreso').children;
  var pasos = form.querySelectorAll('.paso');
  var btnAtras = document.getElementById('atras');
  var btnSiguiente = document.getElementById('siguiente');
  var btnCrear = document.getElementById('crear');
  var detalle = document.getElementById('detalle');
  var btnAgregar = document.getElementById('agregar');
  var exito = document.getElementById('exito');
  var pasoActual = 1;
  var solicitudCreada = false;

  var CAMPOS = ['solicitante', 'idBanner', 'correo', 'docente', 'correoDocente',
    'fechaReserva', 'horaReserva', 'fechaDevolucion', 'horaDevolucion',
    'motivo', 'lugar'];

  /* ---------- utilidades ---------- */

  function el(id) { return document.getElementById(id); }

  function formatearFecha(valor) {
    if (!valor) { return ''; }
    var p = valor.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function esCorreo(texto) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
  }

  // Acepta "3:30 pm", "3pm", "330pm", "15:30"... y devuelve "3:30 PM" (o null si no es una hora)
  function normalizarHora(texto) {
    var t = String(texto || '').toLowerCase().replace(/\./g, '').replace(/\s+/g, '');
    var m = /^(\d{1,2}):?(\d{2})?(am|pm|a|p)?$/.exec(t);
    if (!m) { return null; }
    var h = parseInt(m[1], 10);
    var min = m[2] ? parseInt(m[2], 10) : 0;
    var ap = m[3] ? (m[3][0] === 'p' ? 'PM' : 'AM') : null;
    if (min > 59) { return null; }
    if (!ap) {
      if (h > 23) { return null; }
      ap = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
    } else if (h < 1 || h > 12) {
      return null;
    }
    return h + ':' + String(min).padStart(2, '0') + ' ' + ap;
  }

  // "3:30 PM" -> "15:30"
  function a24(hora) {
    var m = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(normalizarHora(hora) || '');
    if (!m) { return hora; }
    var h = parseInt(m[1], 10) % 12 + (m[3] === 'PM' ? 12 : 0);
    return String(h).padStart(2, '0') + ':' + m[2];
  }

  function fechaHora(fecha, hora) {
    return new Date(fecha + 'T' + a24(hora));
  }

  /* ---------- filas de equipos ---------- */

  function crearFila() {
    var fila = document.createElement('div');
    fila.className = 'detalle-fila';

    var cantidad = document.createElement('input');
    cantidad.type = 'number';
    cantidad.min = '1';
    cantidad.value = '1';
    cantidad.setAttribute('aria-label', 'Cantidad');

    var equipo = crearSelectorEquipo();

    var quitar = document.createElement('button');
    quitar.type = 'button';
    quitar.className = 'btn btn-borde btn-pequeno';
    quitar.textContent = 'Quitar';
    quitar.addEventListener('click', function () {
      fila.remove();
      actualizarBotonesFilas();
      pintarVista();
    });

    fila.appendChild(cantidad);
    fila.appendChild(equipo);
    fila.appendChild(quitar);
    detalle.appendChild(fila);
    actualizarBotonesFilas();
  }

  function crearSelectorEquipo() {
    var caja = document.createElement('div');
    caja.className = 'selector-equipo';

    var valor = document.createElement('input');
    valor.type = 'hidden';
    valor.className = 'equipo-valor';

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'selector-boton';
    boton.setAttribute('aria-haspopup', 'listbox');
    boton.setAttribute('aria-label', 'Dispositivo');

    var lista = document.createElement('ul');
    lista.className = 'selector-lista';
    lista.setAttribute('role', 'listbox');
    lista.hidden = true;

    function pintarBoton(nombre) {
      boton.textContent = '';
      if (!nombre) {
        var vacio = document.createElement('span');
        vacio.className = 'selector-vacio';
        vacio.textContent = 'Selecciona un equipo';
        boton.appendChild(vacio);
      } else {
        boton.appendChild(miniatura(nombre));
        var t = document.createElement('span');
        t.textContent = nombre;
        boton.appendChild(t);
      }
      var flecha = document.createElement('span');
      flecha.className = 'selector-flecha';
      flecha.setAttribute('aria-hidden', 'true');
      flecha.textContent = '▾';
      boton.appendChild(flecha);
    }

    function cerrar() { lista.hidden = true; boton.setAttribute('aria-expanded', 'false'); }

    Object.keys(INVENTARIO).forEach(function (nombre) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.tabIndex = 0;
      li.appendChild(miniatura(nombre));
      var info = document.createElement('span');
      info.className = 'selector-info';
      var n = document.createElement('strong');
      n.textContent = nombre;
      var u = document.createElement('small');
      var cant = INVENTARIO[nombre];
      u.textContent = cant + (cant === 1 ? ' unidad' : ' unidades');
      info.appendChild(n);
      info.appendChild(u);
      li.appendChild(info);
      function elegir() {
        valor.value = nombre;
        pintarBoton(nombre);
        cerrar();
        boton.classList.remove('invalido');
        pintarVista();
        boton.focus();
      }
      li.addEventListener('click', elegir);
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(); }
        if (e.key === 'Escape') { cerrar(); boton.focus(); }
      });
      lista.appendChild(li);
    });

    boton.addEventListener('click', function () {
      var abrir = lista.hidden;
      document.querySelectorAll('.selector-lista').forEach(function (l) { l.hidden = true; });
      lista.hidden = !abrir;
      boton.setAttribute('aria-expanded', String(abrir));
    });
    document.addEventListener('click', function (e) { if (!caja.contains(e.target)) { cerrar(); } });

    pintarBoton('');
    caja.seleccionar = function (nombre) {
      if (!INVENTARIO[nombre]) { return; }
      valor.value = nombre;
      pintarBoton(nombre);
    };
    caja.appendChild(valor);
    caja.appendChild(boton);
    caja.appendChild(lista);
    return caja;
  }

  function miniatura(nombre) {
    var img = document.createElement('img');
    img.className = 'selector-img';
    img.src = IMAGENES[nombre];
    img.alt = '';
    return img;
  }

  function actualizarBotonesFilas() {
    var filas = detalle.querySelectorAll('.detalle-fila');
    filas.forEach(function (f) {
      f.querySelector('.btn').disabled = filas.length === 1;
    });
    btnAgregar.disabled = filas.length >= MAX_FILAS;
  }

  function leerEquipos() {
    var lista = [];
    detalle.querySelectorAll('.detalle-fila').forEach(function (f) {
      lista.push({
        cantidad: parseInt(f.querySelector('input[type=number]').value, 10),
        dispositivo: f.querySelector('.equipo-valor').value,
        fila: f
      });
    });
    return lista;
  }

  /* ---------- datos y vista previa ---------- */

  function leerDatos() {
    var d = {};
    CAMPOS.forEach(function (c) { d[c] = el(c).value.trim(); });
    d.acepto = el('acepto').checked;
    d.equipos = leerEquipos().filter(function (e) { return e.dispositivo; })
      .map(function (e) { return { cantidad: e.cantidad || 1, dispositivo: e.dispositivo }; });
    return d;
  }

  function pintarVista() {
    var d = leerDatos();
    el('v-solicitante').textContent = d.solicitante;
    el('v-idBanner').textContent = d.idBanner;
    el('v-correo').textContent = d.correo;
    el('v-docente').textContent = d.docente;
    el('v-correoDocente').textContent = d.correoDocente;
    el('v-fechaReserva').textContent = formatearFecha(d.fechaReserva);
    el('v-horaReserva').textContent = normalizarHora(d.horaReserva) || d.horaReserva;
    el('v-fechaDevolucion').textContent = formatearFecha(d.fechaDevolucion);
    el('v-horaDevolucion').textContent = normalizarHora(d.horaDevolucion) || d.horaDevolucion;
    el('v-motivo').textContent = d.motivo;
    el('v-lugar').textContent = d.lugar;

    for (var i = 0; i < MAX_FILAS; i++) {
      var cant = hoja.querySelector('[data-fila="' + i + '"][data-campo="cantidad"]');
      var disp = hoja.querySelector('[data-fila="' + i + '"][data-campo="dispositivo"]');
      var e = d.equipos[i];
      cant.textContent = e ? e.cantidad : '';
      disp.textContent = e ? e.dispositivo : '';
    }
  }

  /* ---------- validaciones ---------- */

  function validar(paso) {
    var errores = []; // { campo, mensaje }
    var d = leerDatos();

    function falta(id, mensaje) { errores.push({ campo: el(id), mensaje: mensaje }); }

    if (paso === 1) {
      if (d.solicitante.length < 3) { falta('solicitante', 'Escribe tu nombre completo.'); }
      if (!d.idBanner) { falta('idBanner', 'Escribe tu ID Banner.'); }
      if (!esCorreo(d.correo)) { falta('correo', 'Escribe un correo válido, por ejemplo ana@ejemplo.com.'); }
    }

    if (paso === 2) {
      if (d.docente.length < 3) { falta('docente', 'Escribe el nombre del docente a cargo.'); }
      if (!esCorreo(d.correoDocente)) { falta('correoDocente', 'Escribe un correo válido para el docente.'); }
    }

    if (paso === 3) {
      if (!d.fechaReserva) { falta('fechaReserva', 'Elige la fecha de reserva.'); }
      if (!d.horaReserva) { falta('horaReserva', 'Elige la hora de reserva.'); }
      else if (!normalizarHora(d.horaReserva)) { falta('horaReserva', 'Escribe la hora de reserva así: 3:30 PM.'); }
      if (!d.fechaDevolucion) { falta('fechaDevolucion', 'Elige la fecha de devolución.'); }
      if (!d.horaDevolucion) { falta('horaDevolucion', 'Elige la hora de devolución.'); }
      else if (!normalizarHora(d.horaDevolucion)) { falta('horaDevolucion', 'Escribe la hora de devolución así: 3:30 PM.'); }
      if (!errores.length) {
        var reserva = fechaHora(d.fechaReserva, d.horaReserva);
        var devolucion = fechaHora(d.fechaDevolucion, d.horaDevolucion);
        if (reserva <= new Date()) {
          falta('fechaReserva', 'La reserva debe ser en una fecha y hora que aún no pasaron.');
        } else if (devolucion <= reserva) {
          falta('fechaDevolucion', 'La devolución debe ser después de la reserva. Revisa las fechas y horas.');
        }
      }
    }

    if (paso === 4) {
      if (d.motivo.length < 5) { falta('motivo', 'Cuéntanos brevemente el motivo de la solicitud.'); }
      if (!d.lugar) { falta('lugar', 'Indica dónde vas a usar los equipos.'); }
    }

    if (paso === 5) {
      var filas = leerEquipos();
      var totales = {};
      var hayEquipo = false;
      filas.forEach(function (f) {
        var campo = f.fila.querySelector('.selector-boton');
        if (!f.dispositivo) { return; }
        hayEquipo = true;
        if (!(f.cantidad >= 1)) {
          errores.push({ campo: f.fila.querySelector('input[type=number]'), mensaje: 'La cantidad debe ser 1 o más.' });
          return;
        }
        totales[f.dispositivo] = (totales[f.dispositivo] || 0) + f.cantidad;
        if (totales[f.dispositivo] > INVENTARIO[f.dispositivo]) {
          var u = INVENTARIO[f.dispositivo];
          errores.push({ campo: campo, mensaje: 'Solo hay ' + u + (u === 1 ? ' unidad' : ' unidades') + ' de ' + f.dispositivo + '.' });
        }
      });
      if (!hayEquipo) {
        errores.push({ campo: filas[0].fila.querySelector('.selector-boton'), mensaje: 'Elige al menos un equipo para tu solicitud.' });
      }
    }

    if (paso === 6) {
      if (!d.acepto) { errores.push({ campo: el('acepto'), mensaje: 'Debes aceptar el compromiso para continuar.' }); }
    }

    return errores;
  }

  function limpiarErrores() {
    avisos.hidden = true;
    avisos.textContent = '';
    form.querySelectorAll('.invalido').forEach(function (n) { n.classList.remove('invalido'); });
  }

  function mostrarErrores(errores) {
    limpiarErrores();
    var titulo = document.createElement('strong');
    titulo.textContent = 'Revisa esto antes de continuar:';
    var lista = document.createElement('ul');
    errores.forEach(function (e) {
      var li = document.createElement('li');
      li.textContent = e.mensaje;
      lista.appendChild(li);
      e.campo.classList.add('invalido');
    });
    avisos.appendChild(titulo);
    avisos.appendChild(lista);
    avisos.hidden = false;
    errores[0].campo.focus();
  }

  /* ---------- navegación entre secciones ---------- */

  function mostrarPaso(n) {
    pasoActual = n;
    pasos.forEach(function (p) { p.hidden = Number(p.dataset.paso) !== n; });
    for (var i = 0; i < progreso.length; i++) {
      progreso[i].classList.toggle('activo', i + 1 === n);
      progreso[i].classList.toggle('hecho', i + 1 < n);
    }
    hoja.dataset.paso = String(n);
    btnAtras.hidden = n === 1;
    btnSiguiente.hidden = n === TOTAL_PASOS;
    btnCrear.hidden = n !== TOTAL_PASOS;
    limpiarErrores();
  }

  function siguiente() {
    var errores = validar(pasoActual);
    if (errores.length) { mostrarErrores(errores); return; }
    mostrarPaso(pasoActual + 1);
  }

  /* ---------- guardado ---------- */

  function leerGuardadas() {
    try { return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || []; }
    catch (e) { return []; }
  }

  function guardar(solicitud) {
    var lista = leerGuardadas();
    lista.push(solicitud);
    try { localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(lista)); return true; }
    catch (e) { return false; }
  }

  function crear() {
    for (var p = 1; p <= 6; p++) {
      var errores = validar(p);
      if (errores.length) {
        mostrarPaso(p);
        mostrarErrores(errores);
        return;
      }
    }
    var lista = leerGuardadas();
    var numero = 'SL-' + String(lista.length + 1).padStart(4, '0');
    var solicitud = leerDatos();
    solicitud.numero = numero;
    solicitud.estado = 'pendiente';
    solicitud.creadaEn = new Date().toISOString();

    if (!guardar(solicitud)) {
      mostrarErrores([{ campo: btnCrear, mensaje: 'No pudimos guardar tu solicitud en este navegador. Inténtalo de nuevo.' }]);
      return;
    }

    solicitudCreada = true;
    el('v-numero').textContent = numero;
    el('exito-numero').textContent = numero;
    form.hidden = true;
    document.getElementById('progreso').hidden = true;
    exito.hidden = false;
    hoja.dataset.paso = '0';
    exito.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function nuevaSolicitud() {
    form.reset();
    detalle.textContent = '';
    crearFila();
    solicitudCreada = false;
    el('v-numero').textContent = '';
    form.hidden = false;
    document.getElementById('progreso').hidden = false;
    exito.hidden = true;
    mostrarPaso(1);
    pintarVista();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- eventos ---------- */

  form.addEventListener('input', function (e) {
    e.target.classList.remove('invalido');
    pintarVista();
  });
  form.addEventListener('change', pintarVista);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (pasoActual === TOTAL_PASOS) { crear(); } else { siguiente(); }
  });
  btnSiguiente.addEventListener('click', siguiente);
  btnAtras.addEventListener('click', function () { mostrarPaso(pasoActual - 1); });
  btnAgregar.addEventListener('click', function () {
    crearFila();
    pintarVista();
  });
  el('imprimir').addEventListener('click', function () { window.print(); });
  el('nueva').addEventListener('click', nuevaSolicitud);

  // Fechas: no permitir elegir días pasados
  var hoy = new Date();
  var iso = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  el('fechaReserva').min = iso;
  el('fechaDevolucion').min = iso;

  /* ---------- selector de hora en modo reloj ---------- */

  function activarReloj(input) {
    var caja = input.parentNode;
    var pop = document.createElement('div');
    pop.className = 'reloj';
    pop.hidden = true;
    pop.innerHTML =
      '<div class="reloj-cabecera">' +
        '<button type="button" class="reloj-h" data-modo="h"></button><span>:</span>' +
        '<button type="button" class="reloj-m" data-modo="m"></button>' +
        '<div class="reloj-ampm"><button type="button" data-ap="AM">AM</button><button type="button" data-ap="PM">PM</button></div>' +
      '</div>' +
      '<div class="reloj-cara"><span class="reloj-aguja"></span></div>' +
      '<div class="reloj-pie"><button type="button" class="btn btn-borde btn-pequeno" data-cerrar>Cancelar</button>' +
      '<button type="button" class="btn btn-oscuro btn-pequeno" data-ok>Aceptar</button></div>';
    caja.appendChild(pop);

    var cara = pop.querySelector('.reloj-cara');
    var aguja = pop.querySelector('.reloj-aguja');
    var bh = pop.querySelector('.reloj-h');
    var bm = pop.querySelector('.reloj-m');
    var hora = 12, min = 0, ap = 'AM', modo = 'h', previo = '';

    // Cada clic en el reloj se refleja de inmediato en la casilla (formato hora) y en el formato
    function escribir() {
      var h24 = hora % 12 + (ap === 'PM' ? 12 : 0);
      input.value = String(h24).padStart(2, '0') + ':' + String(min).padStart(2, '0');
      input.classList.remove('invalido');
      pintarVista();
    }

    function leerDeCasilla() {
      var n = normalizarHora(input.value);
      var m = n && /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(n);
      if (m) { hora = parseInt(m[1], 10); min = parseInt(m[2], 10); ap = m[3]; }
      return !!m;
    }

    function dibujar() {
      bh.textContent = String(hora).padStart(2, '0');
      bm.textContent = String(min).padStart(2, '0');
      bh.classList.toggle('activo', modo === 'h');
      bm.classList.toggle('activo', modo === 'm');
      pop.querySelectorAll('[data-ap]').forEach(function (b) { b.classList.toggle('activo', b.dataset.ap === ap); });
      cara.querySelectorAll('.reloj-num').forEach(function (n) { n.remove(); });
      var valores = [];
      for (var i = 1; i <= 12; i++) { valores.push(modo === 'h' ? i : (i % 12) * 5); }
      var sel = modo === 'h' ? hora : min;
      valores.forEach(function (v, i) {
        var ang = (i + 1) * 30 * Math.PI / 180;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'reloj-num' + (v === sel ? ' activo' : '');
        b.textContent = modo === 'h' ? v : String(v).padStart(2, '0');
        b.style.left = (50 + 38 * Math.sin(ang)) + '%';
        b.style.top = (50 - 38 * Math.cos(ang)) + '%';
        b.addEventListener('click', function () {
          if (modo === 'h') { hora = v; modo = 'm'; } else { min = v; }
          escribir();
          dibujar();
        });
        cara.appendChild(b);
      });
      var grados = (modo === 'h' ? (hora % 12) * 30 : (min / 5) * 30);
      aguja.style.transform = 'translateX(-50%) rotate(' + grados + 'deg)';
    }

    function abrir() {
      document.querySelectorAll('.reloj').forEach(function (r) { r.hidden = true; });
      previo = input.value;
      leerDeCasilla();
      modo = 'h';
      dibujar();
      pop.hidden = false;
    }
    function cerrar() { pop.hidden = true; }

    // La casilla es un campo de hora real: se escribe con el teclado numérico y pone los ":" solo.
    // El botón del reloj abre el selector visual.
    var abrirBtn = document.createElement('button');
    abrirBtn.type = 'button';
    abrirBtn.className = 'reloj-abrir';
    abrirBtn.setAttribute('aria-label', 'Abrir reloj');
    abrirBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    caja.appendChild(abrirBtn);
    abrirBtn.addEventListener('click', function () { if (pop.hidden) { abrir(); } else { cerrar(); } });
    input.addEventListener('input', function () {
      if (!pop.hidden && leerDeCasilla()) { dibujar(); }
    });
    // Los clics dentro del reloj no deben cerrarlo (los botones se redibujan)
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    bh.addEventListener('click', function () { modo = 'h'; dibujar(); });
    bm.addEventListener('click', function () { modo = 'm'; dibujar(); });
    pop.querySelectorAll('[data-ap]').forEach(function (b) {
      b.addEventListener('click', function () { ap = b.dataset.ap; escribir(); dibujar(); });
    });
    pop.querySelector('[data-cerrar]').addEventListener('click', function () {
      input.value = previo;
      pintarVista();
      cerrar();
    });
    pop.querySelector('[data-ok]').addEventListener('click', function () {
      if (!input.value) { escribir(); }
      cerrar();
    });
    document.addEventListener('click', function (e) {
      if (!pop.hidden && !caja.contains(e.target)) { cerrar(); }
    });
    pop.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cerrar(); input.focus(); } });
  }
  activarReloj(el('horaReserva'));
  activarReloj(el('horaDevolucion'));

  crearFila();
  // Si vienes del catálogo (solicitar.html?equipo=...), el equipo ya queda elegido
  var elegido = new URLSearchParams(window.location.search).get('equipo');
  if (elegido) { detalle.querySelector('.selector-equipo').seleccionar(elegido); }
  mostrarPaso(1);
  pintarVista();
})();
