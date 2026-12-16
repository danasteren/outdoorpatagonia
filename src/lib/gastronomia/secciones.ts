import type { GastronomiaSeccion } from "./catalog"

const BO_CAA_2025 = "https://www.boletinoficial.gob.ar/detalleAviso/primera/322986/1"
const FICHA_42 = "https://alimentosargentinos.magyp.gob.ar/HomeAlimentos/Nutricion/fichaspdf/Ficha_42_Hongoscomestibles.pdf"
const SENASA_BOTULISMO = "https://www.argentina.gob.ar/node/356889"
const GUIA_BOTULISMO_2016 = "https://www.mendoza.gov.ar/salud/wp-content/uploads/sites/16/2016/01/Guia-Botulismo-Alimentario-2016.pdf"
const CIEFAP_HONGOS = "https://rionegro.gov.ar/download/archivos/00012533.pdf"
const MMA_LLAO = "https://clasificacionespecies.mma.gob.cl/wp-content/uploads/2025/03/Cyttaria_hariotii_20RCE_PAC.pdf"
const RIO_NEGRO_BOTULISMO = "https://rionegro.gov.ar/articulo/57263/recomendaciones-para-prevenir-el-botulismo"

/**
 * Cuerpo largo de las fichas, con texto ya publicado en los artículos recuperados
 * (seo/articles/recuperados/). Sin datos nuevos.
 */

export const SECCIONES_KUCHEN: GastronomiaSeccion[] = [
  {
    id: "origen-del-kuchen",
    titulo: "Origen del kuchen y su llegada a la Patagonia",
    parrafos: [
      "El término kuchen proviene del alemán y significa literalmente «torta» o «pastel». Su tradición se remonta a siglos atrás en Alemania, donde cada región desarrolló sus propias versiones, desde tortas de frutas hasta preparaciones más complejas como el baumkuchen, un pastel en capas que recuerda a un árbol.",
      "En el siglo XIX, tras la colonización alemana en el sur de Chile —especialmente en las regiones de Los Lagos y Los Ríos, dentro del territorio patagónico chileno—, los colonos trajeron consigo sus costumbres, entre ellas la gastronomía. El kuchen se incorporó rápidamente a la dieta local, adaptándose a ingredientes autóctonos y al gusto regional, consolidándose como una tradición culinaria patagónica que aún hoy se celebra.",
      "Dato curioso: la ciudad de Frutillar, en la Región de Los Lagos, es reconocida como la capital cultural del kuchen en Chile y celebra cada año el «Festival del Kuchen», un evento dedicado a este emblemático postre alemán.",
    ],
  },
  {
    id: "tipos-de-kuchen",
    titulo: "Principales variedades de kuchen en la región",
    parrafos: [
      "El kuchen patagónico presenta una amplia variedad de versiones, reflejando la diversidad cultural y la disponibilidad de ingredientes locales. Algunas de las más populares son:",
    ],
    lista: [
      "Plum kuchen (kuchen de ciruelas): probablemente el más clásico, combina masa suave con ciruelas frescas, muy presentes en la agricultura local. Es habitual encontrarlo con streusel (miga dulce) por encima.",
      "Kaesekuchen (kuchen de queso): similar a una cheesecake, utiliza quesos frescos o crema y suele llevar frutas como frambuesas o arándanos.",
      "Butter kuchen (kuchen de manteca): con una masa simple y untuosa, coronada con azúcar y almendras, es otro favorito de las cafeterías patagónicas.",
      "Baumkuchen: pastel en capas que se cuece con técnica especial; aunque menos común, representa la artesanía repostera alemana.",
      "Raspberry kuchen: aprovecha las frambuesas silvestres y cultivadas en la Patagonia para ofrecer un sabor fresco y ácido.",
    ],
    subsecciones: [
      {
        titulo: "Adaptaciones y fusiones locales",
        parrafos: [
          "En algunos lugares, la receta del kuchen se ha adaptado incorporando ingredientes patagónicos como la murtilla, la rosa mosqueta o frutos secos nativos. Estas fusiones enriquecen la oferta gastronómica y mantienen viva la tradición con un toque local.",
        ],
      },
    ],
  },
  {
    id: "kuchen-en-la-cultura-patagonica",
    titulo: "El kuchen en la cultura patagónica actual",
    parrafos: [
      "El kuchen no es solo un postre, sino un componente central de la vida social y cultural en la Patagonia chilena. Desde encuentros familiares hasta eventos públicos, la tradición de «tomar once» (la merienda) incluye casi siempre un buen kuchen acompañado de té o café. Esta costumbre alemana rescatada y adaptada en el sur de Chile fomenta la convivencia y el sentido de comunidad.",
      "Además, numerosas panaderías, pastelerías y cafés especializados en ciudades como Puerto Varas, Frutillar y Puerto Montt han hecho del kuchen un emblema local y un atractivo turístico.",
      "El Festival del Kuchen en Frutillar convoca a miles de visitantes cada año, donde no solo se degustan distintas variedades, sino que también se realizan concursos, talleres y actividades culturales relacionadas con esta tradición alemana-patagónica.",
    ],
  },
  {
    id: "receta-kuchen-de-frambuesa",
    titulo: "Receta tradicional patagónica de kuchen de frambuesa",
    parrafos: [
      "Esta es una receta típica de kuchen de frambuesa, ideal para preparar en casa y disfrutar del sabor auténtico de la Patagonia chilena.",
    ],
    subsecciones: [
      {
        titulo: "Ingredientes para la masa (10 porciones)",
        lista: [
          "250 gramos de harina",
          "80 gramos de mantequilla muy blanda",
          "80 gramos de azúcar",
          "1 huevo",
          "30 ml de aceite",
          "30 gramos de polvo de hornear",
          "60 ml de leche",
        ],
      },
      {
        titulo: "Ingredientes para el relleno",
        lista: [
          "Frambuesas a gusto",
          "250 gramos de crema",
          "250 gramos de leche líquida",
          "50 gramos de maicena",
          "10 gramos de harina",
          "180 gramos de azúcar",
          "1 cucharadita de vainilla",
        ],
      },
      {
        titulo: "Preparación paso a paso",
        pasos: [
          "Colocar en un bowl el azúcar, la mantequilla y el huevo. Batir hasta unir todo.",
          "Añadir el aceite con el polvo de hornear y continuar batiendo. Luego incorporar la leche.",
          "Agregar la harina y mezclar hasta formar una masa espesa y pegajosa. Refrigerar por 30 minutos.",
          "Pasados los 30 minutos, colocar la masa en un molde aceitado y enharinado, estirándola con los dedos para cubrir la superficie. Hornear a 180 °C (precalentado) por 12 minutos.",
          "Para el relleno, colocar todos los ingredientes fríos en una olla y cocinar a fuego medio, batiendo constantemente hasta que espese. Retirar del fuego.",
          "Colocar las frambuesas sobre la masa horneada y verter la crema preparada encima. Opcionalmente, colocar una capa extra de frambuesas para decorar.",
          "Hornear nuevamente hasta que la crema tome un color dorado, aproximadamente 25 minutos, o dejar enfriar antes de servir para obtener el mejor sabor y textura.",
        ],
      },
    ],
  },
  {
    id: "conclusiones",
    titulo: "Conclusiones",
    parrafos: [
      "El kuchen en la Patagonia chilena es mucho más que un simple postre: es un legado vivo de la inmigración alemana, un símbolo cultural y una tradición que se mantiene vigente en la vida cotidiana y en la gastronomía regional. Las múltiples variedades, adaptadas con ingredientes locales, muestran cómo esta torta clásica europea supo integrarse y enriquecerse en el paisaje patagónico.",
    ],
  },
]

