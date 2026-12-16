export type TipoCambio = "nuevo" | "mejora" | "correccion";

export interface Cambio {
  tipo: TipoCambio;
  texto: string;
}

export interface VersionNovedades {
  numero: string;
  fecha: string;
  titulo: string;
  esUltima?: boolean;
  cambios: Cambio[];
}

export const novedades: VersionNovedades[] = [
  {
    numero: "1.9",
    fecha: "Diciembre 2026",
    titulo: "Hongo de pino, con fuentes oficiales",
    esUltima: true,
    cambios: [
      {
        tipo: "mejora",
        texto: "Ficha del llao llao mucho más completa — qué es, dónde crece, cómo se reconoce, cuándo aparece y que el Código Alimentario Argentino lo autoriza para consumir crudo o cocido, con fuentes oficiales citadas y un aviso claro sobre identificar bien el hongo antes de comerlo",
      },
      {
        tipo: "mejora",
        texto: "Ficha del hongo de pino mucho más completa — cómo se reconoce, cuándo se recolecta, cómo se limpia, se seca y se conserva, y que se consume cocido o desecado, con lo que publican el CIEFAP, el Ministerio de Agricultura y el Código Alimentario Argentino, y un aviso claro sobre identificar bien el hongo antes de comerlo",
      },
    ],
  },
  {
    numero: "1.8",
    fecha: "Noviembre 2026",
    titulo: "Nuevas guías: Esquel y El Bolsón, y Puerto Williams",
    cambios: [
      {
        tipo: "mejora",
        texto: "Fichas de gastronomía más completas — kuchen, mermelada de rosa mosqueta y hongos de pino en escabeche suman historia, variantes y usos (y las recetas de kuchen y mermelada), con secciones para ir directo a lo que buscás",
      },
      {
        tipo: "mejora",
        texto: "¿Es seguro viajar a la Patagonia? — el artículo de preguntas frecuentes (ES y EN) se rehízo: respuesta directa, riesgos por tema (robos, fauna, clima, senderos, salud), cobertura médica para viajeros, teléfonos de emergencia y la fuente oficial con fecha de cada dato",
      },
      {
        tipo: "nuevo",
        texto: "Planeá tu viaje — el artículo del Estrecho de Magallanes (ES y EN) suma un bloque con las guías de Punta Arenas y Puerto Natales y excursiones para reservar",
      },
      {
        tipo: "mejora",
        texto: "Todas las fichas a la vista — gastronomía, fauna, flora y arqueología abren mostrando todo el catálogo, y las subcategorías (platos, aves, árboles…) pasan a ser filtros",
      },
      {
        tipo: "mejora",
        texto: "Artículos atemporales — los artículos ya no muestran fecha de publicación ni el aviso del sitio anterior, para que se lean siempre vigentes (salvo los atados a una fecha, como el eclipse de 2027)",
      },
      {
        tipo: "mejora",
        texto: "Escalada más fácil de recorrer — en cada sector, los subsectores arrancan cerrados con su cantidad de vías y se abren al tocarlos",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Esquel y El Bolsón — qué hacer, clima, cuándo ir y cómo llegar, con el Parque Nacional Los Alerces, el Glaciar Torrecillas, La Trochita, La Hoya y el cerro Piltriquitrón, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Puerto Williams — qué hacer, clima, cuándo ir y cómo llegar, con el circuito Dientes de Navarino, el Parque Nacional Cabo de Hornos, la navegación por el Canal Beagle y el museo yagán, en español y en inglés",
      },
    ],
  },
  {
    numero: "1.7",
    fecha: "Octubre 2026",
    titulo: "Guías de viaje por destino, empezando por Ushuaia",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Guías de viaje por destino — qué hacer, clima mes a mes, cuándo ir, cómo llegar y cuántos días quedarse. La primera es Ushuaia, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Clima en cada guía — la temperatura de ahora y los promedios de cada mes, con las horas de luz, para elegir cuándo viajar",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de El Calafate — qué hacer, clima, cuándo ir y cómo llegar, con el Glaciar Perito Moreno y las navegaciones por el Lago Argentino, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Bariloche — qué hacer, clima, cuándo ir y cómo llegar, con el Circuito Chico, el Cerro Catedral y las navegaciones por el lago Nahuel Huapi, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Puerto Natales y Torres del Paine — qué hacer, clima, cuándo ir y cómo llegar, con la Base de las Torres, el circuito W, el Glaciar Grey y la Cueva del Milodón, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de El Chaltén — qué hacer, clima, cuándo ir y cómo llegar, con los trekkings a la Laguna de los Tres y la Laguna Torre y el Lago del Desierto, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Puerto Madryn y Península Valdés — qué hacer, clima, cuándo ir y cómo llegar, con el avistaje de ballenas, los pingüinos de Punta Tombo y las orcas de Punta Norte, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Punta Arenas — qué hacer, clima, cuándo ir y cómo llegar, con los pingüinos de Isla Magdalena, Fuerte Bulnes, la Reserva Nacional Magallanes y las ballenas del Estrecho, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Puerto Varas y Puerto Montt — qué hacer, clima, cuándo ir y cómo llegar, con el lago Llanquihue, el volcán Osorno, los Saltos del Petrohué y el Cruce Andino a Bariloche, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Pucón — qué hacer, clima, cuándo ir y cómo llegar, con el volcán Villarrica, el Parque Nacional Huerquehue, los Ojos del Caburgua, las termas y el rafting en el Trancura, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Chiloé — qué hacer, clima, cuándo ir y cómo llegar, con las iglesias Patrimonio de la Humanidad, los palafitos de Castro, los pingüinos de Puñihuil y el Parque Nacional Chiloé, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de Coyhaique y la Carretera Austral — qué hacer, clima, cuándo ir y cómo llegar, con las Capillas de Mármol, el Parque Nacional Cerro Castillo, el Ventisquero Colgante de Queulat y el Glaciar San Rafael, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Guía de viaje de San Martín de los Andes y Villa La Angostura — qué hacer, clima, cuándo ir y cómo llegar, con la Ruta de los Siete Lagos, el lago Lácar, el volcán Lanín y el esquí en Chapelco, en español y en inglés",
      },
      {
        tipo: "mejora",
        texto: "Las guías de destino ya están en el menú Explorar y en la página de inicio",
      },
      {
        tipo: "nuevo",
        texto: "Campo de tulipanes de Trevelin — fechas de la temporada 2026, precio de la entrada, cómo pagar y cómo llegar, en español y en inglés",
      },
      {
        tipo: "correccion",
        texto: "El artículo de los lupinos ahora tiene el botón para pasar al inglés (y al revés)",
      },
      {
        tipo: "nuevo",
        texto: "Escalada en Esquel, vía por vía — 73 vías en cuatro sectores (La Crux, El Badén, La Palestra y Cañadón de las Palomas) con grado, metros, chapas y aperturista, cargadas desde la guía local Esqala",
      },
      {
        tipo: "nuevo",
        texto: "Escalada en la portada — un bloque nuevo con las vías por grado y las recomendadas de la guía",
      },
      {
        tipo: "mejora",
        texto: "Filtros de vías — por sector, nivel, desplome y recomendadas, cómodos de usar desde el celular",
      },
      {
        tipo: "mejora",
        texto: "Fotos recientes de la portada — la grilla ahora muestra cuatro fotos por fila en la computadora y dos por fila, más grandes, en el celular",
      },
      {
        tipo: "correccion",
        texto: "Artículos de flora que no abrían — el calafate, la rosa mosqueta, la frutilla, el ciprés de la cordillera y otros cuatro mostraban \"Página no encontrada\"; ya se pueden leer de nuevo",
      },
      {
        tipo: "correccion",
        texto: "Fotos de los artículos — habían dejado de verse en todo el sitio; todas las notas vuelven a tener portada y volvió buena parte de las fotos dentro del texto",
      },
      {
        tipo: "mejora",
        texto: "Tarjetas de artículos más prolijas — en los listados y en las categorías, la fecha y los minutos de lectura quedan a la misma altura en todas las tarjetas de una fila",
      },
      {
        tipo: "mejora",
        texto: "Las tarjetas de artículos ahora son enlaces de verdad — se pueden abrir en otra pestaña y recorrer con el teclado",
      },
      {
        tipo: "mejora",
        texto: "Flora y fauna en una sola página — debajo de la guía de especies ahora están todos los artículos del tema, y la etiqueta de categoría de cada nota lleva directo ahí",
      },
      {
        tipo: "mejora",
        texto: "Las páginas de categoría (historia, cultura, consejos y las demás) ahora tienen el mismo encabezado que el resto de las secciones, en español y en inglés",
      },
      {
        tipo: "mejora",
        texto: "Los artículos se ven como el resto del sitio — portada grande con el título encima, el texto en la columna principal y los datos (fecha, lectura, categoría) al costado; los listados de artículos usan las mismas tarjetas que las especies",
      },
      {
        tipo: "mejora",
        texto: "Nueva portada en inglés — temas para explorar, guías de viaje y los últimos artículos, con el mismo diseño que el resto del sitio",
      },
      {
        tipo: "mejora",
        texto: "En las páginas en inglés, el menú, el buscador y el pie de página ahora también están en inglés",
      },
      {
        tipo: "correccion",
        texto: "El acceso al mapa desde las páginas en inglés llevaba a una página que no existía",
      },
      {
        tipo: "correccion",
        texto: "En la portada, los temas de \"Explorá por tema\" quedan en filas parejas en computadora, sin una tarjeta suelta al final",
      },
      {
        tipo: "correccion",
        texto: "Vuelve la página de recursos de viaje (link en el pie de página), con los sitios oficiales de parques, clima, rutas y emergencias de Argentina y Chile, en español y en inglés",
      },
      {
        tipo: "nuevo",
        texto: "Selector de idioma ES | EN arriba en todas las páginas, también en el celular — lleva a la misma página en el otro idioma y, si todavía no está traducida, a la portada en ese idioma con un aviso",
      },
      {
        tipo: "correccion",
        texto: "Al pasar un artículo al otro idioma desde el costado de la nota, el menú y el pie de página quedaban en el idioma anterior",
      },
      {
        tipo: "correccion",
        texto: "El mapa en el celular ocupa toda la pantalla debajo del menú, sin franjas ni el pie de página asomando, y al tocar un punto la ficha ya no queda tapada por los botones de capas y de zoom",
      },
      {
        tipo: "mejora",
        texto: "La portada en inglés es la misma que la de español: el dato del día, los temas, las guías, la escalada, el estado de la Patagonia en vivo y el ozono, todo en inglés, con los últimos artículos al final",
      },
      {
        tipo: "nuevo",
        texto: "Destino del día en la portada — cada día el título presenta una de las guías de viaje con su clima de ahora (temperatura y viento) y un botón para abrir la guía, en español y en inglés",
      },
      {
        tipo: "mejora",
        texto: "Las fichas de parques, volcanes, termas y platos típicos muestran siempre las guías de viaje que los mencionan, en \"También te puede interesar\"",
      },
      {
        tipo: "mejora",
        texto: "Las fichas, los artículos y la home cargan más rápido en el celular: ya no aparece la pantalla de carga con el logo y la foto de portada llega primero y en el tamaño justo para la pantalla",
      },
      {
        tipo: "correccion",
        texto: "Las direcciones que no existen muestran la página de error de verdad, en lugar de una página vacía",
      },
      {
        tipo: "mejora",
        texto: "Los videos de los artículos cargan recién cuando tocás play: la página abre más rápido y no gasta datos en videos que no mirás",
      },
      {
        tipo: "mejora",
        texto: "El selector de idioma ES | EN ahora encuentra la versión en el otro idioma de casi todos los artículos, de las fichas de fauna, flora y gastronomía que tienen nota en inglés y de las páginas de categoría. Si una página todavía no está traducida, te quedás donde estás: la opción aparece en gris y avisa que esa página no está en el otro idioma",
      },
    ],
  },
  {
    numero: "1.6",
    fecha: "Septiembre 2026",
    titulo: "Termas en el menú, créditos de fotos y buscador más completo",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Termas en el menú principal — ahora las encontrás directo desde la navegación, en desktop y en el celular",
      },
      {
        tipo: "nuevo",
        texto: "Página Anunciá — si tenés un emprendimiento turístico en la Patagonia, podés destacar tu ficha en el directorio de operadores",
      },
      {
        tipo: "mejora",
        texto: "Crédito de las fotos — cada artículo muestra quién sacó la foto de portada, con link a su Instagram",
      },
      {
        tipo: "mejora",
        texto: "Buscador rápido más completo — la lupa del header ahora encuentra también artículos y platos de gastronomía",
      },
      {
        tipo: "mejora",
        texto: "Títulos más claros en fichas de flora y gastronomía — se entiende mejor de qué se trata cada una desde Google",
      },
    ],
  },
  {
    numero: "1.5",
    fecha: "Julio 2026",
    titulo: "Termas, Gastronomía y Patagonia Ahora",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Sección Termas — Copahue, Puyuhuapi, Huife, Malalcahuello, Llifén, Pucón y más, conectadas con los volcanes y parques de cada zona",
      },
      {
        tipo: "nuevo",
        texto: "Sección Gastronomía — platos típicos de la Patagonia organizados en pestañas por categoría",
      },
      {
        tipo: "nuevo",
        texto: "Patagonia Ahora — la foto o el video del día desde el campo, en la home y con archivo completo en /ahora",
      },
      {
        tipo: "nuevo",
        texto: "Newsletter — suscribite desde el pie de página para recibir el contenido nuevo en tu mail",
      },
      {
        tipo: "nuevo",
        texto: "Notificaciones en tu perfil — elegí qué alertas querés recibir: contenido nuevo, incendios o volcanes",
      },
      {
        tipo: "nuevo",
        texto: "Senderos de El Chaltén en el mapa",
      },
      {
        tipo: "mejora",
        texto: "Perfil renovado — guardá cualquier ficha (parques, senderos, volcanes, termas, fauna, flora y más), abrí tus viajes guardados, mirá la cuenta regresiva al próximo y recibí recomendaciones",
      },
      {
        tipo: "mejora",
        texto: "Astronomía con pestañas — cielos oscuros, meteoros y eventos celestes, cada uno en su lugar",
      },
      {
        tipo: "mejora",
        texto: "Header renovado — transparente arriba de todo, Explorar al lado de la lupa y logo adaptado al modo oscuro",
      },
      {
        tipo: "mejora",
        texto: "Mapa en el celular — se centra solo al tocar un punto y el panel inferior es más cómodo",
      },
      {
        tipo: "mejora",
        texto: "El buscador ahora encuentra termas y sitios arqueológicos",
      },
      {
        tipo: "correccion",
        texto: "Los links viejos del blog llevan directo al artículo correcto, con aviso y migas de pan",
      },
      {
        tipo: "correccion",
        texto: "Los Glaciares — tarifas y cómo llegar actualizados con datos 2026",
      },
      {
        tipo: "correccion",
        texto: "Celular — el iPhone ya no hace zoom al abrir la búsqueda y las barras de categorías ya no se desbordan de costado",
      },
      {
        tipo: "correccion",
        texto: "Grilla de fotos y visor ampliado en /estado — se ven mejor y se navegan más fácil",
      },
    ],
  },
  {
    numero: "1.4",
    fecha: "Julio 2026",
    titulo: "Escalada, Tours y mejoras en el Planner",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Bloque \"Tours disponibles\" en páginas de parques — propuestas de GetYourGuide para salidas guiadas desde cada parque",
      },
      {
        tipo: "mejora",
        texto: "Sección de escalada rediseñada — nuevo modelo de datos, fichas más completas y mejor navegación por sector",
      },
      {
        tipo: "mejora",
        texto: "Sección \"Relacionados\" en páginas de fauna y flora — acceso directo a contenido vinculado desde cada ficha",
      },
      {
        tipo: "mejora",
        texto: "Sección de ozono reubicada en la home — aparece al final de la página principal con más contexto",
      },
      {
        tipo: "correccion",
        texto: "Mapa del Planner — vuelve a funcionar correctamente en todos los navegadores",
      },
      {
        tipo: "mejora",
        texto: "Botón guardar flotante en el Planner — siempre a mano mientras armás tu itinerario",
      },
    ],
  },
  {
    numero: "1.3",
    fecha: "Julio 2026",
    titulo: "Astronomía, Qué llevar y mejoras en la home",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Página Astronomía — cielos oscuros, lluvia de meteoros, eclipse anular de febrero 2027 y próximos eventos celestes visibles desde la Patagonia",
      },
      {
        tipo: "nuevo",
        texto: "Herramienta \"Qué llevar\" en Planear — lista de equipo personalizada según destino y mes del viaje",
      },
      {
        tipo: "nuevo",
        texto: "Sección Ozono en /estado — explicación del agujero de ozono con mapa de alcance sobre la Patagonia y recomendaciones prácticas",
      },
      {
        tipo: "nuevo",
        texto: "Sección Impacto en /estado — calidad del aire en tiempo real en zonas extractivas de la región",
      },
      {
        tipo: "mejora",
        texto: "Hero de la home renovado — foto real, hora local de Patagonia y dato del día clickeable que lleva directo a /estado",
      },
      {
        tipo: "mejora",
        texto: "Tarjetas y navegación rediseñadas — nueva sección \"Explorar\" en el menú y tarjetas más visuales en la home",
      },
      {
        tipo: "mejora",
        texto: "Catálogo de parques con fotos reales — cobertura completa de Patagonia Argentina y Chile",
      },
      {
        tipo: "mejora",
        texto: "Astronomía ampliada — card de luna rediseñada, mejor sección de Vía Láctea y eclipse anular de febrero 2027",
      },
      {
        tipo: "correccion",
        texto: "Gráfico de temporada de avistamiento en fauna — ya se ve correctamente en todos los dispositivos",
      },
      {
        tipo: "correccion",
        texto: "Panel de información del mapa — funciona bien en celulares",
      },
    ],
  },
  {
    numero: "1.2",
    fecha: "Junio 2026",
    titulo: "Fauna, parques nacionales y senderos",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Sección Fauna — 48 especies patagónicas con avistamientos recientes en mapa interactivo, histograma mensual para saber cuándo verlas y datos en tiempo real de iNaturalist",
      },
      {
        tipo: "nuevo",
        texto: "Sección Parques Nacionales — 16 parques con descripción, highlights, fauna que habita cada uno, senderos y cómo llegar",
      },
      {
        tipo: "nuevo",
        texto: "Sección Senderos — 10 rutas con distancia, duración, dificultad, fauna para ver en el camino y equipo recomendado",
      },
    ],
  },
  {
    numero: "1.1",
    fecha: "Junio 2026",
    titulo: "Mapa interactivo, clima en tiempo real y página Planear",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Mapa interactivo — explorá los destinos de Patagonia en un mapa navegable con zoom y puntos de interés",
      },
      {
        tipo: "nuevo",
        texto: "Status board en la homepage — clima actual e iNaturalist en tiempo real para saber qué está pasando en la Patagonia",
      },
      {
        tipo: "nuevo",
        texto: "Página Planear — los primeros pasos para armar tu viaje a la Patagonia, en un solo lugar",
      },
      {
        tipo: "nuevo",
        texto: "Página de novedades — changelog público con todo lo que vamos sumando y mejorando, versión a versión",
      },
      {
        tipo: "mejora",
        texto: "Header rediseñado con mejor navegación y acceso directo a la sección Planear",
      },
      {
        tipo: "mejora",
        texto: "Footer renovado con secciones organizadas y links rápidos a las principales áreas del sitio",
      },
    ],
  },
  {
    numero: "1.0",
    fecha: "Junio 2026",
    titulo: "Lanzamiento del nuevo sitio web outdoorpatagonia.com",
    cambios: [
      {
        tipo: "nuevo",
        texto: "Nuevo sitio rediseñado desde cero — más rápido, mobile-first y sin WordPress",
      },
      {
        tipo: "nuevo",
        texto: "186 artículos disponibles en español e inglés, con URLs limpias y mejor SEO",
      },
      {
        tipo: "nuevo",
        texto: "Categorías navegables desde el header y desde cada artículo",
      },
      {
        tipo: "nuevo",
        texto: "Selector de idioma — aparece solo cuando el artículo tiene traducción disponible",
      },
      {
        tipo: "nuevo",
        texto: "Modo oscuro — se activa automáticamente según la preferencia del sistema",
      },
    ],
  },
];
