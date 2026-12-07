export const navigation = [
  { href: "/", title: "Inicio" },
  { href: "/que-es", title: "¿Qué es el Dengue?" },
  { href: "/signos-alarma", title: "Signos de Alarma" },
  { href: "/transmision", title: "Transmisión" },
  { href: "/prevencion", title: "Prevención" },
  { href: "/consejos", title: "Consejos" }
] as const;

export const articles = {
  "/que-es": {
    eyebrow: "Información oficial · Paso 1 de prevención",
    title: "¿Qué es el Dengue?",
    intro: "El dengue es una enfermedad viral transmitida por la picadura de mosquitos infectados, principalmente Aedes aegypti. No se contagia directamente de persona a persona.",
    sections: [
      ["1. Fase Febril", "Fiebre alta de inicio repentino, acompañada a veces de dolor de cabeza, detrás de los ojos, muscular o articular, náuseas y sarpullido."],
      ["2. Fase Crítica", "Suele ocurrir cuando la fiebre comienza a bajar. Es el momento en que pueden aparecer signos de alarma y complicaciones."],
      ["3. Fase de Recuperación", "El estado general y el apetito mejoran gradualmente. Sigue las indicaciones del personal de salud."]
    ],
    action: { href: "/evaluacion", label: "Evaluar mis síntomas" }
  },
  "/signos-alarma": {
    eyebrow: "Alerta de emergencia",
    title: "Signos de Alarma",
    intro: "Si tienes fiebre, o esta empieza a desaparecer, y presentas cualquiera de estas señales, acude de inmediato al centro de salud más cercano.",
    sections: [
      ["Dolor abdominal intenso", "Especialmente si es continuo o duele al tocar el abdomen."],
      ["Vómitos persistentes", "Los vómitos repetidos requieren evaluación médica inmediata."],
      ["Sangrado visible", "En encías, nariz, vómitos o deposiciones, o moretones inusuales."],
      ["Decaimiento y mareos", "Somnolencia extrema, desmayos o disminución notable de orina."],
      ["Acumulación de líquidos", "Hinchazón del abdomen o dificultad para respirar."]
    ],
    action: { href: "tel:113", label: "Llamar 113 Salud" }
  },
  "/transmision": {
    eyebrow: "Vector y vulnerabilidad",
    title: "¿Cómo se transmite y a quiénes afecta?",
    intro: "El dengue no se contagia de persona a persona. Se transmite por la picadura de un mosquito Aedes aegypti infectado, que se reproduce en recipientes con agua estancada.",
    sections: [
      ["Mujeres gestantes", "Requieren seguimiento cercano para proteger a la madre y al bebé."],
      ["Niños menores de un año", "Los lactantes tienen un mayor riesgo de complicaciones."],
      ["Adultos mayores de 65 años", "Es importante evaluar temprano cualquier síntoma."],
      ["Personas con comorbilidades", "La diabetes, hipertensión y otras enfermedades pueden elevar el riesgo."]
    ],
    action: { href: "/prevencion", label: "Aprender a prevenirlo" }
  },
  "/prevencion": {
    eyebrow: "Prevención, cuidados e hidratación",
    title: "¿Cómo prevenirlo y qué cuidados seguir en casa?",
    intro: "Elimina los criaderos de zancudos en casa. Si tienes síntomas compatibles, hidrátate y evita automedicarte; consulta al personal de salud.",
    sections: [
      ["Control de criaderos", "Lava y tapa recipientes de agua; elimina llantas, botellas y objetos que acumulen agua. Cambia el agua de floreros por arena húmeda."],
      ["Protección personal", "Usa mosquiteros, mallas, ropa que cubra la piel y repelente conforme a las indicaciones del producto."],
      ["Hidratación", "Bebe líquidos a sorbos frecuentes. En lactantes, mantén la lactancia. Sigue el plan de hidratación indicado por personal de salud."],
      ["Evita la automedicación", "No tomes aspirina, ibuprofeno ni otros antiinflamatorios sin indicación médica. Ante signos de alarma, acude de inmediato."]
    ],
    action: { href: "/consejos", label: "Reportar un criadero" }
  }
} as const;