export const SECCIONES_MERMELADA: GastronomiaSeccion[] = [
  {
    id: "origen",
    titulo: "Origen y valor cultural de la rosa mosqueta",
    parrafos: [
      "La rosa mosqueta (Rosa rubiginosa) llegó a la Patagonia desde Europa. Se adaptó perfectamente al clima frío y a los suelos andinos, y se extendió por toda la región, sobre todo en Bariloche, El Bolsón, Esquel, Trevelin y Villa La Angostura, y en muchas zonas cercanas.",
      "Se introdujo como planta ornamental y hoy es una de las especies silvestres más aprovechadas de la Patagonia.",
    ],
  },
  {
    id: "recoleccion",
    titulo: "Cosecha y elaboración artesanal",
    parrafos: [
      "En la Patagonia, la cosecha de rosa mosqueta se hace entre marzo y mayo, cuando los frutos alcanzan su intenso color rojizo. La recolección es manual y se cuida de no dañar los arbustos para que puedan dar frutos otra vez al año siguiente. Después, los frutos se limpian, se hierven y se cuelan para quitar las semillas internas y los pelitos finos, que son irritantes.",
      "Este proceso es lento pero fundamental para conservar la textura fina y el sabor característico del dulce patagónico.",
    ],
  },
  {
    id: "receta-tradicional",
    titulo: "Receta tradicional de mermelada de rosa mosqueta patagónica",
    parrafos: [
      "La receta clásica se transmite de generación en generación. Requiere paciencia, pero el resultado es una mermelada intensa y brillante, de aroma único.",
    ],
    subsecciones: [
      {
        titulo: "Ingredientes",
        lista: ["1 kg de frutos de rosa mosqueta", "750 g de azúcar", "Jugo de 1 limón", "Agua (cantidad necesaria)"],
      },
      {
        titulo: "Preparación paso a paso",
        pasos: [
          "Lavá bien los frutos y sacales los tallos o impurezas.",
          "Ponelos en una olla con agua y hervilos hasta que se ablanden (unos 20 minutos).",
          "Pasalos por un tamiz o colador fino para obtener una pulpa limpia, sin semillas.",
          "Pesá la pulpa obtenida y agregale los 750 g de azúcar.",
          "Cociná a fuego medio, revolviendo con cuchara de madera hasta que espese.",
          "Agregá el jugo de limón para realzar el sabor.",
        ],
        parrafos: [
          "Tip: la textura ideal se logra cuando la mermelada forma una gota espesa que no se desliza fácilmente de un plato una vez fría.",
        ],
      },
    ],
  },
  {
    id: "version-sin-azucar",
    titulo: "Versión sin azúcar",
    parrafos: [
      "Muchos productores patagónicos ofrecen mermeladas de rosa mosqueta sin azúcar o endulzadas con miel, stevia o azúcar integral.",
    ],
    subsecciones: [
      {
        titulo: "Ingredientes",
        lista: [
          "1 kg de frutos de rosa mosqueta",
          "2 cucharadas de miel natural o 1 cucharadita de stevia (ajustar a gusto)",
          "Jugo de 1 limón",
        ],
      },
      {
        titulo: "Preparación",
        pasos: [
          "Cociná la pulpa de rosa mosqueta a fuego bajo para reducir parte del agua.",
          "Agregá la miel o el edulcorante, mezclando con suavidad.",
          "Seguí cocinando unos minutos más hasta obtener una consistencia espesa.",
          "Dejala enfriar.",
        ],
        parrafos: ["Este tipo de mermelada conserva el sabor original del fruto."],
      },
    ],
  },
  {
    id: "usos",
    titulo: "Usos culinarios y maridajes",
    parrafos: [
      "La mermelada de rosa mosqueta es muy versátil. En la Patagonia se usa tanto en el desayuno como en preparaciones gourmet. Es común verla acompañando pan casero, scones, tortas, panqueques o queso de cabra. También se usa como relleno de alfajores y como cobertura de yogures y postres de frutas.",
    ],
    lista: [
      "Ideal con pan integral y manteca",
      "Excelente complemento para quesos blandos",
      "Perfecta para postres fríos o tartas",
      "Puede usarse como glaseado de carnes o aves",
    ],
  },
  {
    id: "conclusion",
    titulo: "Conclusión",
    parrafos: [
      "La mermelada de rosa mosqueta patagónica condensa la esencia del sur: naturaleza pura, trabajo artesanal y un sabor inconfundible. Tanto en su versión tradicional como en su alternativa sin azúcar, es una forma de conectar con la tierra y las costumbres de quienes viven entre montañas, bosques y valles.",
    ],
  },
]

