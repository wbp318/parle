(window.COURSES = window.COURSES || []).push({
  id: "la-fr",
  language: "French",
  dialect: "Louisiana French (Cajun)",
  flag: "⚜️",
  speechLang: "fr-CA",
  speechFallback: ["fr-FR", "fr"],
  tier: "seed",
  tierNote: "No computer voice exists for Louisiana French, so audio uses a Canadian or standard French voice and will sound different from real Louisiana speakers. Spellings are not standardized. Every item needs review and recordings from native speakers before it should be relied on.",
  tagline: "Louisiana's own French, spoken in Cajun and Creole communities. A growing track.",
  notes: [
    { title: "This is not Quebec French", body: "Louisiana French grew from Acadian and other French settlement in the colony and developed its own vocabulary, accents and grammar. Don't assume Quebec or Parisian French will work." },
    { title: "Spelling is not settled", body: "There is no single standard orthography, so you'll see several spellings of the same word in books and signs. This app picks one and notes alternatives where known." },
    { title: "Cajun, Creole and others", body: "Louisiana's French-related languages include Cajun French and Louisiana Creole, which are distinct. This course teaches Cajun-leaning French. Creole will need its own track." },
    { title: "Features to listen for", body: "Look for nous-autres and vous-autres as pronouns, asteur (now), icitte (here), and the \u201cbe after doing\u201d pattern (je suis après manger = I'm eating)." },
    { title: "How to help", body: "The best way to improve this course is recordings and review from fluent speakers. Reference works to consult include the Dictionary of Louisiana French (Valdman, ed., 2010) and the Council for the Development of French in Louisiana (CODOFIL)." }
  ],
  dialogues: [
    { id: "chez-mamere", title: "Evening at a family gathering", setting: "A friend's grandmother greets you at a Louisiana gathering.", turns: [
      { who: "them", t: "Bonsoir, cher! Comment ça va?", en: "Good evening, dear! How are you?" },
      { choices: [
        { t: "Ça va bien, merci bien. Et toi?", en: "I'm doing well, thank you. And you?", ok: true },
        { t: "Bonne nuit.", en: "Good night.", why: "You've only just arrived." },
        { t: "Le maringouin.", en: "The mosquito.", why: "That's a word, not a reply." } ] },
      { who: "them", t: "Viens manger! J'ai fait du gombo.", en: "Come eat! I made gumbo." },
      { choices: [
        { t: "Merci bien! J'ai faim.", en: "Thank you! I'm hungry.", ok: true },
        { t: "Laissez les bons temps rouler.", en: "Let the good times roll.", why: "It's a toast, not a reply to being offered food." },
        { t: "Où est la pirogue?", en: "Where is the boat?", why: "This is a kitchen, not a bayou." } ] },
      { who: "them", t: "Qu'est-ce que tu fais, asteur?", en: "What are you doing now?" },
      { choices: [
        { t: "Je suis après manger!", en: "I'm eating!", ok: true },
        { t: "Je suis après le bayou.", en: "I'm after the bayou.", why: "Je suis après + a verb means \u201cI'm in the middle of doing it.\u201d It doesn't go with a noun like this." },
        { t: "Bonne nuit.", en: "Good night.", why: "That ends the conversation." } ] },
      { who: "them", t: "Après, on va au fais do-do!", en: "Afterward, we're going to the dance party!" },
      { choices: [
        { t: "Laissez les bons temps rouler!", en: "Let the good times roll!", ok: true },
        { t: "Je suis après maringouin.", en: "I'm after mosquito.", why: "That mixes the pattern with a noun." },
        { t: "À bientôt, merci bien.", en: "See you soon, thank you.", why: "That's a goodbye, but the party is just starting." } ] }
    ]}
  ],
  units: [
    { id: "greetings", title: "Greetings & courtesy", blurb: "Warm, simple phrases.", items: [
      { id: "bonjour", en: "Hello / good day", t: "Bonjour" },
      { id: "bonsoir", en: "Good evening", t: "Bonsoir" },
      { id: "comment-ca-va", en: "How are you?", t: "Comment ça va?" },
      { id: "ca-va-bien", en: "I'm doing well", t: "Ça va bien" },
      { id: "merci-bien", en: "Thank you very much", t: "Merci bien" },
      { id: "mais-cher", en: "Well, dear (friendly address)", t: "Mais, cher", note: "Mais is a friendly filler. Cher (m.) / chère (f.) is a term of endearment, used widely in Louisiana, including in English." },
      { id: "a-bientot", en: "See you soon", t: "À bientôt" },
      { id: "bonne-nuit", en: "Good night", t: "Bonne nuit" },
      { id: "bons-temps", en: "Let the good times roll", t: "Laissez les bons temps rouler" }
    ]},
    { id: "food", title: "Food & table", blurb: "The words behind Louisiana cooking.", items: [
      { id: "gombo", en: "gumbo", t: "le gombo" },
      { id: "ecrevisse", en: "crawfish", t: "l'écrevisse", note: "Spelled many ways in Louisiana writing." },
      { id: "chevrette", en: "shrimp", t: "la chevrette" },
      { id: "boudin", en: "boudin (seasoned rice and pork sausage)", t: "le boudin" },
      { id: "pain-perdu", en: "French toast (\u201clost bread\u201d)", t: "le pain perdu" },
      { id: "cochon-de-lait", en: "pig roast", t: "le cochon de lait" },
      { id: "sauce-piquante", en: "spicy stewed sauce", t: "la sauce piquante" },
      { id: "cest-bon", en: "It's good!", t: "C'est bon!" },
      { id: "jai-faim", en: "I'm hungry", t: "J'ai faim" }
    ]},
    { id: "culture", title: "Culture & nature", blurb: "Words of the bayou and the dance hall.", items: [
      { id: "bayou", en: "slow waterway", t: "le bayou" },
      { id: "maringouin", en: "mosquito", t: "le maringouin" },
      { id: "chaoui", en: "raccoon", t: "le chaoui" },
      { id: "cocodrie", en: "alligator", t: "la cocodrie" },
      { id: "pirogue", en: "small flat boat", t: "la pirogue" },
      { id: "courir", en: "Mardi Gras run (rural tradition)", t: "le Courir de Mardi Gras" },
      { id: "fais-do-do", en: "dance party", t: "le fais do-do", note: "From fais dodo, \u201cgo to sleep,\u201d because parents would put babies to sleep in a back room while they danced." },
      { id: "veillee", en: "evening gathering", t: "la veillée" },
      { id: "lagniappe", en: "a little something extra", t: "la lagniappe" }
    ]},
    { id: "grammar", title: "Louisiana patterns", blurb: "Small words and structures that sound Louisiana.", items: [
      { id: "nous-autres", en: "we / us", t: "nous-autres" },
      { id: "vous-autres", en: "you all", t: "vous-autres" },
      { id: "asteur", en: "now", t: "asteur" },
      { id: "icitte", en: "here", t: "icitte" },
      { id: "apres-manger", en: "I'm eating", t: "Je suis après manger" },
      { id: "apres-travailler", en: "I'm working", t: "Je suis après travailler" },
      { id: "ca-fait-longtemps", en: "It's been a long time", t: "Ça fait longtemps" }
    ]}
  ]
});
