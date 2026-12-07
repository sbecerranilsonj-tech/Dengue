export const navigation = [
  { href: "/", title: "Inicio" },
  { href: "/que-es", title: "¿Qué es el Dengue?" },
  { href: "/signos-alarma", title: "Signos de Alarma" },
  { href: "/transmision", title: "Transmisión" },
  { href: "/prevencion", title: "Prevención" },
  { href: "/consejos", title: "Consejos" }
] as const;

export const searchIndex = [
  { href: "/evaluacion", title: "Test Semáforo: ¿Soy paciente sospechoso?", keywords: "semaforo test sospechoso cuestionario grupo a b1 b2 c verde amarillo rojo triaje" },
  { href: "/que-es", title: "¿Qué es el Dengue? y sus 3 Fases", keywords: "virus aedes aegypti febril critica recuperacion fiebre 39 40 exantema leucopenia plasma" },
  { href: "/signos-alarma", title: "Signos de Alarma (Alerta de Emergencia)", keywords: "dolor abdominal vomitos persistentes sangrado encias nariz letargo mareos orina hinchazon emergencia" },
  { href: "/transmision", title: "¿Cómo se transmite y a quiénes afecta?", keywords: "picadura hembra agua limpia gestantes ninos lactantes adultos mayores comorbilidades diabetes" },
  { href: "/prevencion", title: "Prevención: Criaderos, Repelente e Hidratación", keywords: "lavar escobillar tapar inservibles arena humeda mosquiteros deet sro paracetamol bano tibia" },
  { href: "/prevencion#automedicacion", title: "Prohibida la Automedicación (AINEs)", keywords: "aspirina ibuprofeno diclofenaco naproxeno metamizol dipirona corticoides hemorragia higado" },
  { href: "/consejos", title: "Consejos Útiles, 113 Salud y Reporte de Criaderos", keywords: "113 salud gratuito pimentel aislamiento centro de salud reporte criadero consulta" },
  { href: "/monitoreo", title: "Panel de Monitoreo Comunitario", keywords: "historial estadisticas registros atenciones seguimiento monitoreo" }
] as const;

export type Article = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: readonly (readonly [string, string])[];
  actions: readonly { href: string; label: string }[];
};