// Se dejó afuera lo que la revisión del artículo (hongos-de-pino-en-escabeche.revision.md) marca
// sin fuente o contradictorio. Receta, tiempos y conservación: solo lo que dicen las fuentes
// oficiales citadas en cada bloque (ver docs/DECISIONS.md, 2026-12-04). Sin cifras de memoria.
export const SECCIONES_ESCABECHE: GastronomiaSeccion[] = [
  {
    id: "que-son",
    titulo: "¿Qué son los hongos de pino en escabeche?",
    parrafos: [
      "Los hongos de pino en escabeche son una preparación de hongos comestibles recolectados en los bosques patagónicos, conservados en vinagre. Más abajo está lo que dicen las fuentes oficiales sobre cómo se consumen estos hongos, lo que dice el Ministerio de Agricultura sobre los hongos al escabeche y los riesgos de las conservas caseras.",
    ],
  },
  {
    id: "recoleccion-responsable",
    titulo: "Recolección responsable en la Patagonia",
    parrafos: [
      "La Patagonia, especialmente sus zonas boscosas, ofrece un hábitat ideal para hongos como el Suillus luteus (conocido como hongo de pino o slippery jack). La cosecha se hace en otoño, preferentemente después de lluvias moderadas y con buen tiempo.",
      "Para preservar el ecosistema y asegurar cosechas futuras, hay que recolectar solo ejemplares maduros y evitar dañar el micelio, además de evitar el uso de bolsas de plástico, que aceleran la descomposición. Muchos recolectores experimentados devuelven los restos al lugar donde los encontraron o bajo pinos en zonas húmedas: esta práctica favorece la reproducción natural y promueve una recolección sostenible.",
    ],
  },
  {
    id: "forma-de-consumo",
    titulo: "Cómo se debe consumir el hongo de pino según el Código Alimentario Argentino",
    parrafos: [
      "Según el Código Alimentario Argentino (CAA), el hongo de pino (Suillus luteus), junto con Suillus granulatus y Suillus lakei, figura entre los hongos silvestres comestibles (art. 1249). El art. 1249 bis fija para estas especies el modo de consumo «cocidos y desecados».",
      "Ese modo de consumo es una indicación sobre el hongo, no una receta de escabeche. Según el mismo artículo, cuando el producto no se comercializa en las formas de consumo que el artículo establece, el rótulo debe indicar la forma de uso recomendada.",
      "Los dos artículos están en el texto sustituido por la Resolución Conjunta 4/2025 de la Secretaría de Gestión Sanitaria y la Secretaría de Agricultura, Ganadería y Pesca, firmada el 14 de marzo de 2025 y publicada en el Boletín Oficial el 26 de marzo de 2025.",
    ],
    fuentes: [{ label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 }],
  },
  {
    id: "receta-ministerio",
    titulo: "Hongos al escabeche en la Ficha 42 del Ministerio de Agricultura",
    parrafos: [
      "La Ficha 42 «Hongos comestibles, una suave delicia» (Nutrición y Educación Alimentaria, Ministerio de Agricultura, Ganadería y Pesca, agosto de 2015) incluye una receta de hongos al escabeche. Es una receta general para hongos comestibles, no específica del hongo de pino. El documento no informa el pH final del escabeche ni un tratamiento térmico de esterilización, y no indica cuánto tiempo se conserva. Por eso esta ficha no reproduce sus pasos: se consulta en el documento original, junto con las advertencias de la sección siguiente.",
    ],
    fuentes: [{ label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 }],
  },
  {
    id: "botulismo",
    titulo: "Conservas caseras y botulismo: lo que dicen los organismos oficiales",
    parrafos: [
      "Esta sección es independiente de las anteriores: habla del riesgo de las conservas caseras en general, no de la forma de consumo del hongo.",
      "Según el Senasa (23 de enero de 2023), el botulismo es una enfermedad transmitida por alimentos causada por una neurotoxina que produce la bacteria Clostridium botulinum. La bacteria está presente en el suelo y en el agua, resiste las altas temperaturas y se desarrolla en ausencia de oxígeno, como ocurre principalmente en conservas.",
      "El Senasa señala como más sensibles los alimentos envasados y esterilizados con técnicas deficientes, y entre los productos mixtos (de origen vegetal y animal) menciona los preparados como escabeches «con un pH final no adecuado», que define como igual o mayor a 4,5, porque permite el desarrollo y la producción de toxinas. Recomienda elegir productos elaborados que cuenten con las aprobaciones de las autoridades sanitarias (número de RNE y de RNPA en la etiqueta) y no consumir conservas de origen desconocido o sin etiquetas.",
      "El Ministerio de Salud de Río Negro (29 de diciembre de 2025) indica que las conservas con un incorrecto tratamiento térmico y de baja acidez son propicias para el desarrollo de la bacteria, y recomienda buscar asesoramiento técnico para garantizar la calidad sanitaria de las conservas caseras. También recomienda calentar las conservas caseras antes de consumirlas y guardarlas en la heladera una vez abiertas.",
      "La Guía de prevención, diagnóstico, tratamiento y vigilancia epidemiológica del botulismo alimentario (Programa Nacional de Prevención y Control de las Intoxicaciones, Ministerio de Salud de la Nación, edición 2016) indica que la bacteria se desarrolla y produce toxina con un pH mayor de 4,5 y una temperatura superior a 10 °C. Entre las conservas caseras que causan los casos incluye las de origen vegetal (champiñones entre ellas) y, para los escabeches, repite el criterio de pH final igual o mayor a 4,5. En una nota al pie recuerda que el Código Alimentario Argentino pide que la fase líquida de los escabechados estabilizados tenga, a 20 °C, un pH no superior a 4,3. La guía no trata específicamente los hongos silvestres ni da pautas sobre conservar en aceite.",
      "Sobre el tratamiento térmico, la misma guía dice que el baño María (hasta 100 °C) no alcanza para destruir las esporas y que para eso hacen falta temperaturas de esterilización cercanas a 121 °C durante 15 a 20 minutos, según el alimento. Recomienda evitar preparar conservas si no se tienen los conocimientos y los elementos para regular pH, actividad de agua y tratamiento térmico. Como la toxina es termolábil, aconseja no consumir una conserva casera directo del envase y calentarla cerca de 100 °C durante 30 minutos, de preferencia con el envase cerrado sumergido en agua, y advierte que el desarrollo de la bacteria y de la toxina generalmente no cambia el aspecto, el olor ni el sabor del alimento.",
    ],
    fuentes: [
      { label: "Senasa, pautas para la prevención del botulismo", url: SENASA_BOTULISMO },
      { label: "Ministerio de Salud de la Nación (PRECOTOX), Guía de botulismo alimentario, edición 2016 (PDF, copia del Gobierno de Mendoza)", url: GUIA_BOTULISMO_2016 },
      { label: "Ministerio de Salud de Río Negro, recomendaciones para prevenir el botulismo", url: RIO_NEGRO_BOTULISMO },
    ],
  },
  {
    id: "usos-culinarios",
    titulo: "Usos en la cocina patagónica",
    parrafos: [
      "Los hongos de pino en escabeche son versátiles: se pueden servir como entrada, en tablas de picada regionales junto con queso de cabra o fiambres ahumados, o usarse como topping de tostadas o bruschettas. Combinalos con pan de campo recién horneado y un vino tinto patagónico para una experiencia auténtica.",
    ],
  },
  {
    id: "variaciones",
    titulo: "Variaciones comunes: gírgolas y portobellos",
    parrafos: ["Además del hongo de pino, en escabeche también se usan otras variedades:"],
    lista: [
      "Gírgolas (Pleurotus ostreatus): textura carnosa y sabor suave.",
      "Portobellos: sabor más intenso.",
      "Champiñones blancos: fáciles de conseguir.",
    ],
  },
  {
    id: "conclusion",
    titulo: "Conclusión",
    parrafos: [
      "Los hongos de pino en escabeche no son solo una receta: son una expresión cultural de la Patagonia. Conectan la cocina de conservas, la cosecha consciente y el disfrute de sabores silvestres únicos.",
    ],
  },
]

