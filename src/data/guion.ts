export type FaseId =
  | "apertura"
  | "oferta"
  | "objeciones"
  | "precio"
  | "negociacion"
  | "cierre";

export interface CheckItem {
  id: string;
  texto: string;
}

export interface ScriptLine {
  texto: string;
  nota?: string;
}

export interface Fase {
  id: FaseId;
  num: string;
  titulo: string;
  corto: string;
  objetivo: string;
  tiempo: string;
  fuente: string;
  origen: string[];
  script: ScriptLine[];
  checks: CheckItem[];
  prompter: string[];
}

export const FASES: Fase[] = [
  {
    id: "apertura",
    num: "01",
    titulo: "Apertura · preguntas de diagnóstico",
    corto: "Apertura",
    objetivo:
      "Que el prospecto articule su problema con sus propias palabras antes de hablar de precio o de producto.",
    tiempo: "5–7 min",
    fuente: "Cerrador Consultivo",
    origen: ["cerrador-consultivo.o-preguntas"],
    script: [
      {
        texto:
          "«Hola [nombre], gracias por el tiempo. Antes de contarte nada, quiero entender bien tu situación: ¿qué es lo que más te está costando hoy con las ventas de tu agencia?»",
        nota: "Abre con pregunta abierta. Deja que hable y no interrumpas.",
      },
      {
        texto: "«¿Cuánto de lo que vendes pasa todavía por ti directamente?»",
        nota: "Detecta el problema central: tiempo y dependencia del fundador.",
      },
      {
        texto: "«¿Qué has intentado ya para resolverlo?»",
        nota: "Mide el esfuerzo previo y la frustración acumulada.",
      },
      {
        texto: "«¿Qué pasaría si no lo resuelves en los próximos 6 meses?»",
        nota: "Que él mismo ponga número al costo de no resolverlo.",
      },
      {
        texto:
          "«Para resolver esto en serio, ¿cuentas con un presupuesto en el rango de 1.000 a 2.000 US$?»",
        nota: "Califica presupuesto antes de presentar la oferta.",
      },
    ],
    checks: [
      { id: "ap-1", texto: "Pregunté qué le está costando hoy" },
      { id: "ap-2", texto: "Detecté dependencia del fundador / falta de tiempo" },
      { id: "ap-3", texto: "Pregunté qué ha intentado ya" },
      { id: "ap-4", texto: "Pregunté qué pasa si no lo resuelve" },
      { id: "ap-5", texto: "Califiqué presupuesto (rango 1k–2k US$)" },
      { id: "ap-6", texto: "El prospecto articuló el problema con sus palabras" },
    ],
    prompter: [
      "Antes de contarte nada, quiero entender bien tu situación: ¿qué es lo que más te está costando hoy con las ventas de tu agencia?",
      "¿Cuánto de lo que vendes pasa todavía por ti directamente?",
      "¿Qué has intentado ya para resolverlo?",
      "¿Qué pasaría si no lo resuelves en los próximos 6 meses?",
      "Para resolver esto en serio, ¿cuentas con un presupuesto entre 1.000 y 2.000 US$?",
    ],
  },
  {
    id: "oferta",
    num: "02",
    titulo: "Qué ofrecer",
    corto: "Oferta",
    objetivo:
      "Presentar la oferta anclada al resultado prometido, no a las horas ni a las sesiones.",
    tiempo: "3–4 min",
    fuente: "Arquitecto de Ofertas",
    origen: [
      "arquitecto-de-ofertas.o-oferta-plantilla",
      "arquitecto-de-ofertas.o-resultado-prometido",
    ],
    script: [
      {
        texto:
          "«Lo que hago es instalar en tu agencia un sistema de ventas propio que opera sin depender del fundador.»",
        nota: "El resultado prometido, dicho en una sola frase.",
      },
      {
        texto:
          "«Es un proceso propio de 3 fases — diagnóstico, oferta y cierre — que ya validé con 2 clientes.»",
        nota: "El mecanismo: propio y validado, no teoría.",
      },
      {
        texto:
          "«El programa dura 90 días: 30 de diagnóstico y rediseño, y 60 de implementación.»",
        nota: "Plazo concreto con hitos.",
      },
      {
        texto:
          "«Y tiene garantía sobre tu inversión de dinero y tiempo: si no ves resultados, lo cubrimos.»",
        nota: "La garantía ataca el miedo a invertir sin ver resultados.",
      },
    ],
    checks: [
      { id: "of-1", texto: "Resultado dicho en una frase (sistema sin fundador)" },
      { id: "of-2", texto: "Mecanismo de 3 fases explicado (validado con 2 clientes)" },
      { id: "of-3", texto: "Plazo de 90 días comunicado (30 + 60)" },
      { id: "of-4", texto: "Garantía sobre dinero y tiempo mencionada" },
      { id: "of-5", texto: "Confirmado que encaja en el perfil ideal" },
    ],
    prompter: [
      "Lo que hago es instalar en tu agencia un sistema de ventas propio que opera sin depender del fundador.",
      "Es un proceso propio de 3 fases — diagnóstico, oferta y cierre — ya validado con 2 clientes.",
      "El programa dura 90 días: 30 de diagnóstico y rediseño, 60 de implementación.",
      "Y tiene garantía sobre tu inversión de dinero y tiempo: si no ves resultados, lo cubrimos.",
    ],
  },
  {
    id: "objeciones",
    num: "03",
    titulo: "Objeciones esperadas",
    corto: "Objeciones",
    objetivo:
      "Clasificar cada objeción por su causa real — precio, riesgo o prioridad — y responder con diagnóstico, no con defensa.",
    tiempo: "4–6 min",
    fuente: "Cerrador Consultivo",
    origen: [
      "cerrador-consultivo.o-clasificacion-objecion",
      "cerrador-consultivo.o-respuesta-objecion",
    ],
    script: [
      {
        texto:
          "«Toda objeción esconde una de tres causas: precio, riesgo o prioridad. Primero pregunta, luego responde.»",
        nota: "Regla interna: nunca te defiendas, diagnostica.",
      },
      {
        texto:
          "«Si la venta no encaja, se dice honestamente: “Con lo que me cuentas, esto todavía no es para ti”.»",
        nota: "La honestidad cierra más que la insistencia.",
      },
    ],
    checks: [
      { id: "ob-1", texto: "Clasifiqué la objeción: ¿precio, riesgo o prioridad?" },
      { id: "ob-2", texto: "Conecté la respuesta con el costo del problema sin resolver" },
      { id: "ob-3", texto: "Conecté la respuesta con el resultado prometido" },
      { id: "obj-cara", texto: "Objeción «Es muy caro» manejada" },
      { id: "obj-pensar", texto: "Objeción «Lo voy a pensar» manejada" },
      { id: "obj-barata", texto: "Objeción «Hay una opción más barata» manejada" },
    ],
    prompter: [
      "¿Qué es exactamente lo que te frena: el número, el riesgo de que no funcione, o que ahora no es prioridad?",
      "¿Cuánto te cuesta hoy, cada mes, que las ventas dependan de ti?",
      "Este programa se ancla a ese número: si el sistema vende sin ti, la inversión se paga sola.",
      "Si la venta no encaja, dilo honestamente. Sin forzar.",
    ],
  },
  {
    id: "precio",
    num: "04",
    titulo: "Precio y límites",
    corto: "Precio",
    objetivo:
      "Anclar el precio al valor del resultado para el cliente, no al costo de producción.",
    tiempo: "2–3 min",
    fuente: "Analista de Rentabilidad · Arquitecto de Ofertas",
    origen: [
      "analista-de-rentabilidad.o-precio-minimo",
      "arquitecto-de-ofertas.o-justificacion-precio",
    ],
    script: [
      {
        texto:
          "«El precio no sale de mis horas: sale de lo que vale el resultado. Un sistema que vende sin ti, en una agencia que factura entre 30k y 100k US$ al mes, vale varias veces esta inversión.»",
        nota: "Ancla al valor del resultado, nunca al costo.",
      },
      {
        texto: "«La inversión es de [precio] por el programa completo de 90 días.»",
        nota: "Di el número y calla. El primero que habla, pierde.",
      },
    ],
    checks: [
      { id: "pr-1", texto: "Precio anclado al valor del resultado (no a horas)" },
      { id: "pr-2", texto: "Número dicho en silencio — sin justificarme" },
      { id: "pr-3", texto: "Nunca por debajo del mínimo: US$ 1.500" },
    ],
    prompter: [
      "El precio no sale de mis horas: sale de lo que vale el resultado.",
      "Un sistema que vende sin ti, en una agencia de 30k–100k al mes, vale varias veces esta inversión.",
      "La inversión es de [precio] por el programa completo de 90 días.",
      "Di el número. Y calla.",
    ],
  },
  {
    id: "negociacion",
    num: "05",
    titulo: "Postura de negociación",
    corto: "Negociación",
    objetivo:
      "Saber de antemano qué es flexible y qué es firme, para no ceder nada en caliente.",
    tiempo: "2–4 min",
    fuente: "Negociador Estratégico",
    origen: ["negociador-estrategico.o-resumen-posicion"],
    script: [
      {
        texto:
          "«Puedo ajustar el alcance de sesiones para que el número te encaje, pero el programa de 3 meses no baja de US$ 1.500.»",
        nota: "Ofrece alcance antes que descuento.",
      },
      {
        texto:
          "«Si hoy no es el momento, perfecto: agendamos el diagnóstico y lo retomamos cuando sea prioridad.»",
        nota: "Salir bien también es un resultado. Tienes plan B.",
      },
    ],
    checks: [
      { id: "ng-1", texto: "Ofrecí ajuste de alcance antes que descuento" },
      { id: "ng-2", texto: "Mantuve el mínimo de US$ 1.500" },
      { id: "ng-3", texto: "No ofrecí sesiones ilimitadas" },
    ],
    prompter: [
      "Puedo ajustar el alcance de sesiones para que el número te encaje.",
      "El programa de 3 meses no baja de US$ 1.500.",
      "Si hoy no es el momento, perfecto: agendamos el diagnóstico y lo retomamos.",
      "Tu plan B existe: tarifa actual y 2 clientes en lista de espera.",
    ],
  },
  {
    id: "cierre",
    num: "06",
    titulo: "Cierre",
    corto: "Cierre",
    objetivo:
      "Salir de la llamada con la llamada de diagnóstico de 30 minutos agendada — sin costo y sin compromiso.",
    tiempo: "2 min",
    fuente: "Cerrador Consultivo",
    origen: ["cerrador-consultivo.o-cierre"],
    script: [
      {
        texto:
          "«Lo que tiene sentido ahora no es que decidas nada: es una llamada de diagnóstico de 30 minutos, sin costo y sin compromiso, donde vemos tu caso concreto.»",
        nota: "El cierre es el siguiente paso, no la venta.",
      },
      {
        texto: "«Tengo hueco el [día A] a las [hora] o el [día B] a las [hora]. ¿Cuál te va mejor?»",
        nota: "Dos opciones concretas. Nunca un “¿cuándo te viene bien?”.",
      },
      {
        texto: "«Listo, te envío la confirmación ahora mismo. ¿A qué correo te la mando?»",
        nota: "Confirma por escrito antes de colgar.",
      },
    ],
    checks: [
      { id: "ci-1", texto: "Diagnóstico de 30 min ofrecido (gratis, sin compromiso)" },
      { id: "ci-2", texto: "Propuse dos horarios concretos" },
      { id: "ci-3", texto: "Confirmación enviada por escrito antes de colgar" },
    ],
    prompter: [
      "Lo que tiene sentido ahora no es que decidas nada.",
      "Es una llamada de diagnóstico de 30 minutos, sin costo y sin compromiso.",
      "Tengo hueco el [día A] a las [hora] o el [día B] a las [hora]. ¿Cuál te va mejor?",
      "Te envío la confirmación ahora mismo. ¿A qué correo te la mando?",
    ],
  },
];

