import type { Relacionado } from "@/lib/relacionados"
import { SECCIONES_KUCHEN, SECCIONES_MERMELADA, SECCIONES_ESCABECHE, SECCIONES_HONGO_DE_PINO, SECCIONES_MORILLAS, SECCIONES_LLAO_LLAO } from "./secciones"

export type GastronomiaCategoria = "plato" | "bebida" | "postre" | "condimento" | "conserva" | "ingrediente"

/** Bloque de texto con encabezado. `parrafos`, `lista` y `pasos` se muestran en ese orden, y luego las `subsecciones` (H3). */
export type GastronomiaSubseccion = {
  titulo: string
  parrafos?: string[]
  lista?: string[]
  pasos?: string[]
  /** Fuentes oficiales del bloque: se muestran como links debajo del texto. */
  fuentes?: Array<{ label: string; url: string }>
  /** Links internos a otras fichas, debajo del texto. */
  enlaces?: Array<{ label: string; href: string }>
}

export type GastronomiaSeccion = GastronomiaSubseccion & {
  /** Ancla (id del H2). */
  id: string
  subsecciones?: GastronomiaSubseccion[]
}

export type GastronomiaEntry = {
  slug: string
  nombre: string
  pais: "AR" | "CL" | "AR/CL"
  categoria: GastronomiaCategoria
  descripcion: string[]
  /** Cuerpo largo opcional: se muestra después de `descripcion` y antes de la FAQ. */
  secciones?: GastronomiaSeccion[]
  datosExtra: Array<{ label: string; valor: string }>
  /** Aviso visible arriba del cuerpo (por ejemplo, riesgos de una preparación). */
  aviso?: string
  faq: Array<{ pregunta: string; respuesta: string }>
  /** Overrides opcionales de SEO title/description. Si no están, se generan desde nombre/descripcion. */
  metaTitle?: string
  metaDescription?: string
  urlFuente?: string
  wikipediaTitle?: string
  /** Search query used against the Pexels API when there's no coverImageUrl or Wikipedia image. */
  pexelsQuery?: string
  coverImageUrl?: string
  relacionados?: Relacionado[]
}

export const CATEGORIA_LABELS: Record<GastronomiaCategoria, string> = {
  plato: "Plato",
  bebida: "Bebida",
  postre: "Postre",
  condimento: "Condimento",
  conserva: "Conserva",
  ingrediente: "Ingrediente",
}

export const CATEGORIA_LABELS_PLURAL: Record<GastronomiaCategoria, string> = {
  plato: "Platos",
  bebida: "Bebidas",
  postre: "Postres",
  condimento: "Condimentos",
  conserva: "Conservas",
  ingrediente: "Ingredientes",
}

export const PAIS_LABELS: Record<GastronomiaEntry["pais"], string> = {
  AR: "Argentina",
  CL: "Chile",
  "AR/CL": "Argentina y Chile",
}

