/*
 * Datos de los concursos y proyectos (SnapLab)
 * Proyectos ficticios con fines de demostración. Cada proyecto lista los
 * equipos que usó: con eso se enlazan la ficha del equipo y la del proyecto.
 * En la fase funcional vendrán de la base de datos.
 */
window.PROYECTOS = [
  {
    id: 'rover-de-rescate',
    nombre: 'Rover de Rescate',
    categoria: 'Concurso nacional',
    grupo: 'Equipo de Robótica',
    anio: 2025,
    resultado: 'Finalista del concurso nacional de robótica',
    imagen: 'img/proyectos/rover.jpg',
    resumen: 'Robot autónomo que sigue una línea y rescata una víctima en una pista.',
    descripcion: 'Un robot construido con piezas LEGO que recorre una pista siguiendo una línea, esquiva obstáculos y levanta una víctima simulada para llevarla a la zona segura. El equipo probó su programa durante semanas en las mesas del laboratorio antes del concurso.',
    equipos: ['LEGO Mindstorms EV3']
  },
  {
    id: 'app-de-campus',
    nombre: 'App de Campus Universitario',
    categoria: 'Proyecto de grado',
    grupo: 'Estudiantes de Ingeniería en Software',
    anio: 2025,
    resultado: 'Aprobado con mención por su usabilidad',
    imagen: 'img/proyectos/app-campus.jpg',
    resumen: 'Aplicación móvil para consultar horarios, aulas y eventos del campus.',
    descripcion: 'Aplicación móvil que muestra horarios, ubicación de aulas y eventos del campus. Se probó en tablets reales para ajustar los tamaños de letra, los botones y la navegación antes de su lanzamiento.',
    equipos: ['Apple iPad', 'Tablet Samsung Galaxy Tab']
  },
  {
    id: 'simulador-de-conduccion',
    nombre: 'Simulador de Conducción',
    categoria: 'Videojuegos',
    grupo: 'Club de Videojuegos',
    anio: 2023,
    resultado: 'Presentado en la feria de tecnología de la facultad',
    imagen: 'img/proyectos/simulador.jpg',
    resumen: 'Prototipo de videojuego de conducción probado con volante y pedales.',
    descripcion: 'Prototipo de simulador de conducción con pista, física básica y vuelta rápida. Se probó con volante y pedales reales para ajustar la sensibilidad de la dirección y del freno.',
    equipos: ['Volante con pedales', 'Laptop gaming HP Victus']
  },
  {
    id: 'brazo-clasificador',
    nombre: 'Brazo Clasificador de Piezas',
    categoria: 'Proyecto de robótica',
    grupo: 'Equipo de Robótica',
    anio: 2025,
    resultado: 'Demostración en la semana de la ingeniería',
    imagen: 'img/proyectos/brazo.jpg',
    resumen: 'Brazo robótico que reconoce colores y separa piezas.',
    descripcion: 'Brazo robótico que detecta el color de cada pieza con un sensor, la toma con una pinza y la deja en el recipiente correcto. Sirvió para enseñar a estudiantes nuevos cómo combinar sensores y motores.',
    equipos: ['LEGO Mindstorms Robot Inventor']
  },
  {
    id: 'recorrido-virtual',
    nombre: 'Recorrido Virtual del Campus',
    categoria: 'Realidad virtual',
    grupo: 'Grupo de Realidad Virtual',
    anio: 2025,
    resultado: 'Mejor demostración de la jornada de innovación',
    imagen: 'img/proyectos/realidad-virtual.jpg',
    resumen: 'Recorrido caminando por una réplica virtual del campus.',
    descripcion: 'Réplica virtual de los edificios del campus por la que se puede caminar de verdad gracias a la caminadora omnidireccional. Pensada para que los aspirantes conozcan las instalaciones sin salir de casa.',
    equipos: ['KAT Walk C2 Plus', 'Laptop gaming AVA Direct']
  },
  {
    id: 'robot-control-cerebral',
    nombre: 'Robot Controlado por Señales Cerebrales',
    categoria: 'Investigación',
    grupo: 'Semillero de Neurotecnología',
    anio: 2024,
    resultado: 'Presentado en un congreso estudiantil',
    imagen: 'img/proyectos/cerebro.jpg',
    resumen: 'Un robot que avanza o gira según la actividad cerebral.',
    descripcion: 'Investigación que traduce la actividad cerebral medida con una diadema de electroencefalografía en órdenes simples (avanzar, girar, detenerse) para un robot. Una forma de explorar cómo interactuamos con la tecnología sin usar las manos.',
    equipos: ['Emotiv EPOC', 'LEGO Mindstorms EV3']
  },
  {
    id: 'videojuego-de-carreras',
    nombre: 'Prototipo de Videojuego de Carreras',
    categoria: 'Videojuegos',
    grupo: 'Club de Videojuegos',
    anio: 2025,
    resultado: 'Ganador de la maratón de videojuegos del laboratorio',
    imagen: 'img/proyectos/carreras.jpg',
    resumen: 'Videojuego de carreras creado en una maratón de 48 horas.',
    descripcion: 'Videojuego de carreras creado en una maratón de 48 horas. Se desarrolló en las laptops de alto rendimiento del laboratorio y se probó con el volante para sentir mejor las curvas.',
    equipos: ['Laptop gaming Samsung Odyssey', 'Volante con pedales']
  }
];

window.proyectosDeEquipo = function (nombre) {
  return window.PROYECTOS.filter(function (p) { return p.equipos.indexOf(nombre) !== -1; });
};

// Los más recientes primero (a igual año, se respeta el orden de la lista)
window.proyectosRecientes = function (n) {
  return window.PROYECTOS.map(function (p, i) { return { p: p, i: i }; })
    .sort(function (a, b) { return (b.p.anio - a.p.anio) || (a.i - b.i); })
    .map(function (x) { return x.p; })
    .slice(0, n || window.PROYECTOS.length);
};
