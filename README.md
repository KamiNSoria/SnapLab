<div align="center">

# SnapLab

**Gestión de inventario y solicitudes de equipos para laboratorios de software y robótica.**

![Estado](https://img.shields.io/badge/estado-en%20construcci%C3%B3n-f44464?style=for-the-badge)
![HTML](https://img.shields.io/badge/HTML5-101820?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-101820?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-101820?style=for-the-badge&logo=javascript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-101820?style=for-the-badge&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-101820?style=for-the-badge&logo=vercel&logoColor=white)

</div>

> **Proyecto en construcción.** SnapLab es un proyecto personal que sigo desarrollando por etapas: primero el diseño de todo el front y después la parte funcional con base de datos. Algunas pantallas todavía usan datos fijos y todo puede cambiar sobre la marcha.

## Sobre el proyecto

SnapLab es un proyecto personal para la **gestión del inventario de los laboratorios y de las solicitudes de sus equipos**: computadores, tablets, kits de robótica y otros dispositivos que se prestan para clases, tesis, concursos y proyectos.

Está inspirado en el laboratorio de software de mi universidad, donde fui ayudante y preparaba los equipos para cada clase. **No es un sistema oficial de ninguna universidad y usa solo datos ficticios.**

## ¿Qué busca resolver?

- Centralizar el inventario de equipos de software y robótica en una interfaz clara y rápida.
- Facilitar el flujo de solicitudes y devoluciones frente a controles manuales.
- Dar visibilidad del software instalado y del estado real de cada equipo antes de reservar.

## Funcionalidades previstas

- **Catálogo y control de activos:** registro de equipos por código identificador, categoría, ubicación, software base y estado actual.
- **Gestión de solicitudes:** flujo de reserva, entrega y devolución con verificación de disponibilidad.
- **Bitácora de incidencias:** historial de mantenimiento, fallos reportados y observaciones técnicas por equipo.
- **Conciliación y reportes:** vista resumen de existencias, préstamos activos y movimientos para revisiones periódicas.
- **Documentación del flujo:** guías básicas de uso, etiquetado y reglas de préstamo dentro de la carpeta `docs/`.

## Avance

| Etapa | Estado |
|---|---|
| Página de inicio y catálogo de equipos (diseño) | Hecho |
| Formulario de solicitud con vista previa del formato en papel e impresión | En curso |
| Mis solicitudes, inicio de sesión y panel del ayudante (diseño) | Pendiente |
| Conexión con Supabase: catálogo real, autenticación y roles | Pendiente |
| Solicitudes con validaciones y seguimiento | Pendiente |
| Pruebas y publicación en Vercel | Pendiente |

## Tecnologías

- **Frontend:** HTML, CSS y JavaScript, sin frameworks.
- **Backend y base de datos:** Supabase (PostgreSQL + autenticación).
- **Publicación:** Vercel.
- **Gestión:** GitHub Issues y ramas por etapa (`dev` → `main`).

## Cómo ejecutarlo

Por ahora es un sitio estático:

1. Clona el repositorio: `git clone https://github.com/KamiNSoria/SnapLab.git`
2. Abre la carpeta en VS Code e inicia la extensión **Live Server** sobre `src/index.html`.

## Créditos

Las fotos de los equipos son de Wikimedia Commons con licencias libres. Los autores y licencias están en [`src/img/CREDITOS.md`](src/img/CREDITOS.md).

---

Hecho por **Camila N.** como proyecto de portafolio.
