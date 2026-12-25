// Structured Nyaya-Vaisesika Ontological Knowledge Graph
// Derived directly from Annambhatta's Tarkasamgraha (With English Notes v3)

window.NYAYA_KNOWLEDGE = {
  padarthas: [
    {
      id: "dravya",
      name: "Dravya",
      devanagari: "द्रव्य",
      english: "Substance",
      count: "9",
      sutraId: 2,
      summary: "Substratum of qualities (guṇāśraya) and inherent cause of composite effects.",
      classNote: "જે વસ્તુ દેખાય / આધાર (e.g., a Glass)",
      color: "#A62C2B",
      children: ["Pṛthivī", "Ap", "Tejas", "Vāyu", "Ākāśa", "Kāla", "Dik", "Ātman", "Manas"]
    },
    {
      id: "guna",
      name: "Guṇa",
      devanagari: "गुण",
      english: "Quality",
      count: "24",
      sutraId: 3,
      summary: "Dependent attribute inhering in a substance, devoid of qualities or motion itself.",
      classNote: "વસ્તુ સાથે જોડાયેલું — નોખા ના પાડી શકો (e.g., color of the glass, number of books)",
      color: "#C78B20",
      children: ["Rūpa", "Rasa", "Gandha", "Sparśa", "Saṃkhyā", "Parimāṇa", "Pṛthaktva", "Saṃyoga", "Vibhāga", "Paratva", "Aparatva", "Gurutva", "Dravatva", "Sneha", "Śabda", "Buddhi", "Sukha", "Duḥkha", "Icchā", "Dveṣa", "Prayatna", "Dharma", "Adharma", "Saṃskāra"]
    },
    {
      id: "karma",
      name: "Karma",
      devanagari: "कर्म",
      english: "Action / Motion",
      count: "5",
      sutraId: 4,
      summary: "Dynamic cause of conjunction and disjunction; resides only in the 4 elements and mind.",
      classNote: "વિવિધ કર્મો: ઉત્ક્ષેપણ, અપક્ષેપણ, આકુંચન, પ્રસારણ, ગમન",
      color: "#2E6F5E",
      children: ["Utkṣepaṇa (Upward)", "Apakṣepaṇa (Downward)", "Ākuñcana (Contraction)", "Prasāraṇa (Expansion)", "Gamana (Locomotion)"]
    },
    {
      id: "samanya",
      name: "Sāmānya",
      devanagari: "सामान्य",
      english: "Generality / Universal",
      count: "2",
      sutraId: 5,
      summary: "Eternal, single class-essence inhering in many individuals (resides in Dravya, Guṇa, Karma).",
      classNote: "સમાનતા / જાતિ — જેમ કે મનુષ્યત્વ; પર (વધારે દેશવૃત્તિ: સત્તા / પૃથ્વીત્વ), અપર (ન્યૂનદેશવૃત્તિ: ઘટત્વ)",
      color: "#264B7A",
      children: ["Para (Higher — e.g., Sattā)", "Apara (Lower — e.g., Dravyatva, Ghaṭatva)"]
    },
    {
      id: "visesa",
      name: "Viśeṣa",
      devanagari: "विशेष",
      english: "Particularity",
      count: "Infinite (Ananta)",
      sutraId: 6,
      summary: "Ultimate self-differentiators residing exclusively in eternal, partless substances.",
      classNote: "નિત્યદ્રવ્ય (પરમાણુ વગેરે) માં રહેવાવાળું અંતિમ વિભેદક તત્ત્વ",
      color: "#6B3D7A",
      children: ["Resides in Paramāṇus (4 elements)", "Ākāśa, Kāla, Dik", "Ātman & Manas"]
    },
    {
      id: "samavaya",
      name: "Samavāya",
      devanagari: "समवाय",
      english: "Inherence",
      count: "1 (Eka)",
      sutraId: 7,
      summary: "The single, eternal internal relation binding inseparable pairs (ayutasiddha).",
      classNote: "ક્યારેય છૂટા ના પડતા હોય તેવો નિત્ય સંબંધ — માત્ર ૧ જ છે",
      color: "#9A4E24",
      children: ["Whole ↔ Parts", "Substance ↔ Quality", "Substance ↔ Action", "Individual ↔ Universal", "Eternal Substance ↔ Viśeṣa"]
    },
    {
      id: "abhava",
      name: "Abhāva",
      devanagari: "अभाव",
      english: "Non-Existence / Absence",
      count: "4",
      sutraId: 8,
      summary: "Objective reality of negation, categorized by temporal relation or identity denial.",
      classNote: "જે નથી એ છે (Absence) — પ્રાગભાવ, પ્રધ્વંસાભાવ, અત્યંતાભાવ, અન્યોન્યાભાવ",
      color: "#4B5563",
      children: ["Prāgabhāva (Antecedent)", "Pradhvaṃsa (Posterior)", "Atyantābhāva (Absolute)", "Anyonyābhāva (Mutual)"]
    }
  ],

  dravyas: [
    {
      id: "prthivi",
      name: "Pṛthivī",
      devanagari: "पृथिवी",
      english: "Earth",
      sutraId: 9,
      laksanaIast: "Gandhavatī pṛthivī",
      laksanaDev: "गन्धवती पृथिवी",
      laksanaEng: "That which possesses smell",
      eternality: "Both (Nitya as atoms, Anitya as effects)",
      size: "Paramāṇu (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "Bodies of beings like us (asmadādīnām)",
      indriya: "Ghrāṇa (Olfactory) — tip of the nose (nāsāgravarti)",
      visaya: "Clay, stones, etc. (mṛtpāṣāṇādiḥ)",
      classNote: "પરમાણુ → ૨ = દ્વ્યણુક → ૩ દ્વ્યણુક (૬ પરમાણુ) = ત્ર્યણુક → ૪ ત્ર્યણુક (૨૪ પરમાણુ) = ચતુરણુક"
    },
    {
      id: "ap",
      name: "Ap (Āpaḥ)",
      devanagari: "आपः",
      english: "Water",
      sutraId: 10,
      laksanaIast: "Śītasparśavatyaḥ āpaḥ",
      laksanaDev: "शीतस्पर्शवत्यः आपः",
      laksanaEng: "That which possesses cool touch",
      eternality: "Both (Nitya as atoms, Anitya as effects)",
      size: "Paramāṇu (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the realm of Varuṇa (Varuṇaloke)",
      indriya: "Rasana (Gustatory) — tip of the tongue (jihvāgravarti)",
      visaya: "Rivers, oceans, etc. (saritsamudrādiḥ)",
      classNote: "રસના ઇન્દ્રિયની size = બિંદુ; શુદ્ધ જળમાં મધુર રસ અને અભાસ્વર શુક્લ રૂપ જ રહે છે"
    },
    {
      id: "tejas",
      name: "Tejas",
      devanagari: "तेजः",
      english: "Light / Fire",
      sutraId: 11,
      laksanaIast: "Uṣṇasparśavat tejaḥ",
      laksanaDev: "उष्णस्पर्शवत्तेजः",
      laksanaEng: "That which possesses hot touch",
      eternality: "Both (Nitya as atoms, Anitya as effects)",
      size: "Paramāṇu (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the solar realm (Ādityaloke)",
      indriya: "Cakṣus (Visual) — tip of the dark pupil (kṛṣṇatārāgravarti)",
      visaya: "4 kinds: Bhauma (fire), Divya (lightning, fuel=water), Audarya (gastric/digestion), Ākaraja (gold/mineral)",
      classNote: "જઠરાગ્નિ = ઉદરમાં રહેલો અગ્નિ (ભુક્ત અન્નને પચાવે); આકરજ = ખાણમાં જન્મેલું (સુવર્ણ)"
    },
    {
      id: "vayu",
      name: "Vāyu",
      devanagari: "वायुः",
      english: "Air",
      sutraId: 12,
      laksanaIast: "Rūparahitaḥ sparśavān vāyuḥ",
      laksanaDev: "रूपरहितः स्पर्शवान्वायुः",
      laksanaEng: "Devoid of color and possessing touch",
      eternality: "Both (Nitya as atoms, Anitya as effects)",
      size: "Paramāṇu (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the realm of Vāyu (Vāyuloke)",
      indriya: "Tvak (Tactile) — pervading the entire body (sarvaśarīravarti)",
      visaya: "Wind shaking trees (vṛkṣādikampanahetuḥ); internal Prāṇa (1 air, 5 names via upādhi)",
      classNote: "આંખથી જોઈ ના શકો પણ સ્પર્શ થાય; શરીરની અંદર ફરતો એક જ વાયુ ઉપાધિભેદે પ્રાણ-અપાન-વ્યાન-ઉદાન-સમાન કહેવાય"
    },
    {
      id: "akasa",
      name: "Ākāśa",
      devanagari: "आकाश",
      english: "Ether",
      sutraId: 14,
      laksanaIast: "Śabdaguṇakam ākāśam",
      laksanaDev: "शब्दगुणकमाकाशम्",
      laksanaEng: "That which has sound as its quality",
      eternality: "Eternal only (Nitya), One (Eka)",
      size: "All-pervading (Vibhu)",
      isCorporeal: false,
      sarira: "None (partless, no atoms)",
      indriya: "Śrotra (Auditory) — ether enclosed in the ear-cavity",
      visaya: "Substratum of all sound (established by pariśeṣa inference)",
      classNote: "આકાશમાં પરમાણુ નથી; એક જ, સર્વવ્યાપક (વિભુ), નિત્ય — અનિત્ય આકાશ છે જ નહીં"
    },
    {
      id: "kala",
      name: "Kāla",
      devanagari: "काल",
      english: "Time",
      sutraId: 15,
      laksanaIast: "Atītādivyavahārahetuḥ kālaḥ",
      laksanaDev: "अतीतादिव्यवहारहेतुः कालः",
      laksanaEng: "Cause of usages such as 'past,' 'present,' 'future'",
      eternality: "Eternal only (Nitya), One (Eka)",
      size: "All-pervading (Vibhu)",
      isCorporeal: false,
      sarira: "None",
      indriya: "None (inferred)",
      visaya: "General efficient cause of all produced effects; divisions via upādhis",
      classNote: "થઈ ગયું, થાય છે, થશે એવા વ્યવહારનો હેતુ; એક જ છે, ઉપાધિ બદલાય એટલે ભૂત-વર્તમાન નામ પડે"
    },
    {
      id: "dik",
      name: "Dik",
      devanagari: "दिक्",
      english: "Space / Direction",
      sutraId: 16,
      laksanaIast: "Prācyādivyavahārahetur dik",
      laksanaDev: "प्राच्यादिव्यवहारहेतुर्दिक्",
      laksanaEng: "Cause of usages such as 'east,' 'west,' 'far,' 'near'",
      eternality: "Eternal only (Nitya), One (Eka)",
      size: "All-pervading (Vibhu)",
      isCorporeal: false,
      sarira: "None",
      indriya: "None (inferred)",
      visaya: "Objective ground of spatial directions; ten directions arise via solar upādhis",
      classNote: "પ્રાચી (પૂર્વ), પ્રતીચી (પશ્ચિમ), અવાચી (દક્ષિણ) — દિશા એક જ, સૂર્યની ઉપાધિથી ભેદ"
    },
    {
      id: "atman",
      name: "Ātman",
      devanagari: "आत्मा",
      english: "Soul / Self",
      sutraId: 17,
      laksanaIast: "Jñānādhikaraṇam ātmā",
      laksanaDev: "ज्ञानाऽधिकरणमात्मा",
      laksanaEng: "The substratum (locus) of cognition",
      eternality: "Eternal (Nitya); 1 Paramātman (omniscient Īśvara) + infinite Jīvātmans",
      size: "All-pervading (Vibhu)",
      isCorporeal: false,
      sarira: "Distinct Jīvātman per body",
      indriya: "Perceived internally via Manas (mānasa-pratyakṣa)",
      visaya: "Substratum of 8 specific qualities (buddhi, sukha, duḥkha, icchā, dveṣa, prayatna, dharma, adharma)",
      classNote: "જ્ઞાનનું અધિકરણ; પરમાત્મા (૧ - સર્વજ્ઞ ઈશ્વર) અને જીવાત્મા (પ્રતિશરીર ભિન્ન, અનંત, વિભુ, નિત્ય)"
    },
    {
      id: "manas",
      name: "Manas",
      devanagari: "मनस्",
      english: "Mind",
      sutraId: 18,
      laksanaIast: "Sukhādyupalabdhisādhanam indriyaṃ manaḥ",
      laksanaDev: "सुखाद्युपलब्धिसाधनमिन्द्रियं मनः",
      laksanaEng: "Internal sense organ for perceiving pleasure, pain, etc.",
      eternality: "Eternal (Nitya), Infinite (one fixed per soul — pratyātmaniyata)",
      size: "Atomic (Paramāṇurūpa / Aṇu)",
      isCorporeal: true,
      sarira: "Bound to each individual soul",
      indriya: "Antarindriya (Internal sense organ)",
      visaya: "Proved atomic by non-simultaneity of cognitions (yugapajjñānānutpatti)",
      classNote: "સુખ-દુઃખનો અનુભવ કરાવતી આંતરિક ઇન્દ્રિય; પરમાણુ રૂપ હોવાથી એક સમયે એક જ ઇન્દ્રિય સાથે જોડાય"
    }
  ],

  gunas: [
    { id: "rupa", name: "Rūpa", devanagari: "रूप", english: "Color", sutraId: 19, vrtti: ["prthivi", "ap", "tejas"], kinds: "7 (white, blue, yellow, red, green, brown, variegated)", detail: "All 7 in Earth; non-luminous white (abhāsvara-śukla) in Water; luminous white (bhāsvara-śukla) in Fire." },
    { id: "rasa", name: "Rasa", devanagari: "रस", english: "Taste", sutraId: 20, vrtti: ["prthivi", "ap"], kinds: "6 (sweet, sour, saline, pungent, astringent, bitter)", detail: "All 6 in Earth; sweet (madhura) only in Water." },
    { id: "gandha", name: "Gandha", devanagari: "गन्ध", english: "Smell", sutraId: 21, vrtti: ["prthivi"], kinds: "2 (fragrant, foul)", detail: "Resides exclusively in Earth (pṛthivīmātravṛttiḥ)." },
    { id: "sparsa", name: "Sparśa", devanagari: "स्पर्श", english: "Touch", sutraId: 22, vrtti: ["prthivi", "ap", "tejas", "vayu"], kinds: "3 (cool, hot, neither-hot-nor-cool)", detail: "Cool in Water; hot in Fire; neither-hot-nor-cool (anuṣṇāśīta) in Earth & Air." },
    { id: "samkhya", name: "Saṃkhyā", devanagari: "संख्या", english: "Number", sutraId: 24, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "1 up to parārdha (10^17)", detail: "Unity in eternal things is eternal; duality and higher are always non-eternal (produced by apekṣābuddhi)." },
    { id: "parimana", name: "Parimāṇa", devanagari: "परिमाण", english: "Dimension", sutraId: 25, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "4 (aṇu, mahat, dīrgha, hrasva)", detail: "Special cause of measurement usage across all 9 substances." },
    { id: "prthaktva", name: "Pṛthaktva", devanagari: "पृथक्त्व", english: "Separateness", sutraId: 26, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Positive quality", detail: "Special cause of the usage 'separate' (distinct from anyonyābhāva, which denies identity)." },
    { id: "samyoga", name: "Saṃyoga", devanagari: "संयोग", english: "Conjunction", sutraId: 27, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Temporary external contact", detail: "Non-pervasive (avyāpyavṛtti) temporary contact between previously separate substances." },
    { id: "vibhaga", name: "Vibhāga", devanagari: "विभाग", english: "Disjunction", sutraId: 28, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Destroys conjunction", detail: "Positive quality produced by motion that terminates an existing conjunction." },
    { id: "paratva", name: "Paratva", devanagari: "परत्व", english: "Remoteness", sutraId: 29, vrtti: ["prthivi", "ap", "tejas", "vayu", "manas"], kinds: "2 (Spatial / Dikkṛta & Temporal / Kālakṛta)", detail: "Distant in space or older in time; resides only in the 4 elements and mind." },
    { id: "aparatva", name: "Aparatva", devanagari: "अपरत्व", english: "Proximity", sutraId: 29, vrtti: ["prthivi", "ap", "tejas", "vayu", "manas"], kinds: "2 (Spatial / Dikkṛta & Temporal / Kālakṛta)", detail: "Nearby in space or younger in time; resides only in the 4 elements and mind." },
    { id: "gurutva", name: "Gurutva", devanagari: "गुरुत्व", english: "Heaviness", sutraId: 30, vrtti: ["prthivi", "ap"], kinds: "Imperceptible quality", detail: "Non-inherent cause (asamavāyikāraṇa) of initial falling (ādyapatana); resides in Earth & Water." },
    { id: "dravatva", name: "Dravatva", devanagari: "द्रवत्व", english: "Fluidity", sutraId: 31, vrtti: ["prthivi", "ap", "tejas"], kinds: "2 (Sāṃsiddhika natural & Naimittika induced)", detail: "Non-inherent cause of initial flow; natural in Water, heat-induced in Earth (ghee) & Fire (gold)." },
    { id: "sneha", name: "Sneha", devanagari: "स्नेह", english: "Viscidity", sutraId: 32, vrtti: ["ap"], kinds: "Cohesive quality", detail: "Causes powders to cohere into a lump; resides exclusively in Water (jalamātravṛttiḥ)." },
    { id: "sabda", name: "Śabda", devanagari: "शब्द", english: "Sound", sutraId: 33, vrtti: ["akasa"], kinds: "2 (Dhvanyātmaka noise & Varṇātmaka letters)", detail: "Apprehended by ear; resides exclusively in Ākāśa (ākāśamātravṛttiḥ)." },
    { id: "buddhi", name: "Buddhi", devanagari: "बुद्धि", english: "Cognition", sutraId: 34, vrtti: ["atman"], kinds: "Smṛti & Anubhava (Yathārtha / Ayathārtha)", detail: "Cause of all worldly usage; eternal in Īśvara, non-eternal in Jīva." },
    { id: "sukha", name: "Sukha", devanagari: "सुख", english: "Pleasure", sutraId: 55, vrtti: ["atman"], kinds: "Ātma-viśeṣaguṇa", detail: "Experienced by all as agreeable (anukūlatayā vedanīyam)." },
    { id: "duhkha", name: "Duḥkha", devanagari: "दुःख", english: "Pain", sutraId: 56, vrtti: ["atman"], kinds: "Ātma-viśeṣaguṇa", detail: "Experienced by all as disagreeable (pratikūlatayā vedanīyam)." },
    { id: "iccha", name: "Icchā", devanagari: "इच्छा", english: "Desire", sutraId: 57, vrtti: ["atman"], kinds: "Eternal (Īśvara) / Non-eternal (Jīva)", detail: "Longing or wish (kāma); arises from cognition of a means to pleasure." },
    { id: "dvesa", name: "Dveṣa", devanagari: "द्वेष", english: "Aversion", sutraId: 58, vrtti: ["atman"], kinds: "Ātma-viśeṣaguṇa", detail: "Anger or hostility (krodha); motivates avoidance." },
    { id: "prayatna", name: "Prayatna", devanagari: "प्रयत्न", english: "Volition / Effort", sutraId: 59, vrtti: ["atman"], kinds: "Eternal (Īśvara) / Non-eternal (Jīva)", detail: "Purposeful mental exertion (kṛti) initiating physical action." },
    { id: "dharma", name: "Dharma", devanagari: "धर्म", english: "Merit", sutraId: 60, vrtti: ["atman"], kinds: "Adṛṣṭa (imperceptible)", detail: "Produced by scripturally enjoined actions (vihitakarmajanya)." },
    { id: "adharma", name: "Adharma", devanagari: "अधर्म", english: "Demerit", sutraId: 61, vrtti: ["atman"], kinds: "Adṛṣṭa (imperceptible)", detail: "Produced by scripturally prohibited actions (niṣiddhakarmajanya)." },
    { id: "samskara", name: "Saṃskāra", devanagari: "संस्कार", english: "Faculty / Impression", sutraId: 64, vrtti: ["prthivi", "ap", "tejas", "vayu", "atman", "manas"], kinds: "3: Vega (4 elements + mind), Bhāvanā (Ātman only), Sthitisthāpaka (Earth)", detail: "Unifies physical momentum (vega), memory-trace (bhāvanā), and elasticity (sthitisthāpaka)." }
  ],

  laksanaDosas: [
    {
      id: "ativyapti",
      name: "Ativyāpti",
      devanagari: "अतिव्याप्तिः",
      english: "Over-extension",
      formula: "Alakṣye lakṣaṇasya vartanam",
      meaning: "The definition extends beyond the target class to non-targets.",
      example: "Defining a cow by 'having horns' (śṛṅgitva) — also applies to buffaloes and deer.",
      classNote: "જેની વાત નથી કરતા તેમાં લક્ષણ જાય (શિંગડા ભેંસમાં પણ હોય; રૂપમાં 'માત્ર' ન હોય તો સંખ્યામાં અતિવ્યાપ્તિ!)"
    },
    {
      id: "avyapti",
      name: "Avyāpti",
      devanagari: "अव्याप्तिः",
      english: "Under-extension",
      formula: "Lakṣyaikadeśāvṛttitvam",
      meaning: "The definition fails to cover a portion of the target class.",
      example: "Defining a cow by 'being tawny/brown' (kapilatva) — excludes white and black cows.",
      classNote: "લક્ષ્યના એક દેશમાં લક્ષણ ના રહે (સફેદ ગાયમાં કપિલત્વ નથી)"
    },
    {
      id: "asambhava",
      name: "Asaṃbhava",
      devanagari: "असंभवः",
      english: "Impossibility / Non-occurrence",
      formula: "Lakṣyamātrāvṛttitvam",
      meaning: "The definition is absent from EVERY member of the target class.",
      example: "Defining a cow by 'having an uncloven hoof' (ekaśaphavattva) — no cow has a single solid hoof.",
      classNote: "એકેય લક્ષ્યમાં ના મળે (બધી ગાયને બે ખરી હોય, એક નહીં)"
    }
  ],

  sannikarsas: [
    { id: "samyoga", name: "Saṃyoga", devanagari: "संयोग", english: "Conjunction", example: "Eye perceiving a Pot (Ghaṭa)", chain: ["Sense (Eye)", "Conjunction", "Substance (Pot)"], targets: "Substances (Dravyas)" },
    { id: "samyukta-samavaya", name: "Saṃyukta-samavāya", devanagari: "संयुक्तसमवाय", english: "Inherence in the Conjoined", example: "Eye perceiving the Pot's Color (Ghaṭa-rūpa)", chain: ["Sense (Eye)", "Conjunction → Pot", "Inherence → Color"], targets: "Qualities, Actions & Universals of Substances" },
    { id: "samyukta-samaveta-samavaya", name: "Saṃyukta-samaveta-samavāya", devanagari: "संयुक्तसमवेतसमवाय", english: "Inherence in What Inheres in the Conjoined", example: "Eye perceiving Colorness (Rūpatva)", chain: ["Sense (Eye)", "Conjunction → Pot", "Inherence → Color", "Inherence → Colorness"], targets: "Universals of Qualities & Actions" },
    { id: "samavaya", name: "Samavāya", devanagari: "समवाय", english: "Inherence", example: "Ear perceiving Sound (Śabda)", chain: ["Sense (Ear = Ākāśa)", "Inherence", "Quality (Sound)"], targets: "Sound directly (Ear IS Ākāśa)" },
    { id: "samaveta-samavaya", name: "Samaveta-samavāya", devanagari: "समवेतसमवाय", english: "Inherence in the Inherent", example: "Ear perceiving Soundness (Śabdatva)", chain: ["Sense (Ear = Ākāśa)", "Inherence → Sound", "Inherence → Soundness"], targets: "Universal of Sound (Śabdatva)" },
    { id: "visesana-visesya-bhava", name: "Viśeṣaṇa-viśeṣya-bhāva", devanagari: "विशेषणविशेष्यभाव", english: "Qualifier–Qualificand Relation", example: "Eye perceiving Absence of a Pot on the Ground", chain: ["Sense (Eye)", "Conjunction → Ground", "Qualifier → Pot-Absence"], targets: "Non-Existence (Abhāva) & Inherence" }
  ],

  hetvabhasas: [
    {
      id: "savyabhicara",
      name: "Savyabhicāra (Anaikāntika)",
      devanagari: "सव्यभिचारः (अनैकान्तिकः)",
      english: "The Irregular / Inconclusive",
      summary: "Hetu strays from the sādhya — fails to correlate exclusively.",
      subtypes: [
        { name: "Sādhāraṇa (Too broad)", example: "Mountain has fire, because it is knowable (exists in a lake too!)." },
        { name: "Asādhāraṇa (Too narrow)", example: "Sound is eternal, because it has soundness (resides ONLY in pakṣa)." },
        { name: "Anupasaṃhārī (No examples)", example: "Everything is non-eternal, because it is knowable (everything is pakṣa)." }
      ]
    },
    {
      id: "viruddha",
      name: "Viruddha",
      devanagari: "विरुद्धः",
      english: "The Contradictory",
      summary: "Hetu is invariably pervaded by the ABSENCE of the sādhya (proves the opposite!).",
      subtypes: [
        { name: "Opposite proof", example: "Sound is eternal, because it is produced (kṛtaka) — produced things are non-eternal!" }
      ]
    },
    {
      id: "satpratipaksa",
      name: "Satpratipakṣa",
      devanagari: "सत्प्रतिपक्षः",
      english: "The Counterbalanced",
      summary: "An equally strong counter-hetu proves the opposite thesis, creating deadlock.",
      subtypes: [
        { name: "Equal counter-inference", example: "'Sound is eternal (audible)' vs. 'Sound is non-eternal (product like a pot)'." }
      ]
    },
    {
      id: "asiddha",
      name: "Asiddha",
      devanagari: "असिद्धः",
      english: "The Unestablished",
      summary: "A foundational premise fails — fictitious subject, absent hetu, or conditional vyāpti (upādhi).",
      subtypes: [
        { name: "Āśrayāsiddha (Unreal subject)", example: "Sky-lotus is fragrant, because it is a lotus (sky-lotus doesn't exist)." },
        { name: "Svarūpāsiddha (Hetu absent in pakṣa)", example: "Sound is a quality, because it is visible (sound isn't visible)." },
        { name: "Vyāpyatvāsiddha (Sopādhika)", example: "Mountain has smoke, because it has fire (upādhi: wet fuel — fails in red-hot iron ball!)." }
      ]
    },
    {
      id: "badhita",
      name: "Bādhita",
      devanagari: "बाधितः",
      english: "The Sublated / Contradicted",
      summary: "Thesis is directly disproved by a stronger pramāṇa (such as direct perception).",
      subtypes: [
        { name: "Overruled by perception", example: "Fire is cold, because it is a substance, like water (touch directly proves fire is hot!)." }
      ]
    }
  ]
};