export type Causa = "Precio" | "Riesgo" | "Prioridad";

export interface Objecion {
  id: string;
  frase: string;
  causas: Causa[];
  respuesta: string;
  diagnostico: string;
}

export const OBJECIONES: Objecion[] = [
  {
    id: "obj-cara",
    frase: "«Es muy caro»",
    causas: ["Precio", "Riesgo"],
    diagnostico: "¿Le duele el número o duda de que funcione? Son dos conversaciones distintas.",
    respuesta:
      "«Entiendo. Antes de hablar del número, una pregunta: ¿cuánto te cuesta hoy, cada mes, que las ventas dependan de ti? [espera] Este programa se ancla a ese número: si el sistema vende sin ti, la inversión se paga sola. ¿Lo que te frena es el número, o el riesgo de que no funcione?»",
  },
  {
    id: "obj-pensar",
    frase: "«Lo voy a pensar»",
    causas: ["Prioridad", "Riesgo"],
    diagnostico: "“Pensar” es una objeción sin cara. Hay que darle nombre: precio, riesgo o prioridad.",
    respuesta:
      "«Perfecto. Normalmente cuando alguien me dice eso es por una de tres cosas: el precio, el riesgo de que no funcione, o que ahora no es prioridad. ¿Cuál es tu caso? [diagnostica la causa real y responde solo a esa]»",
  },
  {
    id: "obj-barata",
    frase: "«Conozco una opción más barata»",
    causas: ["Precio"],
    diagnostico: "El prospecto compara con un competidor más económico. Compara mecanismos, no precios.",
    respuesta:
      "«Seguro que sí. La pregunta es qué compras ahí: ¿un proceso de 3 fases ya validado, con 90 días de plazo y garantía sobre tu dinero y tu tiempo, o horas sueltas? Si tu agencia factura entre 30k y 100k al mes, lo barato aquí se paga en meses de prueba y error.»",
  },
];