// Hongo de pino. Fuentes: guía del CIEFAP (Barroetaveña, Toledo y Rajchenberg, 2016, publicada por el
// Gobierno de Río Negro), Ficha 42 del Ministerio de Agricultura y CAA art. 1249 bis (texto leído
// completo el 2026-12-12, ver docs/DECISIONS.md). Sin cifras ni datos de otra fuente. Las fuentes
// leídas no informan permisos ni restricciones de recolección: no se afirma nada al respecto.
export const SECCIONES_HONGO_DE_PINO: GastronomiaSeccion[] = [
  {
    id: "que-es-y-donde-crece",
    titulo: "Qué es el hongo de pino y dónde crece en la Patagonia",
    parrafos: [
      "El hongo de pino (Suillus luteus) también se llama «hongo del pino» o «boletus». Según la guía de hongos silvestres comestibles del CIEFAP (Centro de Investigación y Extensión Forestal Andino Patagónico, 2016, publicada por el Gobierno de Río Negro), es un hongo micorrícico: su micelio se asocia con las raíces finas de los árboles, de los que recibe compuestos orgánicos, y a cambio les entrega agua y nutrientes minerales. Fructifica solitario o en racimos sobre el suelo.",
      "En la Patagonia (Río Negro, Chubut y Neuquén) fructifica en plantaciones de pino ponderosa y también de pino radiata, en sitios con alto contenido de materia orgánica y de humedad en el suelo, con mucha cobertura de hierbas, poca de árboles y un mantillo poco profundo. La guía lo describe como una especie de amplia distribución mundial, asociada a especies del género Pinus en Europa y Estados Unidos.",
      "Es una de las especies más estudiadas de la región por su aceptación entre los consumidores y su buena disponibilidad. El CIEFAP la cuenta entre los principales productos no madereros de las plantaciones de coníferas y señala que en la Patagonia se aprovecha localmente y se vende fresca, seca o en conservas.",
    ],
    fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
  },
  {
    id: "como-se-reconoce",
    titulo: "Cómo se reconoce, según el CIEFAP",
    parrafos: [
      "Esta descripción es la que publica el CIEFAP; sirve de referencia y no reemplaza la identificación de un especialista. Según la guía:",
    ],
    lista: [
      "Color: variable, de castaño a ocre amarillento, con zonas cremas y violáceas que suelen aparecer en ejemplares adultos o con poca humedad.",
      "Sombrero: hemisférico algo cónico a convexo cuando es joven, se aplana con la madurez; de 5 a 12 cm de diámetro. La cutícula se separa con facilidad y por completo de la carne. La superficie es muy viscosa y pegajosa, sobre todo en ambientes húmedos.",
      "Parte de abajo: tiene tubos o poros (no laminillas), de color crema cuando es joven, que se vuelven amarillo ocráceos y luego café al envejecer.",
      "Pie: sólido, cilíndrico, a veces curvado, de 3 a 4 cm de largo y 1 a 2 cm de diámetro, fibroso, compacto y seco, amarillo pálido con puntos glandulares en la parte superior.",
      "Anillo: fibriloso, conspicuo, persistente, blanquecino con tintes vináceos.",
      "Carne: gruesa, tierna, blanca a amarillenta; el sombrero es esponjoso y el pie más consistente. Aroma suavemente frutado, sabor delicado y dulce.",
    ],
    subsecciones: [
      {
        titulo: "Con qué se puede confundir",
        parrafos: [
          "El CIEFAP advierte que, al recolectar Suillus, es posible confundirse con otros hongos parecidos. Tricholoma muricatum puede parecerse a un Suillus visto desde arriba, pero tiene el sombrero pardo vináceo, la superficie no glutinosa y, debajo, laminillas blancas cremosas en lugar de la «esponja» amarilla. Es una especie tóxica que puede provocar indigestiones.",
          "Entre los Suillus comestibles, la guía indica que Suillus lakei se distingue fácilmente del hongo de pino porque tiene escamas marrones sobre el sombrero y poros más grandes e irregulares.",
        ],
        fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
      },
    ],
  },
  {
    id: "cuando-se-recolecta",
    titulo: "Cuándo y cómo se recolecta",
    parrafos: [
      "Según el CIEFAP, el hongo de pino aparece con mayor frecuencia y abundancia en otoño y, eventualmente, en primaveras lluviosas. Los hongos aparecen de manera errática, pero siempre asociados a mayor humedad del sustrato; la guía recomienda caminar las plantaciones para detectar los sectores más productivos. También señala que la productividad varía mucho de un año a otro, según la combinación de temperatura y precipitaciones.",
      "Para recolectar, la guía indica llevar un cesto o contenedor rígido y un cuchillo de acero inoxidable bien afilado, para cortar rápido y evitar tironeos. No recomienda bolsas plásticas: los hongos necesitan respirar y las bolsas condensan humedad y aceleran la putrefacción.",
    ],
    lista: [
      "Evitar el material sobremaduro, al que le falta turgencia y perdió su coloración característica: en el hongo de pino, la «esponja» debe ser amarillo límpido o ligeramente castaña.",
      "Evitar también el material muy inmaduro: si se espera, la cosecha puede ser más voluminosa y provechosa.",
      "Verificar en todo momento que se está recolectando la especie comestible.",
      "Recolectar solo lo que se va a consumir o procesar. El CIEFAP aclara que es mejor dejar en el lugar el material que no se va a aprovechar, porque representa nuevos propágulos de la especie para los años siguientes.",
    ],
    subsecciones: [
      {
        titulo: "Permisos y reglas del lugar",
        parrafos: [
          "Las fuentes oficiales leídas para esta ficha no informan permisos ni restricciones para recolectar hongos, por eso acá no se afirma nada al respecto. Antes de salir, consultá con la autoridad del lugar donde pensás recolectar.",
        ],
      },
    ],
    fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
  },
  {
    id: "como-se-consume",
    titulo: "Cómo se consume con seguridad: cocido o desecado",
    parrafos: [
      "El hongo de pino no se come crudo. El Código Alimentario Argentino (art. 1249 bis, texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025) fija para Suillus luteus el modo de consumo «cocidos y desecados». El CIEFAP coincide: «debe consumirse luego de secado o, si fresco, bien cocido», ya que de lo contrario puede generar descomposturas.",
      "La guía agrega que es necesario retirar la cutícula del sombrero y que, en ocasiones, también hay que sacar la esponja a la que se adhieren restos de hojas o tierra. Además, ubica a la especie entre las conocidas como alergénicas cuando se cocina en fresco: no debe servirse sin avisar a los comensales.",
    ],
    subsecciones: [
      {
        titulo: "Recomendaciones del CIEFAP al comer hongos silvestres",
        lista: [
          "No consumir hongos sobremaduros o en degradación: la intoxicación con hongos suele deberse al mal estado del producto.",
          "No comer cantidades muy grandes.",
          "La primera vez que se prueba una especie, comer una porción pequeña y esperar unas horas para ver si hay alguna reacción adversa.",
          "No mezclar varios hongos en una preparación si no se consumieron antes por separado.",
        ],
      },
    ],
    fuentes: [
      { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 },
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
    ],
  },
  {
    id: "limpieza",
    titulo: "Limpieza",
    parrafos: [
      "El CIEFAP recomienda limpiar los hongos en el campo, apenas se cosechan, con un cuchillo y un cepillo, para sacar la tierra y la hojarasca pegada, y retirar los gusanos y larvas que se vean, porque pueden reproducirse y atacar la cosecha. Hay que usar la menor cantidad de agua posible: los hongos la absorben rápido, se les diluye el sabor y quedan glutinosos al cocinarlos. Si tienen mucha tierra y no sirve otro método, la guía prefiere lavarlos rápido antes que dejarlos sucios, y secarlos con papel absorbente.",
      "Para el hongo de pino, además, se saca la piel viscosa del sombrero antes de cocinarlo o deshidratarlo. La Ficha 42 del Ministerio de Agricultura es general para hongos comestibles (no para esta especie) y recomienda no pelar los hongos: para el hongo de pino vale lo que indica el CIEFAP.",
    ],
    fuentes: [
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
      { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 },
    ],
  },
  {
    id: "secado",
    titulo: "Cómo se secan los hongos de pino",
    parrafos: [
      "Según el CIEFAP, el deshidratado es la manera más fácil y satisfactoria de preservar los hongos. Se cortan en fetas de aproximadamente 0,5 cm de espesor, según el tamaño, y se colocan en una fuente de calor: luz solar, el aire caliente de sectores altos de una casa, un calefactor, un deshidratador de verduras o una sala de secado, según los volúmenes que se procesen. Los detalles del método están en De Michelis y Rajchenberg (2007), citado por la guía.",
      "Si llovió mucho antes de cosechar, los hongos tienen mucha agua y al cocinarlos quedan insípidos y glutinosos: la guía recomienda en ese caso cortarlos en tajadas, secarlos para concentrar el sabor y almacenarlos para consumirlos después.",
      "Ya deshidratado, el hongo de pino toma un sabor amaderado y ahumado, aroma intenso y textura carnosa y tierna, y conserva el color amarillo si se procesó bien.",
    ],
    subsecciones: [
      {
        titulo: "Cómo se rehidratan",
        parrafos: [
          "Se colocan en un recipiente con agua tibia durante 30 minutos o, si hay apuro, se sumergen en agua a ebullición y se cocinan a fuego lento durante 10 minutos. El líquido de rehidratación puede guardarse para sopas y salsas, por ejemplo congelado en una cubetera.",
        ],
      },
    ],
    fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
  },
  {
    id: "conservacion",
    titulo: "Conservación: secos, frescos y congelados",
    parrafos: [
      "El CIEFAP indica que al hongo de pino se lo conserva comúnmente deshidratado por largo tiempo. La Ficha 42 del Ministerio de Agricultura coincide en que los hongos secos se usan tradicionalmente porque permiten almacenarlos durante meses, e incluso pueden guardarse en el freezer por más tiempo. Ninguna de las dos fuentes da un plazo máximo para los secos.",
    ],
    lista: [
      "Frescos: en heladera a 4 °C duran, como máximo, 7 días según la especie, con pérdida rápida de sabor y aroma. La guía recomienda una bandeja cubierta con film y evitar frascos o envases herméticos, que provocan condensación. Los ejemplares guardados en heladera presentan pardeamiento.",
      "Congelados: el hongo de pino puede escaldarse y congelarse hasta 9 meses, aunque se acentúa la textura gomosa. Para escaldar, la guía indica cortar en trozos de 3 a 4 cm, hervirlos 2 o 3 minutos en agua con sal, enfriarlos bajo agua fría, escurrirlos y llevarlos al freezer a -18 °C.",
      "Conservas: el CIEFAP aclara que deben prepararse de manera segura, con estrictos procedimientos y proporciones. Los riesgos que advierten los organismos oficiales están en la ficha del escabeche.",
    ],
    fuentes: [
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
      { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 },
    ],
    enlaces: [
      { label: "Hongos de pino en escabeche: forma de consumo según el CAA y riesgos de la conserva casera", href: "/gastronomia/hongos-de-pino-en-escabeche" },
    ],
  },
  {
    id: "usos",
    titulo: "Usos en la cocina",
    parrafos: [
      "El CIEFAP destaca su alto valor gastronómico y económico. En su recetario incluye al hongo de pino en preparaciones como el paté de hongos (con hongos secos rehidratados), los hongos en canapé y la pizza de hongos y cebollas glaseadas; para cualquier Suillus, la guía sugiere sacar la piel del sombrero antes de cocinarlo o deshidratarlo.",
      "La guía también recomienda no ahogar los hongos en especias, manteca, sal, ajo o aceite de oliva, y no cocinarlos al vapor ni en olla a presión. Otra de las preparaciones regionales es el escabeche, que tiene su propia ficha.",
    ],
    fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
    enlaces: [{ label: "Ver la ficha de los hongos de pino en escabeche", href: "/gastronomia/hongos-de-pino-en-escabeche" }],
  },
]

