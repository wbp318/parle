(window.COURSES = window.COURSES || []).push({
  id: "mx-es",
  language: "Spanish",
  dialect: "Mexican Spanish",
  flag: "🇲🇽",
  speechLang: "es-MX",
  speechFallback: ["es-US", "es"],
  tier: "draft",
  tierNote: "Written from general knowledge of Mexican usage. Not yet reviewed by a native speaker.",
  tagline: "The most widely spoken Spanish in the United States.",
  notes: [
    { title: "Tú, usted, ustedes", body: "Mexico uses tú (informal) and usted (formal). For a group, always say ustedes. Vosotros is a Spain-only form, so you'll never need it here." },
    { title: "Consonants stay put", body: "Mexican Spanish usually pronounces final -s and -d clearly, which makes it one of the easier dialects for beginners to follow. Vowels are crisp and short." },
    { title: "Diminutives everywhere", body: "Adding -ito/-ita softens or warms a word: ahorita, un momentito, un cafecito. It is friendly, not childish." },
    { title: "Words that differ from other dialects", body: "popote (straw), camión (bus), platicar (to chat), chamarra (jacket), and ¿Mande? (a polite \u201cpardon?\u201d) are very Mexican. Other regions use different words for these." }
  ],
  dialogues: [
    { id: "taqueria", title: "At the taquería", setting: "You order dinner at a taco stand in Mexico.", turns: [
      { who: "them", t: "Buenas tardes. ¿Qué le sirvo?", en: "Good afternoon. What can I get you?" },
      { choices: [
        { t: "Quisiera tres tacos, por favor.", en: "I'd like three tacos, please.", ok: true },
        { t: "¿Dónde está el baño?", en: "Where is the bathroom?", why: "That's a useful question, but it doesn't answer what the server asked." },
        { t: "Hasta luego.", en: "See you later.", why: "That's a goodbye. You haven't ordered yet." } ] },
      { who: "them", t: "¿Con todo?", en: "With everything? (onion, cilantro, etc.)" },
      { choices: [
        { t: "Sí, con todo, pero sin chile.", en: "Yes, with everything, but no chili.", ok: true },
        { t: "De nada.", en: "You're welcome.", why: "De nada answers a thank-you, not a question." },
        { t: "Con permiso.", en: "Excuse me (to pass by).", why: "That's for squeezing past someone." } ] },
      { who: "them", t: "¿Algo de tomar?", en: "Something to drink?" },
      { choices: [
        { t: "Un agua fresca, por favor.", en: "A fruit water, please.", ok: true },
        { t: "Un boleto, por favor.", en: "A ticket, please.", why: "A boleto is a ticket, not a drink." },
        { t: "A la derecha.", en: "To the right.", why: "That's a direction." } ] },
      { who: "them", t: "¿Algo más?", en: "Anything else?" },
      { choices: [
        { t: "La cuenta, por favor.", en: "The check, please.", ok: true },
        { t: "Platicar.", en: "To chat.", why: "That's the verb \u201cto chat,\u201d not a reply." },
        { t: "¡Órale, el camión!", en: "Wow, the bus!", why: "That doesn't answer the question." } ] }
    ]}
  ],
  units: [
    { id: "greetings", title: "Greetings & courtesy", blurb: "First words for meeting people politely.", items: [
      { id: "hola", en: "Hello", t: "Hola" },
      { id: "buenos-dias", en: "Good morning", t: "Buenos días" },
      { id: "como-estas", en: "How are you? (informal)", t: "¿Cómo estás?" },
      { id: "como-esta", en: "How are you? (formal)", t: "¿Cómo está usted?" },
      { id: "que-onda", en: "What's up? (very informal)", t: "¿Qué onda?", note: "Friends and peers only." },
      { id: "mucho-gusto", en: "Nice to meet you", t: "Mucho gusto" },
      { id: "mande", en: "Pardon? / Yes? (polite)", t: "¿Mande?", note: "A polite way to say \u201cwhat did you say?\u201d or to answer when your name is called. Distinctly Mexican." },
      { id: "con-permiso", en: "Excuse me (to pass by)", t: "Con permiso" },
      { id: "perdon", en: "Sorry / pardon me", t: "Perdón" },
      { id: "gracias", en: "Thank you", t: "Gracias" },
      { id: "de-nada", en: "You're welcome", t: "De nada" },
      { id: "hasta-luego", en: "See you later", t: "Hasta luego" }
    ]},
    { id: "everyday", title: "Everyday Mexican words", blurb: "Vocabulary you'll hear all the time.", items: [
      { id: "platicar", en: "to chat", t: "platicar", note: "Many other regions say charlar or conversar." },
      { id: "chamba", en: "job, work (slang)", t: "la chamba" },
      { id: "chido", en: "cool (slang)", t: "chido", note: "Informal. Younger speakers especially." },
      { id: "padre", en: "cool, great (informal)", t: "¡Qué padre!" },
      { id: "ahorita", en: "right now / in a little while", t: "ahorita", note: "Context decides: it can mean \u201cnow\u201d or \u201csoon-ish.\u201d" },
      { id: "camion", en: "bus", t: "el camión" },
      { id: "carro", en: "car", t: "el carro / el coche" },
      { id: "orale", en: "okay! / wow! / come on!", t: "¡Órale!" },
      { id: "no-manches", en: "no way! (informal)", t: "¡No manches!", note: "Informal exclamation of surprise. Fine with friends." },
      { id: "andale", en: "go ahead / that's it", t: "¡Ándale!" },
      { id: "lana", en: "money (slang)", t: "la lana" },
      { id: "ustedes", en: "you all", t: "ustedes" }
    ]},
    { id: "food", title: "Food & drink", blurb: "Order a meal with confidence.", items: [
      { id: "quisiera", en: "I would like...", t: "Quisiera..." },
      { id: "la-cuenta", en: "The check, please", t: "La cuenta, por favor" },
      { id: "agua-fresca", en: "fruit-flavored water drink", t: "agua fresca" },
      { id: "frijoles", en: "beans", t: "los frijoles" },
      { id: "tortilla", en: "tortilla", t: "la tortilla" },
      { id: "picante", en: "Is it very spicy?", t: "¿Está muy picante?" },
      { id: "sin-picante", en: "without chili", t: "sin chile" },
      { id: "refresco", en: "soft drink", t: "el refresco" },
      { id: "popote", en: "drinking straw", t: "el popote" },
      { id: "elote", en: "corn on the cob", t: "el elote" },
      { id: "antojito", en: "light snack / street food", t: "el antojito" },
      { id: "para-llevar", en: "to go", t: "para llevar" }
    ]},
    { id: "around", title: "Getting around", blurb: "Directions, prices and transport.", items: [
      { id: "donde-bano", en: "Where is the bathroom?", t: "¿Dónde está el baño?" },
      { id: "derecha", en: "to the right", t: "a la derecha" },
      { id: "izquierda", en: "to the left", t: "a la izquierda" },
      { id: "derecho", en: "straight ahead", t: "todo derecho" },
      { id: "cuadra", en: "city block", t: "la cuadra" },
      { id: "cuanto-cuesta", en: "How much does it cost?", t: "¿Cuánto cuesta?" },
      { id: "boleto", en: "ticket", t: "el boleto" },
      { id: "esquina", en: "corner", t: "la esquina" },
      { id: "estacionamiento", en: "parking lot", t: "el estacionamiento" },
      { id: "gasolinera", en: "gas station", t: "la gasolinera" },
      { id: "pesos", en: "pesos", t: "los pesos" },
      { id: "cerca", en: "Is it nearby?", t: "¿Está cerca?" }
    ]}
  ]
});