export interface Costo {
  concepto: string;
  detalle: string;
  monto: number;
}

export const COSTOS: Costo[] = [
  { concepto: "Costo directo", detalle: "Materiales y herramientas por cliente", monto: 150 },
  { concepto: "Tiempo", detalle: "60 h por programa × US$ 30/h de costo de oportunidad", monto: 1800 },
  { concepto: "Fijos repartidos", detalle: "US$ 800/mes de fijos entre 4 clientes", monto: 200 },
  { concepto: "Costos olvidados", detalle: "Comisiones de pago, reprocesos y soporte", monto: 50 },
];

export const COSTO_TOTAL = 2200;

export const POSICION = {
  minimo: 1500,
  flexible: [
    "Precio del programa — siempre por encima del mínimo de US$ 1.500",
    "Alcance de sesiones — número y formato de los encuentros",
  ],
  firme: [
    "No bajar de US$ 1.500 por el programa de 3 meses",
    "No incluir sesiones ilimitadas",
  ],
  planB:
    "Seguir con la tarifa actual y 2 clientes en lista de espera. No necesitas esta venta: la quieres.",
  contraparte: "El prospecto compara con un competidor más económico.",
  perfil:
    "Dueños de agencias de servicios de 5 a 20 personas que facturan entre 30k y 100k US$ al mes.",
  resultado: "Un sistema de ventas propio que opera sin depender del fundador.",
};

export const fmtUS = (n: number) => "US$ " + n.toLocaleString("es-ES");
