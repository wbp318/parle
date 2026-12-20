(window.COURSES = window.COURSES || []).push({
  id: "qc-fr",
  language: "French",
  dialect: "Québécois French",
  flag: "⚜️",
  speechLang: "fr-CA",
  speechFallback: ["fr-FR", "fr"],
  tier: "draft",
  tierNote: "Written from general knowledge of Quebec usage. Not yet reviewed by a native speaker.",
  tagline: "North America's largest French-speaking community.",
  notes: [
    { title: "Tu and vous", body: "Quebec is generally more relaxed about tu than France, but use vous with strangers, elders and in business until invited otherwise." },
    { title: "Sounds you'll notice", body: "Before the vowels i and u, t and d are often pronounced with a hissing sound (tu can sound like tsu). Long vowels can glide into two sounds." },
    { title: "Meals have different names", body: "In Quebec, déjeuner is breakfast, dîner is lunch and souper is dinner. In France, déjeuner is lunch and dîner is dinner." },
    { title: "Spoken shortcuts", body: "Expect pis for puis (and then), chu for je suis, and the question tag -tu (Tu viens-tu? = Are you coming?). Written French avoids these." },
    { title: "Anglicisms and local words", body: "Quebec favours French equivalents for English tech words (courriel for email, fin de semaine for weekend), plus its own words like char, dépanneur and magasiner." }
  ],
  units: [
    { id: "greetings", title: "Greetings & courtesy", blurb: "Everyday politeness in Quebec.", items: [
      { id: "bonjour", en: "Hello / good day", t: "Bonjour" },
      { id: "salut", en: "Hi / bye (informal)", t: "Salut", note: "Works as both hello and goodbye." },
      { id: "allo", en: "Hello (informal)", t: "Allô" },
      { id: "comment-ca-va", en: "How's it going?", t: "Comment ça va?" },
      { id: "ca-va-bien", en: "I'm doing well, thanks", t: "Ça va bien, merci" },
      { id: "bienvenue", en: "You're welcome", t: "Bienvenue", note: "In Quebec, bienvenue is a very common reply to merci, like \u201cde rien.\u201d" },
      { id: "merci", en: "Thank you", t: "Merci" },
      { id: "svp", en: "Please", t: "S'il vous plaît" },
      { id: "excusez-moi", en: "Excuse me", t: "Excusez-moi" },
      { id: "a-la-prochaine", en: "See you next time", t: "À la prochaine" },
      { id: "bonne-journee", en: "Have a good day", t: "Bonne journée" },
      { id: "enchante", en: "Nice to meet you", t: "Enchanté(e)" }
    ]},
    { id: "everyday", title: "Everyday Québécois words", blurb: "Words that mark Quebec French.", items: [
      { id: "char", en: "car (informal)", t: "le char" },
      { id: "magasiner", en: "to shop", t: "magasiner" },
      { id: "depanneur", en: "convenience store", t: "le dépanneur", note: "Often shortened to \u201cle dep.\u201d" },
      { id: "chum", en: "boyfriend / buddy", t: "le chum" },
      { id: "blonde", en: "girlfriend", t: "la blonde", note: "No relation to hair color." },
      { id: "fin-de-semaine", en: "weekend", t: "la fin de semaine" },
      { id: "courriel", en: "email", t: "le courriel" },
      { id: "tuque", en: "winter knit hat", t: "la tuque" },
      { id: "cest-le-fun", en: "It's fun", t: "C'est le fun" },
      { id: "pantoute", en: "not at all (informal)", t: "pantoute" },
      { id: "piastre", en: "dollar (informal)", t: "la piastre" },
      { id: "espadrilles", en: "sneakers", t: "les espadrilles" }
    ]},
    { id: "food", title: "Food & drink", blurb: "Quebec's table.", items: [
      { id: "poutine", en: "fries with cheese curds and gravy", t: "la poutine" },
      { id: "tourtiere", en: "traditional meat pie", t: "la tourtière" },
      { id: "sirop-erable", en: "maple syrup", t: "le sirop d'érable" },
      { id: "cabane", en: "sugar shack", t: "la cabane à sucre" },
      { id: "dejeuner", en: "breakfast", t: "le déjeuner" },
      { id: "diner", en: "lunch", t: "le dîner" },
      { id: "souper", en: "dinner", t: "le souper" },
      { id: "breuvage", en: "beverage", t: "le breuvage" },
      { id: "liqueur", en: "soft drink", t: "la liqueur" },
      { id: "addition", en: "The check, please", t: "L'addition, s'il vous plaît" },
      { id: "casse-croute", en: "snack bar / casual diner", t: "le casse-croûte" },
      { id: "epicerie", en: "grocery store", t: "l'épicerie" }
    ]},
    { id: "around", title: "Getting around", blurb: "Directions and daily errands.", items: [
      { id: "ou-toilettes", en: "Where are the restrooms?", t: "Où sont les toilettes?" },
      { id: "gauche", en: "to the left", t: "à gauche" },
      { id: "droite", en: "to the right", t: "à droite" },
      { id: "tout-droit", en: "straight ahead", t: "tout droit" },
      { id: "arret", en: "stop sign / stop", t: "arrêt" },
      { id: "stationnement", en: "parking", t: "le stationnement" },
      { id: "metro", en: "subway", t: "le métro" },
      { id: "autobus", en: "bus", t: "l'autobus" },
      { id: "combien", en: "How much is it?", t: "C'est combien?" },
      { id: "coin", en: "corner", t: "le coin" },
      { id: "pas-de-probleme", en: "No problem", t: "Pas de problème" },
      { id: "chauffer", en: "to drive", t: "chauffer", note: "In Quebec, chauffer means \u201cto drive\u201d (a vehicle). In France it means \u201cto heat.\u201d" }
    ]}
  ]
});