export const articles: Record<"/que-es" | "/signos-alarma" | "/transmision" | "/prevencion", Article> = {
  "/que-es": {
    eyebrow: "Información oficial · Paso 1 de prevención",
    title: "¿Qué es el Dengue?",
    intro: "El dengue es una enfermedad viral transmitida a las personas por la picadura de mosquitos infectados, principalmente del género Aedes (como el Aedes aegypti), que suele picar durante el día. No se contagia directamente de persona a persona y es común en zonas tropicales y subtropicales.",
    sections: [
      ["1. Fase Febril", "Fiebre alta de inicio repentino (entre 39 °C y 40 °C) que dura de 2 a 7 días. Puede acompañarse de dolor de cabeza, dolor detrás de los ojos, dolores musculares y articulares, náuseas, vómitos, disminución de glóbulos blancos y un sarpullido aproximadamente al quinto día."],
      ["2. Fase Crítica", "Suele presentarse alrededor del día 5 al 7, cuando la fiebre comienza a bajar. Es el momento de mayor riesgo: pueden aparecer signos de alarma, sangrado y acumulación de líquidos. Requiere vigilancia cercana."],
      ["3. Fase de Recuperación", "La fiebre desaparece, el estado general y el apetito mejoran gradualmente. Puede persistir la debilidad; sigue las indicaciones del personal de salud y mantén la hidratación."]
    ],
    actions: [
      { href: "/evaluacion", label: "Evaluar mis síntomas" },
      { href: "/signos-alarma", label: "Ver Signos de Alarma" }
    ]
  },
  "/signos-alarma": {
    eyebrow: "Alerta de emergencia",
    title: "Signos de Alarma",
    intro: "Si tú o un familiar tienen fiebre o están atravesando la etapa en que la fiebre comienza a desaparecer y presentan cualquiera de las siguientes señales, acudan de inmediato al Centro de Salud más cercano.",
    sections: [
      ["Dolor abdominal intenso y continuo", "Dolor muy agudo al tocarle la barriga."],
      ["Vómitos persistentes", "Tres o más episodios de vómito en una hora, o cuatro episodios en seis horas."],
      ["Sangrado visible", "En encías, nariz, vómitos con sangre, deposiciones negras o sangrado menstrual excesivo; también moretones inusuales en la piel."],
      ["Alteración del estado mental", "Letargo, somnolencia extrema, decaimiento profundo, irritabilidad o inquietud."],
      ["Mareos o desmayos al ponerse de pie", "Lipotimia o hipotensión postural."],
      ["Disminución notable o ausencia de orina", "Señal de deshidratación que requiere atención inmediata."],
      ["Acumulación de líquidos", "Hinchazón del abdomen, derrame o dificultad para respirar."]
    ],
    actions: [
      { href: "/evaluacion", label: "Hacer Test Semáforo" },
      { href: "tel:113", label: "Llamar 113 Salud" }
    ]
  },
  "/transmision": {
    eyebrow: "Vector y vulnerabilidad",
    title: "¿Cómo se transmite y a quiénes afecta?",
    intro: "El dengue no se contagia de persona a persona. Se transmite mediante la picadura del mosquito hembra infectado de la especie Aedes aegypti, que se reproduce en objetos o recipientes con agua limpia en los hogares y sus alrededores.",
    sections: [
      ["Mujeres gestantes", "Requieren monitoreo cercano para prevenir riesgos tanto para la madre como para el bebé."],
      ["Niños menores de 1 año y lactantes", "Por la inmadurez de su sistema inmunitario y su mayor proporción de líquidos corporales."],
      ["Adultos mayores de 65 años", "Por el debilitamiento natural de sus defensas."],
      ["Personas con comorbilidades", "Diabetes mellitus, hipertensión arterial, insuficiencia renal, obesidad mórbida, asma, úlceras o enfermedades cardíacas."]
    ],
    actions: [{ href: "/prevencion", label: "Aprender a prevenirlo" }]
  },
  "/prevencion": {
    eyebrow: "Prevención, cuidados e hidratación",
    title: "¿Cómo prevenirlo y qué cuidados seguir en casa?",
    intro: "La principal barrera contra el dengue empieza en tu vivienda, eliminando criaderos del zancudo. Si ya tienes síntomas compatibles sin signos de alarma, hidrátate adecuadamente y nunca te automediques.",
    sections: [
      ["1. Control de Criaderos del Zancudo en el Hogar", "Lava, escobilla y tapa: refrega los bordes internos de baldes, bidones y tanques, y mantenlos herméticamente tapados. Elimina llantas, botellas, latas y piscinas armables en desuso. Reemplaza el agua de floreros por arena húmeda, también en el cementerio. Vacía y lava platos bajo macetas, bandejas de refrigeradores y bebederos de mascotas."],
      ["2. Protección Personal contra Picaduras", "Coloca mosquiteros en las camas y mallas finas en puertas y ventanas. Usa ropa de manga larga y pantalones. Aplica repelente con DEET, seguro en gestantes, mujeres en lactancia y niños mayores de 2 meses, conforme a las indicaciones del producto."],
      ["3. Plan de Hidratación y Cuidados en Casa", "Bebe líquidos variados a sorbos frecuentes: sales de rehidratación oral, sueros orales, agua, infusiones, caldos bajos en sal y jugos naturales diluidos. En bebés, continúa la lactancia materna con mayor frecuencia. Para la fiebre, baña al paciente en agua tibia de 10 a 15 minutos; usa paracetamol/acetaminofén solo bajo indicación médica."],
      ["4. PROHIBIDA LA AUTOMEDICACIÓN", "No tomes aspirina, ibuprofeno, diclofenaco, naproxeno, metamizol/dipirona inyectable ni corticoides: pueden enmascarar la evolución del dengue y desencadenar hemorragias gastrointestinales o toxicidad hepática."]
    ],
    actions: [
      { href: "/consejos", label: "Reportar un criadero" },
      { href: "/evaluacion", label: "Evaluar síntomas" }
    ]
  }
};