export const GASTRONOMIA_CATALOG: GastronomiaEntry[] = [
  {
    slug: "cordero-patagonico",
    nombre: "Cordero patagónico",
    metaTitle: "Cordero Patagónico al Asador: Qué Es, Origen y Cómo Se Hace",
    metaDescription:
      "Cordero patagónico: ovino joven criado a pastoreo en Chubut, Santa Cruz, Río Negro y Tierra del Fuego. Razas, qué lo distingue y cómo se asa en cruz 3 a 5 horas.",
    pais: "AR",
    categoria: "plato",
    descripcion: [
      "El cordero patagónico es el ovino joven criado en la región patagónica bajo sistemas extensivos de pastoreo natural, generalmente faenado con pocos meses de vida. No es una raza específica, sino un producto definido por su origen geográfico, su alimentación a base de pastos nativos y el manejo ganadero adaptado a un clima frío, seco y ventoso: el resultado es una carne magra, de fibras cortas y sabor delicado.",
      "La denominación se asocia principalmente al producto de origen argentino: en Chile, sobre todo en la región de Magallanes, la producción ovina equivalente se comercializa como cordero magallánico o cordero austral. En Argentina, las provincias con más producción ovina son Chubut, Santa Cruz, Río Negro y Tierra del Fuego, que en conjunto concentran más del 60% del stock ovino nacional. La mayoría de los animales pertenecen a razas Corriedale y Merino, históricamente adaptadas a estos sistemas extensivos.",
      "La preparación más emblemática es el cordero al asador: se cocina entero, abierto en cruz, a fuego lento durante 3 a 5 horas, condimentado principalmente con sal gruesa. Es habitual en celebraciones comunitarias, esquilas y fiestas rurales, y forma parte del patrimonio cultural inmaterial de la Patagonia.",
      "No existe una Indicación Geográfica ni una Denominación de Origen de alcance nacional que regule el uso del nombre \"cordero patagónico\": la denominación responde a una referencia geográfica y cultural, no a un estándar normativo único. En las últimas décadas surgieron además enfoques de ganadería regenerativa —como el impulsado por la organización patagónica Ovis21— que buscan revertir la desertificación histórica asociada al sobrepastoreo, usando al ovino como herramienta de restauración de suelos en vez de solo como factor de degradación.",
    ],
    datosExtra: [
      { label: "Regiones productoras", valor: "Chubut, Santa Cruz, Río Negro, Tierra del Fuego" },
      { label: "Participación en el stock ovino nacional", valor: "Más del 60%" },
      { label: "Razas principales", valor: "Corriedale y Merino" },
      { label: "Preparación típica", valor: "Al asador, en cruz, 3 a 5 horas" },
      { label: "Denominación de origen", valor: "No existe una IG nacional" },
    ],
    faq: [
      { pregunta: "¿Qué diferencia al cordero patagónico de otros corderos?", respuesta: "La diferencia está principalmente en su origen geográfico y en el contexto productivo. Se cría en sistemas extensivos propios de la Patagonia, condicionados por el clima, el paisaje y el manejo rural." },
      { pregunta: "¿El cordero patagónico es una raza?", respuesta: "No. No es una raza específica, sino una denominación descriptiva para corderos criados en la región patagónica, generalmente de razas Corriedale y Merino." },
      { pregunta: "¿Dónde se produce principalmente?", respuesta: "Principalmente en Chubut, Santa Cruz, Río Negro y Tierra del Fuego, donde se concentra la mayor parte de la producción ovina patagónica." },
      { pregunta: "¿Qué es el cordero patagónico al asador?", respuesta: "Es una preparación tradicional del sur argentino en la que el cordero se cocina entero, abierto en cruz, a fuego lento durante varias horas, con sal gruesa como condimento principal." },
      { pregunta: "¿El cordero patagónico tiene certificación de origen?", respuesta: "No existe una certificación de origen ni una Indicación Geográfica nacional que regule de forma uniforme el uso del nombre." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2025/12/cordero-patagonico-10.jpg",
    relacionados: [
      { tipo: "gastronomia", slug: "comprar-merken-en-la-patagonia" },
      { tipo: "gastronomia", slug: "carnes-de-caza-patagonicas-guanaco-liebre" },
      { tipo: "destino", slug: "el-calafate" },
      { tipo: "destino", slug: "puerto-natales" },
      { tipo: "destino", slug: "punta-arenas" },
    ],
  },
  {
    slug: "curanto-chilote-historia-receta",
    nombre: "Curanto",
    pais: "CL",
    categoria: "plato",
    descripcion: [
      "El curanto es un método de cocción al vapor bajo tierra que combina mariscos (cholgas, choritos, almejas), carnes (cerdo ahumado, cordero, pollo, longaniza) y preparaciones de papa (milcao y chapalele), cocido en capas dentro de un hoyo cubierto con hojas y tierra. El nombre viene del mapudungún curantü, \"piedra caliente\", en referencia a las piedras que generan el calor de cocción.",
      "La técnica fue desarrollada por los pueblos originarios del archipiélago de Chiloé —chonos y huilliches— para cocinar grandes cantidades de alimento en comunidad. Según fuentes de divulgación turística, la práctica de cocinar con piedras calientes bajo tierra tendría al menos 6.000 años en la isla (esta cifra no proviene de un estudio arqueológico publicado, por lo que conviene tomarla como referencia aproximada). Con la llegada de los colonos hispano-criollos, la receta incorporó carnes de cerdo y aves.",
      "Se cava un hoyo de medio metro de profundidad, se cubre el fondo con piedras que se calientan en una fogata hasta quedar al rojo vivo, y una vez retirados los carbones se colocan los ingredientes en capas separadas por hojas de nalca (o de higuera y repollo si no hay nalca disponible). Se cubre todo con más hojas y tierra para sellar el calor, y se deja cocinar entre 2 y 3 horas. Cuando no hay forma de cavar un hoyo, se prepara la misma combinación en una olla grande tapada herméticamente: esta versión se conoce como pulmay.",
      "Chiloé —Ancud, Castro, Dalcahue— sigue siendo el destino de referencia para comerlo preparado en hoyo, especialmente en ferias costumbristas. Como puerta de entrada a la Patagonia chilena, también es habitual encontrarlo en restaurantes de Puerto Montt y en circuitos turísticos que combinan la isla con el resto de la región.",
    ],
    datosExtra: [
      { label: "Origen del nombre", valor: "Mapudungún curantü, \"piedra caliente\"" },
      { label: "Tiempo de cocción en hoyo", valor: "2 a 3 horas" },
      { label: "Ingredientes típicos", valor: "Cholgas, choritos, almejas, cerdo ahumado, cordero, longaniza, milcao, chapalele" },
      { label: "Versión sin hoyo", valor: "Pulmay (cocido en olla)" },
      { label: "Dónde probarlo", valor: "Chiloé (Ancud, Castro, Dalcahue) y Puerto Montt" },
    ],
    faq: [
      { pregunta: "¿Qué significa la palabra curanto?", respuesta: "Viene del mapudungún curantü, que significa \"piedra caliente\"." },
      { pregunta: "¿Cuánto dura la cocción del curanto en hoyo?", respuesta: "Entre 2 y 3 horas, dependiendo de la cantidad de comida y de la temperatura de las piedras." },
      { pregunta: "¿Cuál es la diferencia entre curanto y pulmay?", respuesta: "El pulmay usa los mismos ingredientes pero se cocina en una olla en vez de en un hoyo bajo tierra." },
      { pregunta: "¿Dónde se puede comer curanto en la Patagonia chilena?", respuesta: "En Chiloé (Ancud, Castro, Dalcahue) y en restaurantes de Puerto Montt." },
      { pregunta: "¿Qué son el milcao y el chapalele?", respuesta: "Panes de papa tradicionales de Chiloé que acompañan el curanto: el milcao se hace con papa rallada y papa cocida, el chapalele es una masa de papa cocida al vapor." },
    ],
    relacionados: [
      { tipo: "destino", slug: "puerto-varas" },
      { tipo: "destino", slug: "chiloe" },
    ],
    wikipediaTitle: "Curanto",
  },
  {
    slug: "paila-marina-chilena-receta-historia",
    nombre: "Paila marina",
    pais: "CL",
    categoria: "plato",
    descripcion: [
      "La paila marina es una sopa o guiso de mariscos y pescado cocido en caldo, con base de cebolla, tomate, ajo y condimentos como ají de color, orégano y comino. Se sirve tradicionalmente en una paila, el recipiente de greda o metal que le da nombre al plato.",
      "Su origen exacto es incierto: una versión la sitúa en épocas prehispánicas, cuando los pueblos costeros preparaban caldos de mar en ollas de cobre; otra la ubica en la época colonial, cuando pescadores y mariscadores cocinaban en pailas de metal sobre fuego abierto lo que capturaban durante el día. En ambos casos, nació como una comida pensada para aprovechar la pesca fresca al volver de la faena.",
      "La base siempre incluye cebolla, tomate, ajo, ají de color, orégano y comino sofritos, más caldo de pescado y vino blanco. A eso se suman mariscos —choritos, almejas, machas, camarones— y algún pescado firme como congrio, merluza o salmón, agregado al final para que no se deshaga.",
      "En Chile existe la creencia popular de que ayuda a reponerse de la resaca: sin evidencia científica que lo respalde, es una tradición muy arraigada, sobre todo cada Año Nuevo en el Mercado Central de Santiago. El plato varía según la zona costera: en el centro del país (Valparaíso, Viña del Mar) suele llevar más variedad de mariscos, mientras que hacia el sur, cerca de Puerto Montt —puerta de entrada a la Patagonia chilena—, es habitual que incorpore pescados y algas propias de esas aguas frías.",
    ],
    datosExtra: [
      { label: "Base del caldo", valor: "Cebolla, tomate, ajo, ají de color, orégano, comino" },
      { label: "Mariscos habituales", valor: "Choritos, almejas, machas, camarones" },
      { label: "Pescado firme", valor: "Congrio, merluza o salmón" },
      { label: "Fama popular", valor: "Creencia de que ayuda con la resaca" },
      { label: "Zona de referencia sur", valor: "Puerto Montt" },
    ],
    faq: [
      { pregunta: "¿Qué significa \"paila\"?", respuesta: "Es el recipiente de greda o metal en el que tradicionalmente se sirve el plato." },
      { pregunta: "¿Es lo mismo que el caldillo de congrio?", respuesta: "No. El caldillo de congrio lleva solo congrio y papas; la paila marina suma una variedad de mariscos." },
      { pregunta: "¿De verdad sirve para la resaca?", respuesta: "Es una creencia popular muy extendida en Chile, sin respaldo científico, pero parte central de la tradición del plato." },
      { pregunta: "¿Qué mariscos lleva?", respuesta: "Generalmente choritos, almejas, machas y camarones, junto con un pescado firme como congrio, merluza o salmón." },
      { pregunta: "¿Se come todo el año?", respuesta: "Sí, aunque es especialmente popular en Año Nuevo y durante el verano austral." },
    ],
    wikipediaTitle: "Paila marina",
  },
  {
    slug: "torta-galesa-historia-receta-patagonia",
    nombre: "Torta galesa",
    pais: "AR",
    categoria: "postre",
    descripcion: [
      "La torta galesa es un budín oscuro y compacto hecho con manteca, azúcar negra, huevos, harina, especias (canela, jengibre, clavo de olor, nuez moscada) y una generosa cantidad de fruta seca —pasas, ciruelas, nueces y fruta abrillantada— macerada en licor. También se la conoce como torta negra galesa, por el color oscuro que le dan el azúcar negra y las especias.",
      "El 28 de julio de 1865, 162 inmigrantes galeses llegaron a Puerto Madryn a bordo del velero Mimosa, escapando de la presión cultural y religiosa que sufrían en Gales bajo dominio inglés. Se instalaron en el valle del río Chubut, donde debieron enfrentar escasez de alimentos y un clima árido muy distinto al de su tierra natal: la torta galesa nació de esa necesidad, una receta que se conservaba sin refrigeración gracias a la fruta seca, el azúcar negra y el alcohol.",
      "La tradición del té galés se mantiene viva en pueblos fundados por esos mismos colonos: Gaiman, Trevelin y, en menor medida, Trelew y Esquel. Sus casas de té —muchas llevadas por descendientes directos de los colonos del Mimosa— sirven la torta galesa como parte de una mesa de té completa que incluye scones y mermeladas caseras, y reciben cada año a miles de visitantes.",
      "Una receta clásica lleva manteca, azúcar negra, huevos, harina, pasas de uva, ciruelas pasas, nueces, fruta abrillantada, coñac y especias, horneada a 160 °C durante aproximadamente 1 hora y 15 minutos. La combinación de fruta seca y alcohol actúa como conservante natural, por lo que muchas reposteras patagónicas afirman que la torta no solo se conserva varias semanas sin heladera, sino que mejora de sabor con el paso de los días.",
    ],
    datosExtra: [
      { label: "Llegada de los colonos", valor: "28 de julio de 1865, velero Mimosa" },
      { label: "Inmigrantes originales", valor: "162 galeses" },
      { label: "Pueblos de referencia", valor: "Gaiman, Trevelin, Trelew, Esquel" },
      { label: "Horneado", valor: "160 °C, ~1h15" },
      { label: "Conservación", valor: "Varias semanas sin heladera" },
    ],
    faq: [
      { pregunta: "¿De dónde viene la torta galesa?", respuesta: "De los colonos galeses que llegaron a Chubut en 1865 a bordo del velero Mimosa." },
      { pregunta: "¿Cuánto dura la torta galesa?", respuesta: "Gracias a la fruta seca y el alcohol, se conserva varias semanas sin refrigeración e incluso mejora su sabor con el tiempo." },
      { pregunta: "¿Dónde se puede tomar el té galés tradicional?", respuesta: "En las casas de té de Gaiman, Trevelin y Esquel, en la provincia de Chubut." },
      { pregunta: "¿Qué diferencia hay entre la torta galesa y la torta negra galesa?", respuesta: "Son nombres para la misma preparación; \"torta negra\" hace referencia al color oscuro que le dan el azúcar negra y las especias." },
      { pregunta: "¿Lleva alcohol la receta original?", respuesta: "Sí, tradicionalmente coñac u otro licor, aunque existen versiones sin alcohol." },
    ],
    urlFuente: "https://www.argentina.gob.ar/jefatura/turismo/viaja-por-argentina/torta-galesa",
    relacionados: [
      { tipo: "gastronomia", slug: "kuchen-chileno-historia-tradicion" },
      { tipo: "destino", slug: "puerto-madryn" },
    ],
  },
  {
    slug: "descubri-el-mate-la-bebida-tradicional-de-sudamerica",
    nombre: "Mate",
    pais: "AR/CL",
    categoria: "bebida",
    descripcion: [
      "El mate es una infusión elaborada a partir de las hojas de la yerba mate (Ilex paraguariensis), planta nativa de Sudamérica. Se prepara colocando yerba en el recipiente que le da nombre, agregando agua caliente sin llegar a hervir, y se toma a través de una bombilla que filtra la infusión mientras se sorbe. No es exclusivo de la Patagonia sino de toda Sudamérica —Argentina, Uruguay, Paraguay, Brasil y Chile—, pero funciona como un símbolo cultural de la región.",
      "Lo que lo distingue es la mateína, un compuesto similar a la cafeína que da un efecto estimulante más suave y duradero, sin los nervios que puede provocar el café. La yerba aporta además antioxidantes y vitaminas B1, B2 y C.",
      "La preparación tradicional: se llena el mate hasta 3/4 partes con yerba, se inclina y se agita para que las hojas finas queden arriba, se humedece una parte con agua tibia (nunca hirviendo) para no quemarla, se coloca la bombilla firme del lado húmedo, y se ceba con agua entre 70 y 80 °C. En ronda, se toma todo antes de devolver el mate al cebador, sin saltear a nadie. Existen variantes como el mate dulce (con azúcar) o el mate mixto, combinando yerba con hierbas digestivas como menta, boldo o manzanilla.",
      "Se acompaña culturalmente con alimentos secos —bizcochitos de grasa, facturas, galletitas, alfajores— que ayudan a equilibrar el amargor de la yerba. Hoy se consigue yerba mate y mates artesanales en tiendas especializadas de Europa y Norteamérica, señal de su popularidad creciente fuera de Sudamérica.",
    ],
    datosExtra: [
      { label: "Nombre científico", valor: "Ilex paraguariensis" },
      { label: "Componente activo", valor: "Mateína" },
      { label: "Temperatura del agua", valor: "70–80 °C" },
      { label: "Instrumento para tomarlo", valor: "Bombilla" },
      { label: "Países de consumo tradicional", valor: "Argentina, Uruguay, Paraguay, Brasil, Chile" },
    ],
    faq: [
      { pregunta: "¿De dónde viene el mate y por qué es tan importante en la Patagonia?", respuesta: "Es una tradición enraizada en toda Sudamérica, especialmente en Argentina, Uruguay, Paraguay, Brasil y Chile, pero en la Patagonia se considera un símbolo cultural de la región." },
      { pregunta: "¿Qué planta se usa para hacer el mate?", respuesta: "Se elabora a partir de las hojas de la yerba mate, planta nativa de Sudamérica conocida científicamente como Ilex paraguariensis." },
      { pregunta: "¿Cómo se prepara correctamente el mate?", respuesta: "Se coloca yerba en el recipiente y se agrega agua caliente sin que llegue a hervir. Se toma a través de una bombilla, que filtra la yerba mientras se sorbe." },
      { pregunta: "¿Es el mate solo una bebida para compartir en grupo?", respuesta: "Aunque tradicionalmente es grupal, también es compañía habitual en momentos de soledad, trabajo o estudio." },
      { pregunta: "¿En qué temperatura se debe servir el agua para el mate?", respuesta: "El agua debe estar caliente pero sin llegar a hervir, entre 70 y 80 °C, ya que el agua hirviendo quema la yerba y afecta su sabor." },
      { pregunta: "¿Cuál es el instrumento especial que se necesita para tomar mate?", respuesta: "Una bombilla, un tubo generalmente de metal o caña que filtra las hojas de yerba mientras se sorbe." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2024/10/mate-con-mano-camping.jpg",
  },
  {
    slug: "llao-llao-patagonia",
    nombre: "Llao llao (hongo)",
    pais: "AR/CL",
    categoria: "ingrediente",
    metaTitle: "Llao llao (Cyttaria): qué es y cómo se consume según el CAA",
    metaDescription:
      "El llao llao (Cyttaria hariotii) crece sobre Nothofagus en los bosques andino-patagónicos. Qué dicen las fuentes oficiales y el Código Alimentario: crudo o cocido.",
    descripcion: [
      "El llao llao es el hongo Cyttaria hariotii, un parásito que crece sobre ñire, lenga y coihue (Nothofagus) en los bosques andino-patagónicos de Argentina y Chile. El Código Alimentario Argentino (CAA) autoriza el género Cyttaria como hongo silvestre comestible, para consumir crudo o cocido.",
      "Esta ficha reúne lo que publican fuentes oficiales —el CAA, el Ministerio del Medio Ambiente de Chile, el CIEFAP y el Ministerio de Agricultura—. Lo que ninguna de ellas informa sobre el llao llao (temporada en Argentina, recetas, permisos de recolección) no se afirma acá.",
    ],
    aviso:
      "Importante: no consumas un hongo que no identificaste con certeza. Esta ficha no reemplaza a un especialista. El CIEFAP advierte que no existen reglas para saber si un hongo es comestible: la única manera segura es identificarlo correctamente, y si hay dudas no hay que consumirlo hasta chequear su identidad con un especialista.",
    secciones: SECCIONES_LLAO_LLAO,
    datosExtra: [
      { label: "Nombre científico", valor: "Cyttaria hariotii (Ministerio del Medio Ambiente de Chile)" },
      { label: "Otros nombres", valor: "Llau-llau, llau-llao, laulau, dihueñe del coihue, dihueñe del ñire (Ministerio del Medio Ambiente de Chile)" },
      { label: "Árboles huésped", valor: "Nothofagus: ñire, lenga, coihue, entre otros (Ministerio del Medio Ambiente de Chile)" },
      { label: "Tamaño", valor: "Estromas de 2 a 5,8 cm de diámetro (Ministerio del Medio Ambiente de Chile)" },
      { label: "Modo de consumo (CAA)", valor: "Crudo o cocido" },
    ],
    faq: [
      { pregunta: "¿Qué es el hongo llao llao y dónde crece?", respuesta: "Es Cyttaria hariotii, un parásito de los bosques andino-patagónicos de Chile y Argentina que crece sobre ramas y troncos vivos de Nothofagus (entre ellos ñire, lenga y coihue) y forma tumores en esos árboles, según el Ministerio del Medio Ambiente de Chile." },
      { pregunta: "¿Se puede comer el llao llao?", respuesta: "Sí: el Código Alimentario Argentino autoriza el género Cyttaria como hongo silvestre comestible, y su artículo 1249 bis lo incluye en el modo de consumo «crudo o cocido». Solo si se identificó con certeza: ante la duda, no se consume." },
      { pregunta: "¿Cómo se reconoce?", respuesta: "El CAA lo describe como estromas globosos, blancos o amarillentos, de carne gelatinosa y firme. La ficha chilena agrega estromas de 2 a 5,8 cm de diámetro, amarillento-anaranjados cuando están frescos. Ninguna fuente oficial leída trae una guía de campo: si hay dudas, consultá a un especialista." },
      { pregunta: "¿Cuándo aparece?", respuesta: "La ficha chilena indica que los estromas se producen sobre todo de octubre a diciembre aproximadamente. Es una observación referida a Chile: no hay una fuente oficial argentina leída que dé fechas para la Patagonia argentina." },
      { pregunta: "¿Qué otros nombres recibe?", respuesta: "La ficha del Ministerio del Medio Ambiente de Chile registra llau-llau, llau-llao, laulau, dihueñe del coihue, dihueñe del ñire y auacik." },
      { pregunta: "¿Hace falta algún permiso para recolectarlo?", respuesta: "Las fuentes oficiales leídas no informan permisos ni restricciones. Consultá con la autoridad del lugar donde pensás recolectar." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2024/10/hongo-llao-llao.jpeg",
    relacionados: [
      { tipo: "gastronomia", slug: "hongo-de-pino-recoleccion-secado-usos" },
      { tipo: "gastronomia", slug: "recoleccion-morillas-patagonia-consejos" },
      { tipo: "destino", slug: "bariloche" },
    ],
  },
  {
    slug: "comprar-merken-en-la-patagonia",
    nombre: "Merkén",
    pais: "AR/CL",
    categoria: "condimento",
    metaTitle: "Merkén: Qué Es, Cómo Se Usa y Dónde Comprarlo en Patagonia",
    metaDescription:
      "El merkén es un ají ahumado mapuche, molido con sal. Qué es, cómo usarlo en carnes y guisos, marcas como Trallenko y Santa Juana y su precio de referencia.",
    descripcion: [
      "El merkén, también conocido como ají cacho de cabra ahumado, es un condimento tradicional de la cultura mapuche del sur de Chile y Argentina. Se elabora secando y ahumando un ají de sabor profundo y picante, que luego se muele junto con sal y, a veces, semillas de cilantro: ese proceso de ahumado es lo que le da su sabor característico.",
      "Su elaboración fue desarrollada por los mapuches como forma de preservar alimentos en un entorno de bajas temperaturas y alta humedad. Con el tiempo se extendió a la Patagonia argentina, donde realza ingredientes locales como el cordero patagónico o el salmón. Además del sabor, se le atribuyen propiedades antioxidantes por la vitamina C del ají, efecto antiinflamatorio y estimulante de la digestión, junto con una larga vida útil gracias al ahumado y la sal.",
      "En la cocina se usa al final de la cocción de carnes a la parrilla, en guisos y sopas para sumar profundidad, en salsas para untar, e incluso en combinación con chocolate en algunas propuestas de cocina gourmet. Se consigue en tiendas especializadas y mercados regionales de toda la Patagonia y también online; marcas reconocidas incluyen Trallenko y Santa Juana (Catirai). El precio de referencia ronda entre 8 y 15 dólares los 250 gramos, según la calidad y si el proceso de ahumado es artesanal.",
    ],
    datosExtra: [
      { label: "Nombre alternativo", valor: "Ají cacho de cabra ahumado" },
      { label: "Origen", valor: "Cultura mapuche" },
      { label: "Elaboración", valor: "Ají ahumado, secado y molido con sal" },
      { label: "Precio de referencia", valor: "USD 8–15 los 250 g" },
      { label: "Marcas conocidas", valor: "Trallenko, Santa Juana (Catirai)" },
    ],
    faq: [
      { pregunta: "¿Qué es exactamente el merkén y de dónde proviene?", respuesta: "Es un condimento tradicional mapuche del sur de Chile y Argentina, elaborado secando y ahumando un ají picante que luego se muele con sal y a veces semillas de cilantro." },
      { pregunta: "¿Por qué el merkén es tan popular en la cocina patagónica?", respuesta: "Por su capacidad de adaptarse a distintos platos y resaltar sabores autóctonos, especialmente carnes y pescados locales." },
      { pregunta: "¿En qué tipos de comidas se puede usar?", respuesta: "En carnes, pescados, sopas, salsas e incluso postres como el chocolate con merkén." },
      { pregunta: "¿Cuál es el proceso tradicional de elaboración?", respuesta: "Se secan y ahúman ajíes picantes, que luego se muelen junto con sal y ocasionalmente semillas de cilantro." },
      { pregunta: "¿El merkén tiene otro nombre?", respuesta: "Sí, también se lo conoce como \"ají cacho de cabra ahumado\", por la forma del ají utilizado." },
      { pregunta: "¿Cuánto tiempo lleva siendo parte de la cultura patagónica?", respuesta: "Ha sido parte de la cultura mapuche durante siglos y se ha integrado a la gastronomía patagónica de ambos lados de la cordillera." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2024/10/comprar-merken-en-la-patagonia.jpg",
    relacionados: [{ tipo: "gastronomia", slug: "cordero-patagonico" }, { tipo: "destino", slug: "pucon" }],
  },
  {
    slug: "recoleccion-morillas-patagonia-consejos",
    nombre: "Morillas",
    pais: "AR/CL",
    categoria: "ingrediente",
    metaTitle: "Morillas (Morchella) en Patagonia: Dónde Crecen y Cómo Comerlas",
    metaDescription:
      "Morillas (Morchella) en la Patagonia: dónde crecen, cómo se consumen según el Código Alimentario Argentino (cocidas, mínimo 10 minutos) y cómo se limpian y conservan.",
    descripcion: [
      "Las morillas (género Morchella) son hongos silvestres comestibles que, según un estudio de investigadores del CIEFAP y del CONICET, se asocian en la Patagonia argentina a bosques nativos de ciprés de la cordillera (Austrocedrus chilensis) y de ñire (Nothofagus antarctica), y también a coníferas exóticas. El Código Alimentario Argentino (CAA) fija que se consumen cocidas, mínimo 10 minutos.",
      "Esta ficha reúne lo que publican fuentes oficiales —el CAA, el CIEFAP y el Ministerio de Agricultura—: cómo se consumen, cómo se limpian y cómo se conservan. Lo que ninguna de esas fuentes informa sobre las morillas (fechas de temporada, precios, técnicas para encontrarlas) no se afirma acá.",
    ],
    aviso:
      "Importante: no consumas un hongo que no identificaste con certeza. Esta ficha no reemplaza a un especialista. El CIEFAP advierte que no existen reglas para saber si un hongo es comestible, que hay géneros con especies comestibles y venenosas, y que la única manera segura es identificarlo correctamente: si hay dudas, no hay que consumirlo hasta chequear su identidad con un especialista.",
    secciones: SECCIONES_MORILLAS,
    datosExtra: [
      { label: "Género", valor: "Morchella" },
      { label: "Hábitat en la Patagonia", valor: "Bosques nativos de ciprés de la cordillera y de ñire, y coníferas exóticas (Pildain et al., 2014, CONICET)" },
      { label: "Modo de consumo (CAA)", valor: "Cocidos mínimo 10 minutos" },
      { label: "Cantidad (CAA)", valor: "Rótulo: «Se recomienda no consumir más de 100 g o su equivalente en seco, puede causar intolerancias»" },
      { label: "Venta (CAA)", valor: "Prohibida la venta al detalle o al peso" },
    ],
    faq: [
      { pregunta: "¿Cómo se consumen las morillas según el Código Alimentario Argentino?", respuesta: "El art. 1249 bis del CAA (texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025) fija para Morchella conica, M. elata, M. esculenta, M. intermedia y M. hortensis el modo de consumo «cocidos mínimo 10 minutos»." },
      { pregunta: "¿Se pueden comer crudas las morillas?", respuesta: "El CAA no las contempla para consumo en crudo: el modo de consumo que fija es «cocidos mínimo 10 minutos»." },
      { pregunta: "¿Dónde crecen las morillas en la Patagonia?", respuesta: "Según un estudio de investigadores del CIEFAP y del CONICET (Pildain, Visnovsky y Barroetaveña, 2014), en la Patagonia argentina se asocian a bosques nativos de ciprés de la cordillera (Austrocedrus chilensis) y de ñire (Nothofagus antarctica), y a varias coníferas exóticas; un linaje se recolectó en bosques nativos quemados." },
      { pregunta: "¿En qué época se recolectan las morillas en la Patagonia?", respuesta: "Las fuentes oficiales consultadas (CAA, CIEFAP, Ministerio de Agricultura) no informan fechas de fructificación de las morillas, por eso esta ficha no las indica." },
      { pregunta: "¿Cuánta morilla se recomienda consumir?", respuesta: "El CAA exige que los productos con Morchella lleven en el rótulo la leyenda «Se recomienda no consumir más de 100 g o su equivalente en seco, puede causar intolerancias»." },
      { pregunta: "¿Se pueden comprar morillas al peso?", respuesta: "No: el CAA prohíbe la venta al detalle o al peso de Morchella." },
      { pregunta: "¿Cómo se limpian las morillas?", respuesta: "Las fuentes oficiales dan indicaciones generales para hongos. El CIEFAP recomienda limpiarlos en el campo con cuchillo y cepillo y usar la menor cantidad de agua posible; la Ficha 42 del Ministerio de Agricultura, limpiarlos con un trapo o cepillo suave, lavarlos con agua fría sin remojarlos y no pelarlos." },
      { pregunta: "¿Qué hago si no estoy seguro de que sea una morilla?", respuesta: "No consumirla. Según el CIEFAP, si hay dudas sobre la identidad de un hongo no hay que consumirlo hasta chequearla con un especialista, porque identificar el género no garantiza que sea comestible." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2024/06/hongo-morilla.jpg",
    relacionados: [
      { tipo: "gastronomia", slug: "hongo-de-pino-recoleccion-secado-usos" },
      { tipo: "gastronomia", slug: "llao-llao-patagonia" },
    ],
  },
  {
    slug: "hongo-de-pino-recoleccion-secado-usos",
    nombre: "Hongo de pino",
    pais: "AR",
    categoria: "ingrediente",
    metaTitle: "Hongo de Pino (Suillus luteus): Cómo se Seca y se Consume",
    metaDescription:
      "Hongo de pino (Suillus luteus) en la Patagonia: cómo se reconoce, cuándo se recolecta, cómo se limpia, se seca y se consume (cocido o desecado), según el CIEFAP y el CAA.",
    descripcion: [
      "El hongo de pino (Suillus luteus) es un hongo comestible que, en la Patagonia, fructifica sobre todo en otoño en plantaciones de pino ponderosa y radiata de Río Negro, Chubut y Neuquén (CIEFAP). Según el Código Alimentario Argentino se consume cocido y desecado: no se come crudo.",
      "Esta ficha reúne lo que publican fuentes oficiales —el CIEFAP, el Ministerio de Agricultura y el Código Alimentario Argentino—: cómo se reconoce, cuándo se recolecta, cómo se limpia, se seca y se conserva.",
    ],
    aviso:
      "Importante: no consumas un hongo que no identificaste con certeza. Esta ficha no reemplaza a un especialista. El CIEFAP advierte que no existen reglas para saber si un hongo es comestible: la única manera segura es identificarlo correctamente, y si hay dudas no hay que consumirlo hasta chequear su identidad con un especialista. Hay especies parecidas que son tóxicas.",
    secciones: SECCIONES_HONGO_DE_PINO,
    datosExtra: [
      { label: "Nombre científico", valor: "Suillus luteus" },
      { label: "Otros nombres", valor: "Hongo del pino, boletus (CIEFAP)" },
      { label: "Temporada", valor: "Otoño, y eventualmente primaveras lluviosas (CIEFAP)" },
      { label: "Hábitat", valor: "Plantaciones de pino ponderosa y radiata, en simbiosis con sus raíces (CIEFAP)" },
      { label: "Modo de consumo (CAA)", valor: "Cocidos y desecados" },
    ],
    faq: [
      { pregunta: "¿Cómo se consume el hongo de pino según el Código Alimentario Argentino?", respuesta: "El art. 1249 bis del CAA (texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025) fija para Suillus luteus el modo de consumo «cocidos y desecados». El CIEFAP indica que debe consumirse luego de secado o, si es fresco, bien cocido." },
      { pregunta: "¿Cómo se limpian los hongos de pino?", respuesta: "Según el CIEFAP, conviene limpiarlos en el campo con cuchillo y cepillo, usar la menor cantidad de agua posible y retirar la cutícula viscosa del sombrero; a veces también hay que sacar la esponja que tiene restos de hojas o tierra." },
      { pregunta: "¿Cómo se secan los hongos de pino?", respuesta: "El CIEFAP recomienda cortarlos en fetas de aproximadamente 0,5 cm y ponerlos en una fuente de calor: luz solar, un calefactor, un deshidratador de verduras o una sala de secado." },
      { pregunta: "¿Cuánto duran los hongos de pino frescos y secos?", respuesta: "Según el CIEFAP, en heladera a 4 °C duran como máximo 7 días. Los secos se conservan por largo tiempo y, según la Ficha 42 del Ministerio de Agricultura, se almacenan durante meses; ninguna de las dos fuentes da un plazo máximo para los secos." },
      { pregunta: "¿Cuándo es la temporada de hongos de pino en la Patagonia?", respuesta: "Según el CIEFAP, aparecen con mayor frecuencia y abundancia en otoño y eventualmente en primaveras lluviosas." },
      { pregunta: "¿Con qué hongo se puede confundir el hongo de pino?", respuesta: "El CIEFAP advierte de Tricholoma muricatum, una especie tóxica que desde arriba parece un Suillus pero tiene laminillas blancas en lugar de la esponja amarilla. Ante cualquier duda, hay que consultar con un especialista y no consumirlo." },
      { pregunta: "¿Dónde crece el hongo de pino?", respuesta: "Es un hongo micorrícico: en la Patagonia fructifica en plantaciones de pino ponderosa y radiata de Río Negro, Chubut y Neuquén, en sitios con mucha materia orgánica y humedad en el suelo (CIEFAP)." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2024/06/patagonia-honos-de-pino-7.jpg",
    relacionados: [
      { tipo: "gastronomia", slug: "hongos-de-pino-en-escabeche" },
      { tipo: "gastronomia", slug: "llao-llao-patagonia" },
      { tipo: "gastronomia", slug: "recoleccion-morillas-patagonia-consejos" },
    ],
  },
  {
    slug: "hongos-de-pino-en-escabeche",
    nombre: "Hongos de pino en escabeche",
    pais: "AR",
    categoria: "conserva",
    metaTitle: "Hongos de Pino en Escabeche: Qué Son y Cómo Se Usan",
    metaDescription:
      "Hongos de pino en escabeche: cómo se consumen según el Código Alimentario Argentino, lo que publica el Ministerio de Agricultura y los riesgos de la conserva casera según el Senasa.",
    descripcion: [
      "En la Patagonia, donde los bosques de coníferas cubren vastas extensiones y la cultura del forrajeo silvestre resurgió con fuerza, los hongos de pino en escabeche se ganaron un lugar propio en la cocina regional. Es una preparación que conserva los sabores de temporada y aprovecha, de forma ancestral y sustentable, lo que ofrece el bosque.",
      "Se elabora con hongos de pino recolectados en otoño, cubiertos en una marinada de vinagre y especias. Además del hongo de pino, se usan otras variedades como girgolas, portobellos o champiñones. Es un aperitivo habitual en picadas y bruschettas, y un acompañamiento clásico de otros platos.",
    ],
    aviso:
      "Importante: las conservas caseras tienen riesgos para la salud, entre ellos el botulismo, y los hongos silvestres deben estar bien identificados. Lo que sigue reproduce lo que dicen las fuentes oficiales citadas y no reemplaza el asesoramiento técnico: antes de preparar o conservar hongos en casa, consultá al Senasa y a los ministerios de Salud.",
    secciones: SECCIONES_ESCABECHE,
    datosExtra: [
      { label: "Ingrediente base", valor: "Hongo de pino" },
      { label: "Temporada de recolección", valor: "Otoño" },
      { label: "Otros hongos usables", valor: "Girgolas, portobellos, champiñones" },
    ],
    faq: [
      { pregunta: "¿Qué tipos de hongos se usan para escabeche?", respuesta: "Los más comunes son los de pino, girgolas, portobellos y champiñones." },
      { pregunta: "¿Cómo se debe consumir el hongo de pino según el Código Alimentario Argentino?", respuesta: "El art. 1249 bis del CAA (texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025) fija para Suillus luteus el modo de consumo «cocidos y desecados»." },
      { pregunta: "¿Qué dice el Senasa sobre los escabeches caseros y el botulismo?", respuesta: "El Senasa advierte que los escabeches con un pH final igual o mayor a 4,5 permiten el desarrollo de las toxinas de Clostridium botulinum, y recomienda elegir conservas con las aprobaciones sanitarias (RNE y RNPA)." },
      { pregunta: "¿Hay una receta oficial de hongos al escabeche?", respuesta: "El Ministerio de Agricultura publica una receta general de hongos al escabeche en la Ficha 42 «Hongos comestibles» (2015), que esta ficha no reproduce. El documento no informa el pH final ni un tratamiento térmico de esterilización, y no indica cuánto se conserva el escabeche." },
      { pregunta: "¿Dónde se consiguen hongos de pino en Argentina?", respuesta: "Se recolectan en otoño en la Patagonia o se compran a productores locales." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2025/06/hongos-de-pino-en-escabeche-outdoor-patagonia.jpg",
    relacionados: [{ tipo: "gastronomia", slug: "hongo-de-pino-recoleccion-secado-usos" }],
  },
  {
    slug: "mermelada-rosa-mosqueta-patagonica",
    nombre: "Mermelada de rosa mosqueta",
    pais: "AR",
    categoria: "conserva",
    descripcion: [
      "La mermelada de rosa mosqueta es uno de los productos más emblemáticos de la Patagonia argentina: se elabora con el fruto (escaramujo) de la rosa mosqueta, una planta introducida desde Europa que crece de forma silvestre en la región. Es un clásico de la mesa patagónica.",
      "Existen variantes elaboradas con miel o stevia en vez de azúcar. Se diferencia de la jalea de rosa mosqueta en que esta última se hace solo con el jugo del fruto, mientras que la mermelada conserva parte de la pulpa.",
    ],
    secciones: SECCIONES_MERMELADA,
    datosExtra: [
      { label: "Fruto utilizado", valor: "Escaramujo de la rosa mosqueta" },
      { label: "Origen de la planta", valor: "Introducida desde Europa" },
      { label: "Zona de referencia", valor: "Bariloche, El Bolsón, Esquel" },
      { label: "Variante sin azúcar", valor: "Con miel o stevia" },
    ],
    faq: [
      { pregunta: "¿Qué diferencia hay entre la mermelada y la jalea de mosqueta?", respuesta: "La jalea se hace solo con el jugo del fruto, mientras que la mermelada conserva parte de la pulpa." },
      { pregunta: "¿Se puede hacer sin azúcar?", respuesta: "Sí, se puede elaborar con miel o stevia manteniendo su sabor característico." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2025/10/rosa-mosqueta-1-1.jpg",
    relacionados: [{ tipo: "destino", slug: "bariloche" }],
  },
  {
    slug: "kuchen-chileno-historia-tradicion",
    nombre: "Kuchen",
    pais: "CL",
    categoria: "postre",
    descripcion: [
      "El kuchen es un postre de origen alemán —tipo torta— que se convirtió en un símbolo gastronómico de la Patagonia chilena, con variantes como el plum kuchen (de ciruelas), el kaesekuchen (torta de queso) y el tradicional baum kuchen. Llegó de la mano de los colonos alemanes que se instalaron en la región durante el siglo XIX, y hoy conecta la identidad patagónica con esas raíces europeas.",
      "La colonización alemana del sur de Chile se organizó formalmente a partir de un decreto del gobierno chileno del 27 de junio de 1853, que impulsó la llegada de inmigrantes a la cuenca del lago Llanquihue. Puerto Varas se fundó el 12 de febrero de 1854 con los primeros colonos alemanes instalados en el sector La Fábrica, y Frutillar se fundó el 23 de noviembre de 1856 con 47 familias alemanas asentadas a orillas del lago por orden del entonces presidente Manuel Montt. Esas comunidades trajeron consigo sus recetas de repostería, entre ellas el kuchen.",
      "La versión patagónica se adapta con frutos locales —ciruelas, murtillas, frambuesas— y técnicas propias de la región, aunque mantiene la base de masa y relleno del kuchen alemán original. Ciudades como Frutillar, Puerto Varas y Puerto Montt, todas de fuerte impronta de colonización alemana, son reconocidas por sus pastelerías y cafés especializados en kuchen.",
    ],
    secciones: SECCIONES_KUCHEN,
    datosExtra: [
      { label: "Origen", valor: "Colonización alemana, siglo XIX" },
      { label: "Decreto de colonización", valor: "27 de junio de 1853" },
      { label: "Fundación de Frutillar", valor: "23 de noviembre de 1856, 47 familias alemanas" },
      { label: "Variantes", valor: "Plum kuchen, kaesekuchen, baum kuchen" },
      { label: "Frutos locales usados", valor: "Ciruela, murtilla, frambuesa" },
      { label: "Dónde probarlo", valor: "Frutillar, Puerto Varas, Puerto Montt" },
    ],
    faq: [
      { pregunta: "¿Qué es el kuchen?", respuesta: "Es un postre alemán, tipo torta, muy popular en la Patagonia chilena, con variantes que incluyen frutas, quesos y masas dulces." },
      { pregunta: "¿Qué es un kuchen en Chile?", respuesta: "En el sur de Chile, particularmente en la zona de los lagos, \"kuchen\" es como se conoce a la torta alemana tradicional heredada de los colonos del siglo XIX, adaptada con frutos locales como ciruela, murtilla o frambuesa." },
      { pregunta: "¿Por qué el kuchen es tan importante en la Patagonia chilena?", respuesta: "Por la fuerte influencia de la inmigración alemana que llegó a la cuenca del lago Llanquihue a partir de 1853, cuyas tradiciones gastronómicas se fusionaron con ingredientes locales." },
      { pregunta: "¿Cuándo llegaron los colonos alemanes que trajeron el kuchen?", respuesta: "El proceso se formalizó con un decreto de 1853; Puerto Varas se fundó en 1854 y Frutillar en 1856, ambas por colonos alemanes que se instalaron a orillas del lago Llanquihue." },
      { pregunta: "¿Dónde probar el mejor kuchen en la Patagonia?", respuesta: "Ciudades como Frutillar, Puerto Varas y Puerto Montt son reconocidas por sus pastelerías y cafés con buen kuchen." },
      { pregunta: "¿El kuchen patagónico tiene variaciones respecto al original alemán?", respuesta: "Sí, se adapta con frutos locales como ciruelas, murtillas y frambuesas, con técnicas y sabores propios de la región." },
      { pregunta: "¿Se puede preparar kuchen en casa fácilmente?", respuesta: "Sí, existen recetas simples para horno casero con ingredientes accesibles." },
    ],
    coverImageUrl: "https://outdoorpatagonia.dreamhosters.com/wp-content/uploads/2025/06/kuchen-de-Frutos-Rojos.jpg",
    relacionados: [{ tipo: "gastronomia", slug: "torta-galesa-historia-receta-patagonia" }, { tipo: "destino", slug: "puerto-varas" }],
  },
  {
    slug: "trucha-patagonica-recetas-pesca",
    nombre: "Trucha patagónica",
    pais: "AR/CL",
    categoria: "plato",
    descripcion: [
      "La trucha no es nativa de la Patagonia: se introdujo en lagos y ríos de Argentina y Chile durante las dos primeras décadas del siglo XX para desarrollar la pesca deportiva. Las especies que mejor se adaptaron fueron la arcoíris, la de arroyo, la marrón y la de lago, que encontraron en las aguas frías y muy oxigenadas de la cordillera un ambiente ideal para prosperar.",
      "La pesca con mosca es la tradición asociada a la trucha patagónica: la temporada se abre en noviembre y se extiende hasta mayo, con lagos, ríos y arroyos de ambos países como destino de pescadores de todo el mundo. Hoy existen guías y excursiones pensadas para quienes nunca pescaron.",
      "En la cocina se prepara de muchas formas: a la parrilla —la más tradicional—, a la plancha, al horno, en escabeche, en ceviche, en paté, en carpaccio o confitada. La trucha ahumada artesanal es el producto emblemático de la región: se elabora sobre todo con trucha arcoíris de criadero, criada sin antibióticos ni vacunas, ahumada en frío o caliente según el productor.",
    ],
    datosExtra: [
      { label: "Especies principales", valor: "Arcoíris, arroyo, marrón, de lago" },
      { label: "Introducción a la región", valor: "Primeras dos décadas del siglo XX" },
      { label: "Temporada de pesca", valor: "Noviembre a mayo" },
      { label: "Preparación más tradicional", valor: "A la parrilla" },
      { label: "Producto emblemático", valor: "Trucha ahumada artesanal" },
    ],
    faq: [
      { pregunta: "¿De dónde viene la trucha de la Patagonia?", respuesta: "Fue introducida a principios del siglo XX para desarrollar la pesca deportiva; no es una especie nativa de la región." },
      { pregunta: "¿Cuándo es la temporada de pesca?", respuesta: "De noviembre a mayo, según la provincia o región." },
      { pregunta: "¿Cómo se prepara tradicionalmente?", respuesta: "A la parrilla es la forma más tradicional, aunque también se prepara a la plancha, al horno, ahumada o en ceviche." },
      { pregunta: "¿Qué es la trucha ahumada patagónica?", respuesta: "Un producto artesanal elaborado con trucha arcoíris de criadero, ahumada en frío o caliente, muy asociado a la región de los lagos." },
      { pregunta: "¿Se puede pescar sin experiencia previa?", respuesta: "Sí, hay guías y excursiones de pesca con mosca pensadas para principiantes en toda la Patagonia." },
    ],
    wikipediaTitle: "Trucha arcoíris",
    pexelsQuery: "grilled trout fish dish",
  },
  {
    slug: "centolla-patagonica",
    nombre: "Centolla",
    pais: "AR/CL",
    categoria: "plato",
    descripcion: [
      "La centolla patagónica (Lithodes santolla) —también llamada centolla magallánica o centolla austral— es un crustáceo que vive en el lecho marino de las aguas frías del extremo sur de Sudamérica, y uno de los productos gastronómicos más asociados a Tierra del Fuego y la región de Magallanes.",
      "En Chile, la temporada extractiva en Magallanes va del 15 de julio al 15 de diciembre; está prohibida su captura (veda) entre el 1 de marzo y el 30 de junio. Se pesca sobre todo en invierno, cuando la calidad de su carne es óptima. Su extracción es una actividad económica clave para las localidades del archipiélago fueguino.",
      "La forma más simple de comerla es al vapor o hervida, con una salsa de mantequilla y ajo o apenas un toque de limón. En Punta Arenas, el plato clásico es el chupe de centolla, horneado en plato de greda con la pulpa, crema y queso parmesano. También se la encuentra en ensaladas, cazuelas, pastas rellenas, gratinados, sopas, empanadas y sushi.",
    ],
    datosExtra: [
      { label: "Nombre científico", valor: "Lithodes santolla" },
      { label: "Temporada extractiva (Magallanes)", valor: "15 de julio a 15 de diciembre" },
      { label: "Veda", valor: "1 de marzo a 30 de junio" },
      { label: "Preparación clásica", valor: "Chupe de centolla (Punta Arenas)" },
      { label: "Zona de referencia", valor: "Tierra del Fuego, Magallanes" },
    ],
    faq: [
      { pregunta: "¿Qué es la centolla magallánica?", respuesta: "Un crustáceo (Lithodes santolla) que vive en el lecho marino del extremo sur de Sudamérica, muy asociado a la gastronomía de Tierra del Fuego y Magallanes." },
      { pregunta: "¿Cuándo es la temporada de centolla?", respuesta: "En la región de Magallanes, la temporada extractiva va del 15 de julio al 15 de diciembre; está vedada del 1 de marzo al 30 de junio." },
      { pregunta: "¿Cómo se prepara la centolla?", respuesta: "Al vapor o hervida, con mantequilla, ajo y limón; en Punta Arenas el clásico es el chupe de centolla, horneado con crema y parmesano." },
      { pregunta: "¿Dónde se consigue fresca?", respuesta: "En Tierra del Fuego y la región de Magallanes, sobre todo durante la temporada extractiva de invierno." },
      { pregunta: "¿Por qué es tan cara?", respuesta: "Por la dificultad y estacionalidad de su captura, y por la veda que protege su reproducción durante buena parte del año." },
    ],
    pexelsQuery: "king crab seafood dish",
    relacionados: [
      { tipo: "destino", slug: "ushuaia" },
      { tipo: "destino", slug: "puerto-natales" },
      { tipo: "destino", slug: "punta-arenas" },
    ],
  },
  {
    slug: "carnes-de-caza-patagonicas-guanaco-liebre",
    nombre: "Carnes de caza: guanaco y liebre",
    pais: "AR/CL",
    categoria: "plato",
    descripcion: [
      "El guanaco (Lama guanicoe) fue la presa central de la dieta tehuelche: un pueblo cazador-recolector que basaba su alimentación en guanacos, ñandúes y aves, cazados en las estepas de Chubut, Santa Cruz y el centro de Río Negro. Se conserva hasta hoy la costumbre de preparar charqui de guanaco —carne salada y secada al sol— y algunos restaurantes patagónicos ofrecen milanesas de guanaco. Es una carne magra, de sabor intenso y algo dulzón, sin la grasa intramuscular del vacuno: aporta 24 gramos de proteína cada 100 gramos, más que la carne vacuna o el pollo, con bajo contenido de colesterol y de grasa visible.",
      "La liebre europea (Lepus europaeus) llegó en cambio en 1888, introducida desde Alemania para fomentar la caza deportiva en Río Negro y Santa Fe. Su enorme capacidad reproductiva la convirtió en plaga agrícola en gran parte de Argentina y Chile, lo que impulsó una industria frigorífica de exportación: Argentina es hoy el primer exportador mundial de carne de liebre, sobre todo a la Unión Europea. Su carne es oscura, casi negruzca, muy distinta a los tonos pálidos del conejo. La preparación tradicional es la \"liebre a la patagónica\": se macera la carne en vino tinto con laurel, perejil, zanahoria y apio durante unas 12 horas antes de cocinarla.",
    ],
    datosExtra: [
      { label: "Guanaco — proteína", valor: "24 g cada 100 g" },
      { label: "Guanaco — preparación tradicional", valor: "Charqui, milanesas" },
      { label: "Liebre — introducción", valor: "1888, desde Alemania" },
      { label: "Liebre — estatus", valor: "Especie exótica invasora / plaga agrícola" },
      { label: "Liebre — preparación clásica", valor: "Liebre a la patagónica (macerada en vino tinto)" },
    ],
    faq: [
      { pregunta: "¿A qué sabe la carne de guanaco?", respuesta: "Es una carne magra, de sabor intenso y algo dulzón, sin la grasa intramuscular característica del vacuno." },
      { pregunta: "¿Qué es el charqui de guanaco?", respuesta: "Carne de guanaco salada y secada al sol, una técnica de conservación de origen tehuelche que se mantiene hasta hoy." },
      { pregunta: "¿Por qué hay tanta liebre europea en la Patagonia?", respuesta: "Fue introducida en 1888 para caza deportiva y, por su alta capacidad reproductiva, se convirtió en una especie invasora que hoy se considera plaga agrícola." },
      { pregunta: "¿Argentina exporta carne de liebre?", respuesta: "Sí, es el primer exportador mundial de carne de liebre, principalmente a la Unión Europea." },
      { pregunta: "¿Cómo se prepara la liebre a la patagónica?", respuesta: "Se macera la carne en vino tinto con laurel, perejil, zanahoria y apio durante unas 12 horas antes de cocinarla." },
    ],
    pexelsQuery: "grilled game meat dish",
    relacionados: [
      { tipo: "fauna", slug: "guanaco" },
      { tipo: "gastronomia", slug: "cordero-patagonico" },
    ],
  },
  {
    slug: "tortas-fritas-patagonicas",
    nombre: "Tortas fritas",
    pais: "AR",
    categoria: "postre",
    descripcion: [
      "Las tortas fritas son masas simples de harina, agua o leche y grasa (o manteca), fritas en abundante aceite o grasa hasta dorarse, con un corte característico en el centro. Su origen se remonta al kreppel alemán, que llegó a Sudamérica con la colonización europea y se arraigó en Argentina y Uruguay hasta volverse un clásico propio.",
      "En Argentina, y especialmente en el campo patagónico, adquirieron identidad propia gracias a la vida gaucha: una preparación simple, barata y rendidora, hecha con lo que hubiera a mano —harina, agua y grasa del ganado—. La tradición de hacerlas en los días de lluvia viene de esa misma lógica campestre: se dice que los gauchos aprovechaban el agua de lluvia recolectada para amasar. Se comen recién hechas, espolvoreadas con azúcar o sal, y son un acompañamiento clásico del mate o el café con leche en las tardes de mal tiempo.",
    ],
    datosExtra: [
      { label: "Origen", valor: "Kreppel alemán, adaptado en el Río de la Plata" },
      { label: "Ingredientes base", valor: "Harina, agua o leche, grasa o manteca" },
      { label: "Tradición asociada", valor: "Días de lluvia, acompañadas con mate" },
      { label: "Variantes", valor: "Dulces (con azúcar) o saladas" },
    ],
    faq: [
      { pregunta: "¿De dónde vienen las tortas fritas?", respuesta: "Su origen se remonta al kreppel alemán, que llegó con la colonización europea y se convirtió en un clásico propio de Argentina y Uruguay." },
      { pregunta: "¿Por qué se comen los días de lluvia?", respuesta: "Es una tradición del campo: se dice que los gauchos aprovechaban el agua de lluvia recolectada para amasar la masa." },
      { pregunta: "¿Qué ingredientes lleva la receta clásica?", respuesta: "Harina, agua, grasa o manteca y una pizca de sal; las versiones de campo usan grasa derretida tanto en la masa como para freír." },
      { pregunta: "¿Se comen dulces o saladas?", respuesta: "Ambas versiones existen: espolvoreadas con azúcar, o simplemente con sal, según la región y la costumbre familiar." },
      { pregunta: "¿Con qué se acompañan tradicionalmente?", respuesta: "Con mate o café con leche, como parte de la merienda." },
    ],
    wikipediaTitle: "Torta frita",
    pexelsQuery: "fried dough pastry argentina",
  },
  {
    slug: "salmon-a-lo-pobre",
    nombre: "Salmón a lo pobre",
    pais: "CL",
    categoria: "plato",
    descripcion: [
      "El salmón a lo pobre es la versión con pescado de los clásicos platos \"a lo pobre\" de la cocina chilena, que combinan una proteína a la plancha con papas fritas, cebolla salteada y uno o dos huevos fritos encima. El nombre y el formato vienen del bistec a lo pobre, popularizado en Santiago a principios del siglo XX —posiblemente con influencia de la cocina francesa— y asociado por la tradición al campo chileno y a las zonas ganaderas del Maule.",
      "La versión con salmón reemplaza el bistec por un filete de salmón, manteniendo los acompañamientos tradicionales: es una manera de acercar un plato de identidad muy chilena a quienes prefieren pescado antes que carne roja.",
    ],
    datosExtra: [
      { label: "Base del plato", valor: "Papas fritas, cebolla salteada, huevo frito" },
      { label: "Origen del formato", valor: "Bistec a lo pobre, Santiago, principios del siglo XX" },
      { label: "Variante", valor: "Filete de salmón en vez de carne vacuna" },
    ],
    faq: [
      { pregunta: "¿Qué lleva el salmón a lo pobre?", respuesta: "Un filete de salmón a la plancha o a la mantequilla, acompañado de papas fritas, cebolla salteada y huevo frito." },
      { pregunta: "¿De dónde viene el nombre \"a lo pobre\"?", respuesta: "Del bistec a lo pobre, un plato popularizado en Santiago a principios del siglo XX que combina una proteína simple con papas, cebolla y huevo." },
      { pregunta: "¿Es un plato tradicional o una variación moderna?", respuesta: "Es una variación relativamente reciente del bistec a lo pobre, que reemplaza la carne vacuna por salmón." },
    ],
    pexelsQuery: "salmon steak with fries and egg",
  },
]

export function getGastronomiaEntry(slug: string): GastronomiaEntry | undefined {
  return GASTRONOMIA_CATALOG.find((e) => e.slug === slug)
}
