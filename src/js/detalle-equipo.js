/*
 * Ficha de detalle de cada equipo (SnapLab)
 * Se abre al tocar una tarjeta del catálogo. Los textos son ilustrativos
 * (datos ficticios); en la fase funcional vendrán de la base de datos.
 */
(function () {
  'use strict';

  var DETALLES = {
    'Apple iPad': {
      descripcion: 'Tablet para probar interfaces y aplicaciones móviles, tomar apuntes de diseño y presentar prototipos en clase.',
      specs: ['Pantalla táctil', 'Sistema iPadOS', 'Cámaras y sensores de movimiento', 'Se entrega con cargador'],
      manual: ['Revisa que la batería esté cargada al recibirlo.', 'No inicies sesión con cuentas personales.', 'Cierra sesión y borra tus archivos antes de devolverlo.', 'Devuélvelo con la pantalla limpia y el cargador.'],
      proyectos: [{ nombre: 'App de Campus Universitario', tipo: 'Proyecto de grado' }]
    },
    'Tablet Samsung Galaxy Tab': {
      descripcion: 'Tablet Android para desarrollo y pruebas de aplicaciones en un dispositivo real.',
      specs: ['Pantalla táctil', 'Sistema Android', 'Conexión Wi-Fi', 'Se entrega con cargador'],
      manual: ['Verifica la carga y el estado de la pantalla al recibirla.', 'Instala solo las aplicaciones de tu proyecto.', 'Desinstala tus aplicaciones y cierra sesión al terminar.', 'Devuélvela con el cargador y sin protectores dañados.'],
      proyectos: [{ nombre: 'App de Campus Universitario', tipo: 'Proyecto de grado' }]
    },
    'LEGO Mindstorms Robot Inventor': {
      descripcion: 'Kit de robótica con hub programable, motores y sensores para construir y programar robots por bloques.',
      specs: ['Hub programable con Bluetooth', 'Motores y sensores de color y distancia', 'Piezas para construir varios robots', 'Caja organizadora'],
      manual: ['Cuenta las piezas contra la lista de la caja al recibirlo.', 'Carga el hub antes de usarlo.', 'Desarma el robot al terminar y ordena las piezas por compartimento.', 'Reporta cualquier pieza perdida o sensor dañado.'],
      proyectos: [{ nombre: 'Brazo clasificador de piezas', tipo: 'Equipo de robótica' }]
    },
    'LEGO Mindstorms EV3': {
      descripcion: 'Kit de robótica con ladrillo EV3, motores y sensores, ideal para competencias de robots y prácticas de programación.',
      specs: ['Ladrillo programable EV3', 'Motores grandes y medianos', 'Sensores de tacto, color, ultrasonido y giroscopio', 'Contenido del kit puede variar'],
      manual: ['Revisa que estén todos los cables y sensores del kit.', 'Coloca baterías cargadas antes de cada práctica.', 'Guarda tu programa con tu nombre y bórralo al terminar.', 'Desarma y ordena las piezas antes de devolverlo.'],
      proyectos: [{ nombre: 'Rover de Rescate', tipo: 'Concurso nacional' }]
    },
    'KAT Walk C2 Plus': {
      descripcion: 'Caminadora omnidireccional para realidad virtual: permite caminar y correr dentro de un entorno virtual sin salir del lugar.',
      specs: ['Plataforma omnidireccional', 'Arnés de seguridad', 'Calzado deslizante', 'Uso supervisado por el ayudante'],
      manual: ['Solo se usa con el ayudante presente.', 'Ajusta el arnés y el calzado antes de subir.', 'Máximo 15 minutos seguidos para evitar mareos.', 'Si te sientes mal, detén la actividad de inmediato.'],
      proyectos: [{ nombre: 'Recorrido virtual del campus', tipo: 'Proyecto de realidad virtual' }]
    },
    'Emotiv EPOC': {
      descripcion: 'Diadema inalámbrica de electroencefalografía para estudiar la actividad cerebral en proyectos de investigación e interacción.',
      specs: ['Sensores de electroencefalografía', 'Conexión inalámbrica', 'Estuche de transporte', 'Uso supervisado por el ayudante'],
      manual: ['Humedece los sensores según las indicaciones del ayudante.', 'Colócala sin forzar y verifica la calidad de la señal.', 'Limpia y seca los sensores al terminar.', 'Guárdala en su estuche.'],
      proyectos: [{ nombre: 'Control de un robot con señales cerebrales', tipo: 'Proyecto de investigación' }]
    },
    'Volante con pedales': {
      descripcion: 'Volante con pedales para simuladores de conducción y prototipos de videojuegos.',
      specs: ['Volante con retroalimentación', 'Pedales de acelerador y freno', 'Conexión por cable', 'Soporte de fijación'],
      manual: ['Fíjalo bien a la mesa o al soporte antes de usarlo.', 'Conecta los cables con el equipo apagado.', 'No fuerces el giro del volante.', 'Devuélvelo con todos sus cables y accesorios.'],
      proyectos: [{ nombre: 'Simulador de Conducción', tipo: 'Club de videojuegos' }]
    },
    'Laptop gaming HP Victus': {
      descripcion: 'Laptop de alto rendimiento para juegos, simulación y pruebas que necesitan más potencia gráfica.',
      specs: ['Procesador y tarjeta gráfica de alto rendimiento', 'Sistema Windows', 'Se entrega con cargador'],
      manual: ['Conéctala siempre al cargador original.', 'No bloquees las rejillas de ventilación.', 'Guarda tus archivos en tu nube y bórralos del equipo al terminar.', 'Devuélvela limpia y con el cargador.'],
      proyectos: [{ nombre: 'Simulador de Conducción', tipo: 'Club de videojuegos' }]
    },
    'Laptop gaming Samsung Odyssey': {
      descripcion: 'Laptop de alto rendimiento con teclado retroiluminado para desarrollo de videojuegos y simulación.',
      specs: ['Procesador y tarjeta gráfica de alto rendimiento', 'Teclado retroiluminado', 'Sistema Windows', 'Se entrega con cargador'],
      manual: ['Conéctala siempre al cargador original.', 'No bloquees las rejillas de ventilación.', 'Guarda tus archivos en tu nube y bórralos del equipo al terminar.', 'Devuélvela limpia y con el cargador.'],
      proyectos: [{ nombre: 'Prototipo de videojuego de carreras', tipo: 'Club de videojuegos' }]
    },
    'Laptop gaming AVA Direct': {
      descripcion: 'Laptop de 17 pulgadas con teclado RGB, pensada para trabajar con pantalla grande en simulación y juegos.',
      specs: ['Pantalla de 17 pulgadas', 'Teclado RGB', 'Sistema Windows', 'Se entrega con cargador'],
      manual: ['Conéctala siempre al cargador original.', 'No bloquees las rejillas de ventilación.', 'Guarda tus archivos en tu nube y bórralos del equipo al terminar.', 'Devuélvela limpia y con el cargador.'],
      proyectos: [{ nombre: 'Prototipo de videojuego de carreras', tipo: 'Club de videojuegos' }]
    }
  };

  var cont = document.getElementById('equipos');
  var dlg = document.getElementById('detalle-equipo');
  if (!cont || !dlg || !dlg.showModal) { return; }

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) { n.className = clase; }
    if (texto) { n.textContent = texto; }
    return n;
  }

  function lista(items, ordenada) {
    var ul = el(ordenada ? 'ol' : 'ul', 'detalle-lista');
    items.forEach(function (t) { ul.appendChild(el('li', '', t)); });
    return ul;
  }

  function seccion(titulo, contenido) {
    var s = el('section', 'detalle-seccion');
    s.appendChild(el('h4', '', titulo));
    s.appendChild(contenido);
    return s;
  }

  function abrir(ficha) {
    var nombre = ficha.dataset.nombre;
    var d = DETALLES[nombre];
    if (!d) { return; }
    var unidades = Number(ficha.dataset.unidades);
    var cuerpo = dlg.querySelector('.detalle-cuerpo');
    cuerpo.textContent = '';

    var visual = el('div', 'detalle-visual');
    var img = el('img');
    img.src = ficha.querySelector('.equipo-imagen img').getAttribute('src');
    img.alt = nombre;
    visual.appendChild(img);

    var info = el('div', 'detalle-info');
    info.appendChild(el('p', 'detalle-tipo', ficha.dataset.tipo));
    var titulo = el('h3', '', nombre);
    titulo.id = 'detalle-titulo';
    info.appendChild(titulo);
    var ins = ficha.querySelector('.insignia').cloneNode(true);
    info.appendChild(ins);
    info.appendChild(el('p', 'detalle-desc', d.descripcion));
    info.appendChild(seccion('Características', lista(d.specs, false)));
    info.appendChild(seccion('Manual de uso', lista(d.manual, true)));

    var proy = el('div', 'detalle-proyectos');
    d.proyectos.forEach(function (p) {
      var c = el('div', 'detalle-proyecto');
      c.appendChild(el('strong', '', p.nombre));
      c.appendChild(el('span', '', p.tipo));
      proy.appendChild(c);
    });
    info.appendChild(seccion('Proyectos desarrollados con este equipo', proy));

    var pie = el('div', 'detalle-pie');
    var solicitar = el('a', 'btn btn-oscuro', 'Solicitar equipo →');
    solicitar.href = 'solicitar.html?equipo=' + encodeURIComponent(nombre);
    if (unidades === 0) { solicitar.classList.add('deshabilitado'); }
    var cerrar = el('button', 'btn btn-borde', 'Cerrar');
    cerrar.type = 'button';
    cerrar.addEventListener('click', function () { dlg.close(); });
    pie.appendChild(cerrar);
    pie.appendChild(solicitar);
    info.appendChild(pie);

    cuerpo.appendChild(visual);
    cuerpo.appendChild(info);
    dlg.setAttribute('aria-labelledby', 'detalle-titulo');
    dlg.showModal();
    dlg.scrollTop = 0;
  }

  // Botón "Ver detalles" en cada ficha + clic en cualquier parte de la tarjeta
  Array.prototype.forEach.call(cont.querySelectorAll('.equipo'), function (f) {
    var b = el('button', 'ver-detalle', 'Ver detalles');
    b.type = 'button';
    f.querySelector('.equipo-cuerpo').insertBefore(b, f.querySelector('.equipo-cuerpo .btn'));
  });
  cont.addEventListener('click', function (e) {
    if (e.target.closest('a.btn')) { return; }
    var ficha = e.target.closest('.equipo');
    if (ficha) { abrir(ficha); }
  });

  dlg.querySelector('.detalle-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
})();
