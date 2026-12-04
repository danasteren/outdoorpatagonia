import type { GastronomiaSeccion } from "./catalog"

const BO_CAA_2025 = "https://www.boletinoficial.gob.ar/detalleAviso/primera/322986/1"
const FICHA_42 = "https://alimentosargentinos.magyp.gob.ar/HomeAlimentos/Nutricion/fichaspdf/Ficha_42_Hongoscomestibles.pdf"
const SENASA_BOTULISMO = "https://www.argentina.gob.ar/node/356889"
const GUIA_BOTULISMO_2016 = "https://bancos.salud.gob.ar/sites/default/files/2020-10/26-2016-guia-botulismo-alimentario.pdf"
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
      "Los hongos de pino en escabeche son una preparación de hongos comestibles recolectados en los bosques patagónicos, conservados en vinagre. Más abajo está lo que dicen las fuentes oficiales sobre cómo se consumen estos hongos, una receta publicada por el Ministerio de Agricultura y los riesgos de las conservas caseras.",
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
      "Según el Código Alimentario Argentino (CAA), el hongo de pino (Suillus luteus), junto con Suillus granulatus y Suillus lakei, figura entre los hongos silvestres comestibles (art. 1249). El art. 1249 bis fija su modo de consumo como «cocidos mínimo 10 minutos».",
      "Ese modo de consumo es una indicación sobre el hongo, no una receta de escabeche. Según el mismo artículo, cuando el producto no se comercializa en las formas de consumo que el artículo establece, el rótulo debe indicar la forma de uso recomendada.",
      "Los dos artículos están en el texto sustituido por la Resolución Conjunta 4/2025 de la Secretaría de Gestión Sanitaria y la Secretaría de Agricultura, Ganadería y Pesca, firmada el 14 de marzo de 2025 y publicada en el Boletín Oficial el 26 de marzo de 2025.",
    ],
    fuentes: [{ label: "Boletín Oficial, Resolución Conjunta 4/2025 (arts. 1249 y 1249 bis del CAA)", url: BO_CAA_2025 }],
  },
  {
    id: "receta-ministerio",
    titulo: "Receta de hongos al escabeche del Ministerio de Agricultura",
    parrafos: [
      "La Ficha 42 «Hongos comestibles, una suave delicia» (Nutrición y Educación Alimentaria, Ministerio de Agricultura, Ganadería y Pesca, agosto de 2015) incluye una receta de hongos al escabeche. Es una receta general para hongos comestibles: la ficha no la presenta específicamente para el hongo de pino, y no indica cuánto tiempo se conserva el escabeche ni menciona el pH final ni el botulismo.",
      "Ingredientes que lista la ficha: hongos frescos (grandes cortados o pequeños enteros), vinagre, agua, especias (clavo de olor, pimienta, estragón) y aceite.",
    ],
    subsecciones: [
      {
        titulo: "Preparación según la ficha",
        pasos: [
          "Hacer una mezcla de una parte de agua con dos partes de vinagre, incorporar los hongos y hervir por 20 minutos.",
          "Unos minutos antes de cumplir ese tiempo, incorporar las especias.",
          "Colar los hongos y colocarlos en un frasco previamente esterilizado.",
          "Cubrir aproximadamente 1/4 de los hongos con vinagre y completar el resto con aceite.",
        ],
        fuentes: [{ label: "Ministerio de Agricultura, Ficha 42 «Hongos comestibles» (PDF)", url: FICHA_42 }],
      },
    ],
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
      { label: "Ministerio de Salud de la Nación, Guía de botulismo alimentario 2016 (PDF)", url: GUIA_BOTULISMO_2016 },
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