const CONICET_MORCHELLA = "https://ri.conicet.gov.ar/handle/11336/38473"

// Morillas (Morchella). Fuentes: CAA arts. 1249 y 1249 bis (Resolución Conjunta 4/2025, leídos completos en el
// Boletín Oficial el 2026-12-16), guía de hongos del CIEFAP y Ficha 42 (leídas completas el 2026-12-16; NINGUNA
// de las dos menciona Morchella: sus indicaciones son generales y así se atribuyen) y el resumen de Pildain,
// Visnovsky y Barroetaveña (2014) en CONICET Digital, solo para hábitat. Sin fecha de temporada, sin precios,
// sin técnicas de búsqueda y sin parecidos tóxicos: ninguna fuente oficial leída los informa.
export const SECCIONES_MORILLAS: GastronomiaSeccion[] = [
  {
    id: "que-son-y-donde-crecen",
    titulo: "Qué son las morillas y dónde crecen en la Patagonia",
    parrafos: [
      "Las morillas son los hongos del género Morchella. El Código Alimentario Argentino (CAA) las incluye entre los hongos silvestres comestibles autorizados y, en el artículo 1249, aclara que todas las especies del género son comestibles.",
      "Un estudio de investigadores del CIEFAP y del CONICET (Pildain, Visnovsky y Barroetaveña, 2014, publicado en Fungal Biology) las describe como el principal producto no maderero comestible de los bosques nativos patagónicos de la Argentina. Según su resumen, en la Patagonia argentina las morillas se asocian a bosques nativos de ciprés de la cordillera (Austrocedrus chilensis) y de ñire (Nothofagus antarctica), y también a varias coníferas exóticas introducidas desde el oeste de América del Norte.",
      "El mismo trabajo identificó tres linajes de morillas en la región. Uno de ellos, que parece adaptado al fuego, se recolectó en bosques nativos quemados, compuestos sobre todo por ciprés y ñire, y también en bosques con pino oregón (Pseudotsuga menziesii).",
    ],
    fuentes: [
      { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 },
      { label: "Pildain, Visnovsky y Barroetaveña (2014), resumen en CONICET Digital", url: CONICET_MORCHELLA },
    ],
  },
  {
    id: "como-se-reconocen",
    titulo: "Cómo se reconocen: la descripción del Código Alimentario",
    parrafos: [
      "El CAA (art. 1249) describe el género Morchella como «hongos estipitados, cónicos, con crestas longitudinales que convergen hacia el ápice y trabéculas transversales, pie cilíndrico, blanquecino a leonado». Es la descripción de la norma, no una guía de campo.",
      "Las fuentes oficiales leídas no traen una ficha de identificación de las morillas, y esta ficha no suma criterios propios ni compara con hongos parecidos. Lo que sí advierte el CIEFAP en su guía de hongos silvestres comestibles es que no existen reglas para decidir si un hongo es comestible y que hay géneros con especies comestibles y venenosas: identificar el género no garantiza que sea comestible. Si surgen dudas, no hay que consumir el ejemplar hasta chequear su identidad con un especialista.",
    ],
    fuentes: [
      { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 },
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
    ],
  },
  {
    id: "cuando-se-recolectan",
    titulo: "Cuándo y cómo se recolectan",
    parrafos: [
      "Ninguna de las fuentes oficiales leídas para esta ficha informa en qué fechas fructifican las morillas en la Patagonia, así que acá no se indica una temporada. La guía del CIEFAP, que no trata las morillas, dice en general que los hongos aparecen de manera errática pero siempre asociados a mayor humedad del sustrato.",
      "Para recolectar hongos, esa guía recomienda llevar un cesto o contenedor rígido y un cuchillo de acero inoxidable bien afilado, que permite cortar rápido y evitar tironeos. No aconseja las bolsas plásticas: los hongos necesitan respirar y las bolsas condensan humedad y aceleran la putrefacción.",
    ],
    lista: [
      "Evitar el material sobremaduro, al que le falta turgencia y perdió su coloración característica.",
      "Evitar también el material muy inmaduro: si se espera, la cosecha puede ser más voluminosa y provechosa.",
      "Recolectar solo lo que se va a consumir o procesar. El CIEFAP aclara que es mejor dejar en el lugar el material que no se va a aprovechar, porque representa nuevos propágulos de la especie para los años siguientes.",
      "Verificar en todo momento que se está recolectando una especie comestible.",
    ],
    subsecciones: [
      {
        titulo: "Permisos y reglas del lugar",
        parrafos: [
          "Las fuentes oficiales leídas para esta ficha no informan permisos ni restricciones para recolectar hongos, por eso acá no se afirma nada al respecto. Antes de salir, consultá con la autoridad del lugar donde pensás recolectar.",
        ],
      },
    ],
    fuentes: [{ label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }],
  },
  {
    id: "como-se-consumen",
    titulo: "Cómo se consumen con seguridad: cocidas, mínimo 10 minutos",
    parrafos: [
      "El CAA fija el modo de consumo de las morillas en el artículo 1249 bis (texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025): para Morchella conica, M. elata, M. esculenta, M. intermedia y M. hortensis, «cocidos mínimo 10 minutos». No figuran para consumo en crudo.",
      "El texto no aclara qué modo corresponde a las especies del género que no están en esa lista (el artículo 1249 dice que todas son comestibles, y el estudio del CONICET identificó en la Patagonia linajes que no coinciden con esos nombres). Por eso esta ficha no propone otro tratamiento que el que fija la norma: cocidas, mínimo 10 minutos.",
    ],
    subsecciones: [
      {
        titulo: "Lo que exige el CAA para los productos con morillas",
        lista: [
          "El rótulo tiene que consignar la forma de cocción.",
          "El rótulo tiene que llevar, con letras de buen tamaño, realce y visibilidad, la leyenda «Se recomienda no consumir más de 100 g o su equivalente en seco, puede causar intolerancias» (la misma exigencia rige para Agaricus, salvo Agaricus bisporus, y para Cortinarius).",
          "Queda prohibida la venta al detalle o al peso de Morchella.",
        ],
      },
      {
        titulo: "Recomendaciones del CIEFAP al comer hongos silvestres",
        parrafos: ["Son indicaciones generales de la guía, que no trata las morillas en particular:"],
        lista: [
          "No consumir hongos sobremaduros o en degradación: la intoxicación con hongos suele deberse al mal estado del producto.",
          "No comer cantidades muy grandes.",
          "La primera vez que se prueba una especie, comer una porción pequeña y esperar unas horas para ver si hay alguna reacción adversa.",
          "No mezclar varios hongos en una preparación si no se consumieron antes por separado.",
        ],
      },
    ],
    fuentes: [
      { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 },
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
    ],
  },
  {
    id: "limpieza",
    titulo: "Limpieza",
    parrafos: [
      "Las dos fuentes oficiales dan indicaciones generales para hongos, no específicas de las morillas, y no coinciden del todo. El CIEFAP recomienda limpiarlos en el campo, apenas se cosechan, con un cuchillo y un cepillo, y retirar los gusanos y larvas que se vean. Aconseja usar la menor cantidad de agua posible: los hongos la absorben rápido, se les diluye el sabor y quedan glutinosos al cocinarlos. Si tienen mucha tierra y no sirve otro método, prefiere lavarlos rápido antes que dejarlos sucios.",
      "La Ficha 42 del Ministerio de Agricultura indica limpiarlos con un trapo o un cepillo suave, lavarlos muy bien con agua fría antes de consumirlos y no remojarlos, para que no absorban agua y se diluya el sabor. Agrega que nunca se deben pelar.",
    ],
    fuentes: [
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
      { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 },
    ],
  },
  {
    id: "secado",
    titulo: "Secado y rehidratado",
    parrafos: [
      "Según el CIEFAP, el deshidratado es la manera más fácil y satisfactoria de preservar los hongos. Se cortan en fetas de aproximadamente 0,5 cm de espesor, según el tamaño, y se colocan en una fuente de calor: luz solar, el aire caliente de sectores altos de una casa, un calefactor, un deshidratador de verduras o una sala de secado, según los volúmenes que se procesen. Es un método general: la guía no lo describe para las morillas.",
      "Para rehidratarlos, la guía indica colocarlos en agua tibia durante 30 minutos o, si hay apuro, sumergirlos en agua a ebullición y cocinarlos a fuego lento durante 10 minutos. El líquido de rehidratación puede guardarse para sopas y salsas. Para las morillas, el CAA fija «cocidos mínimo 10 minutos» sin distinguir entre frescas y secas: por eso esta ficha no propone comer una morilla rehidratada sin esa cocción.",
    ],
    fuentes: [
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
      { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 },
    ],
  },
  {
    id: "conservacion",
    titulo: "Conservación: frescas, congeladas y secas",
    parrafos: [
      "Estas indicaciones también son generales para hongos. Las dos fuentes difieren en el envase de los frescos, así que se atribuyen por separado.",
    ],
    lista: [
      "Frescas, según el CIEFAP: en heladera a 4 °C duran, como máximo, 7 días según la especie, con pérdida rápida de sabor y aroma. Recomienda un recipiente que evite el compactamiento, como una bandeja cubierta con film, y evitar frascos o envases herméticos, que provocan condensación. ",
      "Frescas, según la Ficha 42: refrigeradas, enteras y sin lavar, en bolsas de papel madera dentro de la heladera.",
      "Congeladas: el CIEFAP las da como una opción por aproximadamente un año, con ablandamiento de la textura. Indica escaldarlas antes (trozos de 3 a 4 cm, 2 o 3 minutos en agua hirviendo con sal) y llevarlas al freezer a -18 °C. La Ficha 42 indica lavarlas y cocinarlas antes, y las da por varios meses.",
      "Secas: la Ficha 42 señala que los hongos secos se usan tradicionalmente porque permiten almacenarlos durante meses y que pueden guardarse en el freezer por más tiempo. Ninguna fuente da un plazo máximo.",
      "Conservas: el CIEFAP aclara que deben prepararse de manera segura, con estrictos procedimientos y proporciones. Los riesgos que advierten los organismos oficiales están en la ficha del escabeche.",
    ],
    fuentes: [
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
      { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 },
    ],
    enlaces: [
      { label: "Hongos de pino en escabeche: forma de consumo según el CAA y riesgos de la conserva casera", href: "/gastronomia/hongos-de-pino-en-escabeche" },
    ],
  },
  {
    id: "usos",
    titulo: "Usos en la cocina",
    parrafos: [
      "Las fuentes oficiales leídas no incluyen recetas de morillas, así que acá solo van las técnicas generales para cocinar hongos que publican. La Ficha 42 sugiere unas gotas de limón antes de la cocción para que no se oscurezcan y no dejar evaporar por completo los líquidos que sueltan, porque ahí están los aromas. El CIEFAP recomienda no prepararlos al vapor ni en olla a presión, y no ahogarlos en especias, manteca, sal, ajo o aceite de oliva.",
      "Cualquier receta con morillas tiene que respetar la cocción mínima de 10 minutos que fija el CAA: la Ficha 42 es general y no da tiempos para esta especie.",
    ],
    fuentes: [
      { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 },
      { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS },
    ],
    enlaces: [
      { label: "Otro hongo silvestre patagónico: el hongo de pino, cómo se seca y se consume", href: "/gastronomia/hongo-de-pino-recoleccion-secado-usos" },
    ],
  },
]

