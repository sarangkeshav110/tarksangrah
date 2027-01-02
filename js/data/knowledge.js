// Structured Nyaya-Vaisesika Ontological Knowledge Graph
// Derived directly from Annambhatta's Tarkasamgraha

window.NYAYA_KNOWLEDGE = {
  padarthas: [
    {
      id: "dravya",
      name: "Dravya",
      devanagari: "द्रव्य",
      english: "Substance",
      count: "9",
      sutraId: 2,
      summary: "Substratum of qualities (गुणाश्रयः) and inherent cause (समवायिकारणम्) of composite effects.",
      color: "#A62C2B",
      children: ["पृथिवी", "अप्", "तेजस्", "वायुः", "आकाशम्", "कालः", "दिक्", "आत्मा", "मनः"]
    },
    {
      id: "guna",
      name: "Guṇa",
      devanagari: "गुण",
      english: "Quality",
      count: "24",
      sutraId: 3,
      summary: "Dependent attribute inhering in a द्रव्यम्, devoid of qualities or motion itself.",
      color: "#C78B20",
      children: ["रूपम्", "रसः", "गन्धः", "स्पर्शः", "संख्या", "परिमाणम्", "पृथक्त्वम्", "संयोगः", "विभागः", "परत्वम्", "अपरत्वम्", "गुरुत्वम्", "द्रवत्वम्", "स्नेहः", "शब्दः", "बुद्धिः", "सुखम्", "दुःखम्", "इच्छा", "द्वेषः", "प्रयत्नः", "धर्मः", "अधर्मः", "संस्कारः"]
    },
    {
      id: "karma",
      name: "Karma",
      devanagari: "कर्म",
      english: "Action / Motion",
      count: "5",
      sutraId: 4,
      summary: "Dynamic cause of conjunction (संयोगः) and disjunction (विभागः); resides only in the 4 elements and मनः.",
      color: "#2E6F5E",
      children: ["उत्क्षेपणम् (Upward)", "अपक्षेपणम् (Downward)", "आकुञ्चनम् (Contraction)", "प्रसारणम् (Expansion)", "गमनम् (Locomotion)"]
    },
    {
      id: "samanya",
      name: "Sāmānya",
      devanagari: "सामान्य",
      english: "Generality / Universal",
      count: "2",
      sutraId: 5,
      summary: "Eternal, single class-essence inhering in many individuals (resides in द्रव्यम्, गुणः, कर्म).",
      color: "#264B7A",
      children: ["परम् (Higher — e.g., सत्ता)", "अपरम् (Lower — e.g., द्रव्यत्वम्, घटत्वम्)"]
    },
    {
      id: "visesa",
      name: "Viśeṣa",
      devanagari: "विशेष",
      english: "Particularity",
      count: "Infinite (अनन्ताः)",
      sutraId: 6,
      summary: "Ultimate self-differentiators residing exclusively in eternal, partless substances (नित्यद्रव्याणि).",
      color: "#6B3D7A",
      children: ["Resides in परमाणवः (4 elements)", "आकाशम्, कालः, दिक्", "आत्मा & मनः"]
    },
    {
      id: "samavaya",
      name: "Samavāya",
      devanagari: "समवाय",
      english: "Inherence",
      count: "1 (एकः)",
      sutraId: 7,
      summary: "The single, eternal internal relation binding inseparable pairs (अयुतसिद्ध).",
      color: "#9A4E24",
      children: ["Whole ↔ Parts", "Substance ↔ Quality", "Substance ↔ Action", "Individual ↔ Universal", "Eternal Substance ↔ विशेषः"]
    },
    {
      id: "abhava",
      name: "Abhāva",
      devanagari: "अभाव",
      english: "Non-Existence / Absence",
      count: "4",
      sutraId: 8,
      summary: "Objective reality of negation (अभावः), categorized by temporal relation or identity denial.",
      color: "#4B5563",
      children: ["प्रागभावः (Antecedent)", "प्रध्वंसाभावः (Posterior)", "अत्यन्ताभावः (Absolute)", "अन्योन्याभावः (Mutual)"]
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
      eternality: "Both (नित्य as atoms, अनित्य as effects)",
      size: "परमाणुः (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "Bodies of beings like us (अस्मदादीनाम्)",
      indriya: "घ्राणम् (Olfactory) — tip of the nose (नासाग्रवर्ति)",
      visaya: "Clay, stones, etc. (मृत्पाषाणादिः)"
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
      eternality: "Both (नित्य as atoms, अनित्य as effects)",
      size: "परमाणुः (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the realm of वरुण (वरुणलोके)",
      indriya: "रसनम् (Gustatory) — tip of the tongue (जिह्वाग्रवर्ति)",
      visaya: "Rivers, oceans, etc. (सरित्समुद्रादिः)"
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
      eternality: "Both (नित्य as atoms, अनित्य as effects)",
      size: "परमाणुः (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the solar realm (आदित्यलोके)",
      indriya: "चक्षुः (Visual) — tip of the dark pupil (कृष्णताराग्रवर्ति)",
      visaya: "4 kinds: भौमम् (fire), दिव्यम् (lightning, fuel=water), औदर्यम् (gastric/digestion), आकरजम् (gold/mineral)"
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
      eternality: "Both (नित्य as atoms, अनित्य as effects)",
      size: "परमाणुः (eternal) / Composite (non-eternal)",
      isCorporeal: true,
      sarira: "In the realm of वायु (वायुलोके)",
      indriya: "त्वक् (Tactile) — pervading the entire body (सर्वशरीरवर्ति)",
      visaya: "Wind shaking trees (वृक्षादिकम्पनहेतुः); internal प्राणः (1 air, 5 names via उपाधिः)"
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
      eternality: "Eternal only (नित्य), One (एक)",
      size: "All-pervading (विभु)",
      isCorporeal: false,
      sarira: "None (partless, no atoms)",
      indriya: "श्रोत्रम् (Auditory) — ether enclosed in the ear-cavity",
      visaya: "Substratum of all sound (established by परिशेष inference)"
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
      eternality: "Eternal only (नित्य), One (एक)",
      size: "All-pervading (विभु)",
      isCorporeal: false,
      sarira: "None",
      indriya: "None (inferred)",
      visaya: "General efficient cause of all produced effects; divisions via उपाधयः"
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
      eternality: "Eternal only (नित्य), One (एक)",
      size: "All-pervading (विभु)",
      isCorporeal: false,
      sarira: "None",
      indriya: "None (inferred)",
      visaya: "Objective ground of spatial directions; ten directions arise via solar उपाधयः"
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
      eternality: "Eternal (नित्य); 1 परमात्मा (omniscient ईश्वरः) + infinite जीवात्मानः",
      size: "All-pervading (विभु)",
      isCorporeal: false,
      sarira: "Distinct जीवात्मा per body",
      indriya: "Perceived internally via मनः (मानसप्रत्यक्षम्)",
      visaya: "Substratum of 8 specific qualities (बुद्धिः, सुखम्, दुःखम्, इच्छा, द्वेषः, प्रयत्नः, धर्मः, अधर्मः)"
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
      eternality: "Eternal (नित्य), Infinite (one fixed per soul — प्रत्यात्मनियतम्)",
      size: "Atomic (परमाणुरूपम् / अणु)",
      isCorporeal: true,
      sarira: "Bound to each individual soul",
      indriya: "अन्तरिन्द्रियम् (Internal sense organ)",
      visaya: "Proved atomic by non-simultaneity of cognitions (युगपज्ज्ञानानुत्पत्तिः)"
    }
  ],

  gunas: [
    { id: "rupa", name: "Rūpa", devanagari: "रूप", english: "Color", sutraId: 19, vrtti: ["prthivi", "ap", "tejas"], kinds: "7 (शुक्ल, नील, पीत, रक्त, हरित, कपिश, चित्र)", detail: "All 7 in पृथिवी; non-luminous white (अभास्वरशुक्ल) in अप्; luminous white (भास्वरशुक्ल) in तेजस्." },
    { id: "rasa", name: "Rasa", devanagari: "रस", english: "Taste", sutraId: 20, vrtti: ["prthivi", "ap"], kinds: "6 (मधुर, अम्ल, लवण, कटु, कषाय, तिक्त)", detail: "All 6 in पृथिवी; sweet (मधुर) only in अप्." },
    { id: "gandha", name: "Gandha", devanagari: "गन्ध", english: "Smell", sutraId: 21, vrtti: ["prthivi"], kinds: "2 (सुरभि fragrant, असुरभि foul)", detail: "Resides exclusively in पृथिवी (पृथिवीमात्रवृत्तिः)." },
    { id: "sparsa", name: "Sparśa", devanagari: "स्पर्श", english: "Touch", sutraId: 22, vrtti: ["prthivi", "ap", "tejas", "vayu"], kinds: "3 (शीत cool, उष्ण hot, अनुष्णाशीत neither-hot-nor-cool)", detail: "Cool (शीत) in अप्; hot (उष्ण) in तेजस्; neither-hot-nor-cool (अनुष्णाशीत) in पृथिवी & वायुः." },
    { id: "samkhya", name: "Saṃkhyā", devanagari: "संख्या", english: "Number", sutraId: 24, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "1 (एकत्वम्) up to परार्धम् (10^17)", detail: "Unity in eternal things is eternal; duality and higher are always non-eternal (produced by अपेक्षाबुद्धिः)." },
    { id: "parimana", name: "Parimāṇa", devanagari: "परिमाण", english: "Dimension", sutraId: 25, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "4 (अणु, महत्, दीर्घ, ह्रस्व)", detail: "Special cause of measurement usage across all 9 substances (द्रव्याणि)." },
    { id: "prthaktva", name: "Pṛthaktva", devanagari: "पृथक्त्व", english: "Separateness", sutraId: 26, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Positive quality", detail: "Special cause of the usage 'separate' (distinct from अन्योन्याभावः, which denies identity)." },
    { id: "samyoga", name: "Saṃyoga", devanagari: "संयोग", english: "Conjunction", sutraId: 27, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Temporary external contact", detail: "Non-pervasive (अव्याप्यवृत्ति) temporary contact between previously separate substances." },
    { id: "vibhaga", name: "Vibhāga", devanagari: "विभाग", english: "Disjunction", sutraId: 28, vrtti: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"], kinds: "Destroys conjunction (संयोगनाशकः)", detail: "Positive quality produced by motion that terminates an existing conjunction (संयोगः)." },
    { id: "paratva", name: "Paratva", devanagari: "परत्व", english: "Remoteness", sutraId: 29, vrtti: ["prthivi", "ap", "tejas", "vayu", "manas"], kinds: "2 (Spatial / दिक्कृत & Temporal / कालकृत)", detail: "Distant in space or older in time; resides only in the 4 elements and मनः." },
    { id: "aparatva", name: "Aparatva", devanagari: "अपरत्व", english: "Proximity", sutraId: 29, vrtti: ["prthivi", "ap", "tejas", "vayu", "manas"], kinds: "2 (Spatial / दिक्कृत & Temporal / कालकृत)", detail: "Nearby in space or younger in time; resides only in the 4 elements and मनः." },
    { id: "gurutva", name: "Gurutva", devanagari: "गुरुत्व", english: "Heaviness", sutraId: 30, vrtti: ["prthivi", "ap"], kinds: "Imperceptible quality", detail: "Non-inherent cause (असमवायिकारणम्) of initial falling (आद्यपतनम्); resides in पृथिवी & अप्." },
    { id: "dravatva", name: "Dravatva", devanagari: "द्रवत्व", english: "Fluidity", sutraId: 31, vrtti: ["prthivi", "ap", "tejas"], kinds: "2 (सांसिद्धिक natural & नैमित्तिक induced)", detail: "Non-inherent cause of initial flow (आद्यस्यन्दनम्); natural (सांसिद्धिक) in अप्, heat-induced (नैमित्तिक) in पृथिवी (ghee) & तेजस् (gold)." },
    { id: "sneha", name: "Sneha", devanagari: "स्नेह", english: "Viscidity", sutraId: 32, vrtti: ["ap"], kinds: "Cohesive quality", detail: "Causes powders to cohere into a lump; resides exclusively in अप् (जलमात्रवृत्तिः)." },
    { id: "sabda", name: "Śabda", devanagari: "शब्द", english: "Sound", sutraId: 33, vrtti: ["akasa"], kinds: "2 (ध्वन्यात्मक noise & वर्णात्मक letters)", detail: "Apprehended by ear (श्रोत्रम्); resides exclusively in आकाशम् (आकाशमात्रवृत्तिः)." },
    { id: "buddhi", name: "Buddhi", devanagari: "बुद्धि", english: "Cognition", sutraId: 34, vrtti: ["atman"], kinds: "स्मृतिः & अनुभवः (यथार्थ / अयथार्थ)", detail: "Cause of all worldly usage; eternal in ईश्वरः, non-eternal in जीवः." },
    { id: "sukha", name: "Sukha", devanagari: "सुख", english: "Pleasure", sutraId: 55, vrtti: ["atman"], kinds: "आत्मविशेषगुणः", detail: "Experienced by all as agreeable (अनुकूलतया वेदनीयम्)." },
    { id: "duhkha", name: "Duḥkha", devanagari: "दुःख", english: "Pain", sutraId: 56, vrtti: ["atman"], kinds: "आत्मविशेषगुणः", detail: "Experienced by all as disagreeable (प्रतिकूलतया वेदनीयम्)." },
    { id: "iccha", name: "Icchā", devanagari: "इच्छा", english: "Desire", sutraId: 57, vrtti: ["atman"], kinds: "Eternal (ईश्वरः) / Non-eternal (जीवः)", detail: "Longing or wish (कामः); arises from cognition of a means to pleasure." },
    { id: "dvesa", name: "Dveṣa", devanagari: "द्वेष", english: "Aversion", sutraId: 58, vrtti: ["atman"], kinds: "आत्मविशेषगुणः", detail: "Anger or hostility (क्रोधः); motivates avoidance." },
    { id: "prayatna", name: "Prayatna", devanagari: "प्रयत्न", english: "Volition / Effort", sutraId: 59, vrtti: ["atman"], kinds: "Eternal (ईश्वरः) / Non-eternal (जीवः)", detail: "Purposeful mental exertion (कृतिः) initiating physical action." },
    { id: "dharma", name: "Dharma", devanagari: "धर्म", english: "Merit", sutraId: 60, vrtti: ["atman"], kinds: "अदृष्टम् (imperceptible)", detail: "Produced by scripturally enjoined actions (विहितकर्मजन्यः)." },
    { id: "adharma", name: "Adharma", devanagari: "अधर्म", english: "Demerit", sutraId: 61, vrtti: ["atman"], kinds: "अदृष्टम् (imperceptible)", detail: "Produced by scripturally prohibited actions (निषिद्धकर्मजन्यः)." },
    { id: "samskara", name: "Saṃskāra", devanagari: "संस्कार", english: "Faculty / Impression", sutraId: 64, vrtti: ["prthivi", "ap", "tejas", "vayu", "atman", "manas"], kinds: "3: वेगः (4 elements + मनः), भावना (आत्मा only), स्थितिस्थापकः (पृथिवी)", detail: "Unifies physical momentum (वेगः), memory-trace (भावना), and elasticity (स्थितिस्थापकः)." }
  ],

  laksanaDosas: [
    {
      id: "ativyapti",
      name: "Ativyāpti",
      devanagari: "अतिव्याप्तिः",
      english: "Over-extension",
      formula: "अलक्ष्ये लक्षणसत्त्वम्।",
      meaning: "The definition extends beyond the target class (लक्ष्यम्) to non-targets (अलक्ष्यम्).",
      example: "शृङ्गित्वं गोः लक्षणम्। — Horns also occur in non-cows like buffaloes and deer."
    },
    {
      id: "avyapti",
      name: "Avyāpti",
      devanagari: "अव्याप्तिः",
      english: "Under-extension",
      formula: "लक्ष्यैकदेशाऽवृत्तित्वं लक्षणस्य अव्याप्तिः।",
      meaning: "The definition fails to cover a portion of the target class (लक्ष्यम्).",
      example: "पीतत्वं गोः लक्षणम्। — Yellowness fails to cover white and black cows."
    },
    {
      id: "asambhava",
      name: "Asaṃbhava",
      devanagari: "असम्भवः",
      english: "Impossibility / Non-occurrence",
      formula: "लक्ष्यमात्राऽवृत्तित्वम्, सकललक्ष्येषु यद् न वर्तते।",
      meaning: "The definition is absent from EVERY member of the target class (सकललक्ष्येषु).",
      example: "एकशफवत्त्वं गोः लक्षणम्। — Single-hoofedness occurs in zero cows, only in horses."
    }
  ],

  sannikarsas: [
    { id: "samyoga", name: "Saṃyoga", devanagari: "संयोग", english: "Conjunction", example: "चक्षुः (Eye) perceiving a Pot (घटः)", chain: ["चक्षुः (Eye)", "संयोगः", "घटः (Pot)"], targets: "Substances (द्रव्याणि)" },
    { id: "samyukta-samavaya", name: "Saṃyukta-samavāya", devanagari: "संयुक्तसमवाय", english: "Inherence in the Conjoined", example: "चक्षुः (Eye) perceiving the Pot's Color (घटरूपम्)", chain: ["चक्षुः (Eye)", "संयोगः → घटः", "समवायः → घटरूपम्"], targets: "Qualities (गुणाः), Actions (कर्माणि) & Universals of Substances" },
    { id: "samyukta-samaveta-samavaya", name: "Saṃyukta-samaveta-samavāya", devanagari: "संयुक्तसमवेतसमवाय", english: "Inherence in What Inheres in the Conjoined", example: "चक्षुः (Eye) perceiving Colorness (रूपत्वम्)", chain: ["चक्षुः (Eye)", "संयोगः → घटः", "समवायः → घटरूपम्", "समवायः → रूपत्वम्"], targets: "Universals (सामान्यम्) of Qualities & Actions" },
    { id: "samavaya", name: "Samavāya", devanagari: "समवाय", english: "Inherence", example: "श्रोत्रम् (Ear) perceiving Sound (शब्दः)", chain: ["श्रोत्रम् (आकाशः)", "समवायः", "शब्दः (Sound)"], targets: "शब्दः directly (श्रोत्रम् IS आकाशः)" },
    { id: "samaveta-samavaya", name: "Samaveta-samavāya", devanagari: "समवेतसमवाय", english: "Inherence in the Inherent", example: "श्रोत्रम् (Ear) perceiving Soundness (शब्दत्वम्)", chain: ["श्रोत्रम् (आकाशः)", "समवायः → शब्दः", "समवायः → शब्दत्वम्"], targets: "Universal of Sound (शब्दत्वम्)" },
    { id: "visesana-visesya-bhava", name: "Viśeṣaṇa-viśeṣya-bhāva", devanagari: "विशेषणविशेष्यभाव", english: "Qualifier–Qualificand Relation", example: "चक्षुः (Eye) perceiving Absence of a Pot on the Ground (भूतले घटाभावः)", chain: ["चक्षुः (Eye)", "संयोगः → भूतलम्", "विशेषण-विशेष्यभावः → घटाभावः"], targets: "Non-Existence (अभावः) & Inherence (समवायः)" }
  ],

  hetvabhasas: [
    {
      id: "savyabhicara",
      name: "Savyabhicāra (Anaikāntika)",
      devanagari: "सव्यभिचारः (अनैकान्तिकः)",
      english: "The Irregular / Inconclusive",
      summary: "हेतुः strays from the साध्यम् — fails to correlate exclusively (व्याप्तिः breaks).",
      subtypes: [
        { name: "साधारणः (Too broad)", example: "Mountain (पक्षः) has fire, because it is knowable (प्रमेयत्वात् — exists in विपक्षः like a lake too!)." },
        { name: "असाधारणः (Too narrow)", example: "Sound (शब्दः) is eternal, because it has soundness (शब्दत्वात् — resides ONLY in पक्षः, absent from सपक्षः & विपक्षः)." },
        { name: "अनुपसंहारी (No examples)", example: "Everything is non-eternal, because it is knowable (सर्वम् is पक्षः — no सपक्षः or विपक्षः exists)." }
      ]
    },
    {
      id: "viruddha",
      name: "Viruddha",
      devanagari: "विरुद्धः",
      english: "The Contradictory",
      summary: "हेतुः is invariably pervaded by the ABSENCE of the साध्यम् (proves the opposite!).",
      subtypes: [
        { name: "विरुद्धः (Opposite proof)", example: "Sound is eternal, because it is produced (कृतकत्वात्) — produced things are non-eternal!" }
      ]
    },
    {
      id: "satpratipaksa",
      name: "Satpratipakṣa",
      devanagari: "सत्प्रतिपक्षः",
      english: "The Counterbalanced",
      summary: "An equally strong counter-हेतुः proves the opposite साध्यम्, creating deadlock.",
      subtypes: [
        { name: "सत्प्रतिपक्षः (Equal counter-inference)", example: "'Sound is eternal (श्रावणत्वात्)' vs. 'Sound is non-eternal (कार्यत्वात्, like a घटः)'." }
      ]
    },
    {
      id: "asiddha",
      name: "Asiddha",
      devanagari: "असिद्धः",
      english: "The Unestablished",
      summary: "A foundational premise fails — fictitious पक्षः, absent हेतुः, or conditional व्याप्तिः (उपाधिः).",
      subtypes: [
        { name: "आश्रयासिद्धः (Unreal subject)", example: "Sky-lotus (गगनारविन्दम्) is fragrant, because it is a lotus (गगनारविन्दम् doesn't exist)." },
        { name: "स्वरूपासिद्धः (हेतुः absent in पक्षः)", example: "Sound (शब्दः) is a quality, because it is visible (चाक्षुषत्वात् — sound isn't visible)." },
        { name: "व्याप्यत्वासिद्धः (सोपाधिकः)", example: "Mountain has smoke, because it has fire (उपाधिः: आर्द्रैन्धनसंयोगः / wet fuel — fails in red-hot iron ball!)." }
      ]
    },
    {
      id: "badhita",
      name: "Bādhita",
      devanagari: "बाधितः",
      english: "The Sublated / Contradicted",
      summary: "Thesis (साध्यम्) is directly disproved by a stronger प्रमाणम् (such as प्रत्यक्षम्).",
      subtypes: [
        { name: "बाधितः (Overruled by प्रत्यक्षम्)", example: "Fire is cold (वह्निरनुष्णः), because it is a substance, like water (त्वक् directly proves fire is hot!)." }
      ]
    }
  ]
};
