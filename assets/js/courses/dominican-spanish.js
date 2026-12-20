(window.COURSES = window.COURSES || []).push({
  id: "do-es",
  language: "Spanish",
  dialect: "Dominican Spanish",
  flag: "🇩🇴",
  speechLang: "es-DO",
  speechFallback: ["es-PR", "es-US", "es"],
  tier: "draft",
  tierNote: "Written from general knowledge of Dominican usage. Not yet reviewed by a native speaker. Audio uses a computer voice that may not sound Dominican.",
  tagline: "Fast, rhythmic Caribbean Spanish with its own vocabulary.",
  notes: [
    { title: "The disappearing s", body: "Syllable-final s is often weakened or dropped, so los muchachos can sound like lo' muchacho'. Written Spanish won't show this, so listen for it." },
    { title: "R and L swap places", body: "At the end of a syllable, r can sound like l or i (puerta may sound like puelta). This is a regular feature of the dialect, not an error." },
    { title: "Speed and rhythm", body: "Speech is fast and syllables get clipped. Beginners often find it the hardest Spanish to follow, so use the slow-listen button often." },
    { title: "Tú stays in questions", body: "Dominicans often keep the pronoun in questions (\u00bfC\u00f3mo t\u00fa est\u00e1s?) where other dialects drop it." },
    { title: "Words that differ", body: "guagua (bus), habichuelas (beans), funda (bag), zafac\u00f3n (trash can), chin (a little), and colmado (corner store) are classic Dominican choices." }
  ],
  units: [
    { id: "greetings", title: "Greetings & courtesy", blurb: "How Dominicans say hello and goodbye.", items: [
      { id: "hola", en: "Hello", t: "Hola" },
      { id: "buen-dia", en: "Good day", t: "Buen día" },
      { id: "que-lo-que", en: "What's up? (very informal)", t: "¿Qué lo qué?", note: "Slang among friends. Don't use with elders or in formal settings." },
      { id: "dime-a-ver", en: "What's up? / Tell me", t: "Dime a ver" },
      { id: "como-tu-estas", en: "How are you?", t: "¿Cómo tú estás?" },
      { id: "mucho-gusto", en: "Nice to meet you", t: "Mucho gusto" },
      { id: "con-permiso", en: "Excuse me", t: "Con permiso" },
      { id: "gracias", en: "Thank you", t: "Gracias" },
      { id: "a-la-orden", en: "You're welcome / at your service", t: "A la orden" },
      { id: "dios-te-bendiga", en: "God bless you (common farewell)", t: "Dios te bendiga" },
      { id: "nos-vemos", en: "See you", t: "Nos vemos" },
      { id: "muchachos", en: "the kids / the guys", t: "los muchachos", heard: "lo' muchacho'" }
    ]},
    { id: "everyday", title: "Everyday Dominican words", blurb: "Vocabulary and slang you'll hear constantly.", items: [
      { id: "guagua", en: "bus", t: "la guagua" },
      { id: "chin", en: "a little bit", t: "un chin" },
      { id: "vaina", en: "thing / stuff / situation", t: "la vaina", note: "An all-purpose word. Tone decides whether it's neutral or rude." },
      { id: "chevere", en: "cool, great", t: "chévere", note: "Used widely across the Caribbean." },
      { id: "jevi", en: "cool (slang)", t: "jevi", note: "From English \u201cheavy.\u201d Youth slang." },
      { id: "tiguere", en: "street-smart guy (slang)", t: "tiguere", note: "Can be a compliment or mild criticism depending on tone." },
      { id: "colmado", en: "corner store", t: "el colmado", note: "Also a social hub. Sells groceries, drinks and often music." },
      { id: "motoconcho", en: "motorcycle taxi", t: "el motoconcho" },
      { id: "funda", en: "bag", t: "la funda" },
      { id: "zafacon", en: "trash can", t: "el zafacón" },
      { id: "carro-publico", en: "shared taxi on a fixed route", t: "el carro público" },
      { id: "malecon", en: "seafront promenade", t: "el malecón" }
    ]},
    { id: "food", title: "Food & drink", blurb: "Dominican dishes and ordering.", items: [
      { id: "la-bandera", en: "the national plate: rice, beans, meat", t: "la bandera" },
      { id: "habichuelas", en: "beans", t: "las habichuelas", note: "Other dialects say frijoles." },
      { id: "moro", en: "rice cooked with beans", t: "el moro" },
      { id: "mangu", en: "mashed green plantain, common breakfast", t: "el mangú" },
      { id: "sancocho", en: "hearty meat and root-vegetable stew", t: "el sancocho" },
      { id: "chinola", en: "passion fruit", t: "la chinola" },
      { id: "jugo", en: "juice", t: "el jugo" },
      { id: "cuanto-es", en: "How much is it?", t: "¿Cuánto es?" },
      { id: "esta-caro", en: "It's expensive", t: "Está caro" },
      { id: "quiero", en: "I want...", t: "Quiero..." },
      { id: "la-cuenta", en: "The check, please", t: "La cuenta, por favor" },
      { id: "para-llevar", en: "to go", t: "para llevar" }
    ]},
    { id: "around", title: "Getting around", blurb: "Directions and transport.", items: [
      { id: "donde-queda", en: "Where is...?", t: "¿Dónde queda...?" },
      { id: "derecha", en: "to the right", t: "a la derecha" },
      { id: "izquierda", en: "to the left", t: "a la izquierda" },
      { id: "derecho", en: "straight ahead", t: "derecho" },
      { id: "esquina", en: "corner", t: "la esquina" },
      { id: "cerca", en: "close by", t: "cerca" },
      { id: "lejos", en: "far away", t: "lejos" },
      { id: "parada", en: "bus stop", t: "la parada" },
      { id: "pesos-dom", en: "Dominican pesos", t: "pesos dominicanos" },
      { id: "banos", en: "Where is the bathroom?", t: "¿Dónde está el baño?" },
      { id: "cuanto-cobra", en: "How much do you charge?", t: "¿Cuánto cobra?" },
      { id: "para-aqui", en: "Stop here, please", t: "Pare aquí, por favor" }
    ]}
  ]
});