const F_BO = { label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 }
const F_MMA = { label: "Ministerio del Medio Ambiente de Chile, ficha de antecedentes de Cyttaria hariotii (PDF)", url: MMA_LLAO }
const F_CIEFAP = { label: "CIEFAP, guía de hongos silvestres comestibles (PDF)", url: CIEFAP_HONGOS }
const F_F42 = { label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 }

export const SECCIONES_LLAO_LLAO: GastronomiaSeccion[] = [
  {
    id: "que-es-y-donde-crece",
    titulo: "Qué es el llao llao y dónde crece",
    parrafos: [
      "El llao llao es el hongo Cyttaria hariotii. Según la ficha de antecedentes del Ministerio del Medio Ambiente de Chile, es un parásito que vive solo en los bosques andino-patagónicos de Chile y Argentina: crece sobre ramas y troncos vivos de Nothofagus —entre ellos ñire (Nothofagus antarctica), lenga (N. pumilio) y coihue (N. dombeyi)— y forma en esos árboles tumores notorios. La ficha lo encuentra desde la cordillera de la Costa hasta la precordillera andina, y en Chile desde Colchagua hasta el cabo de Hornos.",
      "El mismo documento lo describe como la especie de Cyttaria más abundante de los bosques andino-patagónicos, tanto en Argentina como en Chile. Es una ficha del Comité de Clasificación de Especies de Chile y la propuesta que contiene es preliminar: se usa acá solo por sus descripciones.",
    ],
    subsecciones: [
      {
        titulo: "Nombres",
        parrafos: [
          "La ficha chilena registra, además de llao-llao, las variantes llau-llau, llau-llao, laulau, dihueñe del coihue, dihueñe del ñire y auacik. Agrega como sinónimo parcial a Cyttaria darwinii. El Código Alimentario Argentino (CAA) autoriza el género Cyttaria con cuatro especies (C. darwinii, C. harioti, C. hookeri y C. johowii) y no dice cuál corresponde al llao llao.",
        ],
      },
    ],
    fuentes: [F_MMA, F_BO],
  },
  {
    id: "como-se-reconoce",
    titulo: "Cómo se reconoce",
    parrafos: [
      "El CAA (art. 1249) describe el género Cyttaria como «hongos ascomicetes con fructificaciones del tipo estroma, globosas blancas o amarillentas de carne gelatinosa y firme». Es la descripción de la norma, no una guía de campo.",
      "La ficha chilena es más detallada para C. hariotii: estromas de 2 a 5,8 cm de diámetro y de 3 a 5 cm de altura, de forma subglobosa a globoso-turbinada, de color amarillento-anaranjado en estado fresco y de consistencia gelatinosa, con los apotecios (las copitas donde se producen las esporas) en la parte superior. Cuando maduran, el olor y el sabor son aromáticos y muy agradables, y recuerdan al durazno o al damasco. Notá que el color varía entre las dos fuentes: el CAA habla de blancas o amarillentas y la ficha, de amarillento-anaranjado.",
    ],
    subsecciones: [
      {
        titulo: "Antes de comer cualquier hongo silvestre",
        parrafos: [
          "Ni el CIEFAP ni la Ficha 42 hablan del llao llao ni del género Cyttaria. Lo que sí advierte el CIEFAP, de manera general, es que no existen reglas para decidir si un hongo es comestible y que la única manera segura es identificarlo correctamente. Si hay dudas, no hay que consumirlo hasta chequear su identidad con un especialista. Esta ficha no suma criterios propios de identificación.",
        ],
      },
    ],
    fuentes: [F_BO, F_MMA, F_CIEFAP],
  },
  {
    id: "cuando-aparece",
    titulo: "Cuándo aparece",
    parrafos: [
      "La ficha chilena indica que los estromas se producen sobre todo desde el comienzo de la primavera hasta fines de esta (aproximadamente de octubre a diciembre), que maduran en ese período o hasta el inicio del verano, y que a mediados del verano se forman estromas nuevos que quedan pequeños y poco visibles en otoño e invierno. Es una observación personal citada en la ficha y se refiere a Chile.",
      "Ninguna fuente oficial argentina leída da fechas para la Patagonia argentina, así que acá no se afirma una temporada para este lado de la cordillera.",
    ],
    subsecciones: [
      {
        titulo: "Permisos y reglas del lugar",
        parrafos: [
          "Las fuentes leídas no informan permisos ni restricciones para recolectar llao llao, por eso acá no se afirma nada al respecto. Antes de salir, consultá con la autoridad del lugar donde pensás recolectar.",
        ],
      },
    ],
    fuentes: [F_MMA],
  },
  {
    id: "como-se-consume",
    titulo: "Cómo se consume según el Código Alimentario",
    parrafos: [
      "En el artículo 1249 bis (texto de la Resolución Conjunta 4/2025, Boletín Oficial del 26/03/2025), las especies de Cyttaria que autoriza el CAA figuran con el modo de consumo «crudo o cocido», el mismo grupo en que aparecen, por ejemplo, Agaricus bisporus y los Tuber. No exige un tiempo de cocción como en el caso de las morillas.",
      "La norma agrega que, si el producto no se comercializa en las formas de consumo establecidas, el rótulo debe incorporar la forma de uso recomendada. La leyenda de «no consumir más de 100 g» y la prohibición de venta al peso nombran a otros géneros (Agaricus, salvo A. bisporus, Morchella y Cortinarius): Cyttaria no figura entre ellos.",
    ],
    subsecciones: [
      {
        titulo: "Recomendaciones generales del CIEFAP",
        parrafos: ["Son indicaciones para hongos silvestres en general; la guía no trata el llao llao:"],
        lista: [
          "No consumir hongos sobremaduros o en degradación: la intoxicación con hongos suele deberse al mal estado del producto.",
          "No comer cantidades muy grandes.",
          "La primera vez que se prueba una especie, comer una porción pequeña y esperar unas horas para ver si hay alguna reacción adversa.",
        ],
      },
    ],
    fuentes: [F_BO, F_CIEFAP],
    enlaces: [
      { label: "Otro hongo silvestre patagónico: las morillas, cocidas mínimo 10 minutos", href: "/gastronomia/recoleccion-morillas-patagonia-consejos" },
      { label: "El hongo de pino, cocido y desecado según el CAA", href: "/gastronomia/hongo-de-pino-recoleccion-secado-usos" },
    ],
  },
  {
    id: "limpieza-y-conservacion",
    titulo: "Limpieza y conservación: lo que no dicen las fuentes",
    parrafos: [
      "Ninguna fuente leída explica cómo limpiar, guardar o cocinar el llao llao en particular. Las dos fuentes oficiales sobre hongos son generales y no mencionan Cyttaria, cuyos estromas el CAA describe como gelatinosos: no se sabe si sus indicaciones sirven para esa textura, por eso no se trasladan como si lo fueran.",
      "Lo general que dicen: la Ficha 42 aconseja guardar los hongos frescos refrigerados, enteros y sin lavar, y antes de consumirlos limpiarlos con un trapo o un cepillo suave y lavarlos con agua fría sin remojarlos. El CIEFAP recomienda usar la menor cantidad de agua posible, porque los hongos la absorben rápido y se les diluye el sabor.",
    ],
    fuentes: [F_F42, F_CIEFAP],
  },
  {
    id: "usos-tradicionales",
    titulo: "Usos tradicionales y recetas",
    parrafos: [
      "Las fuentes oficiales leídas no describen recetas ni usos culinarios o culturales del llao llao, y esta ficha no los inventa. Lo único que consignan es que el aroma y el sabor de los estromas maduros recuerdan al durazno o al damasco, y que antiguamente en Chile se cortaban los árboles para recolectarlo (modificado de Urban 1934 y Oliva 1986, citados por la ficha).",
      "El tratamiento del lado chileno (el digüeñe y otros usos locales) tampoco se afirma: la única fuente oficial chilena leída es la ficha de antecedentes de C. hariotii, que no trae usos.",
    ],
    fuentes: [F_MMA],
  },
  {
    id: "recoleccion-responsable",
    titulo: "Recolección responsable",
    parrafos: [
      "La ficha chilena señala como principal amenaza para la especie la degradación de su hábitat: deforestación, reemplazo del bosque nativo, incendios y tala indiscriminada. Menciona además la sobreexplotación de hongos silvestres comestibles, recolectados sin métodos sustentables y muchas veces sin saber si la especie es comestible (observación personal citada en la ficha).",
      "Ninguna fuente leída describe un método de recolección sustentable del llao llao, así que esta ficha no propone ninguno. Como pauta general, el CIEFAP aconseja recolectar solo lo que se va a consumir o procesar y dejar en el lugar el material que no se aprovecha.",
      "En su propuesta preliminar de enero de 2025, el Comité de Clasificación chileno lo clasificó como «preocupación menor», con amplia distribución y falta de amenazas directas, aunque faltan datos de dinámica poblacional. Es una clasificación de Chile y preliminar.",
    ],
    fuentes: [F_MMA, F_CIEFAP],
  },
]
