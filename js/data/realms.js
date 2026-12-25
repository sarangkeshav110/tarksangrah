// 6 Progressive Quest Realms & 18 Interactive Stages across Tarkasamgraha
// Engines: sorter, concept_duel, tile_builder, blueprint, laksana_lab, vrtti_matrix, causal_triad, sannikarsa_tracer, syllogism_builder, fallacy_court, gauntlet

window.NYAYA_REALMS = [
  // =========================================================================
  // REALM 1: SAPTA PADARTHA (Sutras 1-8)
  // =========================================================================
  {
    id: "realm1",
    number: "I",
    title: "Sapta Padārtha",
    devanagari: "सप्तपदार्थाः",
    subtitle: "The Seven Categories & Foundations of Śāstra",
    sutraRange: "Maṅgalācaraṇa & Sūtras 1–8",
    accent: "#A62C2B",
    badge: "Foundations",
    description: "Classify all knowable reality into Annambhaṭṭa's seven ontological categories and master the classical three-step Śāstra method.",
    stages: [
      {
        id: "r1_s1",
        title: "The Sevenfold Universe",
        engine: "sorter",
        badge: "Taxonomy Sorter",
        sutraIds: [1, 2, 3, 4, 5, 6, 7, 8],
        intro: "Sort each real-world phenomenon or Nyāya concept into the exact Padārtha (category) it belongs to.",
        buckets: [
          { id: "dravya", label: "Dravya", devanagari: "द्रव्य", hint: "Substance (9)" },
          { id: "guna", label: "Guṇa", devanagari: "गुण", hint: "Quality (24)" },
          { id: "karma", label: "Karma", devanagari: "कर्म", hint: "Action (5)" },
          { id: "samanya", label: "Sāmānya", devanagari: "सामान्य", hint: "Universal (2)" },
          { id: "visesa", label: "Viśeṣa", devanagari: "विशेष", hint: "Particularity (∞)" },
          { id: "samavaya", label: "Samavāya", devanagari: "समवाय", hint: "Inherence (1)" },
          { id: "abhava", label: "Abhāva", devanagari: "अभाव", hint: "Non-Existence (4)" }
        ],
        items: [
          {
            id: "i1",
            prompt: "A drinking glass / clay pot",
            sanskrit: "घटः / काचपात्रम्",
            answer: "dravya",
            explanation: "A tangible object that serves as the substratum of qualities (guṇāśraya) is a Substance (Dravya) — specifically composite Earth.",
            classNote: "દ્રવ્ય → જે વસ્તુ દેખાય (Ex. Glass)."
          },
          {
            id: "i2",
            prompt: "The color of a glass, or the number 'two' in two books",
            sanskrit: "रूपम् / संख्या",
            answer: "guna",
            explanation: "Both Color (Rūpa) and Number (Saṃkhyā) are among the 24 Qualities (Guṇas) inhering in substances.",
            classNote: "ગુણ → વસ્તુ સાથે જોડાયેલું (Glassનો રંગ; બે પુસ્તકમાં 'સંખ્યા' પણ ગુણ છે)."
          },
          {
            id: "i3",
            prompt: "Throwing a ball upward (Utkṣepaṇa)",
            sanskrit: "उत्क्षेपणम्",
            answer: "karma",
            explanation: "Utkṣepaṇa is one of the 5 Actions (Karmas) — dynamic motion causing conjunction with an upper region.",
            classNote: "કર્મ (૫): ઉત્ક્ષેપણ (ઉપર ફેંકવું), અપક્ષેપણ, આકુંચન, પ્રસારણ, ગમન."
          },
          {
            id: "i4",
            prompt: "Humanity (Manuṣyatva) shared across every human being",
            sanskrit: "मनुष्यत्वम् (जातिः)",
            answer: "samanya",
            explanation: "A single eternal class-essence residing in many individuals is Generality / Universal (Sāmānya / Jāti).",
            classNote: "સામાન્ય (સમાનતા): માનવ-તા — અનેક વસ્તુઓમાં રહેવાવાળો એક ધર્મ (મનુષ્યત્વ)."
          },
          {
            id: "i5",
            prompt: "The ultimate differentiator distinguishing two identical earth atoms",
            sanskrit: "नित्यद्रव्यवृत्तिः व्यावर्तकः",
            answer: "visesa",
            explanation: "Eternal partless entities (like two Paramāṇus or two Ātmans) are distinguished solely by their infinite Particularities (Viśeṣa).",
            classNote: "વિશેષ = નિત્યદ્રવ્ય (પરમાણુ) માં રહેવાવાળું અંતિમ વિભેદક."
          },
          {
            id: "i6",
            prompt: "The permanent bond uniting threads and cloth, or color and a rose",
            sanskrit: "अयुतसिद्धसम्बन्धः",
            answer: "samavaya",
            explanation: "Inherence (Samavāya) is the single eternal relation connecting inseparable pairs (ayutasiddha).",
            classNote: "સમવાય → ક્યારેય છૂટા ના પડતા હોય તેવો સંબંધ (માત્ર ૧ જ છે)."
          },
          {
            id: "i7",
            prompt: "There is no pot on the floor (or 'a book is not a pot')",
            sanskrit: "भूतले घटो नास्ति",
            answer: "abhava",
            explanation: "Absence and mutual distinctness are objectively real forms of Non-Existence (Abhāva).",
            classNote: "અભાવ — જે નથી એ છે (પુસ્તક ઘટ નથી = અન્યોન્યાભાવ)."
          },
          {
            id: "i8",
            prompt: "Time (Kāla), Space (Dik), Soul (Ātman), and Mind (Manas)",
            sanskrit: "काल-दिक्-आत्म-मनांसि",
            answer: "dravya",
            explanation: "Nyāya pluralistic realism counts 4 non-physical realities alongside the 5 physical elements among the 9 Dravyas.",
            classNote: "૯ દ્રવ્યો: પૃથ્વી, આપ, તેજ, વાયુ, આકાશ, કાલ, દિશા, આત્મા, મન."
          },
          {
            id: "i9",
            prompt: "Heaviness (Gurutva), Pleasure (Sukha), and Merit (Dharma)",
            sanskrit: "गुरुत्व-सुख-धर्माः",
            answer: "guna",
            explanation: "Physical properties like gravity and psychological/moral states of the Soul alike belong to the 24 Guṇas.",
            classNote: "ગુરુત્વ (Gravity) અને આત્માના ગુણો (બુદ્ધિ, સુખ, દુઃખ, ઇચ્છા, દ્વેષ, પ્રયત્ન, ધર્મ, અધર્મ) બધા ગુણો છે."
          },
          {
            id: "i10",
            prompt: "Contraction (Ākuñcana) and Expansion (Prasāraṇa)",
            sanskrit: "आकुञ्चनप्रसारणे",
            answer: "karma",
            explanation: "Folding inward toward the body (ākuñcana) and stretching outward (prasāraṇa) are two of the 5 Karmas.",
            classNote: "આકુંચન = સંકોચાવું, પ્રસારણ = પહોળું થવું."
          }
        ]
      },
      {
        id: "r1_s2",
        title: "Śāstra Architecture & Counts",
        engine: "concept_duel",
        badge: "Concept Recall",
        sutraIds: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        intro: "Test your grasp of Maṅgalācaraṇa, the three-stage Śāstra method, and the exact Padārtha enumerations.",
        questions: [
          {
            prompt: "In Annambhaṭṭa's invocation ('bālānāṃ sukhabodhāya'), who exactly are the 'bālāḥ' (beginners)?",
            sanskrit: "बालानां सुखबोधाय क्रियते तर्कसंग्रहः",
            options: [
              "Students who have studied grammar and literature, but not yet Nyāya-śāstra",
              "Young infants who have not yet learned to speak",
              "Advanced scholars debating Navya-Nyāya commentaries",
              "Only renunciants living in forest gurukulas"
            ],
            correct: 0,
            explanation: "As traditional commentary clarifies: 'adhītavyākaraṇa-kāvyakośaḥ, anadhītanyāyaśāstraḥ iha bālaḥ, na tu stanaṃdhayaḥ' — educated students new to Nyāya logic, not infants!",
            classNote: "अधीतव्याकरण-काव्यकोशः, अनधीतन्यायशास्त्रः इह बालः, न तु स्तनंधयः (Annambhaṭṭa was from Andhra Pradesh)."
          },
          {
            prompt: "What are the classical THREE stages by which a Nyāya Śāstra systematically presents any topic?",
            sanskrit: "शास्त्रप्रवृत्तिः त्रिविधा",
            options: [
              "Uddeśa (Enumeration by name) → Lakṣaṇa (Defining mark) → Parīkṣā (Critical examination/proof)",
              "Pratyakṣa → Anumāna → Śabda",
              "Sṛṣṭi → Sthiti → Pralaya",
              "Pakṣa → Sapakṣa → Vipakṣa"
            ],
            correct: 0,
            explanation: "First Uddeśa simply names the categories (Sūtras 1–8), then Lakṣaṇa gives each its unique defining property (Sūtras 9–69), and Parīkṣā tests whether the definition stands scrutiny.",
            classNote: "શાસ્ત્રની ત્રણ શૈલી: (1) ઉદ્દેશ (નામનો ઉલ્લેખ), (2) લક્ષણ (એ શું છે?), (3) પરીક્ષા (Proving it)."
          },
          {
            prompt: "Why does Nyāya insist that Samavāya (Inherence) is strictly ONE (eka eva)?",
            sanskrit: "समवायस्त्वेक एव ॥७॥",
            options: [
              "To prevent infinite regress (anavasthā) — multiple relations would require further relations to bind them",
              "Because there is only one substance in the entire universe",
              "Because inherence is temporary and ends when objects separate",
              "Because only Ākāśa possesses inherence"
            ],
            correct: 0,
            explanation: "If Samavāya were multiple, each inherence would need another relation to connect it to its relata, causing anavasthā (infinite regress).",
            classNote: "સમવાય — એક સંબંધનું નામ છે, તે ૧ જ છે."
          },
          {
            prompt: "Which pairing of Padārtha and exact count in Tarkasaṃgraha is completely accurate?",
            sanskrit: "द्रव्य-गुण-कर्म-सामान्य-विशेष-समवाय-अभावाः",
            options: [
              "Dravya: 9 · Guṇa: 24 · Karma: 5 · Sāmānya: 2 · Viśeṣa: Infinite · Samavāya: 1 · Abhāva: 4",
              "Dravya: 5 · Guṇa: 24 · Karma: 4 · Sāmānya: 3 · Viśeṣa: 9 · Samavāya: 2 · Abhāva: 4",
              "Dravya: 9 · Guṇa: 16 · Karma: 5 · Sāmānya: 2 · Viśeṣa: 1 · Samavāya: Infinite · Abhāva: 3",
              "Dravya: 7 · Guṇa: 24 · Karma: 5 · Sāmānya: 2 · Viśeṣa: Infinite · Samavāya: 1 · Abhāva: 2"
            ],
            correct: 0,
            explanation: "9 Dravyas, 24 Guṇas, 5 Karmas, 2 Sāmānyas (Para & Apara), Infinite Viśeṣas, 1 Samavāya, and 4 Abhāvas!",
            classNote: "આ દુનિયા ૭ પદાર્થોથી બની છે — સચોટ સંખ્યા યાદ રાખવી એ ઉદ્દેશનો પાયો છે."
          },
          {
            prompt: "Between 'Pṛthivītva' (Earthness) and 'Ghaṭatva' (Potness), which is Para (higher) and which is Apara (lower) Sāmānya?",
            sanskrit: "परमपरं चेति द्विविधं सामान्यम् ॥५॥",
            options: [
              "Pṛthivītva is Para (wider scope — adhikadeśavṛtti) and Ghaṭatva is Apara (narrower scope — nyūnadeśavṛtti)",
              "Ghaṭatva is Para and Pṛthivītva is Apara",
              "Both are Viśeṣas, not Sāmānyas",
              "Neither is Para; only Prāgabhāva is Para"
            ],
            correct: 0,
            explanation: "Para-sāmānya pervades more loci (adhikadeśavṛtti), while Apara-sāmānya pervades fewer (nyūnadeśavṛtti). Ultimately, Sattā (Existence) is the supreme Para-sāmānya.",
            classNote: "परम् = વધારે દેશોમાં રહેતું હોય (અધિકદેશવૃત્તિ — Ex. પૃથ્વીત્વ); अपरम् = ન્યૂનદેશવૃત્તિ (Ex. ઘટત્વ)."
          },
          {
            prompt: "How does Nyāya distinguish Effort/Volition (Prayatna) from physical Action/Motion (Karma)?",
            sanskrit: "प्रयत्नः (गुणः) ≠ कर्म (क्रिया)",
            options: [
              "Prayatna is a purposeful mental quality of the Soul driven by desire, whereas Karma is physical motion in inert corporeal matter",
              "Prayatna resides in Earth, while Karma resides in the Soul",
              "They are synonyms in Tarkasaṃgraha",
              "Prayatna is eternal in all beings, whereas Karma is infinite"
            ],
            correct: 0,
            explanation: "Prayatna is an Ātma-guṇa (internal volition linked with purpose/desire) that initiates physical Karma (motion in body/elements).",
            classNote: "પ્રયત્ન ≠ ક્રિયા (ક્રિયા જડ સાથે સંબંધિત છે; પ્રયત્ન સાથે હેતુ/ઈચ્છા જોડાયેલ હોય છે)."
          }
        ]
      },
      {
        id: "r1_s3",
        title: "Opening Sūtra Forge",
        engine: "tile_builder",
        badge: "Sūtra Builder",
        sutraIds: [1, 4, 5, 6, 7, 8],
        intro: "Tap the manuscript tiles in the exact order to forge Annambhaṭṭa's foundational Uddeśa Sūtras.",
        puzzles: [
          {
            sutraId: 1,
            prompt: "Forge Sūtra 1: The Seven Categories",
            englishHint: "Substance, quality, action, generality, particularity, inherence, and non-existence are the seven categories.",
            tiles: [
              { iast: "dravya-guṇa-karma", dev: "द्रव्यगुणकर्म" },
              { iast: "sāmānya-viśeṣa", dev: "सामान्यविशेष" },
              { iast: "samavāyā'bhāvāḥ", dev: "समवायाऽभावाः" },
              { iast: "saptapadārthāḥ", dev: "सप्तपदार्थाः" }
            ],
            classNote: "દ્રવ્ય, ગુણ, કર્મ, સામાન્ય, વિશેષ, સમવાય, અભાવ — આ ૭ પદાર્થો."
          },
          {
            sutraId: 4,
            prompt: "Forge Sūtra 4: The Five Actions",
            englishHint: "Throwing upward, throwing downward, contraction, expansion, and locomotion are the five actions.",
            tiles: [
              { iast: "utkṣepaṇā'pakṣepaṇa", dev: "उत्क्षेपणाऽपक्षेपण" },
              { iast: "ākuñcana-prasāraṇa", dev: "आकुञ्चनप्रसारण" },
              { iast: "gamanāni", dev: "गमनानि" },
              { iast: "pañca karmāṇi", dev: "पञ्च कर्माणि" }
            ],
            classNote: "ઉપર ફેંકવું, નીચે, સંકોચાવું, પહોળું થવું, એક જગ્યાએથી બીજી જગ્યાએ જવું."
          },
          {
            sutraId: 6,
            prompt: "Forge Sūtra 6: Particularities (Viśeṣa)",
            englishHint: "Particularities, residing in eternal substances, are indeed infinite.",
            tiles: [
              { iast: "nityadravyavṛttayo", dev: "नित्यद्रव्यवृत्तयो" },
              { iast: "viśeṣāstu", dev: "विशेषास्तु" },
              { iast: "anantā eva", dev: "अनन्ता एव" }
            ],
            classNote: "नित्यद्रव्य (પરમાણુ) + वृत्तयः (તેમાં રહેવાવાળું)."
          },
          {
            sutraId: 8,
            prompt: "Forge Sūtra 8: Four Kinds of Non-Existence",
            englishHint: "Non-existence is fourfold: antecedent, posterior, absolute, and mutual.",
            tiles: [
              { iast: "abhāvaścaturvidhaḥ", dev: "अभावश्चतुर्विधः" },
              { iast: "prāgabhāvaḥ", dev: "प्रागभावः" },
              { iast: "pradhvaṃsābhāvaḥ", dev: "प्रध्वंसाभावः" },
              { iast: "atyantābhāvaḥ", dev: "अत्यन्ताभावः" },
              { iast: "anyonyābhāvaśceti", dev: "अन्योन्याभावश्चेति" }
            ],
            classNote: "પ્રાગભાવ (પહેલાં), પ્રધ્વંસાભાવ (નાશ પછી), અત્યંતાભાવ (ત્રૈકાલિક), અન્યોન્યાભાવ (ભેદ)."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // REALM 2: NAVA DRAVYA (Sutras 9-18)
  // =========================================================================
  {
    id: "realm2",
    number: "II",
    title: "Nava Dravya",
    devanagari: "नव द्रव्याणि",
    subtitle: "The Nine Substances & Atomic Realism",
    sutraRange: "Sūtras 9–18",
    accent: "#264B7A",
    badge: "Substances",
    description: "Inspect the anatomical blueprints of all nine Dravyas — from earthy atoms and sensory loci to omniscient Paramātman and the atomic Manas.",
    stages: [
      {
        id: "r2_s1",
        title: "Four Corporeal Elements Lab",
        engine: "blueprint",
        badge: "Dravya Blueprint",
        sutraIds: [9, 10, 11, 12, 13],
        intro: "Complete each element's Nyāya specimen scroll by selecting its exact Lakṣaṇa, Sense Organ (Indriya), Realm of Body (Śarīra), and Viṣaya.",
        specimens: [
          {
            name: "Pṛthivī (Earth)",
            devanagari: "पृथिवी",
            sutraId: 9,
            classNote: "નિત્ય = પરમાણુ; અનિત્ય = કાર્યરૂપ (૨ પરમાણુ = દ્વ્યણુક, ૩ દ્વ્યણુક = ત્ર્યણુક [૬], ૪ ત્ર્યણુક = ચતુરણુક [૨૪]).",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Possesses smell (Gandhavatī)",
                options: ["Possesses smell (Gandhavatī)", "Possesses cool touch (Śītasparśavatī)", "Possesses hot touch (Uṣṇasparśavat)", "Devoid of color, has touch"]
              },
              {
                label: "Sense Organ & Locus (Indriya)",
                answer: "Ghrāṇa (Olfactory) — tip of the nose",
                options: ["Ghrāṇa (Olfactory) — tip of the nose", "Rasana (Gustatory) — tip of the tongue", "Cakṣus (Visual) — tip of dark pupil", "Tvak (Tactile) — entire body"]
              },
              {
                label: "Body (Śarīra) & Objects (Viṣaya)",
                answer: "Bodies like ours (asmadādīnām); clay, stones, etc.",
                options: ["Bodies like ours (asmadādīnām); clay, stones, etc.", "Bodies in Varuṇaloka; rivers & oceans", "Bodies in Ādityaloka; 4 kinds incl. gold", "Bodies in Vāyuloka; tree-shaking wind"]
              }
            ]
          },
          {
            name: "Ap / Āpaḥ (Water)",
            devanagari: "आपः",
            sutraId: 10,
            classNote: "શીત સ્પર્શવાળા આપ; રસના ઇન્દ્રિય જીભના અગ્રભાગે (size = બિંદુ); શરીર વરુણલોકમાં.",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Possesses cool touch (Śītasparśavatyaḥ)",
                options: ["Possesses cool touch (Śītasparśavatyaḥ)", "Possesses sweet taste alone", "Possesses smell (Gandhavatī)", "Has natural fluidity alone"]
              },
              {
                label: "Sense Organ & Locus (Indriya)",
                answer: "Rasana (Gustatory) — tip of the tongue (jihvāgravarti)",
                options: ["Rasana (Gustatory) — tip of the tongue (jihvāgravarti)", "Ghrāṇa — tip of the nose", "Śrotra — ear cavity", "Tvak — entire body"]
              },
              {
                label: "Body (Śarīra) & Objects (Viṣaya)",
                answer: "Realm of Varuṇa (Varuṇaloke); rivers, oceans, etc.",
                options: ["Realm of Varuṇa (Varuṇaloke); rivers, oceans, etc.", "Bodies like ours; clay & stones", "Solar realm (Ādityaloke); lightning & gold", "No body (all-pervading)"]
              }
            ]
          },
          {
            name: "Tejas (Light / Fire)",
            devanagari: "तेजः",
            sutraId: 11,
            classNote: "જઠરાગ્નિ (ઔદર્ય) = ભુક્ત અન્ન પચાવે; આકરજ = ખાણમાં જન્મેલું (સુવર્ણ — અગ્નિમાં વજન ન ઘટે).",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Possesses hot touch (Uṣṇasparśavat)",
                options: ["Possesses hot touch (Uṣṇasparśavat)", "Possesses luminous blue color", "Possesses cool touch", "Devoid of color, has touch"]
              },
              {
                label: "Sense Organ & Locus (Indriya)",
                answer: "Cakṣus (Visual) — tip of the dark pupil (kṛṣṇatārāgravarti)",
                options: ["Cakṣus (Visual) — tip of the dark pupil (kṛṣṇatārāgravarti)", "Tvak — entire body", "Ghrāṇa — tip of the nose", "Rasana — tip of the tongue"]
              },
              {
                label: "Fourfold Objects (Viṣaya)",
                answer: "Bhauma (fire), Divya (lightning), Audarya (gastric), Ākaraja (gold)",
                options: ["Bhauma (fire), Divya (lightning), Audarya (gastric), Ākaraja (gold)", "Clay, stone, rivers, and trees", "Prāṇa, Apāna, Vyāna, and Udāna", "White, blue, yellow, and red"]
              }
            ]
          },
          {
            name: "Vāyu (Air) & Prāṇa",
            devanagari: "वायुः / प्राणः",
            sutraId: 12,
            classNote: "રૂપરહિત છતાં સ્પર્શવાન; વૃક્ષાદિ કંપન હેતુ; શરીરની અંદર ફરતો એક જ વાયુ ઉપાધિભેદે પ્રાણાદિ સંજ્ઞા પામે.",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Devoid of color and possessing touch (Rūparahitaḥ sparśavān)",
                options: ["Devoid of color and possessing touch (Rūparahitaḥ sparśavān)", "Possesses cool touch and sound", "Has sound as its quality", "Possesses neither color nor touch"]
              },
              {
                label: "Sense Organ & Locus (Indriya)",
                answer: "Tvak (Tactile) — pervading the entire body (sarvaśarīravarti)",
                options: ["Tvak (Tactile) — pervading the entire body (sarvaśarīravarti)", "Ghrāṇa — tip of the nose", "Cakṣus — tip of dark pupil", "Śrotra — ear cavity"]
              },
              {
                label: "Internal Vital Breath (Prāṇa)",
                answer: "One single air acquiring names (prāṇa, apāna, etc.) via limiting adjuncts (upādhi)",
                options: ["One single air acquiring names (prāṇa, apāna, etc.) via limiting adjuncts (upādhi)", "Five completely separate metaphysical substances", "A subtype of Ākāśa inside the lungs", "An eternal quality of the Soul"]
              }
            ]
          }
        ]
      },
      {
        id: "r2_s2",
        title: "Subtle, Vibhu & Atomic Realities",
        engine: "blueprint",
        badge: "Dravya Blueprint",
        sutraIds: [14, 15, 16, 17, 18],
        intro: "Examine the five non-elemental Dravyas: Ākāśa, Kāla, Dik, Ātman, and the atomic Manas.",
        specimens: [
          {
            name: "Ākāśa (Ether)",
            devanagari: "आकाश",
            sutraId: 14,
            classNote: "નૈયાયિકો આકાશમાં પરમાણુ નથી માનતા; તે એક જ, વિભુ (સર્વવ્યાપક) અને નિત્ય છે.",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Has sound as its quality (Śabdaguṇakam)",
                options: ["Has sound as its quality (Śabdaguṇakam)", "Cause of 'east' and 'west' usages", "Devoid of color and has touch", "Substratum of cognition"]
              },
              {
                label: "Number, Size & Eternality",
                answer: "One (Eka), All-pervading (Vibhu), Eternal (Nitya) — no atoms",
                options: ["One (Eka), All-pervading (Vibhu), Eternal (Nitya) — no atoms", "Infinite, Atomic, Eternal", "Both Eternal (atoms) and Non-eternal (effects)", "Multiple per body, Finite, Non-eternal"]
              },
              {
                label: "How Is It Proved?",
                answer: "By inference via elimination (Pariśeṣa) as the unique substratum of Sound",
                options: ["By inference via elimination (Pariśeṣa) as the unique substratum of Sound", "By visual perception through Cakṣus", "By tactile contact with the skin", "By direct internal perception via Manas"]
              }
            ]
          },
          {
            name: "Kāla (Time) & Dik (Space)",
            devanagari: "कालः / दिक्",
            sutraId: 15,
            classNote: "કાલ (અતીતાદિ વ્યવહારહેતુ) અને દિક્ (પ્રાચ્યાદિ વ્યવહારહેતુ) — બંને એક, વિભુ અને નિત્ય; ઉપાધિથી ભેદ લાગે.",
            slots: [
              {
                label: "Lakṣaṇa of Kāla (Time)",
                answer: "Cause of temporal usages like 'past,' 'present,' 'future' (Atītādivyavahārahetuḥ)",
                options: ["Cause of temporal usages like 'past,' 'present,' 'future' (Atītādivyavahārahetuḥ)", "Cause of directional usages like 'east' (Prācyādivyavahārahetuḥ)", "Cause of falling motion", "Instrument of pleasure & pain"]
              },
              {
                label: "Lakṣaṇa of Dik (Space)",
                answer: "Cause of directional usages like 'east,' 'west' (Prācyādivyavahārahetuḥ)",
                options: ["Cause of directional usages like 'east,' 'west' (Prācyādivyavahārahetuḥ)", "Cause of temporal usages like 'past'", "Substratum of sound", "Cause of measurement"]
              },
              {
                label: "Why Do We Speak of Hours or Ten Directions?",
                answer: "Both Kāla and Dik are single, eternal, and vibhu; divisions arise only from external Upādhis (like solar motion)",
                options: ["Both Kāla and Dik are single, eternal, and vibhu; divisions arise only from external Upādhis (like solar motion)", "Because time and space are made of perishable atoms", "Because each human body creates its own private space", "Because they are actually qualities (Guṇas), not Dravyas"]
              }
            ]
          },
          {
            name: "Ātman (Soul / Self)",
            devanagari: "आत्मा",
            sutraId: 17,
            classNote: "જ્ઞાનનું અધિકરણ; પરમાત્મા (૧ - સર્વજ્ઞ ઈશ્વર) અને જીવાત્મા (પ્રતિશરીર ભિન્ન, અનંત, વિભુ, નિત્ય).",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Substratum / locus of cognition (Jñānādhikaraṇam)",
                options: ["Substratum / locus of cognition (Jñānādhikaraṇam)", "Internal sense organ for pleasure", "Pure consciousness without qualities", "Byproduct of physical elements"]
              },
              {
                label: "Twofold Division",
                answer: "Paramātman (One, omniscient Īśvara) & Jīvātman (distinct per body, infinite)",
                options: ["Paramātman (One, omniscient Īśvara) & Jīvātman (distinct per body, infinite)", "Eternal (atoms) & Non-eternal (effects)", "Higher (Para) & Lower (Apara)", "Vedic & Secular"]
              },
              {
                label: "Size & Nature of Jīvātman in Nyāya",
                answer: "All-pervading (Vibhu) and Eternal (Nitya) — consciousness is an adventitious quality",
                options: ["All-pervading (Vibhu) and Eternal (Nitya) — consciousness is an adventitious quality", "Atomic (Aṇu) and migrating physically from body to body", "Body-sized (Madhyama-parimāṇa)", "Momentary and destroyed upon death"]
              }
            ]
          },
          {
            name: "Manas (Mind)",
            devanagari: "मनस्",
            sutraId: 18,
            classNote: "પરમાણુ રૂપ હોવાથી એક સમયે એક જ ઇન્દ્રિય સાથે જોડાય — ગતિ અતિ ઝડપી હોવાથી સાથે થતું લાગે.",
            slots: [
              {
                label: "Defining Mark (Lakṣaṇa)",
                answer: "Internal sense organ serving as instrument for perceiving pleasure, pain, etc. (Sukhādyupalabdhisādhanam)",
                options: ["Internal sense organ serving as instrument for perceiving pleasure, pain, etc. (Sukhādyupalabdhisādhanam)", "The conscious Soul itself (Jñānādhikaraṇam)", "A quality inhering in the brain", "One single all-pervading cosmic mind"]
              },
              {
                label: "Number, Size & Eternality",
                answer: "Infinite (one per soul), Atomic (Paramāṇurūpa), Eternal (Nitya)",
                options: ["Infinite (one per soul), Atomic (Paramāṇurūpa), Eternal (Nitya)", "One, All-pervading (Vibhu), Eternal", "Infinite, All-pervading (Vibhu), Eternal", "Non-eternal and composite (made of earth atoms)"]
              },
              {
                label: "Classic Nyāya Proof of Mind's Atomic Size",
                answer: "Non-simultaneity of cognitions (Yugapajjñānānutpatti) — attention connects to one sense at an instant",
                options: ["Non-simultaneity of cognitions (Yugapajjñānānutpatti) — attention connects to one sense at an instant", "We can smell and taste the exact same atom simultaneously", "Because the brain weighs only a few pounds", "Because sound travels in concentric waves"]
              }
            ]
          }
        ]
      },
      {
        id: "r2_s3",
        title: "Dravya Lakṣaṇa Forge & Atomism",
        engine: "tile_builder",
        badge: "Sūtra Builder",
        sutraIds: [9, 10, 11, 12, 14, 17, 18],
        intro: "Forge the crisp Sanskrit Lakṣaṇas of the substances from manuscript tiles!",
        puzzles: [
          {
            sutraId: 9,
            prompt: "Forge the Lakṣaṇa of Earth (Pṛthivī) & Atomic Chain",
            englishHint: "Among them, earth is that which possesses smell.",
            tiles: [
              { iast: "tatra", dev: "तत्र" },
              { iast: "gandhavatī", dev: "गन्धवती" },
              { iast: "pṛthivī", dev: "पृथिवी" }
            ],
            classNote: "વત્ પ્રત્યય = ધરાવનાર. (પરમાણુ: ૨=દ્વ્યણુક, ૬=ત્ર્યણુક, ૨૪=ચતુરણુક)."
          },
          {
            sutraId: 11,
            prompt: "Forge the Lakṣaṇa of Light / Fire (Tejas)",
            englishHint: "Light/fire is that which possesses hot touch.",
            tiles: [
              { iast: "uṣṇasparśavat", dev: "उष्णस्पर्शवत्" },
              { iast: "tejaḥ", dev: "तेजः" }
            ],
            classNote: "જલ = શીતસ્પર્શવત્યઃ આપઃ; તેજ = ઉષ્ણસ્પર્શવત્ તેજઃ."
          },
          {
            sutraId: 12,
            prompt: "Forge the Lakṣaṇa of Air (Vāyu)",
            englishHint: "Air is devoid of color and possesses touch.",
            tiles: [
              { iast: "rūparahitaḥ", dev: "रूपरहितः" },
              { iast: "sparśavān", dev: "स्पर्शवान्" },
              { iast: "vāyuḥ", dev: "वायुः" }
            ],
            classNote: "રૂપરહિત (આંખથી દેખાય નહીં) + સ્પર્શવાન્ (સ્પર્શ થાય)."
          },
          {
            sutraId: 14,
            prompt: "Forge the Lakṣaṇa of Ether (Ākāśa)",
            englishHint: "Ether has sound as its quality; it is one, all-pervading, and eternal.",
            tiles: [
              { iast: "śabdaguṇakam", dev: "शब्दगुणकम्" },
              { iast: "ākāśam", dev: "आकाशम्" },
              { iast: "taccaikaṃ", dev: "तच्चैकं" },
              { iast: "vibhu nityañca", dev: "विभु नित्यञ्च" }
            ],
            classNote: "शब्दः यस्य गुणः = શબ્દ જેનો ગુણ છે તે આકાશ (એક, વિભુ, નિત્ય)."
          },
          {
            sutraId: 17,
            prompt: "Forge the Lakṣaṇa of Soul (Ātman)",
            englishHint: "The Soul is the substratum of cognition.",
            tiles: [
              { iast: "jñānā'dhikaraṇam", dev: "ज्ञानाऽधिकरणम्" },
              { iast: "ātmā", dev: "आत्मा" }
            ],
            classNote: "જ્ઞાનનું અધિકરણ (આધાર) તે આત્મા."
          },
          {
            sutraId: 18,
            prompt: "Forge the Lakṣaṇa of Mind (Manas)",
            englishHint: "Mind is the sense organ serving as the instrument for apprehending pleasure and the like.",
            tiles: [
              { iast: "sukhādyupalabdhi", dev: "सुखाद्युपलब्धि" },
              { iast: "sādhanam", dev: "साधनम्" },
              { iast: "indriyaṃ", dev: "इन्द्रियं" },
              { iast: "manaḥ", dev: "मनः" }
            ],
            classNote: "સુખાદિની ઉપલબ્ધિનું સાધન એવી ઇન્દ્રિય મન છે."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // REALM 3: CATURVIMSATI GUNAH (Sutras 19-33, 55-64)
  // =========================================================================
  {
    id: "realm3",
    number: "III",
    title: "Caturviṃśati Guṇāḥ",
    devanagari: "चतुर्विंशतिर्गुणाः",
    subtitle: "The 24 Qualities, Vṛtti Matrix & Lakṣaṇa Defects",
    sutraRange: "Sūtras 19–33 & 55–64",
    accent: "#C78B20",
    badge: "Qualities",
    description: "Sharpen your logical razor by diagnosing Lakṣaṇa-doṣas (Ativyāpti, Avyāpti, Asaṃbhava) and mapping every Guṇa onto its exact Dravya loci.",
    stages: [
      {
        id: "r3_s1",
        title: "Lakṣaṇa Inspector (Defect Lab)",
        engine: "laksana_lab",
        badge: "Defect Lab",
        sutraIds: [19, 20, 21, 22],
        intro: "A flawless Nyāya definition (Śuddha Lakṣaṇa) must be free of three defects: Ativyāpti (too wide), Avyāpti (too narrow), and Asaṃbhava (impossible). Inspect each proposed definition!",
        cases: [
          {
            candidate: "Having horns is the definition of a cow.",
            sanskrit: "शृङ्गित्वं गोः लक्षणम्",
            target: "Cow (Go)",
            verdict: "ativyapti",
            explanation: "Over-extension (Ativyāpti)! Horns belong to cows, yes — but also to buffaloes, goats, and deer (non-targets / alakṣya).",
            classNote: "અતિવ્યાપ્તિ (अलक्ष्ये लक्षणस्य वर्तनम्): શિંગડા ભેંસ આદિમાં પણ મળે છે."
          },
          {
            candidate: "Being tawny/brown-colored is the definition of a cow.",
            sanskrit: "कपिलत्वं गोः लक्षणम्",
            target: "Cow (Go)",
            verdict: "avyapti",
            explanation: "Under-extension (Avyāpti)! While brown cows exist, this fails to cover white or black cows (misses a portion of the target class). (Note: it also over-extends to other brown objects!)",
            classNote: "અવ્યાપ્તિ (लक्ष्यैकदेशावृत्तित्वम्): સફેદ ગાયમાં કપિલત્વ રહેતું નથી."
          },
          {
            candidate: "Having a single uncloven hoof is the definition of a cow.",
            sanskrit: "एकशफवत्त्वं गोः लक्षणम्",
            target: "Cow (Go)",
            verdict: "asambhava",
            explanation: "Impossibility (Asaṃbhava)! Cows have cloven (two-part) hooves, never a single solid hoof like a horse — so this property occurs in ZERO cows.",
            classNote: "અસંભવ (लक्ष्यमात्रावृत्तित्वम्): બધી ગાયને બે ખરી હોય, એક ખરી એકેય ગાયમાં ના મળે."
          },
          {
            candidate: "Color (Rūpa) is 'a quality apprehended by the eye' — OMITTING the word 'solely' (mātra).",
            sanskrit: "चक्षुर्ग्राह्यो गुणो रूपम् (बिना 'मात्र')",
            target: "Color (Rūpa)",
            verdict: "ativyapti",
            explanation: "Ativyāpti! Without 'mātra' (solely), the definition over-extends to Number (Saṃkhyā), Dimension, Proximity, etc., which are apprehended by BOTH sight and touch!",
            classNote: "'માત્ર' પદ ના વાપરો તો સંખ્યા, પરત્વ, અપરત્વમાં અતિવ્યાપ્તિ થાય (કારણ કે સંખ્યા ચક્ષુ અને સ્પર્શ બંનેથી ગ્રાહ્ય છે)."
          },
          {
            candidate: "Color (Rūpa) is 'that which is apprehended solely by the eye' — OMITTING the word 'quality' (guṇa).",
            sanskrit: "चक्षुर्मात्रग्राह्यं रूपम् (बिना 'गुण')",
            target: "Color (Rūpa)",
            verdict: "ativyapti",
            explanation: "Ativyāpti into Absence of Color (Rūpābhāva) & Colorness (Rūpatva)! By the Nyāya rule 'yo guṇo yena indriyeṇa gṛhyate, tasyābhāvaḥ api tena indriyeṇa gṛhyate', the absence of color is ALSO grasped solely by the eye!",
            classNote: "નિયમ: यो गुणो येन इन्द्रियेण गृह्यते, तस्य अभावः अपि तेन इन्द्रियेण गृह्यते — 'ગુણ' ન હોય તો રૂપાભાવમાં અતિવ્યાપ્તિ થાય!"
          },
          {
            candidate: "Touch (Sparśa) is 'the quality apprehended solely by the tactile organ (tvagindriya)'.",
            sanskrit: "त्वगिन्द्रियमात्रग्राह्यो गुणः स्पर्शः ॥२२॥",
            target: "Touch (Sparśa)",
            verdict: "valid",
            explanation: "Śuddha Lakṣaṇa! Including both 'mātra' (excluding Number/Conjunction grasped by sight+touch) and 'guṇa' (excluding Sparśābhāva) makes Annambhaṭṭa's definition defect-free!",
            classNote: "एतद्दूषणत्रयरहितधर्मो लक्षणम् — 'માત્ર' અને 'ગુણ' બંને હોવાથી આ શુદ્ધ લક્ષણ છે."
          },
          {
            candidate: "Taste (Rasa) is 'the quality apprehended by the tongue that is sweet (madhura)'.",
            sanskrit: "रसनग्राह्यो मधुरो गुणो रसः",
            target: "Taste (Rasa)",
            verdict: "avyapti",
            explanation: "Avyāpti! Limiting Taste to 'sweet' misses the other five tastes in Earth: sour, saline, pungent, astringent, and bitter!",
            classNote: "પૃથ્વીમાં ૬ રસ (મધુર, અમ્લ, લવણ, કટુ, કષાય, તિક્ત) રહે છે; માત્ર મધુર કહેવાથી બાકી ૫ માં અવ્યાપ્તિ થાય."
          }
        ]
      },
      {
        id: "r3_s2",
        title: "The Vṛtti Matrix (Where Does It Reside?)",
        engine: "vrtti_matrix",
        badge: "Vṛtti Matrix",
        sutraIds: [19, 20, 21, 22, 24, 29, 30, 31, 32, 33, 62, 64],
        intro: "Select the exact Dravyas (Substances) in which each Quality or Saṃskāra resides, then click Verify Vṛtti!",
        challenges: [
          {
            term: "Rūpa (Color)",
            devanagari: "रूप",
            sutraId: 19,
            hint: "Think: which elements are visible? (All 7 in one, non-luminous white in another, luminous white in a third.)",
            answer: ["prthivi", "ap", "tejas"],
            explanation: "Pṛthivī-jala-tejo-vṛtti! Earth has all 7 colors; Water has non-luminous white (abhāsvara-śukla); Fire has luminous white (bhāsvara-śukla). Air has NO color!",
            classNote: "ત્રણમાં જ રહે: પૃથ્વી (૭), જલ (અભાસ્વર શુક્લ / off-white), તેજ (ભાસ્વર શુક્લ)."
          },
          {
            term: "Gandha (Smell)",
            devanagari: "गन्ध",
            sutraId: 21,
            hint: "It is the exclusive defining mark (asādhāraṇa dharma) of a single element.",
            answer: ["prthivi"],
            explanation: "Pṛthivīmātravṛttiḥ! Smell resides SOLELY in Earth. Fragrance noticed in water or breeze comes from suspended earthy particles.",
            classNote: "પૃથ્વીમાં જ રહે — સુગંધ અને દુર્ગંધ (૨ પ્રકાર)."
          },
          {
            term: "Sparśa (Touch)",
            devanagari: "स्पर्श",
            sutraId: 22,
            hint: "Cool in one, hot in another, and neither-hot-nor-cool in two more.",
            answer: ["prthivi", "ap", "tejas", "vayu"],
            explanation: "Pṛthivy-ap-tejo-vāyu-vṛtti! Cool in Water, hot in Fire, and anuṣṇāśīta (neither hot nor cold) in Earth & Air.",
            classNote: "પૃથ્વી, જલ, તેજ, વાયુ — બાકી પૃથ્વી/વાયુ ઠંડુ કે ગરમ લાગે તે જલ/તેજના યોગને લીધે."
          },
          {
            term: "Gurutva (Heaviness / Gravity)",
            devanagari: "गुरुत्व",
            sutraId: 30,
            hint: "Non-inherent cause of initial falling (ādyapatana). Fire rises; air blows sideways — what falls?",
            answer: ["prthivi", "ap"],
            explanation: "Pṛthivī-jala-vṛtti! Only Earth and Water possess Gurutva (heaviness).",
            classNote: "ગુરુત્વ (Gravity) — આદ્યપતનનું અસમવાયિકારણ; પૃથ્વી અને જલમાં રહે."
          },
          {
            term: "Dravatva (Fluidity)",
            devanagari: "द्रवत्व",
            sutraId: 31,
            hint: "Natural (sāṃsiddhika) in one element, and heat-induced (naimittika) in two others (think ghee and gold!).",
            answer: ["prthivi", "ap", "tejas"],
            explanation: "Pṛthivy-ap-tejo-vṛtti! Natural fluidity is in Water; heat-induced fluidity arises in Earth (melted ghee) and Tejas (molten gold).",
            classNote: "સાસંસિદ્ધિક (જલમાં) અને નૈમિત્તિક (પૃથ્વીમાં ઘી, તેજમાં સુવર્ણ)."
          },
          {
            term: "Sneha (Viscidity / Cohesion)",
            devanagari: "स्नेह",
            sutraId: 32,
            hint: "Causes dry flour/powders to cohere into a lump. Unique to one element!",
            answer: ["ap"],
            explanation: "Jalamātravṛttiḥ! Viscidity resides SOLELY in Water (even oil binds powder due to subtle water parts).",
            classNote: "સ્નેહ = ચીકાશ (સ્નિગ્ધતા) — માત્ર જલમાં જ રહે."
          },
          {
            term: "Śabda (Sound)",
            devanagari: "शब्द",
            sutraId: 33,
            hint: "Apprehended by the ear; unique defining quality of a single all-pervading substance.",
            answer: ["akasa"],
            explanation: "Ākāśamātravṛttiḥ! Sound resides SOLELY in Ether (Ākāśa) and propagates in wave-ripples (vīcitaraṅganyāya).",
            classNote: "શબ્દ આકાશનો જ ગુણ છે — ધ્વન્યાત્મક (ઢોલ વગેરે) અને વર્ણાત્મક (સંસ્કૃત ભાષા વગેરે)."
          },
          {
            term: "Paratva & Aparatva (Remoteness & Proximity)",
            devanagari: "परत्वापरत्वे",
            sutraId: 29,
            hint: "Can all-pervading substances be 'near' or 'far'? Only finite/corporeal substances!",
            answer: ["prthivi", "ap", "tejas", "vayu", "manas"],
            explanation: "Pṛthivyādicatuṣṭaya-manovṛttinī! Reside only in the 4 elements and the atomic Mind.",
            classNote: "દિક્કૃત (જગ્યા) અને કાલકૃત (સમય: જ્યેષ્ઠ/કનિષ્ઠ) — ૪ મહાભૂત + મનમાં."
          },
          {
            term: "Saṃkhyā (Number) & Saṃyoga (Conjunction)",
            devanagari: "संख्या / संयोग",
            sutraId: 24,
            hint: "General qualities (sāmānya-guṇas) shared across EVERY substance!",
            answer: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"],
            explanation: "Navadravyavṛttiḥ! Number, Dimension, Separateness, Conjunction, and Disjunction reside in ALL 9 substances.",
            classNote: "સંખ્યા, પરિમાણ, પૃથક્ત્વ, સંયોગ, વિભાગ — આ પાંચેય સર્વદ્રવ્યવૃત્તિ (બધા ૯ દ્રવ્યોમાં) છે."
          },
          {
            term: "The 8 Ātma-Viśeṣaguṇas (Buddhi, Sukha, Duḥkha, Icchā, Dveṣa, Prayatna, Dharma, Adharma)",
            devanagari: "बुद्ध्यादयोऽष्टौ आत्ममात्रविशेषगुणाः",
            sutraId: 62,
            hint: "They prove the existence of one immaterial substratum.",
            answer: ["atman"],
            explanation: "Ātmamātraviśeṣaguṇāḥ! These 8 qualities reside EXCLUSIVELY in the Soul (Ātman), never in body or mind.",
            classNote: "બુદ્ધિ, સુખ, દુઃખ, ઇચ્છા, દ્વેષ, પ્રયત્ન, ધર્મ, અધર્મ — માત્ર આત્મામાં જ રહે."
          },
          {
            term: "Vega (Momentum — 1st subtype of Saṃskāra)",
            devanagari: "वेगः (संस्कारः)",
            sutraId: 64,
            hint: "Momentum belongs to every substance capable of motion (Karma)!",
            answer: ["prthivi", "ap", "tejas", "vayu", "manas"],
            explanation: "Vegaḥ pṛthivyādicatuṣṭaya-manovṛttiḥ! Momentum resides in the 4 elements and Mind (whereas Bhāvanā is in Ātman only, and Sthitisthāpaka is in Earth only).",
            classNote: "સંસ્કારના ૩ ભેદ: વેગ (૪ ભૂત + મન), ભાવના (માત્ર આત્મા), સ્થિતિસ્થાપક (માત્ર પૃથ્વી)."
          }
        ]
      },
      {
        id: "r3_s3",
        title: "Guṇa Mechanics & Ātma-Guṇas",
        engine: "concept_duel",
        badge: "Deep Reasoning",
        sutraIds: [19, 23, 24, 26, 30, 62, 63, 64],
        intro: "Master Pīlupākavāda, numbers, elasticity, and the crucial difference between Īśvara and Jīva qualities.",
        questions: [
          {
            prompt: "In Sūtra 23, why are Color, Taste, Smell, and Touch ALWAYS non-eternal in Earth (even in Earth atoms), whereas in Water, Fire, and Air atomic qualities are eternal?",
            sanskrit: "रूपादिचतुष्टयं पृथिव्यां पाकजमनित्यं च ॥२३॥",
            options: [
              "Because of Pīlupākavāda: heat (tejas) alters those four qualities in Earth atoms (pākaja), while elsewhere they are not heat-produced (apākaja)",
              "Because Earth has no atoms at all",
              "Because Earth only possesses smell and lacks color or touch",
              "Because Water and Fire are always non-eternal"
            ],
            correct: 0,
            explanation: "When a black clay pot is baked red, Nyāya (Pīlupākavāda) holds that heat breaks it down to atoms, changes each earth atom's color, and recombines them. Hence the tetrad in Earth is pākaja and non-eternal.",
            classNote: "પૃથ્વીમાં રૂપ-રસ-ગંધ-સ્પર્શ પાકજ (અગ્નિના સંયોગથી બદલાતા) હોવાથી નિત્ય નથી."
          },
          {
            prompt: "According to Sūtra 24, which numbers are eternal and which are ALWAYS non-eternal?",
            sanskrit: "एकत्वं नित्यमनित्यं च ... द्वित्वादिकं तु सर्वत्राऽनित्यमेव ॥२४॥",
            options: [
              "Unity (Ekatva) in eternal things is eternal; Duality (Dvitva) and higher are ALWAYS non-eternal (dependent on apekṣābuddhi)",
              "All numbers up to parārdha (10^17) are eternal",
              "Only Duality is eternal; Unity is always non-eternal",
              "Numbers are purely illusions and not real qualities"
            ],
            correct: 0,
            explanation: "Unity inhering in eternal atoms/souls is eternal, but Duality and higher numbers require an observer's enumerative cognition (apekṣābuddhi: 'this is one, this is one') and vanish when it ceases.",
            classNote: "સંખ્યા ૧ થી પરાર્ધ સુધી ૯ દ્રવ્યોમાં રહે; એકત્વ નિત્યગત નિત્ય, પણ દ્વિત્વાદિ સર્વત્ર અનિત્ય."
          },
          {
            prompt: "When a stone falls from a height, Gurutva (Heaviness) causes ONLY the first instant of falling (ādyapatana). What causes the subsequent instants of falling?",
            sanskrit: "आद्यपतनाऽसमवायिकारणं गुरुत्वम् ॥३०॥",
            options: [
              "Vega (Momentum — a subtype of Saṃskāra) generated by the initial fall",
              "Sneha (Viscidity)",
              "Prāṇa (Vital breath)",
              "Adharma (Demerit)"
            ],
            correct: 0,
            explanation: "In Nyāya mechanics, Gurutva (and Dravatva for flowing) is the non-inherent cause strictly of the FIRST moment of motion; Vega (momentum) sustains the continued motion!",
            classNote: "ગુરુત્વ માત્ર આદ્યપતન (પહેલી ક્ષણના પડવા) નું અસમવાયિકારણ છે; આગળની ગતિ વેગ (સંસ્કાર) થી થાય."
          },
          {
            prompt: "How does Pṛthaktva (Separateness — a Guṇa) differ from Anyonyābhāva (Mutual Non-existence — an Abhāva)?",
            sanskrit: "पृथग्व्यवहाराऽसाधारणकारणं पृथक्त्वम् ॥२६॥",
            options: [
              "Pṛthaktva is a positive quality grounding 'this is separate from that', whereas Anyonyābhāva is a negation denying identity ('a pot is not a cloth')",
              "Pṛthaktva resides only in Earth, while Anyonyābhāva resides only in Ākāśa",
              "They are completely identical concepts",
              "Pṛthaktva means physical contact, while Anyonyābhāva means separation"
            ],
            correct: 0,
            explanation: "Nyāya draws a razor-sharp distinction: Anyonyābhāva denies identity (tādātmya), while Pṛthaktva affirms distinctness as a positive quality residing in all 9 substances.",
            classNote: "પૃથક્ત્વ = જુદાપણું (ભાવરૂપ ગુણ); અન્યોન્યાભાવ = ભેદ / તાદાત્મ્યનો અભાવ ('હું કેશવજીવન સ્વામી નથી')."
          },
          {
            prompt: "Which THREE qualities of the Soul are eternal in Īśvara (God) and non-eternal in Jīvas (individual souls) per Sūtra 63?",
            sanskrit: "बुद्धीच्छा प्रयत्ना द्विविधाः। नित्या अनित्याश्च ॥६३॥",
            options: [
              "Buddhi (Cognition), Icchā (Desire), and Prayatna (Volition/Effort)",
              "Sukha (Pleasure), Duḥkha (Pain), and Dveṣa (Aversion)",
              "Dharma (Merit), Adharma (Demerit), and Bhāvanā (Memory-trace)",
              "Rūpa, Rasa, and Gandha"
            ],
            correct: 0,
            explanation: "Īśvara possesses eternal omniscient cognition (nitya-buddhi), eternal desire (nitya-icchā), and eternal creative volition (nitya-prayatna) — never pain, aversion, or karma!",
            classNote: "ઈશ્વરમાં બુદ્ધિ, ઇચ્છા અને પ્રયત્ન નિત્ય છે; જીવમાં આ ત્રણેય અનિત્ય (ઉત્પન્ન થનારા) છે."
          },
          {
            prompt: "A rolled-up reed mat (kaṭa) springs back to its original flat shape when unrolled. Which subtype of Saṃskāra causes this, and where does it reside?",
            sanskrit: "अन्यथाकृतस्य पुनस्तदवस्थापकः स्थितिस्थापकः ॥६४॥",
            options: [
              "Sthitisthāpaka (Elasticity) — residing in Earth (pṛthivīvṛttiḥ)",
              "Bhāvanā (Mental impression) — residing in Ātman",
              "Vega (Momentum) — residing in Mind",
              "Dravatva (Fluidity) — residing in Water"
            ],
            correct: 0,
            explanation: "Sthitisthāpaka is elasticity — restoring a bent/altered earthy object (like a mat or bow) to its prior state. Bhāvanā causes memory (Ātman only); Vega causes continued speed (4 elements + Mind).",
            classNote: "સંસ્કાર = (1) વેગ, (2) ભાવના (સ્મૃતિનો હેતુ — માત્ર આત્મામાં), (3) સ્થિતિસ્થાપક (કટાદિ પૃથ્વીમાં)."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // REALM 4: PRAMANA & CAUSATION (Sutras 34-39, 53-54)
  // =========================================================================
  {
    id: "realm4",
    number: "IV",
    title: "Pramāṇa & Causation",
    devanagari: "प्रमाणं कारणं प्रत्यक्षं च",
    subtitle: "Buddhi, Three Causes & Six Sannikarṣas",
    sutraRange: "Sūtras 34–39 & 53–54",
    accent: "#2E6F5E",
    badge: "Epistemology",
    description: "Analyze truth vs. illusion, dissect Nyāya's three-pillar causal architecture, and trace all six sense-object pathways of direct perception.",
    stages: [
      {
        id: "r4_s1",
        title: "Pramā vs. Apramā Triage",
        engine: "sorter",
        badge: "Cognition Triage",
        sutraIds: [34, 53, 54],
        intro: "Classify each cognitive episode into its exact branch of Buddhi (Sūtras 34, 53, 54).",
        buckets: [
          { id: "prama", label: "Pramā", devanagari: "प्रमा", hint: "Valid direct apprehension" },
          { id: "smrti", label: "Smṛti", devanagari: "स्मृतिः", hint: "Memory (from saṃskāra alone)" },
          { id: "samsaya", label: "Saṃśaya", devanagari: "संशयः", hint: "Doubt (2 incompatible predicates)" },
          { id: "viparyaya", label: "Viparyaya", devanagari: "विपर्ययः", hint: "Error / Illusion (Anyathākhyāti)" },
          { id: "tarka", label: "Tarka", devanagari: "तर्कः", hint: "Counterfactual Reductio" }
        ],
        items: [
          {
            id: "c1",
            prompt: "Seeing actual silver and knowing: 'This is silver' (Tadvati tatprakāraka)",
            sanskrit: "रजते इदं रजतमिति ज्ञानम्",
            answer: "prama",
            explanation: "Valid Apprehension (Yathārtha Anubhava = Pramā): the qualifier ('silverness') genuinely resides in the perceived substratum."
          },
          {
            id: "c2",
            prompt: "Mistaking shiny mother-of-pearl (śukti) for silver: 'This is silver!'",
            sanskrit: "शुक्तौ इदं रजतमिति ज्ञानम्",
            answer: "viparyaya",
            explanation: "Error (Viparyaya / Ayathārtha): attributing a qualifier ('silverness') to an object that lacks it (tadabhāvavati tatprakāraka)."
          },
          {
            id: "c3",
            prompt: "Seeing a tall silhouette at twilight: 'Is that a tree-stump or a person?'",
            sanskrit: "स्थाणुर्वा पुरुषो वा",
            answer: "samsaya",
            explanation: "Doubt (Saṃśaya): apprehending mutually incompatible properties in one and the same subject. The starting point of inquiry!"
          },
          {
            id: "c4",
            prompt: "'If there were no fire on this hill, then there would be no smoke either!'",
            sanskrit: "यदि वह्निर्न स्यात्तर्हि धूमोऽपि न स्यात्",
            answer: "tarka",
            explanation: "Hypothetical reasoning (Tarka): superimposing the pervader via superimposing the pervaded to eliminate doubt and confirm vyāpti."
          },
          {
            id: "c5",
            prompt: "Recalling yesterday's lecture solely from latent mental impressions (Bhāvanā)",
            sanskrit: "संस्कारमात्रजन्यं ज्ञानम्",
            answer: "smrti",
            explanation: "Memory (Smṛti) is produced solely by saṃskāra (bhāvanā). It is excluded from primary Pramā and is valid/invalid depending on its source."
          },
          {
            id: "c6",
            prompt: "Hearing a trustworthy teacher explain a theorem and understanding the sentence",
            sanskrit: "शाब्दबोधः (यथार्थानुभवः)",
            answer: "prama",
            explanation: "Śābda-jñāna (verbal comprehension from an āpta) is one of the 4 forms of valid apprehension (Pramā), alongside Pratyakṣa, Anumiti, and Upamiti."
          },
          {
            id: "c7",
            prompt: "Recalling a rope you previously mistook for a snake (invalid memory)",
            sanskrit: "अप्रमाजन्या अयथार्था स्मृतिः",
            answer: "smrti",
            explanation: "Even when derived from error (apramā-janyā), a recollection produced solely by saṃskāra is classified under Smṛti (ayathārtha smṛti, Sūtra 54)."
          },
          {
            id: "c8",
            prompt: "Thinking a desert mirage is a pool of cool water",
            sanskrit: "मिथ्याज्ञानम्",
            answer: "viparyaya",
            explanation: "False definite cognition (mithyājñāna) misattributing waterness to shimmering heat-rays is Viparyaya."
          }
        ]
      },
      {
        id: "r4_s2",
        title: "The Causal Triad Lab",
        engine: "causal_triad",
        badge: "Causal Triad",
        sutraIds: [36, 37, 30, 31],
        intro: "Every produced effect (Kārya) in Nyāya arises from three causes: Samavāyī (Inherent material substratum), Asamavāyī (Non-inherent arrangement/quality), and Nimitta (Efficient agent/tool). Assign each item!",
        scenarios: [
          {
            effect: "Woven Cloth (Paṭa)",
            devanagari: "पटः (कार्यम्)",
            sutraId: 37,
            description: "The classic Tarkasaṃgraha paradigm of the three causes (Sūtra 37).",
            cards: [
              { id: "t1", label: "Threads (Tantavaḥ)", dev: "तन्तवः", answer: "samavayi" },
              { id: "t2", label: "Conjunction of threads (Tantu-saṃyoga)", dev: "तन्तुसंयोगः", answer: "asamavayi" },
              { id: "t3", label: "Loom, shuttle & weaver (Turī-vemādikam)", dev: "तुरीवेमादिकम्", answer: "nimitta" }
            ],
            explanation: "Cloth inheres directly in the threads (Samavāyī); the threads' conjunction inheres in the same threads (Asamavāyī); the loom, shuttle, and weaver are external efficient causes (Nimitta)."
          },
          {
            effect: "The Color of the Cloth (Paṭa-rūpa)",
            devanagari: "पटरूपम् (कार्यम्)",
            sutraId: 37,
            description: "Watch carefully! A quality inheres in its own substance, NOT directly in the threads!",
            cards: [
              { id: "c1", label: "The Cloth itself (Paṭa)", dev: "पटः", answer: "samavayi" },
              { id: "c2", label: "The Color of the threads (Tantu-rūpa)", dev: "तन्तुरूपम्", answer: "asamavayi" },
              { id: "c3", label: "Weaver, loom & light/time (Nimitta)", dev: "निमित्तानि", answer: "nimitta" }
            ],
            explanation: "Cloth is the inherent cause of its own color (paṭaśca svagatarūpādeḥ)! The thread's color inheres in the threads (the cause of the cloth), making it the Asamavāyī-kāraṇa!"
          },
          {
            effect: "Initial Falling Motion of a Fruit (Ādya-patana)",
            devanagari: "आद्यपतनम् (कर्म)",
            sutraId: 30,
            description: "Apply Sūtra 30 (Gurutva) and Nyāya mechanics!",
            cards: [
              { id: "f1", label: "The Fruit itself (Substance where motion inheres)", dev: "फलद्रव्यम्", answer: "samavayi" },
              { id: "f2", label: "Heaviness / Gravity (Gurutva) inhering in the fruit", dev: "गुरुत्वम्", answer: "asamavayi" },
              { id: "f3", label: "Absence of support / snapping of the stem", dev: "प्रतिबन्धकाभावः", answer: "nimitta" }
            ],
            explanation: "Motion (Karma) inheres in the fruit (Samavāyī); Heaviness (Gurutva) inhering in that same fruit is the Asamavāyī-kāraṇa of the first instant of fall!"
          },
          {
            effect: "Clay Pot (Ghaṭa)",
            devanagari: "घटः (कार्यम्)",
            sutraId: 36,
            description: "Remember Asatkāryavāda: the pot is the counter-positive of its Prāgabhāva, and a passing donkey is irrelevant (anyathāsiddha)!",
            cards: [
              { id: "p1", label: "Two clay halves / clay parts (Kapāle)", dev: "कपाले", answer: "samavayi" },
              { id: "p2", label: "Conjunction of the clay halves (Kapāla-saṃyoga)", dev: "कपालसंयोगः", answer: "asamavayi" },
              { id: "p3", label: "Potter, wheel & stick (Kulāla-cakra-daṇḍa)", dev: "कुलालचक्रदण्डाः", answer: "nimitta" }
            ],
            explanation: "The clay parts are Samavāyī, their joining is Asamavāyī, and the potter/wheel/stick are Nimitta — with the stick/wheel acting as the special instrumental cause (Karaṇa)."
          }
        ]
      },
      {
        id: "r4_s3",
        title: "Six Sannikarṣa Pathway Tracer",
        engine: "sannikarsa_tracer",
        badge: "Perception Tracer",
        sutraIds: [38, 39],
        intro: "Nyāya direct realism requires a physical-ontological bridge (Sannikarṣa) between sense organ and object. Inspect each perceptual scene and identify the exact Sannikarṣa!",
        scenes: [
          {
            title: "Perceiving a Clay Pot with the Eye",
            sanskrit: "चक्षुषा घटप्रत्यक्षजनने",
            sense: "Cakṣus (Visual Organ)",
            object: "Ghaṭa (Pot — a Substance)",
            steps: ["Eye rays reach out", "Direct physical contact", "Substance (Pot)"],
            answer: "samyoga",
            explanation: "Saṃyoga (Conjunction)! Both the eye (composed of Tejas) and the pot (Earth) are Substances, so their contact is direct Conjunction."
          },
          {
            title: "Perceiving the Red Color of the Pot",
            sanskrit: "घटरूपप्रत्यक्षजनने",
            sense: "Cakṣus (Visual Organ)",
            object: "Ghaṭa-rūpa (Color — a Quality)",
            steps: ["Eye", "Conjoined with → Pot", "Inhering in pot → Red Color"],
            answer: "samyukta-samavaya",
            explanation: "Saṃyukta-samavāya (Inherence in the Conjoined)! The eye is conjoined with the pot, and Color inheres (samaveta) in that conjoined pot."
          },
          {
            title: "Perceiving 'Colorness' (Rūpatva) in the Pot's Color",
            sanskrit: "रूपत्वसामान्यप्रत्यक्षे",
            sense: "Cakṣus (Visual Organ)",
            object: "Rūpatva (Universal of a Quality)",
            steps: ["Eye", "Conjoined → Pot", "Inheres → Color", "Inheres → Colorness"],
            answer: "samyukta-samaveta-samavaya",
            explanation: "Saṃyukta-samaveta-samavāya (Inherence in what inheres in the conjoined)! A double chain of inherence linking the universal Rūpatva → Rūpa → Pot ↔ Eye."
          },
          {
            title: "Hearing a Drumbeat with the Ear",
            sanskrit: "श्रोत्रेण शब्दसाक्षात्कारे",
            sense: "Śrotra (Ear = Ākāśa in ear-cavity)",
            object: "Śabda (Sound — Quality of Ākāśa)",
            steps: ["Ear-cavity IS Ākāśa", "Direct Inherence (no conjunction needed!)", "Sound (Quality of Ākāśa)"],
            answer: "samavaya",
            explanation: "Samavāya (Inherence)! Because the auditory organ IS the ether (Ākāśa) enclosed in the ear-cavity and Sound is a quality of Ākāśa, contact is direct Inherence!"
          },
          {
            title: "Perceiving 'Soundness' (Śabdatva) in a Heard Sound",
            sanskrit: "शब्दत्वसाक्षात्कारे",
            sense: "Śrotra (Ear = Ākāśa)",
            object: "Śabdatva (Universal of Sound)",
            steps: ["Ear (Ākāśa)", "Inheres → Sound", "Inheres → Soundness"],
            answer: "samaveta-samavaya",
            explanation: "Samaveta-samavāya (Inherence in the Inherent)! Soundness inheres in Sound, which already directly inheres in the ear-ether."
          },
          {
            title: "Seeing 'There Is No Pot on the Floor'",
            sanskrit: "अभावप्रत्यक्षे — घटाऽभाववद्भूतलम्",
            sense: "Cakṣus (Visual Organ)",
            object: "Ghaṭābhāva (Absence of Pot on Ground)",
            steps: ["Eye", "Conjoined → Floor (Viśeṣya)", "Qualified by → Pot-Absence (Viśeṣaṇa)"],
            answer: "visesana-visesya-bhava",
            explanation: "Viśeṣaṇa-viśeṣya-bhāva (Qualifier–Qualificand relation)! Absence is directly perceived as a qualifier of the floor conjoined with the eye — proving Abhāva is perceived, not merely inferred!"
          }
        ]
      }
    ]
  },

  // =========================================================================
  // REALM 5: ANUMANA, FALLACIES & SABDA (Sutras 40-52)
  // =========================================================================
  {
    id: "realm5",
    number: "V",
    title: "Anumāna, Fallacies & Śabda",
    devanagari: "अनुमानं हेत्वाभासाः शब्दश्च",
    subtitle: "Syllogism, Hetvābhāsa Court, Upamāna & Language",
    sutraRange: "Sūtras 40–52",
    accent: "#6B3D7A",
    badge: "Logic & Debate",
    description: "Construct five-membered Nyāya proofs, preside as a Naiyāyika judge over fallacious arguments, and test the linguistic pillars of valid speech.",
    stages: [
      {
        id: "r5_s1",
        title: "Pañcāvayava Syllogism Forge",
        engine: "syllogism_builder",
        badge: "Syllogism Lab",
        sutraIds: [40, 41, 42, 43, 44, 45],
        intro: "Assemble Annambhaṭṭa's 5-membered Parārthānumāna proof in exact order, then identify the logical roles and Liṅga types!",
        syllogismPuzzle: {
          title: "Assemble the Classic Mountain–Fire Proof (Sūtra 42)",
          description: "Click the five limbs (Pañcāvayava) in their exact classical sequence from Proposition to Conclusion.",
          limbs: [
            { id: "pratijna", name: "1. Pratijñā (Proposition)", dev: "प्रतिज्ञा", statement: "Parvato vahnimān — 'The mountain has fire.'", role: "States the thesis to be proved" },
            { id: "hetu", name: "2. Hetu (Reason)", dev: "हेतुः", statement: "Dhūmavattvāt — 'Because it has smoke.'", role: "Provides the logical mark (liṅga)" },
            { id: "udaharana", name: "3. Udāharaṇa (Universal + Example)", dev: "उदाहरणम्", statement: "Yo yo dhūmavān sa vahnimān, yathā mahānasaḥ — 'Whatever has smoke has fire, like a kitchen.'", role: "States Vyāpti grounded in reality" },
            { id: "upanaya", name: "4. Upanaya (Application)", dev: "उपनयः", statement: "Tathā cāyam — 'And this mountain is so (has smoke pervaded by fire).'", role: "Induces Liṅgaparāmarśa in the listener" },
            { id: "nigamana", name: "5. Nigamana (Conclusion)", dev: "निगमनम्", statement: "Tasmāt tathā — 'Therefore, it is so (has fire).'", role: "Reaffirms the proven thesis (siddhānta)" }
          ]
        },
        followups: [
          {
            prompt: "In the mountain–fire inference, match Pakṣa, Sapakṣa, and Vipakṣa correctly (Sūtra 45):",
            sanskrit: "सन्दिग्धसाध्यवान्पक्षः ... निश्चितसाध्यवान्सपक्षः ... निश्चितसाध्याऽभाववान्विपक्षः",
            options: [
              "Pakṣa = Mountain (fire doubted) · Sapakṣa = Kitchen (fire certain) · Vipakṣa = Great Lake (fire certainly absent)",
              "Pakṣa = Kitchen · Sapakṣa = Mountain · Vipakṣa = Smoke",
              "Pakṣa = Fire · Sapakṣa = Smoke · Vipakṣa = Mountain",
              "Pakṣa = Lake · Sapakṣa = Mountain · Vipakṣa = Kitchen"
            ],
            correct: 0,
            explanation: "Inquiry arises strictly from doubt: Pakṣa has doubted sādhya (mountain), Sapakṣa has ascertained sādhya (kitchen), Vipakṣa has ascertained absence of sādhya (lake)."
          },
          {
            prompt: "What is the TRUE instrumental cause (Karaṇa) of both Svārtha and Parārtha inference (Sūtra 43)?",
            sanskrit: "तस्माल्लिङ्गपरामर्शोऽनुमानम् ॥४३॥",
            options: [
              "Liṅgaparāmarśa — subsumptive reflection linking Vyāpti to Pakṣadharmatā ('this mountain has fire-pervaded smoke')",
              "Mere repetition of five sentences aloud",
              "Direct visual perception of fire on the mountain",
              "Memory of a kitchen without seeing smoke"
            ],
            correct: 0,
            explanation: "Verbal sentences in Parārtha only trigger the listener's own mental act of Liṅgaparāmarśa, which is the immediate Karaṇa of Anumiti!"
          },
          {
            prompt: "'A pot is nameable (abhidheya), because it is knowable (prameya), like a cloth.' Which of the 3 Liṅgas is this (Sūtra 44)?",
            sanskrit: "घटोऽभिधेयः प्रमेयत्वात्पटवत्",
            options: [
              "Kevalānvayi (Purely Positive) — everything is knowable & nameable, so NO negative instance (vipakṣa) exists",
              "Kevalavyatireki (Purely Negative) — no positive example exists",
              "Anvayavyatireki (Positive-Negative) — has both kitchen and lake examples",
              "Viruddha (Contradictory fallacy)"
            ],
            correct: 0,
            explanation: "Because EVERY real entity is both knowable and nameable, there is no dissimilar instance lacking nameability; hence concomitance is purely positive (Kevalānvayi)."
          },
          {
            prompt: "'Earth differs from all other things, because it possesses smell; whatever does not differ from others lacks smell, like water.' Which Liṅga is this?",
            sanskrit: "पृथिवीतरेभ्यो भिद्यते गन्धवत्त्वात्",
            options: [
              "Kevalavyatireki (Purely Negative) — all of Earth is the Pakṣa, so no positive example outside Earth exists!",
              "Kevalānvayi (Purely Positive)",
              "Anvayavyatireki (Positive-Negative)",
              "Bādhita (Sublated fallacy)"
            ],
            correct: 0,
            explanation: "Kevalavyatireki establishes a unique Lakṣaṇa of an entire class: since all Earth is the Pakṣa, there is no outside Sapakṣa — only negative co-absence (water, fire, etc. lack smell)."
          }
        ]
      },
      {
        id: "r5_s2",
        title: "Hetvābhāsa Court (Fallacy Detective)",
        engine: "fallacy_court",
        badge: "Fallacy Court",
        sutraIds: [46],
        intro: "Preside as the Naiyāyika Judge! Inspect each flawed argument from Sūtra 46 and deliver the exact Hetvābhāsa verdict.",
        cases: [
          {
            argument: "“The mountain has fire, because it is knowable (prameyatvāt).”",
            sanskrit: "पर्वतो वह्निमान्प्रमेयत्वात्",
            paksha: "Mountain",
            sadhya: "Fire",
            hetu: "Knowability (Prameyatva)",
            verdict: "savyabhicara_sadharana",
            options: [
              { id: "savyabhicara_sadharana", label: "Savyabhicāra — Sādhāraṇa (Too Broad)" },
              { id: "savyabhicara_asadharana", label: "Savyabhicāra — Asādhāraṇa (Too Narrow)" },
              { id: "viruddha", label: "Viruddha (Contradictory)" },
              { id: "badhita", label: "Bādhita (Sublated)" }
            ],
            explanation: "Sādhāraṇa Anaikāntika! 'Knowability' strays into the Vipakṣa — a great lake is ALSO knowable yet has no fire!"
          },
          {
            argument: "“Sound is eternal, because it has soundness (śabdatvāt).”",
            sanskrit: "शब्दो नित्यः शब्दत्वात्",
            paksha: "Sound",
            sadhya: "Eternality",
            hetu: "Soundness (Śabdatva)",
            verdict: "savyabhicara_asadharana",
            options: [
              { id: "savyabhicara_asadharana", label: "Savyabhicāra — Asādhāraṇa (Too Narrow)" },
              { id: "savyabhicara_sadharana", label: "Savyabhicāra — Sādhāraṇa (Too Broad)" },
              { id: "asiddha_asraya", label: "Asiddha — Āśrayāsiddha (Unreal Subject)" },
              { id: "satpratipaksa", label: "Satpratipakṣa (Counterbalanced)" }
            ],
            explanation: "Asādhāraṇa Anaikāntika! 'Soundness' resides ONLY in the Pakṣa (sound) and is excluded from all other eternal AND non-eternal things, preventing any Vyāpti."
          },
          {
            argument: "“Everything is non-eternal, because it is knowable (prameyatvāt).”",
            sanskrit: "सर्वमनित्यं प्रमेयत्वात्",
            paksha: "Everything (Sarva)",
            sadhya: "Non-eternality",
            hetu: "Knowability",
            verdict: "savyabhicara_anupasamhari",
            options: [
              { id: "savyabhicara_anupasamhari", label: "Savyabhicāra — Anupasaṃhārī (No Examples)" },
              { id: "viruddha", label: "Viruddha (Contradictory)" },
              { id: "asiddha_svarupa", label: "Asiddha — Svarūpāsiddha" },
              { id: "badhita", label: "Bādhita (Sublated)" }
            ],
            explanation: "Anupasaṃhārī! Because 'everything' is inside the Pakṣa, there is nothing left outside to serve as either a positive or negative corroborating example."
          },
          {
            argument: "“Sound is eternal, because it is produced (kṛtakatvāt).”",
            sanskrit: "शब्दो नित्यः कृतकत्वात्",
            paksha: "Sound",
            sadhya: "Eternality",
            hetu: "Being produced (Kṛtakatva)",
            verdict: "viruddha",
            options: [
              { id: "viruddha", label: "Viruddha (Contradictory)" },
              { id: "satpratipaksa", label: "Satpratipakṣa (Counterbalanced)" },
              { id: "asiddha_vyapyatva", label: "Asiddha — Vyāpyatvāsiddha (Upādhi)" },
              { id: "savyabhicara_sadharana", label: "Savyabhicāra — Sādhāraṇa" }
            ],
            explanation: "Viruddha! Whatever is produced (kṛtaka) is invariably NON-eternal — so the hetu proves the exact OPPOSITE of the intended thesis!"
          },
          {
            argument: "“Sound is eternal, because it is audible (like soundness)” — met by: “Sound is non-eternal, because it is a product (like a pot).”",
            sanskrit: "शब्दो नित्यः श्रावणत्वात् vs शब्दोऽनित्यः कार्यत्वात्",
            paksha: "Sound",
            sadhya: "Eternality vs. Non-eternality",
            hetu: "Audibility vs. Product-hood",
            verdict: "satpratipaksa",
            options: [
              { id: "satpratipaksa", label: "Satpratipakṣa (Counterbalanced)" },
              { id: "viruddha", label: "Viruddha (Contradictory)" },
              { id: "badhita", label: "Bādhita (Sublated)" },
              { id: "asiddha_svarupa", label: "Asiddha — Svarūpāsiddha" }
            ],
            explanation: "Satpratipakṣa! An equally plausible counter-probans establishes the absence of the sādhya, creating a logical deadlock."
          },
          {
            argument: "“The sky-lotus (gaganāravinda) is fragrant, because it is a lotus, like a pond-lotus.”",
            sanskrit: "गगनारविन्दं सुरभि अरविन्दत्वात्सरोजाऽरविन्दवत्",
            paksha: "Sky-lotus (fictitious!)",
            sadhya: "Fragrance",
            hetu: "Lotus-hood",
            verdict: "asiddha_asraya",
            options: [
              { id: "asiddha_asraya", label: "Asiddha — Āśrayāsiddha (Unreal Substratum)" },
              { id: "asiddha_svarupa", label: "Asiddha — Svarūpāsiddha (Hetu Absent)" },
              { id: "asiddha_vyapyatva", label: "Asiddha — Vyāpyatvāsiddha (Upādhi)" },
              { id: "badhita", label: "Bādhita (Sublated)" }
            ],
            explanation: "Āśrayāsiddha! The very subject (āśraya) — a lotus growing in the empty sky — does not exist at all!"
          },
          {
            argument: "“Sound is a quality, because it is visible (cākṣuṣatvāt).”",
            sanskrit: "शब्दो गुणश्चाक्षुषत्वात्",
            paksha: "Sound",
            sadhya: "Quality-hood",
            hetu: "Visibility (Cākṣuṣatva)",
            verdict: "asiddha_svarupa",
            options: [
              { id: "asiddha_svarupa", label: "Asiddha — Svarūpāsiddha (Hetu Absent in Pakṣa)" },
              { id: "asiddha_asraya", label: "Asiddha — Āśrayāsiddha (Unreal Subject)" },
              { id: "viruddha", label: "Viruddha (Contradictory)" },
              { id: "badhita", label: "Bādhita (Sublated)" }
            ],
            explanation: "Svarūpāsiddha! Sound genuinely exists (so not āśrayāsiddha), and is indeed a quality — but the hetu 'visibility' does NOT exist in sound, which is audible!"
          },
          {
            argument: "“The mountain has smoke, because it has fire.” (Hint: What about a red-hot iron ball — ayogolaka?)",
            sanskrit: "पर्वतो धूमवान्वह्निमत्वात् (उपाधिः — आर्द्रैन्धनसंयोगः)",
            paksha: "Mountain",
            sadhya: "Smoke",
            hetu: "Fire (conditioned by wet fuel!)",
            verdict: "asiddha_vyapyatva",
            options: [
              { id: "asiddha_vyapyatva", label: "Asiddha — Vyāpyatvāsiddha (Conditioned by Upādhi: Wet Fuel)" },
              { id: "asiddha_asraya", label: "Asiddha — Āśrayāsiddha" },
              { id: "badhita", label: "Bādhita (Sublated)" },
              { id: "satpratipaksa", label: "Satpratipakṣa" }
            ],
            explanation: "Vyāpyatvāsiddha (Sopādhika)! Contact with wet fuel (ārdrendhanasaṃyoga) is the Upādhi: it pervades the sādhya (wherever smoke is, wet fuel is), but FAILS to pervade the hetu (a red-hot iron ball has fire without wet fuel or smoke)!"
          },
          {
            argument: "“Fire is cold (anuṣṇa), because it is a substance, like water.”",
            sanskrit: "वह्निरनुष्णो द्रव्यत्वाज्जलवत्",
            paksha: "Fire",
            sadhya: "Coldness (Anuṣṇatva)",
            hetu: "Substanceness",
            verdict: "badhita",
            options: [
              { id: "badhita", label: "Bādhita (Sublated by a Stronger Pramāṇa)" },
              { id: "asiddha_asraya", label: "Asiddha — Āśrayāsiddha" },
              { id: "savyabhicara_asadharana", label: "Savyabhicāra — Asādhāraṇa" },
              { id: "satpratipaksa", label: "Satpratipakṣa" }
            ],
            explanation: "Bādhita! Tactile direct perception (Pratyakṣa — the primary pramāṇa) immediately proves Fire is HOT, directly sublating the thesis!"
          }
        ]
      },
      {
        id: "r5_s3",
        title: "Upamāna & Śabda Validator",
        engine: "concept_duel",
        badge: "Language & Analogy",
        sutraIds: [47, 48, 49, 50, 51, 52],
        intro: "Test your mastery of Upamāna (comparison) and the three linguistic conditions of valid sentences (Śābdabodha).",
        questions: [
          {
            prompt: "A traveler hears from a forester 'a gavaya (wild ox) is like a cow', walks into the woods, sees a cow-like creature, and realizes 'THIS animal is denoted by the word gavaya!' What exactly is Upamiti (Sūtra 47)?",
            sanskrit: "संज्ञासंज्ञिसम्बन्धज्ञानमुपमितिः ॥४७॥",
            options: [
              "Cognition of the denotative relation between a name (saṃjñā) and the object denoted by it (saṃjñī)",
              "Direct visual perception of a cow's horns",
              "Inferring fire from smoke on a mountain",
              "Memorizing a Sanskrit dictionary"
            ],
            correct: 0,
            explanation: "Upamiti grasps the name–referent relation (saṃjñā-saṃjñi-sambandha)! Its Karaṇa is cognition of similarity (sādṛśya-jñāna), and recalling the forester's statement is the intermediate operation (avāntara-vyāpāra)."
          },
          {
            prompt: "Why is the utterance “Cow, horse, man, elephant” (gaur aśvaḥ puruṣo hastī) invalid as a sentence (Sūtra 50)?",
            sanskrit: "गौरश्वः पुरुषो हस्तीति न प्रमाणम्",
            options: [
              "Lack of Ākāṅkṣā (Syntactic Expectancy) — isolated nouns have no grammatical interdependence",
              "Lack of Yogyatā (Semantic Compatibility)",
              "Lack of Sannidhi (Contiguity)",
              "Because it is a Vedic sentence"
            ],
            correct: 0,
            explanation: "Without a verb or grammatical link connecting them, the words fail Ākāṅkṣā (syntactic expectancy)."
          },
          {
            prompt: "Why is “One should sprinkle the crops with fire” (agninā siñcet) invalid according to Sūtra 50?",
            sanskrit: "अग्निना सिञ्चेदिति न प्रमाणम्",
            options: [
              "Lack of Yogyatā (Semantic Compatibility) — fire contradicts the act of sprinkling/moistening",
              "Lack of Ākāṅkṣā (Syntactic Expectancy)",
              "Lack of Sannidhi (Contiguity)",
              "Lack of Śakti (Denotative potency)"
            ],
            correct: 0,
            explanation: "The grammar is fine and the words are spoken together, but fire is logically incompatible with sprinkling — failing Yogyatā (arthābādha)."
          },
          {
            prompt: "Someone says “Bring…” at 9:00 AM, and “…the cow” three hours later (one prahara). Which sentence condition fails?",
            sanskrit: "प्रहरे प्रहरेऽसहोच्चारितानि गामानयेत्यादिपदानि",
            options: [
              "Lack of Sannidhi (Contiguity) — words must be uttered without undue delay to synthesize in one cognitive span",
              "Lack of Yogyatā (Semantic Compatibility)",
              "Lack of Ākāṅkṣā (Syntactic Expectancy)",
              "Lack of an Āpta speaker"
            ],
            correct: 0,
            explanation: "Sannidhi (padānām avilambenoccāraṇam) requires temporal/spatial proximity so the listener can unite the words into a single śābdabodha."
          },
          {
            prompt: "In Nyāya philosophy of language (Sūtras 48 & 51), why are Vedic sentences valid and where does primary word-meaning potency (Śakti) come from?",
            sanskrit: "आप्तवाक्यं शब्दः ... ईश्वरसंकेतः शक्तिः",
            options: [
              "Śakti is divine convention (Īśvara-saṃketa), and Vedic sentences are universally valid because they are spoken by omniscient Īśvara (the supreme Āpta)",
              "Words and meanings are eternal without any speaker (apauruṣeya)",
              "Word meanings are purely physical qualities of earth",
              "Only secular sentences are valid in Nyāya"
            ],
            correct: 0,
            explanation: "Unlike Mīmāṃsā's eternalism, Nyāya grounds Śakti in Īśvara-saṃketa and Vedic authority in Īśvara's omniscience and freedom from cognitive defects."
          }
        ]
      }
    ]
  },

  // =========================================================================
  // REALM 6: KARMA, SAMAVAYA & ABHAVA + GRAND MASTERY (Sutras 65-70)
  // =========================================================================
  {
    id: "realm6",
    number: "VI",
    title: "Karma, Samavāya & Abhāva",
    devanagari: "कर्म-सामान्य-विशेष-समवायाऽभावाः",
    subtitle: "The Four Absences, Ayutasiddha & Grand Shāstrārtha",
    sutraRange: "Sūtras 65–70 & Colophon",
    accent: "#9A4E24",
    badge: "Mastery",
    description: "Distinguish the four temporal/logical Abhāvas, identify Ayutasiddha pairs, and step into the Grand Tarkasaṃgraha Mastery Gauntlet.",
    stages: [
      {
        id: "r6_s1",
        title: "Four Abhāvas & Relation Sorter",
        engine: "sorter",
        badge: "Abhāva Sorter",
        sutraIds: [8, 68, 69],
        intro: "Sort each negation scenario into the exact Abhāva (Sūtra 69) — or distinguish Samavāya from Saṃyoga (Sūtra 68)!",
        buckets: [
          { id: "pragabhava", label: "Prāgabhāva", devanagari: "प्रागभावः", hint: "Beginningless, HAS an end (before creation)" },
          { id: "pradhvamsa", label: "Pradhvaṃsa", devanagari: "प्रध्वंसाभावः", hint: "Has a beginning, ENDLESS (after destruction)" },
          { id: "atyanta", label: "Atyantābhāva", devanagari: "अत्यन्ताभावः", hint: "Across all 3 times (relation absent)" },
          { id: "anyonya", label: "Anyonyābhāva", devanagari: "अन्योन्याभावः", hint: "Mutual identity denial ('A is not B')" }
        ],
        items: [
          {
            id: "a1",
            prompt: "The absence of a clay pot in the clay BEFORE the potter crafts it",
            sanskrit: "अनादिः सान्तः — उत्पत्तेः पूर्वम्",
            answer: "pragabhava",
            explanation: "Prāgabhāva (Antecedent non-existence): existed from beginningless time and ENDS the moment the pot is created (proving Asatkāryavāda!).",
            classNote: "પ્રાગભાવ — ઉત્પત્તિની પૂર્વેનો અભાવ (અનાદિ અને સાન્ત)."
          },
          {
            id: "a2",
            prompt: "The absence of a clay pot AFTER it has been smashed into shards",
            sanskrit: "सादिरनन्तः — उत्पत्त्यनन्तरं नाशः",
            answer: "pradhvamsa",
            explanation: "Pradhvaṃsābhāva (Posterior non-existence): begins at the moment of destruction and is ENDLESS — that exact numerical pot never returns!",
            classNote: "પ્રધ્વંસાભાવ — નાશ પછીનો અભાવ (સાદિ અને અનંત)."
          },
          {
            id: "a3",
            prompt: "'There is no pot on this floor' — or the absence of color in Air across all three times",
            sanskrit: "भूतले घटो नास्ति (त्रैकालिकसंसर्गाऽवच्छिन्नः)",
            answer: "atyanta",
            explanation: "Atyantābhāva (Absolute non-existence): denies a relational connection (saṃsarga) across past, present, and future.",
            classNote: "અત્યંતાભાવ — ત્રૈકાલિકમાં (અહીં છે પણ ત્યાં નથી; વાયુમાં રૂપનો અત્યંતાભાવ)."
          },
          {
            id: "a4",
            prompt: "'A pot is not a cloth' (or 'A book is not a pot')",
            sanskrit: "घटः पटो न (तादात्म्यसम्बन्धाऽवच्छिन्नः)",
            answer: "anyonya",
            explanation: "Anyonyābhāva (Mutual non-existence): denies identity (tādātmya) between two distinct entities.",
            classNote: "અન્યોન્યાભાવ (ભેદ/ભિન્નતા) — પુસ્તક ઘટ નથી; ('હું કેશવજીવન સ્વામી નથી')."
          },
          {
            id: "a5",
            prompt: "The non-existence of tomorrow's essay before you begin writing it",
            sanskrit: "कार्यस्य प्रागभावः",
            answer: "pragabhava",
            explanation: "Every newly created effect is the counter-positive (pratiyogī) of its Prāgabhāva — which terminates upon creation."
          },
          {
            id: "a6",
            prompt: "The absence of fragrance in pure water or ether",
            sanskrit: "जले गन्धाऽभावः",
            answer: "atyanta",
            explanation: "Smell never inheres in pure water in past, present, or future — Atyantābhāva!"
          },
          {
            id: "a7",
            prompt: "The absence of a burned wooden log after fire reduces it to ash",
            sanskrit: "नाशजन्यः प्रध्वंसः",
            answer: "pradhvamsa",
            explanation: "Destruction generates Pradhvaṃsābhāva: it has a definite beginning (sādi) and lasts forever (ananta)."
          },
          {
            id: "a8",
            prompt: "'Earth is not Water' (protecting the distinct essence of each substance)",
            sanskrit: "पृथिवी जलं न",
            answer: "anyonya",
            explanation: "Denying identity (tādātmya) between Earth and Water is Anyonyābhāva!"
          }
        ]
      },
      {
        id: "r6_s2",
        title: "Karma, Sāmānya & Ayutasiddha Lab",
        engine: "concept_duel",
        badge: "Final Categories",
        sutraIds: [65, 66, 67, 68, 69, 70],
        intro: "Master the remaining categories (Sūtras 65–70): the 5 motions, Sattā, Ayutasiddha pairs, and Nyāya's closure of the 7 Padārthas.",
        questions: [
          {
            prompt: "According to Sūtra 65, why does Nyāya say the Soul (Ātman) does NOT physically move during transmigration?",
            sanskrit: "पृथिव्यादिचतुष्टयमनोमात्रवृत्ति कर्म ॥६५॥",
            options: [
              "Karma (motion) resides ONLY in the 4 elements and atomic Mind; an all-pervading (vibhu) Soul cannot change spatial location",
              "Because the Soul is made of Ākāśa",
              "Because Karma is an illusion",
              "Because only Water and Air have motion"
            ],
            correct: 0,
            explanation: "Motion requires changing spatial conjunctions — possible only for finite corporeal substances (4 elements + Mind). Only the atomic Manas and subtle body migrate!"
          },
          {
            prompt: "Which of the five Karmas is defined as 'the cause of conjunction close to the body' (śarīrasannikṛṣṭasaṃyogahetuḥ)?",
            sanskrit: "शरीरसंनिकृष्टसंयोगहेतुराकुञ्चनम् ॥६५॥",
            options: [
              "Ākuñcana (Contraction)",
              "Prasāraṇa (Expansion)",
              "Utkṣepaṇa (Throwing upward)",
              "Apakṣepaṇa (Throwing downward)"
            ],
            correct: 0,
            explanation: "Ākuñcana pulls limbs/parts closer to the body; Prasāraṇa extends them away; Utkṣepaṇa upward; Apakṣepaṇa downward; everything else (walking, spinning, bending) is Gamana!"
          },
          {
            prompt: "In which categories does Sāmānya (Universal) reside, and what is the highest universal (Para-sāmānya) in Sūtra 66?",
            sanskrit: "सामान्यं द्रव्यगुणकर्मवृत्ति। परं सत्ता ॥६६॥",
            options: [
              "Resides in Dravya, Guṇa, and Karma only; the highest universal is Sattā (Existence/Being)",
              "Resides in all 7 Padārthas including Abhāva; highest is Gotva",
              "Resides only in Eternal Substances; highest is Viśeṣa",
              "Resides only in Earth; highest is Pṛthivītva"
            ],
            correct: 0,
            explanation: "Sāmānya resides strictly in Dravya, Guṇa, and Karma (never in another Sāmānya, Viśeṣa, Samavāya, or Abhāva — preventing infinite regress). Sattā is the highest universal."
          },
          {
            prompt: "Which pair is NOT an Ayutasiddha (inseparable) pair bound by Samavāya (Sūtra 68)?",
            sanskrit: "अयुतसिद्धवृत्तिः समवायः ॥६८॥",
            options: [
              "A monkey sitting on a tree branch (or a book resting on a table)",
              "Threads (parts) and Cloth (whole)",
              "Color (quality) and Rose (substance)",
              "Individual cow (vyakti) and Cowness (jāti)"
            ],
            correct: 0,
            explanation: "A monkey and a tree can exist independently of each other — their temporary contact is Saṃyoga (Conjunction), NOT Samavāya! The 5 Ayutasiddha pairs are: part–whole, substance–quality, substance–action, individual–universal, and eternal substance–viśeṣa."
          },
          {
            prompt: "Compare the temporal boundaries of Prāgabhāva and Pradhvaṃsābhāva (Sūtra 69):",
            sanskrit: "अनादिः सान्तः प्रागभावः। सादिरनन्तः प्रध्वंसः ॥६९॥",
            options: [
              "Prāgabhāva is Beginningless + Has an End (Anādi, Sānta); Pradhvaṃsa Has a Beginning + Endless (Sādi, Ananta)",
              "Both are beginningless and endless",
              "Prāgabhāva has a beginning and is endless; Pradhvaṃsa is beginningless with an end",
              "Both begin and end at the same instant"
            ],
            correct: 0,
            explanation: "A beautiful mirror symmetry! Before creation: Anādi + Sānta (Prāgabhāva). After destruction: Sādi + Ananta (Pradhvaṃsa)."
          },
          {
            prompt: "In the Colophon (Upasaṃhāra), Annambhaṭṭa states he composed Tarkasaṃgraha to harmonize the doctrines of which two sages/schools?",
            sanskrit: "कणादन्यायमतयोर्बालव्युत्पत्तिसिद्धये",
            options: [
              "Kaṇāda (Vaiśeṣika ontology) and Gautama (Nyāya epistemology & logic)",
              "Kapila (Sāṃkhya) and Cārvāka",
              "Jaimini (Mīmāṃsā) and Buddha",
              "Patañjali (Yoga) and Śaṅkara"
            ],
            correct: 0,
            explanation: "Tarkasaṃgraha is the classic syncretic (samānatantra) primer uniting Kaṇāda's 7 Vaiśeṣika Padārthas with Gautama's Nyāya Pramāṇas and logic!"
          }
        ]
      },
      {
        id: "r6_s3",
        title: "Grand Tarkasaṃgraha Shāstrārtha",
        engine: "concept_duel",
        badge: "Grand Gauntlet",
        sutraIds: [1, 11, 18, 19, 31, 37, 39, 44, 46, 63, 68, 69],
        intro: "Step into the Pandit's Sabhā! A cross-text mastery gauntlet weaving together all 6 Realms of Annambhaṭṭa's Tarkasaṃgraha.",
        questions: [
          {
            prompt: "Why does Nyāya classify Gold (Suvarṇa) under Tejas (Fire/Light) rather than Earth (Sūtra 11)?",
            sanskrit: "आकरजं सुवर्णादि ॥११॥",
            options: [
              "It is mineral Tejas (ākaraja) — retaining luster and undergoing induced fluidity without losing weight even under extreme heat",
              "Because gold smells fragrant when heated",
              "Because gold possesses natural fluidity like water",
              "Because gold is all-pervading (vibhu)"
            ],
            correct: 0,
            explanation: "Gold is the paradigm of Ākaraja Tejas (mine-born Tejas), and in Sūtra 31 exhibits heat-induced fluidity (naimittika dravatva)!"
          },
          {
            prompt: "You omit the word 'guṇa' from the definition of Touch (Sparśa) — leaving 'tvagindriyamātragrāhyaḥ sparśaḥ'. What exact defect occurs?",
            sanskrit: "त्वगिन्द्रियमात्रग्राह्यो गुणः स्पर्शः ॥२२॥",
            options: [
              "Ativyāpti into Sparśābhāva (Absence of Touch) and Sparśatva, since an organ that grasps a quality also grasps its absence",
              "Avyāpti excluding cool water",
              "Asaṃbhava in all elements",
              "Bādhita fallacy"
            ],
            correct: 0,
            explanation: "Remember the golden class-note rule: 'yo guṇo yena indriyeṇa gṛhyate, tasyābhāvaḥ api tena indriyeṇa gṛhyate'!",
            classNote: "જે ઇન્દ્રિયથી ગુણનું ગ્રહણ, એ જ ઇન્દ્રિયથી તેનો અભાવ પણ ગ્રહાય — એટલે 'ગુણ' પદ અનિવાર્ય છે."
          },
          {
            prompt: "In perceiving the universal 'Soundness' (Śabdatva) while listening to a mantra, which of the 6 Sannikarṣas operates?",
            sanskrit: "शब्दत्वसाक्षात्कारे संनिकर्षः",
            options: [
              "Samaveta-samavāya (Inherence in the Inherent)",
              "Saṃyukta-samaveta-samavāya (Inherence in what inheres in the conjoined)",
              "Samavāya (Inherence)",
              "Viśeṣaṇa-viśeṣya-bhāva"
            ],
            correct: 0,
            explanation: "Because the ear-cavity IS Ākāśa, Sound directly inheres in the ear (Samavāya), and Soundness inheres in Sound (Samaveta-samavāya) — no Saṃyoga step!"
          },
          {
            prompt: "Someone argues: “The mountain has smoke, because it has fire.” You counter with a red-hot iron ball (ayogolaka). What is the Upādhi and what is the exact Hetvābhāsa?",
            sanskrit: "साध्यव्यापकत्वे सति साधनाव्यापकत्वमुपाधिः",
            options: [
              "Upādhi = Contact with wet fuel (ārdrendhanasaṃyoga); Fallacy = Vyāpyatvāsiddha",
              "Upādhi = Mountain; Fallacy = Āśrayāsiddha",
              "Upādhi = Heat; Fallacy = Bādhita",
              "Upādhi = Knowability; Fallacy = Sādhāraṇa Savyabhicāra"
            ],
            correct: 0,
            explanation: "An Upādhi pervades the Sādhya (smoke → wet fuel) while failing to pervade the Hetu (fire in a red-hot iron ball lacks wet fuel), rendering 'fire' Vyāpyatvāsiddha!"
          },
          {
            prompt: "Which set of 5 Qualities resides across ALL NINE Dravyas (Sarvadravyavṛtti)?",
            sanskrit: "नवद्रव्यवृत्तयः पञ्च गुणाः",
            options: [
              "Saṃkhyā (Number), Parimāṇa (Dimension), Pṛthaktva (Separateness), Saṃyoga (Conjunction), Vibhāga (Disjunction)",
              "Rūpa, Rasa, Gandha, Sparśa, Śabda",
              "Buddhi, Sukha, Duḥkha, Icchā, Dveṣa",
              "Gurutva, Dravatva, Sneha, Paratva, Aparatva"
            ],
            correct: 0,
            explanation: "Sūtras 24–28 establish these five general qualities as residing in all 9 substances — physical and non-physical alike!"
          },
          {
            prompt: "What is the Asamavāyī-kāraṇa (Non-inherent cause) of the COLOR of a woven cloth (Paṭa-rūpa)?",
            sanskrit: "तन्तुरूपं पटरूपस्य ॥३७॥",
            options: [
              "The color of the threads (Tantu-rūpa)",
              "The conjunction of the threads (Tantu-saṃyoga)",
              "The cloth itself (Paṭa)",
              "The weaver and loom"
            ],
            correct: 0,
            explanation: "Cloth is the Samavāyī-kāraṇa of cloth-color, and the color of the threads (inhering in the threads, which are the Samavāyī-kāraṇa of the cloth) is the Asamavāyī-kāraṇa!"
          },
          {
            prompt: "Which two of the following statements are BOTH true in Tarkasaṃgraha?",
            sanskrit: "तर्कसंग्रहसिद्धान्तः",
            options: [
              "Manas is atomic & infinite, while Ātman is all-pervading & infinite (Jīvātman) + one (Paramātman)",
              "Ākāśa is made of eternal atoms, while Earth is all-pervading",
              "Memory (Smṛti) is the 5th Pramāṇa, and Tarka is valid Pramā",
              "Prāgabhāva is endless, while Pradhvaṃsa is beginningless"
            ],
            correct: 0,
            explanation: "Spot on! Manas is atomic (aṇu) and fixed one-per-soul (infinite); Ātman is vibhu (all-pervading), eternal, infinite as Jīvātmans plus one omniscient Paramātman!"
          },
          {
            prompt: "A child sees a striped animal in the zoo and remembers their parent saying 'A zebra is like a horse with stripes', then concludes 'This is denoted by the word zebra!' Which Pramāṇa produced this knowledge?",
            sanskrit: "उपमितिकरणमुपमानम् ॥४७॥",
            options: [
              "Upamāna (Comparison / Identification)",
              "Anumāna (Kevalavyatireki Inference)",
              "Pratyakṣa (Nirvikalpaka Perception)",
              "Tarka (Counterfactual Reductio)"
            ],
            correct: 0,
            explanation: "Grasping the denotative link between a new word ('zebra' / 'gavaya') and a newly seen creature via similarity is the exact domain of Upamāna!"
          }
        ]
      }
    ]
  }
];
