// 6 Progressive Quest Realms & 18 Interactive Stages across Tarkasamgraha
// Engines: sorter, concept_duel, tile_builder, blueprint, laksana_lab, vrtti_matrix, causal_triad, sannikarsa_tracer, syllogism_builder, fallacy_court, gauntlet

window.NYAYA_REALMS = [
  // =========================================================================
  // REALM 1: SAPTA PADARTHA (Sutras 1-8)
  // =========================================================================
  {
    id: "realm1",
    number: "I",
    title: "सप्तपदार्थाः",
    devanagari: "सप्तपदार्थाः",
    subtitle: "The Seven Categories & Foundations of शास्त्रम्",
    sutraRange: "मङ्गलाचरणम् & सूत्राणि 1–8",
    accent: "#A62C2B",
    badge: "Foundations",
    description: "Classify all knowable reality into अन्नम्भट्ट's seven ontological categories and master the classical three-step शास्त्रम् method.",
    stages: [
      {
        id: "r1_s1",
        title: "The Sevenfold Universe",
        engine: "sorter",
        badge: "Taxonomy Sorter",
        sutraIds: [1, 2, 3, 4, 5, 6, 7, 8],
        intro: "Sort each real-world phenomenon or न्याय concept into the exact पदार्थः (category) it belongs to.",
        buckets: [
          { id: "dravya", label: "Substance", devanagari: "द्रव्यम्", hint: "Substance (9)" },
          { id: "guna", label: "Quality", devanagari: "गुणः", hint: "Quality (24)" },
          { id: "karma", label: "Action", devanagari: "कर्म", hint: "Action (5)" },
          { id: "samanya", label: "Universal", devanagari: "सामान्यम्", hint: "Universal (2)" },
          { id: "visesa", label: "Particularity", devanagari: "विशेषः", hint: "Particularity (∞)" },
          { id: "samavaya", label: "Inherence", devanagari: "समवायः", hint: "Inherence (1)" },
          { id: "abhava", label: "Non-Existence", devanagari: "अभावः", hint: "Non-Existence (4)" }
        ],
        items: [
          {
            id: "i1",
            prompt: "A drinking glass / clay pot",
            sanskrit: "घटः / काचपात्रम्",
            answer: "dravya",
            explanation: "A tangible object that serves as the substratum of qualities (गुणाश्रयः) is a Substance (द्रव्यम्) — specifically composite Earth."
          },
          {
            id: "i2",
            prompt: "The color of a glass, or the number 'two' in two books",
            sanskrit: "रूपम् / संख्या",
            answer: "guna",
            explanation: "Both Color (रूपम्) and Number (संख्या) are among the 24 Qualities (गुणाः) inhering in substances."
          },
          {
            id: "i3",
            prompt: "Throwing a ball upward (उत्क्षेपणम्)",
            sanskrit: "उत्क्षेपणम्",
            answer: "karma",
            explanation: "उत्क्षेपणम् is one of the 5 Actions (कर्माणि) — dynamic motion causing conjunction with an upper region."
          },
          {
            id: "i4",
            prompt: "Humanity (मनुष्यत्वम्) shared across every human being",
            sanskrit: "मनुष्यत्वम् (जातिः)",
            answer: "samanya",
            explanation: "A single eternal class-essence residing in many individuals is Generality / Universal (सामान्यम् / जातिः)."
          },
          {
            id: "i5",
            prompt: "The ultimate differentiator distinguishing two identical earth atoms",
            sanskrit: "नित्यद्रव्यवृत्तिः व्यावर्तकः",
            answer: "visesa",
            explanation: "Eternal partless entities (like two परमाणू or two आत्मानौ) are distinguished solely by their infinite Particularities (विशेषः)."
          },
          {
            id: "i6",
            prompt: "The permanent bond uniting threads and cloth, or color and a rose",
            sanskrit: "अयुतसिद्धसम्बन्धः",
            answer: "samavaya",
            explanation: "Inherence (समवायः) is the single eternal relation connecting inseparable pairs (अयुतसिद्ध)."
          },
          {
            id: "i7",
            prompt: "There is no pot on the floor (or 'a book is not a pot')",
            sanskrit: "भूतले घटो नास्ति",
            answer: "abhava",
            explanation: "Absence and mutual distinctness are objectively real forms of Non-Existence (अभावः)."
          },
          {
            id: "i8",
            prompt: "Time (कालः), Space (दिक्), Soul (आत्मा), and Mind (मनः)",
            sanskrit: "काल-दिक्-आत्म-मनांसि",
            answer: "dravya",
            explanation: "न्याय pluralistic realism counts 4 non-physical realities alongside the 5 physical elements among the 9 द्रव्याणि."
          },
          {
            id: "i9",
            prompt: "Heaviness (गुरुत्वम्), Pleasure (सुखम्), and Merit (धर्मः)",
            sanskrit: "गुरुत्व-सुख-धर्माः",
            answer: "guna",
            explanation: "Physical properties like gravity and psychological/moral states of the Soul alike belong to the 24 गुणाः."
          },
          {
            id: "i10",
            prompt: "Contraction (आकुञ्चनम्) and Expansion (प्रसारणम्)",
            sanskrit: "आकुञ्चनप्रसारणे",
            answer: "karma",
            explanation: "Folding inward toward the body (आकुञ्चनम्) and stretching outward (प्रसारणम्) are two of the 5 कर्माणि."
          }
        ]
      },
      {
        id: "r1_s2",
        title: "शास्त्रम् Architecture & Counts",
        engine: "concept_duel",
        badge: "Concept Recall",
        sutraIds: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        intro: "Test your grasp of मङ्गलाचरणम्, the three-stage शास्त्रम् method, and the exact पदार्थः enumerations.",
        questions: [
          {
            prompt: "In अन्नम्भट्ट's invocation ('बालानां सुखबोधाय'), who exactly are the 'बालाः' (beginners)?",
            sanskrit: "बालानां सुखबोधाय क्रियते तर्कसंग्रहः",
            options: [
              "Students who have studied grammar and literature, but not yet न्यायशास्त्रम्",
              "Young infants who have not yet learned to speak",
              "Advanced scholars debating नव्यन्याय commentaries",
              "Only renunciants living in forest गुरुकुलानि"
            ],
            correct: 0,
            explanation: "As traditional commentary clarifies: 'अधीतव्याकरणकाव्यकोशः, अनधीतन्यायशास्त्रः इह बालः, न तु स्तनन्धयः' — educated students new to न्याय logic, not infants!"
          },
          {
            prompt: "What are the classical THREE stages by which a न्याय शास्त्रम् systematically presents any topic?",
            sanskrit: "शास्त्रप्रवृत्तिः त्रिविधा",
            options: [
              "उद्देशः (Enumeration by name) → लक्षणम् (Defining mark) → परीक्षा (Critical examination/proof)",
              "प्रत्यक्षम् → अनुमानम् → शब्दः",
              "सृष्टिः → स्थितिः → प्रलयः",
              "पक्षः → सपक्षः → विपक्षः"
            ],
            correct: 0,
            explanation: "First उद्देशः simply names the categories (सूत्राणि 1–8), then लक्षणम् gives each its unique defining property (सूत्राणि 9–69), and परीक्षा tests whether the definition stands scrutiny."
          },
          {
            prompt: "Why does न्याय insist that समवायः (Inherence) is strictly ONE (एक एव)?",
            sanskrit: "समवायस्त्वेक एव ॥७॥",
            options: [
              "To prevent infinite regress (अनवस्था) — multiple relations would require further relations to bind them",
              "Because there is only one substance in the entire universe",
              "Because inherence is temporary and ends when objects separate",
              "Because only आकाशम् possesses inherence"
            ],
            correct: 0,
            explanation: "If समवायः were multiple, each inherence would need another relation to connect it to its relata, causing अनवस्था (infinite regress)."
          },
          {
            prompt: "Which pairing of पदार्थः and exact count in तर्कसंग्रहः is completely accurate?",
            sanskrit: "द्रव्य-गुण-कर्म-सामान्य-विशेष-समवाय-अभावाः",
            options: [
              "द्रव्यम्: 9 · गुणः: 24 · कर्म: 5 · सामान्यम्: 2 · विशेषः: Infinite · समवायः: 1 · अभावः: 4",
              "द्रव्यम्: 5 · गुणः: 24 · कर्म: 4 · सामान्यम्: 3 · विशेषः: 9 · समवायः: 2 · अभावः: 4",
              "द्रव्यम्: 9 · गुणः: 16 · कर्म: 5 · सामान्यम्: 2 · विशेषः: 1 · समवायः: Infinite · अभावः: 3",
              "द्रव्यम्: 7 · गुणः: 24 · कर्म: 5 · सामान्यम्: 2 · विशेषः: Infinite · समवायः: 1 · अभावः: 2"
            ],
            correct: 0,
            explanation: "9 द्रव्याणि, 24 गुणाः, 5 कर्माणि, 2 सामान्ये (परम् & अपरम्), Infinite विशेषाः, 1 समवायः, and 4 अभावाः!"
          },
          {
            prompt: "Between 'पृथिवीत्वम्' (Earthness) and 'घटत्वम्' (Potness), which is परम् (higher) and which is अपरम् (lower) सामान्यम्?",
            sanskrit: "परमपरं चेति द्विविधं सामान्यम् ॥५॥",
            options: [
              "पृथिवीत्वम् is परम् (wider scope — अधिकदेशवृत्ति) and घटत्वम् is अपरम् (narrower scope — न्यूनदेशवृत्ति)",
              "घटत्वम् is परम् and पृथिवीत्वम् is अपरम्",
              "Both are विशेषाः, not सामान्यानि",
              "Neither is परम्; only प्रागभावः is परम्"
            ],
            correct: 0,
            explanation: "परसामान्यम् pervades more loci (अधिकदेशवृत्ति), while अपरसामान्यम् pervades fewer (न्यूनदेशवृत्ति). Ultimately, सत्ता (Existence) is the supreme परसामान्यम्."
          },
          {
            prompt: "How does न्याय distinguish Effort/Volition (प्रयत्नः) from physical Action/Motion (कर्म)?",
            sanskrit: "प्रयत्नः (गुणः) ≠ कर्म (क्रिया)",
            options: [
              "प्रयत्नः is a purposeful mental quality of the Soul driven by desire, whereas कर्म is physical motion in inert corporeal matter",
              "प्रयत्नः resides in Earth, while कर्म resides in the Soul",
              "They are synonyms in तर्कसंग्रहः",
              "प्रयत्नः is eternal in all beings, whereas कर्म is infinite"
            ],
            correct: 0,
            explanation: "प्रयत्नः is an आत्मगुणः (internal volition linked with purpose/desire) that initiates physical कर्म (motion in body/elements)."
          }
        ]
      },
      {
        id: "r1_s3",
        title: "Opening सूत्रम् Forge",
        engine: "tile_builder",
        badge: "सूत्रम् Builder",
        sutraIds: [1, 4, 5, 6, 7, 8],
        intro: "Tap the manuscript tiles in the exact order to forge अन्नम्भट्ट's foundational उद्देशः सूत्राणि.",
        puzzles: [
          {
            sutraId: 1,
            prompt: "Forge सूत्रम् 1: The Seven Categories",
            englishHint: "Substance, quality, action, generality, particularity, inherence, and non-existence are the seven categories.",
            tiles: [
              { iast: "dravya-guṇa-karma", dev: "द्रव्यगुणकर्म" },
              { iast: "sāmānya-viśeṣa", dev: "सामान्यविशेष" },
              { iast: "samavāyā'bhāvāḥ", dev: "समवायाऽभावाः" },
              { iast: "saptapadārthāḥ", dev: "सप्तपदार्थाः" }
            ]
          },
          {
            sutraId: 4,
            prompt: "Forge सूत्रम् 4: The Five Actions",
            englishHint: "Throwing upward, throwing downward, contraction, expansion, and locomotion are the five actions.",
            tiles: [
              { iast: "utkṣepaṇā'pakṣepaṇa", dev: "उत्क्षेपणाऽपक्षेपण" },
              { iast: "ākuñcana-prasāraṇa", dev: "आकुञ्चनप्रसारण" },
              { iast: "gamanāni", dev: "गमनानि" },
              { iast: "pañca karmāṇi", dev: "पञ्च कर्माणि" }
            ]
          },
          {
            sutraId: 6,
            prompt: "Forge सूत्रम् 6: Particularities (विशेषः)",
            englishHint: "Particularities, residing in eternal substances, are indeed infinite.",
            tiles: [
              { iast: "nityadravyavṛttayo", dev: "नित्यद्रव्यवृत्तयो" },
              { iast: "viśeṣāstu", dev: "विशेषास्तु" },
              { iast: "anantā eva", dev: "अनन्ता एव" }
            ]
          },
          {
            sutraId: 8,
            prompt: "Forge सूत्रम् 8: Four Kinds of Non-Existence",
            englishHint: "Non-existence is fourfold: antecedent, posterior, absolute, and mutual.",
            tiles: [
              { iast: "abhāvaścaturvidhaḥ", dev: "अभावश्चतुर्विधः" },
              { iast: "prāgabhāvaḥ", dev: "प्रागभावः" },
              { iast: "pradhvaṃsābhāvaḥ", dev: "प्रध्वंसाभावः" },
              { iast: "atyantābhāvaḥ", dev: "अत्यन्ताभावः" },
              { iast: "anyonyābhāvaśceti", dev: "अन्योन्याभावश्चेति" }
            ]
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
    title: "नव द्रव्याणि",
    devanagari: "नव द्रव्याणि",
    subtitle: "The Nine Substances & Atomic Realism",
    sutraRange: "सूत्राणि 9–18",
    accent: "#264B7A",
    badge: "Substances",
    description: "Inspect the anatomical blueprints of all nine द्रव्याणि — from earthy atoms and sensory loci to omniscient परमात्मा and the atomic मनः.",
    stages: [
      {
        id: "r2_s1",
        title: "Four Corporeal Elements Lab",
        engine: "blueprint",
        badge: "द्रव्यम् Blueprint",
        sutraIds: [9, 10, 11, 12, 13],
        intro: "Complete each element's न्याय specimen scroll by selecting its exact लक्षणम्, Sense Organ (इन्द्रियम्), Realm of Body (शरीरम्), and विषयः.",
        specimens: [
          {
            name: "पृथिवी (Earth)",
            devanagari: "पृथिवी",
            sutraId: 9,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Possesses smell (गन्धवती)",
                options: ["Possesses smell (गन्धवती)", "Possesses cool touch (शीतस्पर्शवती)", "Possesses hot touch (उष्णस्पर्शवत्)", "Devoid of color, has touch"]
              },
              {
                label: "Sense Organ & Locus (इन्द्रियम्)",
                answer: "घ्राणम् (Olfactory) — tip of the nose",
                options: ["घ्राणम् (Olfactory) — tip of the nose", "रसनम् (Gustatory) — tip of the tongue", "चक्षुः (Visual) — tip of dark pupil", "त्वक् (Tactile) — entire body"]
              },
              {
                label: "Body (शरीरम्) & Objects (विषयः)",
                answer: "Bodies like ours (अस्मदादीनाम्); clay, stones, etc.",
                options: ["Bodies like ours (अस्मदादीनाम्); clay, stones, etc.", "Bodies in वरुणलोकः; rivers & oceans", "Bodies in आदित्यलोकः; 4 kinds incl. gold", "Bodies in वायुलोकः; tree-shaking wind"]
              }
            ]
          },
          {
            name: "आपः (Water)",
            devanagari: "आपः",
            sutraId: 10,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Possesses cool touch (शीतस्पर्शवत्यः)",
                options: ["Possesses cool touch (शीतस्पर्शवत्यः)", "Possesses sweet taste alone", "Possesses smell (गन्धवती)", "Has natural fluidity alone"]
              },
              {
                label: "Sense Organ & Locus (इन्द्रियम्)",
                answer: "रसनम् (Gustatory) — tip of the tongue (जिह्वाग्रवर्ति)",
                options: ["रसनम् (Gustatory) — tip of the tongue (जिह्वाग्रवर्ति)", "घ्राणम् — tip of the nose", "श्रोत्रम् — ear cavity", "त्वक् — entire body"]
              },
              {
                label: "Body (शरीरम्) & Objects (विषयः)",
                answer: "Realm of वरुणः (वरुणलोके); rivers, oceans, etc.",
                options: ["Realm of वरुणः (वरुणलोके); rivers, oceans, etc.", "Bodies like ours; clay & stones", "Solar realm (आदित्यलोके); lightning & gold", "No body (all-pervading)"]
              }
            ]
          },
          {
            name: "तेजः (Light / Fire)",
            devanagari: "तेजः",
            sutraId: 11,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Possesses hot touch (उष्णस्पर्शवत्)",
                options: ["Possesses hot touch (उष्णस्पर्शवत्)", "Possesses luminous blue color", "Possesses cool touch", "Devoid of color, has touch"]
              },
              {
                label: "Sense Organ & Locus (इन्द्रियम्)",
                answer: "चक्षुः (Visual) — tip of the dark pupil (कृष्णताराग्रवर्ति)",
                options: ["चक्षुः (Visual) — tip of the dark pupil (कृष्णताराग्रवर्ति)", "त्वक् — entire body", "घ्राणम् — tip of the nose", "रसनम् — tip of the tongue"]
              },
              {
                label: "Fourfold Objects (विषयः)",
                answer: "भौमम् (fire), दिव्यम् (lightning), औदर्यम् (gastric), आकरजम् (gold)",
                options: ["भौमम् (fire), दिव्यम् (lightning), औदर्यम् (gastric), आकरजम् (gold)", "Clay, stone, rivers, and trees", "प्राणः, अपानः, व्यानः, and उदानः", "White, blue, yellow, and red"]
              }
            ]
          },
          {
            name: "वायुः (Air) & प्राणः",
            devanagari: "वायुः / प्राणः",
            sutraId: 12,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Devoid of color and possessing touch (रूपरहितः स्पर्शवान्)",
                options: ["Devoid of color and possessing touch (रूपरहितः स्पर्शवान्)", "Possesses cool touch and sound", "Has sound as its quality", "Possesses neither color nor touch"]
              },
              {
                label: "Sense Organ & Locus (इन्द्रियम्)",
                answer: "त्वक् (Tactile) — pervading the entire body (सर्वशरीरवर्ति)",
                options: ["त्वक् (Tactile) — pervading the entire body (सर्वशरीरवर्ति)", "घ्राणम् — tip of the nose", "चक्षुः — tip of dark pupil", "श्रोत्रम् — ear cavity"]
              },
              {
                label: "Internal Vital Breath (प्राणः)",
                answer: "One single air acquiring names (प्राणः, अपानः, etc.) via limiting adjuncts (उपाधिः)",
                options: ["One single air acquiring names (प्राणः, अपानः, etc.) via limiting adjuncts (उपाधिः)", "Five completely separate metaphysical substances", "A subtype of आकाशम् inside the lungs", "An eternal quality of the Soul"]
              }
            ]
          }
        ]
      },
      {
        id: "r2_s2",
        title: "Subtle, विभु & Atomic Realities",
        engine: "blueprint",
        badge: "द्रव्यम् Blueprint",
        sutraIds: [14, 15, 16, 17, 18],
        intro: "Examine the five non-elemental द्रव्याणि: आकाशम्, कालः, दिक्, आत्मा, and the atomic मनः.",
        specimens: [
          {
            name: "आकाशम् (Ether)",
            devanagari: "आकाश",
            sutraId: 14,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Has sound as its quality (शब्दगुणकम्)",
                options: ["Has sound as its quality (शब्दगुणकम्)", "Cause of 'east' and 'west' usages", "Devoid of color and has touch", "Substratum of cognition"]
              },
              {
                label: "Number, Size & Eternality",
                answer: "One (एकम्), All-pervading (विभु), Eternal (नित्यम्) — no atoms",
                options: ["One (एकम्), All-pervading (विभु), Eternal (नित्यम्) — no atoms", "Infinite, Atomic, Eternal", "Both Eternal (atoms) and Non-eternal (effects)", "Multiple per body, Finite, Non-eternal"]
              },
              {
                label: "How Is It Proved?",
                answer: "By inference via elimination (परिशेषः) as the unique substratum of Sound",
                options: ["By inference via elimination (परिशेषः) as the unique substratum of Sound", "By visual perception through चक्षुः", "By tactile contact with the skin", "By direct internal perception via मनः"]
              }
            ]
          },
          {
            name: "कालः (Time) & दिक् (Space)",
            devanagari: "कालः / दिक्",
            sutraId: 15,
            slots: [
              {
                label: "लक्षणम् of कालः (Time)",
                answer: "Cause of temporal usages like 'past,' 'present,' 'future' (अतीतादिव्यवहारहेतुः)",
                options: ["Cause of temporal usages like 'past,' 'present,' 'future' (अतीतादिव्यवहारहेतुः)", "Cause of directional usages like 'east' (प्राच्यादिव्यवहारहेतुः)", "Cause of falling motion", "Instrument of pleasure & pain"]
              },
              {
                label: "लक्षणम् of दिक् (Space)",
                answer: "Cause of directional usages like 'east,' 'west' (प्राच्यादिव्यवहारहेतुः)",
                options: ["Cause of directional usages like 'east,' 'west' (प्राच्यादिव्यवहारहेतुः)", "Cause of temporal usages like 'past'", "Substratum of sound", "Cause of measurement"]
              },
              {
                label: "Why Do We Speak of Hours or Ten Directions?",
                answer: "Both कालः and दिक् are single, eternal, and विभु; divisions arise only from external उपाधयः (like solar motion)",
                options: ["Both कालः and दिक् are single, eternal, and विभु; divisions arise only from external उपाधयः (like solar motion)", "Because time and space are made of perishable atoms", "Because each human body creates its own private space", "Because they are actually qualities (गुणाः), not द्रव्याणि"]
              }
            ]
          },
          {
            name: "आत्मा (Soul / Self)",
            devanagari: "आत्मा",
            sutraId: 17,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Substratum / locus of cognition (ज्ञानाधिकरणम्)",
                options: ["Substratum / locus of cognition (ज्ञानाधिकरणम्)", "Internal sense organ for pleasure", "Pure consciousness without qualities", "Byproduct of physical elements"]
              },
              {
                label: "Twofold Division",
                answer: "परमात्मा (One, omniscient ईश्वरः) & जीवात्मा (distinct per body, infinite)",
                options: ["परमात्मा (One, omniscient ईश्वरः) & जीवात्मा (distinct per body, infinite)", "Eternal (atoms) & Non-eternal (effects)", "Higher (परम्) & Lower (अपरम्)", "Vedic & Secular"]
              },
              {
                label: "Size & Nature of जीवात्मा in न्याय",
                answer: "All-pervading (विभु) and Eternal (नित्य) — consciousness is an adventitious quality",
                options: ["All-pervading (विभु) and Eternal (नित्य) — consciousness is an adventitious quality", "Atomic (अणु) and migrating physically from body to body", "Body-sized (मध्यमपरिमाणम्)", "Momentary and destroyed upon death"]
              }
            ]
          },
          {
            name: "मनः (Mind)",
            devanagari: "मनस्",
            sutraId: 18,
            slots: [
              {
                label: "Defining Mark (लक्षणम्)",
                answer: "Internal sense organ serving as instrument for perceiving pleasure, pain, etc. (सुखाद्युपलब्धिसाधनम्)",
                options: ["Internal sense organ serving as instrument for perceiving pleasure, pain, etc. (सुखाद्युपलब्धिसाधनम्)", "The conscious Soul itself (ज्ञानाधिकरणम्)", "A quality inhering in the brain", "One single all-pervading cosmic mind"]
              },
              {
                label: "Number, Size & Eternality",
                answer: "Infinite (one per soul), Atomic (परमाणुरूपम्), Eternal (नित्यम्)",
                options: ["Infinite (one per soul), Atomic (परमाणुरूपम्), Eternal (नित्यम्)", "One, All-pervading (विभु), Eternal", "Infinite, All-pervading (विभु), Eternal", "Non-eternal and composite (made of earth atoms)"]
              },
              {
                label: "Classic न्याय Proof of Mind's Atomic Size",
                answer: "Non-simultaneity of cognitions (युगपज्ज्ञानानुत्पत्तिः) — attention connects to one sense at an instant",
                options: ["Non-simultaneity of cognitions (युगपज्ज्ञानानुत्पत्तिः) — attention connects to one sense at an instant", "We can smell and taste the exact same atom simultaneously", "Because the brain weighs only a few pounds", "Because sound travels in concentric waves"]
              }
            ]
          }
        ]
      },
      {
        id: "r2_s3",
        title: "द्रव्य-लक्षणम् Forge & Atomism",
        engine: "tile_builder",
        badge: "सूत्रम् Builder",
        sutraIds: [9, 10, 11, 12, 14, 17, 18],
        intro: "Forge the crisp Sanskrit लक्षणानि of the substances from manuscript tiles!",
        puzzles: [
          {
            sutraId: 9,
            prompt: "Forge the लक्षणम् of Earth (पृथिवी) & Atomic Chain",
            englishHint: "Among them, earth is that which possesses smell.",
            tiles: [
              { iast: "tatra", dev: "तत्र" },
              { iast: "gandhavatī", dev: "गन्धवती" },
              { iast: "pṛthivī", dev: "पृथिवी" }
            ]
          },
          {
            sutraId: 11,
            prompt: "Forge the लक्षणम् of Light / Fire (तेजस्)",
            englishHint: "Light/fire is that which possesses hot touch.",
            tiles: [
              { iast: "uṣṇasparśavat", dev: "उष्णस्पर्शवत्" },
              { iast: "tejaḥ", dev: "तेजः" }
            ]
          },
          {
            sutraId: 12,
            prompt: "Forge the लक्षणम् of Air (वायुः)",
            englishHint: "Air is devoid of color and possesses touch.",
            tiles: [
              { iast: "rūparahitaḥ", dev: "रूपरहितः" },
              { iast: "sparśavān", dev: "स्पर्शवान्" },
              { iast: "vāyuḥ", dev: "वायुः" }
            ]
          },
          {
            sutraId: 14,
            prompt: "Forge the लक्षणम् of Ether (आकाशम्)",
            englishHint: "Ether has sound as its quality; it is one, all-pervading, and eternal.",
            tiles: [
              { iast: "śabdaguṇakam", dev: "शब्दगुणकम्" },
              { iast: "ākāśam", dev: "आकाशम्" },
              { iast: "taccaikaṃ", dev: "तच्चैकं" },
              { iast: "vibhu nityañca", dev: "विभु नित्यञ्च" }
            ]
          },
          {
            sutraId: 17,
            prompt: "Forge the लक्षणम् of Soul (आत्मा)",
            englishHint: "The Soul is the substratum of cognition.",
            tiles: [
              { iast: "jñānā'dhikaraṇam", dev: "ज्ञानाऽधिकरणम्" },
              { iast: "ātmā", dev: "आत्मा" }
            ]
          },
          {
            sutraId: 18,
            prompt: "Forge the लक्षणम् of Mind (मनः)",
            englishHint: "Mind is the sense organ serving as the instrument for apprehending pleasure and the like.",
            tiles: [
              { iast: "sukhādyupalabdhi", dev: "सुखाद्युपलब्धि" },
              { iast: "sādhanam", dev: "साधनम्" },
              { iast: "indriyaṃ", dev: "इन्द्रियं" },
              { iast: "manaḥ", dev: "मनः" }
            ]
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
    title: "चतुर्विंशतिर्गुणाः",
    devanagari: "चतुर्विंशतिर्गुणाः",
    subtitle: "The 24 Qualities, वृत्तिः Matrix & लक्षणम् Defects",
    sutraRange: "सूत्राणि 19–33 & 55–64",
    accent: "#C78B20",
    badge: "Qualities",
    description: "Sharpen your logical razor by diagnosing लक्षणदोषाः (अतिव्याप्तिः, अव्याप्तिः, असम्भवः) and mapping every गुणः onto its exact द्रव्यम् loci.",
    stages: [
      {
        id: "r3_s1",
        title: "लक्षणम् Inspector (Defect Lab)",
        engine: "laksana_lab",
        badge: "Defect Lab",
        sutraIds: [19, 20, 21, 22],
        intro: "A flawless न्याय definition (शुद्धं लक्षणम्) must be free of three defects: अतिव्याप्तिः (too wide), अव्याप्तिः (too narrow), and असम्भवः (impossible). Inspect each proposed definition!",
        cases: [
          {
            candidate: "Having horns is the definition of a cow.",
            sanskrit: "शृङ्गित्वं गोः लक्षणम्",
            target: "Cow (गौः)",
            verdict: "ativyapti",
            explanation: "Over-extension (अतिव्याप्तिः)! Horns belong to cows, yes — but also to buffaloes, goats, and deer (non-targets / अलक्ष्य)."
          },
          {
            candidate: "Being tawny/brown-colored is the definition of a cow.",
            sanskrit: "कपिलत्वं गोः लक्षणम्",
            target: "Cow (गौः)",
            verdict: "avyapti",
            explanation: "Under-extension (अव्याप्तिः)! While brown cows exist, this fails to cover white or black cows (misses a portion of the target class). (Note: it also over-extends to other brown objects!)"
          },
          {
            candidate: "Having a single uncloven hoof is the definition of a cow.",
            sanskrit: "एकशफवत्त्वं गोः लक्षणम्",
            target: "Cow (गौः)",
            verdict: "asambhava",
            explanation: "Impossibility (असम्भवः)! Cows have cloven (two-part) hooves, never a single solid hoof like a horse — so this property occurs in ZERO cows."
          },
          {
            candidate: "Color (रूपम्) is 'a quality apprehended by the eye' — OMITTING the word 'solely' (मात्र).",
            sanskrit: "चक्षुर्ग्राह्यो गुणो रूपम् (बिना 'मात्र')",
            target: "Color (रूपम्)",
            verdict: "ativyapti",
            explanation: "अतिव्याप्तिः! Without 'मात्र' (solely), the definition over-extends to Number (संख्या), Dimension, Proximity, etc., which are apprehended by BOTH sight and touch!"
          },
          {
            candidate: "Color (रूपम्) is 'that which is apprehended solely by the eye' — OMITTING the word 'quality' (गुणः).",
            sanskrit: "चक्षुर्मात्रग्राह्यं रूपम् (बिना 'गुण')",
            target: "Color (रूपम्)",
            verdict: "ativyapti",
            explanation: "अतिव्याप्तिः into Absence of Color (रूपाभावः) & Colorness (रूपत्वम्)! By the न्याय rule 'यो गुणो येन इन्द्रियेण गृह्यते, तस्याभावः अपि तेन इन्द्रियेण गृह्यते', the absence of color is ALSO grasped solely by the eye!"
          },
          {
            candidate: "Touch (स्पर्शः) is 'the quality apprehended solely by the tactile organ (त्वगिन्द्रियम्)'.",
            sanskrit: "त्वगिन्द्रियमात्रग्राह्यो गुणः स्पर्शः ॥२२॥",
            target: "Touch (स्पर्शः)",
            verdict: "valid",
            explanation: "शुद्धं लक्षणम्! Including both 'मात्र' (excluding Number/Conjunction grasped by sight+touch) and 'गुणः' (excluding स्पर्शाभावः) makes अन्नम्भट्ट's definition defect-free!"
          },
          {
            candidate: "Taste (रसः) is 'the quality apprehended by the tongue that is sweet (मधुरः)'.",
            sanskrit: "रसनग्राह्यो मधुरो गुणो रसः",
            target: "Taste (रसः)",
            verdict: "avyapti",
            explanation: "अव्याप्तिः! Limiting Taste to 'sweet' misses the other five tastes in Earth: sour, saline, pungent, astringent, and bitter!"
          }
        ]
      },
      {
        id: "r3_s2",
        title: "The वृत्तिः Matrix (Where Does It Reside?)",
        engine: "vrtti_matrix",
        badge: "वृत्तिः Matrix",
        sutraIds: [19, 20, 21, 22, 24, 29, 30, 31, 32, 33, 62, 64],
        intro: "Select the exact द्रव्याणि (Substances) in which each Quality or संस्कारः resides, then click Verify वृत्तिः!",
        challenges: [
          {
            term: "रूपम् (Color)",
            devanagari: "रूप",
            sutraId: 19,
            hint: "Think: which elements are visible? (All 7 in one, non-luminous white in another, luminous white in a third.)",
            answer: ["prthivi", "ap", "tejas"],
            explanation: "पृथिवीजलतेजोवृत्ति! Earth has all 7 colors; Water has non-luminous white (अभास्वरशुक्लः); Fire has luminous white (भास्वरशुक्लः). Air has NO color!"
          },
          {
            term: "गन्धः (Smell)",
            devanagari: "गन्ध",
            sutraId: 21,
            hint: "It is the exclusive defining mark (असाधारणधर्मः) of a single element.",
            answer: ["prthivi"],
            explanation: "पृथिवीमात्रवृत्तिः! Smell resides SOLELY in Earth. Fragrance noticed in water or breeze comes from suspended earthy particles."
          },
          {
            term: "स्पर्शः (Touch)",
            devanagari: "स्पर्श",
            sutraId: 22,
            hint: "Cool in one, hot in another, and neither-hot-nor-cool in two more.",
            answer: ["prthivi", "ap", "tejas", "vayu"],
            explanation: "पृथिव्यप्तेजोवायुवृत्ति! Cool in Water, hot in Fire, and अनुष्णाशीतः (neither hot nor cold) in Earth & Air."
          },
          {
            term: "गुरुत्वम् (Heaviness / Gravity)",
            devanagari: "गुरुत्व",
            sutraId: 30,
            hint: "Non-inherent cause of initial falling (आद्यपतनम्). Fire rises; air blows sideways — what falls?",
            answer: ["prthivi", "ap"],
            explanation: "पृथिवीजलवृत्ति! Only Earth and Water possess गुरुत्वम् (heaviness)."
          },
          {
            term: "द्रवत्वम् (Fluidity)",
            devanagari: "द्रवत्व",
            sutraId: 31,
            hint: "Natural (सांसिद्धिकम्) in one element, and heat-induced (नैमित्तिकम्) in two others (think ghee and gold!).",
            answer: ["prthivi", "ap", "tejas"],
            explanation: "पृथिव्यप्तेजोवृत्ति! Natural fluidity is in Water; heat-induced fluidity arises in Earth (melted ghee) and तेजस् (molten gold)."
          },
          {
            term: "स्नेहः (Viscidity / Cohesion)",
            devanagari: "स्नेह",
            sutraId: 32,
            hint: "Causes dry flour/powders to cohere into a lump. Unique to one element!",
            answer: ["ap"],
            explanation: "जलमात्रवृत्तिः! Viscidity resides SOLELY in Water (even oil binds powder due to subtle water parts)."
          },
          {
            term: "शब्दः (Sound)",
            devanagari: "शब्द",
            sutraId: 33,
            hint: "Apprehended by the ear; unique defining quality of a single all-pervading substance.",
            answer: ["akasa"],
            explanation: "आकाशमात्रवृत्तिः! Sound resides SOLELY in Ether (आकाशम्) and propagates in wave-ripples (वीचितरङ्गन्यायः)."
          },
          {
            term: "परत्वापरत्वे (Remoteness & Proximity)",
            devanagari: "परत्वापरत्वे",
            sutraId: 29,
            hint: "Can all-pervading substances be 'near' or 'far'? Only finite/corporeal substances!",
            answer: ["prthivi", "ap", "tejas", "vayu", "manas"],
            explanation: "पृथिव्यादिचतुष्टयमनोवृत्तिनी! Reside only in the 4 elements and the atomic Mind."
          },
          {
            term: "संख्या (Number) & संयोगः (Conjunction)",
            devanagari: "संख्या / संयोग",
            sutraId: 24,
            hint: "General qualities (सामान्यगुणाः) shared across EVERY substance!",
            answer: ["prthivi", "ap", "tejas", "vayu", "akasa", "kala", "dik", "atman", "manas"],
            explanation: "नवद्रव्यवृत्तिः! Number, Dimension, Separateness, Conjunction, and Disjunction reside in ALL 9 substances."
          },
          {
            term: "The 8 आत्मविशेषगुणाः (बुद्धिः, सुखम्, दुःखम्, इच्छा, द्वेषः, प्रयत्नः, धर्मः, अधर्मः)",
            devanagari: "बुद्ध्यादयोऽष्टौ आत्ममात्रविशेषगुणाः",
            sutraId: 62,
            hint: "They prove the existence of one immaterial substratum.",
            answer: ["atman"],
            explanation: "आत्ममात्रविशेषगुणाः! These 8 qualities reside EXCLUSIVELY in the Soul (आत्मा), never in body or mind."
          },
          {
            term: "वेगः (Momentum — 1st subtype of संस्कारः)",
            devanagari: "वेगः (संस्कारः)",
            sutraId: 64,
            hint: "Momentum belongs to every substance capable of motion (कर्म)!",
            answer: ["prthivi", "ap", "tejas", "vayu", "manas"],
            explanation: "वेगः पृथिव्यादिचतुष्टयमनोवृत्तिः! Momentum resides in the 4 elements and Mind (whereas भावना is in आत्मा only, and स्थितिस्थापकः is in Earth only)."
          }
        ]
      },
      {
        id: "r3_s3",
        title: "गुणः Mechanics & आत्मगुणाः",
        engine: "concept_duel",
        badge: "Deep Reasoning",
        sutraIds: [19, 23, 24, 26, 30, 62, 63, 64],
        intro: "Master पीलुपाकवादः, numbers, elasticity, and the crucial difference between ईश्वरः and जीवः qualities.",
        questions: [
          {
            prompt: "In सूत्रम् 23, why are Color, Taste, Smell, and Touch ALWAYS non-eternal in Earth (even in Earth atoms), whereas in Water, Fire, and Air atomic qualities are eternal?",
            sanskrit: "रूपादिचतुष्टयं पृथिव्यां पाकजमनित्यं च ॥२३॥",
            options: [
              "Because of पीलुपाकवादः: heat (तेजस्) alters those four qualities in Earth atoms (पाकज), while elsewhere they are not heat-produced (अपाकज)",
              "Because Earth has no atoms at all",
              "Because Earth only possesses smell and lacks color or touch",
              "Because Water and Fire are always non-eternal"
            ],
            correct: 0,
            explanation: "When a black clay pot is baked red, न्याय (पीलुपाकवादः) holds that heat breaks it down to atoms, changes each earth atom's color, and recombines them. Hence the tetrad in Earth is पाकज and non-eternal."
          },
          {
            prompt: "According to सूत्रम् 24, which numbers are eternal and which are ALWAYS non-eternal?",
            sanskrit: "एकत्वं नित्यमनित्यं च ... द्वित्वादिकं तु सर्वत्राऽनित्यमेव ॥२४॥",
            options: [
              "Unity (एकत्वम्) in eternal things is eternal; Duality (द्वित्वम्) and higher are ALWAYS non-eternal (dependent on अपेक्षाबुद्धिः)",
              "All numbers up to परार्धम् (10^17) are eternal",
              "Only Duality is eternal; Unity is always non-eternal",
              "Numbers are purely illusions and not real qualities"
            ],
            correct: 0,
            explanation: "Unity inhering in eternal atoms/souls is eternal, but Duality and higher numbers require an observer's enumerative cognition (अपेक्षाबुद्धिः: 'this is one, this is one') and vanish when it ceases."
          },
          {
            prompt: "When a stone falls from a height, गुरुत्वम् (Heaviness) causes ONLY the first instant of falling (आद्यपतनम्). What causes the subsequent instants of falling?",
            sanskrit: "आद्यपतनाऽसमवायिकारणं गुरुत्वम् ॥३०॥",
            options: [
              "वेगः (Momentum — a subtype of संस्कारः) generated by the initial fall",
              "स्नेहः (Viscidity)",
              "प्राणः (Vital breath)",
              "अधर्मः (Demerit)"
            ],
            correct: 0,
            explanation: "In न्याय mechanics, गुरुत्वम् (and द्रवत्वम् for flowing) is the non-inherent cause strictly of the FIRST moment of motion; वेगः (momentum) sustains the continued motion!"
          },
          {
            prompt: "How does पृथक्त्वम् (Separateness — a गुणः) differ from अन्योन्याभावः (Mutual Non-existence — an अभावः)?",
            sanskrit: "पृथग्व्यवहाराऽसाधारणकारणं पृथक्त्वम् ॥२६॥",
            options: [
              "पृथक्त्वम् is a positive quality grounding 'this is separate from that', whereas अन्योन्याभावः is a negation denying identity ('a pot is not a cloth')",
              "पृथक्त्वम् resides only in Earth, while अन्योन्याभावः resides only in आकाशम्",
              "They are completely identical concepts",
              "पृथक्त्वम् means physical contact, while अन्योन्याभावः means separation"
            ],
            correct: 0,
            explanation: "न्याय draws a razor-sharp distinction: अन्योन्याभावः denies identity (तादात्म्यम्), while पृथक्त्वम् affirms distinctness as a positive quality residing in all 9 substances."
          },
          {
            prompt: "Which THREE qualities of the Soul are eternal in ईश्वरः (God) and non-eternal in जीवाः (individual souls) per सूत्रम् 63?",
            sanskrit: "बुद्धीच्छा प्रयत्ना द्विविधाः। नित्या अनित्याश्च ॥६३॥",
            options: [
              "बुद्धिः (Cognition), इच्छा (Desire), and प्रयत्नः (Volition/Effort)",
              "सुखम् (Pleasure), दुःखम् (Pain), and द्वेषः (Aversion)",
              "धर्मः (Merit), अधर्मः (Demerit), and भावना (Memory-trace)",
              "रूपम्, रसः, and गन्धः"
            ],
            correct: 0,
            explanation: "ईश्वरः possesses eternal omniscient cognition (नित्यबुद्धिः), eternal desire (नित्येच्छा), and eternal creative volition (नित्यप्रयत्नः) — never pain, aversion, or कर्म!"
          },
          {
            prompt: "A rolled-up reed mat (कटः) springs back to its original flat shape when unrolled. Which subtype of संस्कारः causes this, and where does it reside?",
            sanskrit: "अन्यथाकृतस्य पुनस्तदवस्थापकः स्थितिस्थापकः ॥६४॥",
            options: [
              "स्थितिस्थापकः (Elasticity) — residing in Earth (पृथिवीवृत्तिः)",
              "भावना (Mental impression) — residing in आत्मा",
              "वेगः (Momentum) — residing in Mind",
              "द्रवत्वम् (Fluidity) — residing in Water"
            ],
            correct: 0,
            explanation: "स्थितिस्थापकः is elasticity — restoring a bent/altered earthy object (like a mat or bow) to its prior state. भावना causes memory (आत्मा only); वेगः causes continued speed (4 elements + Mind)."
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
    title: "प्रमाणं कारणं च",
    devanagari: "प्रमाणं कारणं प्रत्यक्षं च",
    subtitle: "बुद्धिः, Three Causes & Six सन्निकर्षाः",
    sutraRange: "सूत्राणि 34–39 & 53–54",
    accent: "#2E6F5E",
    badge: "Epistemology",
    description: "Analyze truth vs. illusion, dissect न्याय's three-pillar causal architecture, and trace all six sense-object pathways of direct perception.",
    stages: [
      {
        id: "r4_s1",
        title: "प्रमा vs. अप्रमा Triage",
        engine: "sorter",
        badge: "Cognition Triage",
        sutraIds: [34, 53, 54],
        intro: "Classify each cognitive episode into its exact branch of बुद्धिः (सूत्राणि 34, 53, 54).",
        buckets: [
          { id: "prama", label: "Valid Cognition", devanagari: "प्रमा", hint: "Valid direct apprehension" },
          { id: "smrti", label: "Memory", devanagari: "स्मृतिः", hint: "Memory (from संस्कारः alone)" },
          { id: "samsaya", label: "Doubt", devanagari: "संशयः", hint: "Doubt (2 incompatible predicates)" },
          { id: "viparyaya", label: "Error / Illusion", devanagari: "विपर्ययः", hint: "Error / Illusion (अन्यथाख्यातिः)" },
          { id: "tarka", label: "Reductio", devanagari: "तर्कः", hint: "Counterfactual Reductio" }
        ],
        items: [
          {
            id: "c1",
            prompt: "Seeing actual silver and knowing: 'This is silver' (तद्वति तत्प्रकारकम्)",
            sanskrit: "रजते इदं रजतमिति ज्ञानम्",
            answer: "prama",
            explanation: "Valid Apprehension (यथार्थानुभवः = प्रमा): the qualifier ('silverness') genuinely resides in the perceived substratum."
          },
          {
            id: "c2",
            prompt: "Mistaking shiny mother-of-pearl (शुक्तिः) for silver: 'This is silver!'",
            sanskrit: "शुक्तौ इदं रजतमिति ज्ञानम्",
            answer: "viparyaya",
            explanation: "Error (विपर्ययः / अयथार्थः): attributing a qualifier ('silverness') to an object that lacks it (तदभाववति तत्प्रकारकम्)."
          },
          {
            id: "c3",
            prompt: "Seeing a tall silhouette at twilight: 'Is that a tree-stump or a person?'",
            sanskrit: "स्थाणुर्वा पुरुषो वा",
            answer: "samsaya",
            explanation: "Doubt (संशयः): apprehending mutually incompatible properties in one and the same subject. The starting point of inquiry!"
          },
          {
            id: "c4",
            prompt: "'If there were no fire on this hill, then there would be no smoke either!'",
            sanskrit: "यदि वह्निर्न स्यात्तर्हि धूमोऽपि न स्यात्",
            answer: "tarka",
            explanation: "Hypothetical reasoning (तर्कः): superimposing the pervader via superimposing the pervaded to eliminate doubt and confirm व्याप्तिः."
          },
          {
            id: "c5",
            prompt: "Recalling yesterday's lecture solely from latent mental impressions (भावना)",
            sanskrit: "संस्कारमात्रजन्यं ज्ञानम्",
            answer: "smrti",
            explanation: "Memory (स्मृतिः) is produced solely by संस्कारः (भावना). It is excluded from primary प्रमा and is valid/invalid depending on its source."
          },
          {
            id: "c6",
            prompt: "Hearing a trustworthy teacher explain a theorem and understanding the sentence",
            sanskrit: "शाब्दबोधः (यथार्थानुभवः)",
            answer: "prama",
            explanation: "शाब्दज्ञानम् (verbal comprehension from an आप्तः) is one of the 4 forms of valid apprehension (प्रमा), alongside प्रत्यक्षम्, अनुमितिः, and उपमितिः."
          },
          {
            id: "c7",
            prompt: "Recalling a rope you previously mistook for a snake (invalid memory)",
            sanskrit: "अप्रमाजन्या अयथार्था स्मृतिः",
            answer: "smrti",
            explanation: "Even when derived from error (अप्रमाजन्या), a recollection produced solely by संस्कारः is classified under स्मृतिः (अयथार्था स्मृतिः, सूत्रम् 54)."
          },
          {
            id: "c8",
            prompt: "Thinking a desert mirage is a pool of cool water",
            sanskrit: "मिथ्याज्ञानम्",
            answer: "viparyaya",
            explanation: "False definite cognition (मिथ्याज्ञानम्) misattributing waterness to shimmering heat-rays is विपर्ययः."
          }
        ]
      },
      {
        id: "r4_s2",
        title: "The Causal Triad Lab",
        engine: "causal_triad",
        badge: "Causal Triad",
        sutraIds: [36, 37, 30, 31],
        intro: "Every produced effect (कार्यम्) in न्याय arises from three causes: समवायि (Inherent material substratum), असमवायि (Non-inherent arrangement/quality), and निमित्तम् (Efficient agent/tool). Assign each item!",
        scenarios: [
          {
            effect: "Woven Cloth (पटः)",
            devanagari: "पटः (कार्यम्)",
            sutraId: 37,
            description: "The classic तर्कसंग्रहः paradigm of the three causes (सूत्रम् 37).",
            cards: [
              { id: "t1", label: "Threads (तन्तवः)", dev: "तन्तवः", answer: "samavayi" },
              { id: "t2", label: "Conjunction of threads (तन्तुसंयोगः)", dev: "तन्तुसंयोगः", answer: "asamavayi" },
              { id: "t3", label: "Loom, shuttle & weaver (तुरीवेमादिकम्)", dev: "तुरीवेमादिकम्", answer: "nimitta" }
            ],
            explanation: "Cloth inheres directly in the threads (समवायि); the threads' conjunction inheres in the same threads (असमवायि); the loom, shuttle, and weaver are external efficient causes (निमित्तम्)."
          },
          {
            effect: "The Color of the Cloth (पटरूपम्)",
            devanagari: "पटरूपम् (कार्यम्)",
            sutraId: 37,
            description: "Watch carefully! A quality inheres in its own substance, NOT directly in the threads!",
            cards: [
              { id: "c1", label: "The Cloth itself (पटः)", dev: "पटः", answer: "samavayi" },
              { id: "c2", label: "The Color of the threads (तन्तुरूपम्)", dev: "तन्तुरूपम्", answer: "asamavayi" },
              { id: "c3", label: "Weaver, loom & light/time (निमित्तानि)", dev: "निमित्तानि", answer: "nimitta" }
            ],
            explanation: "Cloth is the inherent cause of its own color (पटश्च स्वगतरूपादेः)! The thread's color inheres in the threads (the cause of the cloth), making it the असमवायिकारणम्!"
          },
          {
            effect: "Initial Falling Motion of a Fruit (आद्यपतनम्)",
            devanagari: "आद्यपतनम् (कर्म)",
            sutraId: 30,
            description: "Apply सूत्रम् 30 (गुरुत्वम्) and न्याय mechanics!",
            cards: [
              { id: "f1", label: "The Fruit itself (Substance where motion inheres)", dev: "फलद्रव्यम्", answer: "samavayi" },
              { id: "f2", label: "Heaviness / Gravity (गुरुत्वम्) inhering in the fruit", dev: "गुरुत्वम्", answer: "asamavayi" },
              { id: "f3", label: "Absence of support / snapping of the stem", dev: "प्रतिबन्धकाभावः", answer: "nimitta" }
            ],
            explanation: "Motion (कर्म) inheres in the fruit (समवायि); Heaviness (गुरुत्वम्) inhering in that same fruit is the असमवायिकारणम् of the first instant of fall!"
          },
          {
            effect: "Clay Pot (घटः)",
            devanagari: "घटः (कार्यम्)",
            sutraId: 36,
            description: "Remember असत्कार्यवादः: the pot is the counter-positive of its प्रागभावः, and a passing donkey is irrelevant (अन्यथासिद्धम्)!",
            cards: [
              { id: "p1", label: "Two clay halves / clay parts (कपाले)", dev: "कपाले", answer: "samavayi" },
              { id: "p2", label: "Conjunction of the clay halves (कपालसंयोगः)", dev: "कपालसंयोगः", answer: "asamavayi" },
              { id: "p3", label: "Potter, wheel & stick (कुलालचक्रदण्डाः)", dev: "कुलालचक्रदण्डाः", answer: "nimitta" }
            ],
            explanation: "The clay parts are समवायि, their joining is असमवायि, and the potter/wheel/stick are निमित्तम् — with the stick/wheel acting as the special instrumental cause (करणम्)."
          }
        ]
      },
      {
        id: "r4_s3",
        title: "Six सन्निकर्षः Pathway Tracer",
        engine: "sannikarsa_tracer",
        badge: "Perception Tracer",
        sutraIds: [38, 39],
        intro: "न्याय direct realism requires a physical-ontological bridge (सन्निकर्षः) between sense organ and object. Inspect each perceptual scene and identify the exact सन्निकर्षः!",
        scenes: [
          {
            title: "Perceiving a Clay Pot with the Eye",
            sanskrit: "चक्षुषा घटप्रत्यक्षजनने",
            sense: "चक्षुः (Visual Organ)",
            object: "घटः (Pot — a Substance)",
            steps: ["Eye rays reach out", "Direct physical contact", "Substance (Pot)"],
            answer: "samyoga",
            explanation: "संयोगः (Conjunction)! Both the eye (composed of तेजस्) and the pot (Earth) are Substances, so their contact is direct Conjunction."
          },
          {
            title: "Perceiving the Red Color of the Pot",
            sanskrit: "घटरूपप्रत्यक्षजनने",
            sense: "चक्षुः (Visual Organ)",
            object: "घटरूपम् (Color — a Quality)",
            steps: ["Eye", "Conjoined with → Pot", "Inhering in pot → Red Color"],
            answer: "samyukta-samavaya",
            explanation: "संयुक्तसमवायः (Inherence in the Conjoined)! The eye is conjoined with the pot, and Color inheres (समवेतम्) in that conjoined pot."
          },
          {
            title: "Perceiving 'Colorness' (रूपत्वम्) in the Pot's Color",
            sanskrit: "रूपत्वसामान्यप्रत्यक्षे",
            sense: "चक्षुः (Visual Organ)",
            object: "रूपत्वम् (Universal of a Quality)",
            steps: ["Eye", "Conjoined → Pot", "Inheres → Color", "Inheres → Colorness"],
            answer: "samyukta-samaveta-samavaya",
            explanation: "संयुक्तसमवेतसमवायः (Inherence in what inheres in the conjoined)! A double chain of inherence linking the universal रूपत्वम् → रूपम् → Pot ↔ Eye."
          },
          {
            title: "Hearing a Drumbeat with the Ear",
            sanskrit: "श्रोत्रेण शब्दसाक्षात्कारे",
            sense: "श्रोत्रम् (Ear = आकाशम् in ear-cavity)",
            object: "शब्दः (Sound — Quality of आकाशम्)",
            steps: ["Ear-cavity IS आकाशम्", "Direct Inherence (no conjunction needed!)", "Sound (Quality of आकाशम्)"],
            answer: "samavaya",
            explanation: "समवायः (Inherence)! Because the auditory organ IS the ether (आकाशम्) enclosed in the ear-cavity and Sound is a quality of आकाशम्, contact is direct Inherence!"
          },
          {
            title: "Perceiving 'Soundness' (शब्दत्वम्) in a Heard Sound",
            sanskrit: "शब्दत्वसाक्षात्कारे",
            sense: "श्रोत्रम् (Ear = आकाशम्)",
            object: "शब्दत्वम् (Universal of Sound)",
            steps: ["Ear (आकाशम्)", "Inheres → Sound", "Inheres → Soundness"],
            answer: "samaveta-samavaya",
            explanation: "समवेतसमवायः (Inherence in the Inherent)! Soundness inheres in Sound, which already directly inheres in the ear-ether."
          },
          {
            title: "Seeing 'There Is No Pot on the Floor'",
            sanskrit: "अभावप्रत्यक्षे — घटाऽभाववद्भूतलम्",
            sense: "चक्षुः (Visual Organ)",
            object: "घटाभावः (Absence of Pot on Ground)",
            steps: ["Eye", "Conjoined → Floor (विशेष्यम्)", "Qualified by → Pot-Absence (विशेषणम्)"],
            answer: "visesana-visesya-bhava",
            explanation: "विशेषणविशेष्यभावः (Qualifier–Qualificand relation)! Absence is directly perceived as a qualifier of the floor conjoined with the eye — proving अभावः is perceived, not merely inferred!"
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
    title: "अनुमानं हेत्वाभासाः शब्दश्च",
    devanagari: "अनुमानं हेत्वाभासाः शब्दश्च",
    subtitle: "Syllogism, हेत्वाभासः Court, उपमानम् & Language",
    sutraRange: "सूत्राणि 40–52",
    accent: "#6B3D7A",
    badge: "Logic & Debate",
    description: "Construct five-membered न्याय proofs, preside as a नैयायिकः judge over fallacious arguments, and test the linguistic pillars of valid speech.",
    stages: [
      {
        id: "r5_s1",
        title: "पञ्चावयव-Syllogism Forge",
        engine: "syllogism_builder",
        badge: "Syllogism Lab",
        sutraIds: [40, 41, 42, 43, 44, 45],
        intro: "Assemble अन्नम्भट्ट's 5-membered परार्थानुमानम् proof in exact order, then identify the logical roles and लिङ्गम् types!",
        syllogismPuzzle: {
          title: "Assemble the Classic Mountain–Fire Proof (सूत्रम् 42)",
          description: "Click the five limbs (पञ्चावयवाः) in their exact classical sequence from Proposition to Conclusion.",
          limbs: [
            { id: "pratijna", name: "1. प्रतिज्ञा (Proposition)", dev: "प्रतिज्ञा", statement: "पर्वतो वह्निमान् — 'The mountain has fire.'", role: "States the thesis to be proved" },
            { id: "hetu", name: "2. हेतुः (Reason)", dev: "हेतुः", statement: "धूमवत्त्वात् — 'Because it has smoke.'", role: "Provides the logical mark (लिङ्गम्)" },
            { id: "udaharana", name: "3. उदाहरणम् (Universal + Example)", dev: "उदाहरणम्", statement: "यो यो धूमवान् स वह्निमान्, यथा महानसः — 'Whatever has smoke has fire, like a kitchen.'", role: "States व्याप्तिः grounded in reality" },
            { id: "upanaya", name: "4. उपनयः (Application)", dev: "उपनयः", statement: "तथा चायम् — 'And this mountain is so (has smoke pervaded by fire).'", role: "Induces लिङ्गपरामर्शः in the listener" },
            { id: "nigamana", name: "5. निगमनम् (Conclusion)", dev: "निगमनम्", statement: "तस्मात् तथा — 'Therefore, it is so (has fire).'", role: "Reaffirms the proven thesis (सिद्धान्तः)" }
          ]
        },
        followups: [
          {
            prompt: "In the mountain–fire inference, match पक्षः, सपक्षः, and विपक्षः correctly (सूत्रम् 45):",
            sanskrit: "सन्दिग्धसाध्यवान्पक्षः ... निश्चितसाध्यवान्सपक्षः ... निश्चितसाध्याऽभाववान्विपक्षः",
            options: [
              "पक्षः = Mountain (fire doubted) · सपक्षः = Kitchen (fire certain) · विपक्षः = Great Lake (fire certainly absent)",
              "पक्षः = Kitchen · सपक्षः = Mountain · विपक्षः = Smoke",
              "पक्षः = Fire · सपक्षः = Smoke · विपक्षः = Mountain",
              "पक्षः = Lake · सपक्षः = Mountain · विपक्षः = Kitchen"
            ],
            correct: 0,
            explanation: "Inquiry arises strictly from doubt: पक्षः has doubted साध्यम् (mountain), सपक्षः has ascertained साध्यम् (kitchen), विपक्षः has ascertained absence of साध्यम् (lake)."
          },
          {
            prompt: "What is the TRUE instrumental cause (करणम्) of both स्वार्थ and परार्थ inference (सूत्रम् 43)?",
            sanskrit: "तस्माल्लिङ्गपरामर्शोऽनुमानम् ॥४३॥",
            options: [
              "लिङ्गपरामर्शः — subsumptive reflection linking व्याप्तिः to पक्षधर्मता ('this mountain has fire-pervaded smoke')",
              "Mere repetition of five sentences aloud",
              "Direct visual perception of fire on the mountain",
              "Memory of a kitchen without seeing smoke"
            ],
            correct: 0,
            explanation: "Verbal sentences in परार्थ only trigger the listener's own mental act of लिङ्गपरामर्शः, which is the immediate करणम् of अनुमितिः!"
          },
          {
            prompt: "'A pot is nameable (अभिधेयः), because it is knowable (प्रमेयः), like a cloth.' Which of the 3 लिङ्गानि is this (सूत्रम् 44)?",
            sanskrit: "घटोऽभिधेयः प्रमेयत्वात्पटवत्",
            options: [
              "केवलान्वयि (Purely Positive) — everything is knowable & nameable, so NO negative instance (विपक्षः) exists",
              "केवलव्यतिरेकि (Purely Negative) — no positive example exists",
              "अन्वयव्यतिरेकि (Positive-Negative) — has both kitchen and lake examples",
              "विरुद्धः (Contradictory fallacy)"
            ],
            correct: 0,
            explanation: "Because EVERY real entity is both knowable and nameable, there is no dissimilar instance lacking nameability; hence concomitance is purely positive (केवलान्वयि)."
          },
          {
            prompt: "'Earth differs from all other things, because it possesses smell; whatever does not differ from others lacks smell, like water.' Which लिङ्गम् is this?",
            sanskrit: "पृथिवीतरेभ्यो भिद्यते गन्धवत्त्वात्",
            options: [
              "केवलव्यतिरेकि (Purely Negative) — all of Earth is the पक्षः, so no positive example outside Earth exists!",
              "केवलान्वयि (Purely Positive)",
              "अन्वयव्यतिरेकि (Positive-Negative)",
              "बाधितः (Sublated fallacy)"
            ],
            correct: 0,
            explanation: "केवलव्यतिरेकि establishes a unique लक्षणम् of an entire class: since all Earth is the पक्षः, there is no outside सपक्षः — only negative co-absence (water, fire, etc. lack smell)."
          }
        ]
      },
      {
        id: "r5_s2",
        title: "हेत्वाभासः Court (Fallacy Detective)",
        engine: "fallacy_court",
        badge: "Fallacy Court",
        sutraIds: [46],
        intro: "Preside as the नैयायिकः Judge! Inspect each flawed argument from सूत्रम् 46 and deliver the exact हेत्वाभासः verdict.",
        cases: [
          {
            argument: "“The mountain has fire, because it is knowable (प्रमेयत्वात्).”",
            sanskrit: "पर्वतो वह्निमान्प्रमेयत्वात्",
            paksha: "Mountain",
            sadhya: "Fire",
            hetu: "Knowability (प्रमेयत्वम्)",
            verdict: "savyabhicara_sadharana",
            options: [
              { id: "savyabhicara_sadharana", label: "सव्यभिचारः — साधारणः (Too Broad)" },
              { id: "savyabhicara_asadharana", label: "सव्यभिचारः — असाधारणः (Too Narrow)" },
              { id: "viruddha", label: "विरुद्धः (Contradictory)" },
              { id: "badhita", label: "बाधितः (Sublated)" }
            ],
            explanation: "साधारणः अनैकान्तिकः! 'Knowability' strays into the विपक्षः — a great lake is ALSO knowable yet has no fire!"
          },
          {
            argument: "“Sound is eternal, because it has soundness (शब्दत्वात्).”",
            sanskrit: "शब्दो नित्यः शब्दत्वात्",
            paksha: "Sound",
            sadhya: "Eternality",
            hetu: "Soundness (शब्दत्वम्)",
            verdict: "savyabhicara_asadharana",
            options: [
              { id: "savyabhicara_asadharana", label: "सव्यभिचारः — असाधारणः (Too Narrow)" },
              { id: "savyabhicara_sadharana", label: "सव्यभिचारः — साधारणः (Too Broad)" },
              { id: "asiddha_asraya", label: "असिद्धः — आश्रयासिद्धः (Unreal Subject)" },
              { id: "satpratipaksa", label: "सत्प्रतिपक्षः (Counterbalanced)" }
            ],
            explanation: "असाधारणः अनैकान्तिकः! 'Soundness' resides ONLY in the पक्षः (sound) and is excluded from all other eternal AND non-eternal things, preventing any व्याप्तिः."
          },
          {
            argument: "“Everything is non-eternal, because it is knowable (प्रमेयत्वात्).”",
            sanskrit: "सर्वमनित्यं प्रमेयत्वात्",
            paksha: "Everything (सर्वम्)",
            sadhya: "Non-eternality",
            hetu: "Knowability",
            verdict: "savyabhicara_anupasamhari",
            options: [
              { id: "savyabhicara_anupasamhari", label: "सव्यभिचारः — अनुपसंहारी (No Examples)" },
              { id: "viruddha", label: "विरुद्धः (Contradictory)" },
              { id: "asiddha_svarupa", label: "असिद्धः — स्वरूपासिद्धः" },
              { id: "badhita", label: "बाधितः (Sublated)" }
            ],
            explanation: "अनुपसंहारी! Because 'everything' is inside the पक्षः, there is nothing left outside to serve as either a positive or negative corroborating example."
          },
          {
            argument: "“Sound is eternal, because it is produced (कृतकत्वात्).”",
            sanskrit: "शब्दो नित्यः कृतकत्वात्",
            paksha: "Sound",
            sadhya: "Eternality",
            hetu: "Being produced (कृतकत्वम्)",
            verdict: "viruddha",
            options: [
              { id: "viruddha", label: "विरुद्धः (Contradictory)" },
              { id: "satpratipaksa", label: "सत्प्रतिपक्षः (Counterbalanced)" },
              { id: "asiddha_vyapyatva", label: "असिद्धः — व्याप्यत्वासिद्धः (उपाधिः)" },
              { id: "savyabhicara_sadharana", label: "सव्यभिचारः — साधारणः" }
            ],
            explanation: "विरुद्धः! Whatever is produced (कृतक) is invariably NON-eternal — so the हेतुः proves the exact OPPOSITE of the intended thesis!"
          },
          {
            argument: "“Sound is eternal, because it is audible (like soundness)” — met by: “Sound is non-eternal, because it is a product (like a pot).”",
            sanskrit: "शब्दो नित्यः श्रावणत्वात् vs शब्दोऽनित्यः कार्यत्वात्",
            paksha: "Sound",
            sadhya: "Eternality vs. Non-eternality",
            hetu: "Audibility vs. Product-hood",
            verdict: "satpratipaksa",
            options: [
              { id: "satpratipaksa", label: "सत्प्रतिपक्षः (Counterbalanced)" },
              { id: "viruddha", label: "विरुद्धः (Contradictory)" },
              { id: "badhita", label: "बाधितः (Sublated)" },
              { id: "asiddha_svarupa", label: "असिद्धः — स्वरूपासिद्धः" }
            ],
            explanation: "सत्प्रतिपक्षः! An equally plausible counter-probans establishes the absence of the साध्यम्, creating a logical deadlock."
          },
          {
            argument: "“The sky-lotus (गगनारविन्दम्) is fragrant, because it is a lotus, like a pond-lotus.”",
            sanskrit: "गगनारविन्दं सुरभि अरविन्दत्वात्सरोजाऽरविन्दवत्",
            paksha: "Sky-lotus (fictitious!)",
            sadhya: "Fragrance",
            hetu: "Lotus-hood",
            verdict: "asiddha_asraya",
            options: [
              { id: "asiddha_asraya", label: "असिद्धः — आश्रयासिद्धः (Unreal Substratum)" },
              { id: "asiddha_svarupa", label: "असिद्धः — स्वरूपासिद्धः (हेतुः Absent)" },
              { id: "asiddha_vyapyatva", label: "असिद्धः — व्याप्यत्वासिद्धः (उपाधिः)" },
              { id: "badhita", label: "बाधितः (Sublated)" }
            ],
            explanation: "आश्रयासिद्धः! The very subject (आश्रयः) — a lotus growing in the empty sky — does not exist at all!"
          },
          {
            argument: "“Sound is a quality, because it is visible (चाक्षुषत्वात्).”",
            sanskrit: "शब्दो गुणश्चाक्षुषत्वात्",
            paksha: "Sound",
            sadhya: "Quality-hood",
            hetu: "Visibility (चाक्षुषत्वम्)",
            verdict: "asiddha_svarupa",
            options: [
              { id: "asiddha_svarupa", label: "असिद्धः — स्वरूपासिद्धः (हेतुः Absent in पक्षः)" },
              { id: "asiddha_asraya", label: "असिद्धः — आश्रयासिद्धः (Unreal Subject)" },
              { id: "viruddha", label: "विरुद्धः (Contradictory)" },
              { id: "badhita", label: "बाधितः (Sublated)" }
            ],
            explanation: "स्वरूपासिद्धः! Sound genuinely exists (so not आश्रयासिद्धः), and is indeed a quality — but the हेतुः 'visibility' does NOT exist in sound, which is audible!"
          },
          {
            argument: "“The mountain has smoke, because it has fire.” (Hint: What about a red-hot iron ball — अयोगोलकः?)",
            sanskrit: "पर्वतो धूमवान्वह्निमत्वात् (उपाधिः — आर्द्रैन्धनसंयोगः)",
            paksha: "Mountain",
            sadhya: "Smoke",
            hetu: "Fire (conditioned by wet fuel!)",
            verdict: "asiddha_vyapyatva",
            options: [
              { id: "asiddha_vyapyatva", label: "असिद्धः — व्याप्यत्वासिद्धः (Conditioned by उपाधिः: Wet Fuel)" },
              { id: "asiddha_asraya", label: "असिद्धः — आश्रयासिद्धः" },
              { id: "badhita", label: "बाधितः (Sublated)" },
              { id: "satpratipaksa", label: "सत्प्रतिपक्षः" }
            ],
            explanation: "व्याप्यत्वासिद्धः (सोपाधिकः)! Contact with wet fuel (आर्द्रैन्धनसंयोगः) is the उपाधिः: it pervades the साध्यम् (wherever smoke is, wet fuel is), but FAILS to pervade the हेतुः (a red-hot iron ball has fire without wet fuel or smoke)!"
          },
          {
            argument: "“Fire is cold (अनुष्णः), because it is a substance, like water.”",
            sanskrit: "वह्निरनुष्णो द्रव्यत्वाज्जलवत्",
            paksha: "Fire",
            sadhya: "Coldness (अनुष्णत्वम्)",
            hetu: "Substanceness",
            verdict: "badhita",
            options: [
              { id: "badhita", label: "बाधितः (Sublated by a Stronger प्रमाणम्)" },
              { id: "asiddha_asraya", label: "असिद्धः — आश्रयासिद्धः" },
              { id: "savyabhicara_asadharana", label: "सव्यभिचारः — असाधारणः" },
              { id: "satpratipaksa", label: "सत्प्रतिपक्षः" }
            ],
            explanation: "बाधितः! Tactile direct perception (प्रत्यक्षम् — the primary प्रमाणम्) immediately proves Fire is HOT, directly sublating the thesis!"
          }
        ]
      },
      {
        id: "r5_s3",
        title: "उपमानम् & शब्दः Validator",
        engine: "concept_duel",
        badge: "Language & Analogy",
        sutraIds: [47, 48, 49, 50, 51, 52],
        intro: "Test your mastery of उपमानम् (comparison) and the three linguistic conditions of valid sentences (शाब्दबोधः).",
        questions: [
          {
            prompt: "A traveler hears from a forester 'a गवयः (wild ox) is like a cow', walks into the woods, sees a cow-like creature, and realizes 'THIS animal is denoted by the word गवयः!' What exactly is उपमितिः (सूत्रम् 47)?",
            sanskrit: "संज्ञासंज्ञिसम्बन्धज्ञानमुपमितिः ॥४७॥",
            options: [
              "Cognition of the denotative relation between a name (संज्ञा) and the object denoted by it (संज्ञी)",
              "Direct visual perception of a cow's horns",
              "Inferring fire from smoke on a mountain",
              "Memorizing a Sanskrit dictionary"
            ],
            correct: 0,
            explanation: "उपमितिः grasps the name–referent relation (संज्ञासंज्ञिसम्बन्धः)! Its करणम् is cognition of similarity (सादृश्यज्ञानम्), and recalling the forester's statement is the intermediate operation (अवान्तरव्यापारः)."
          },
          {
            prompt: "Why is the utterance “Cow, horse, man, elephant” (गौरश्वः पुरुषो हस्ती) invalid as a sentence (सूत्रम् 50)?",
            sanskrit: "गौरश्वः पुरुषो हस्तीति न प्रमाणम्",
            options: [
              "Lack of आकाङ्क्षा (Syntactic Expectancy) — isolated nouns have no grammatical interdependence",
              "Lack of योग्यता (Semantic Compatibility)",
              "Lack of सन्निधिः (Contiguity)",
              "Because it is a Vedic sentence"
            ],
            correct: 0,
            explanation: "Without a verb or grammatical link connecting them, the words fail आकाङ्क्षा (syntactic expectancy)."
          },
          {
            prompt: "Why is “One should sprinkle the crops with fire” (अग्निना सिञ्चेत्) invalid according to सूत्रम् 50?",
            sanskrit: "अग्निना सिञ्चेदिति न प्रमाणम्",
            options: [
              "Lack of योग्यता (Semantic Compatibility) — fire contradicts the act of sprinkling/moistening",
              "Lack of आकाङ्क्षा (Syntactic Expectancy)",
              "Lack of सन्निधिः (Contiguity)",
              "Lack of शक्तिः (Denotative potency)"
            ],
            correct: 0,
            explanation: "The grammar is fine and the words are spoken together, but fire is logically incompatible with sprinkling — failing योग्यता (अर्थाबाधः)."
          },
          {
            prompt: "Someone says “Bring…” at 9:00 AM, and “…the cow” three hours later (one प्रहरः). Which sentence condition fails?",
            sanskrit: "प्रहरे प्रहरेऽसहोच्चारितानि गामानयेत्यादिपदानि",
            options: [
              "Lack of सन्निधिः (Contiguity) — words must be uttered without undue delay to synthesize in one cognitive span",
              "Lack of योग्यता (Semantic Compatibility)",
              "Lack of आकाङ्क्षा (Syntactic Expectancy)",
              "Lack of an आप्तः speaker"
            ],
            correct: 0,
            explanation: "सन्निधिः (पदानाम् अविलम्बेनोच्चारणम्) requires temporal/spatial proximity so the listener can unite the words into a single शाब्दबोधः."
          },
          {
            prompt: "In न्याय philosophy of language (सूत्राणि 48 & 51), why are Vedic sentences valid and where does primary word-meaning potency (शक्तिः) come from?",
            sanskrit: "आप्तवाक्यं शब्दः ... ईश्वरसंकेतः शक्तिः",
            options: [
              "शक्तिः is divine convention (ईश्वरसंकेतः), and Vedic sentences are universally valid because they are spoken by omniscient ईश्वरः (the supreme आप्तः)",
              "Words and meanings are eternal without any speaker (अपौरुषेय)",
              "Word meanings are purely physical qualities of earth",
              "Only secular sentences are valid in न्याय"
            ],
            correct: 0,
            explanation: "Unlike मीमांसा's eternalism, न्याय grounds शक्तिः in ईश्वरसंकेतः and Vedic authority in ईश्वरः's omniscience and freedom from cognitive defects."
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
    title: "कर्म, समवायः & अभावः",
    devanagari: "कर्म-सामान्य-विशेष-समवायाऽभावाः",
    subtitle: "The Four Absences, अयुतसिद्ध & Grand शास्त्रार्थः",
    sutraRange: "सूत्राणि 65–70 & उपसंहारः",
    accent: "#9A4E24",
    badge: "Mastery",
    description: "Distinguish the four temporal/logical अभावाः, identify अयुतसिद्ध pairs, and step into the Grand तर्कसंग्रहः Mastery Gauntlet.",
    stages: [
      {
        id: "r6_s1",
        title: "Four अभावाः & Relation Sorter",
        engine: "sorter",
        badge: "अभावः Sorter",
        sutraIds: [8, 68, 69],
        intro: "Sort each negation scenario into the exact अभावः (सूत्रम् 69) — or distinguish समवायः from संयोगः (सूत्रम् 68)!",
        buckets: [
          { id: "pragabhava", label: "Prior Absence", devanagari: "प्रागभावः", hint: "Beginningless, HAS an end (before creation)" },
          { id: "pradhvamsa", label: "Destruction Absence", devanagari: "प्रध्वंसाभावः", hint: "Has a beginning, ENDLESS (after destruction)" },
          { id: "atyanta", label: "Absolute Absence", devanagari: "अत्यन्ताभावः", hint: "Across all 3 times (relation absent)" },
          { id: "anyonya", label: "Mutual Absence", devanagari: "अन्योन्याभावः", hint: "Mutual identity denial ('A is not B')" }
        ],
        items: [
          {
            id: "a1",
            prompt: "The absence of a clay pot in the clay BEFORE the potter crafts it",
            sanskrit: "अनादिः सान्तः — उत्पत्तेः पूर्वम्",
            answer: "pragabhava",
            explanation: "प्रागभावः (Antecedent non-existence): existed from beginningless time and ENDS the moment the pot is created (proving असत्कार्यवादः!)."
          },
          {
            id: "a2",
            prompt: "The absence of a clay pot AFTER it has been smashed into shards",
            sanskrit: "सादिरनन्तः — उत्पत्त्यनन्तरं नाशः",
            answer: "pradhvamsa",
            explanation: "प्रध्वंसाभावः (Posterior non-existence): begins at the moment of destruction and is ENDLESS — that exact numerical pot never returns!"
          },
          {
            id: "a3",
            prompt: "'There is no pot on this floor' — or the absence of color in Air across all three times",
            sanskrit: "भूतले घटो नास्ति (त्रैकालिकसंसर्गाऽवच्छिन्नः)",
            answer: "atyanta",
            explanation: "अत्यन्ताभावः (Absolute non-existence): denies a relational connection (संसर्गः) across past, present, and future."
          },
          {
            id: "a4",
            prompt: "'A pot is not a cloth' (or 'A book is not a pot')",
            sanskrit: "घटः पटो न (तादात्म्यसम्बन्धाऽवच्छिन्नः)",
            answer: "anyonya",
            explanation: "अन्योन्याभावः (Mutual non-existence): denies identity (तादात्म्यम्) between two distinct entities."
          },
          {
            id: "a5",
            prompt: "The non-existence of tomorrow's essay before you begin writing it",
            sanskrit: "कार्यस्य प्रागभावः",
            answer: "pragabhava",
            explanation: "Every newly created effect is the counter-positive (प्रतियोगी) of its प्रागभावः — which terminates upon creation."
          },
          {
            id: "a6",
            prompt: "The absence of fragrance in pure water or ether",
            sanskrit: "जले गन्धाऽभावः",
            answer: "atyanta",
            explanation: "Smell never inheres in pure water in past, present, or future — अत्यन्ताभावः!"
          },
          {
            id: "a7",
            prompt: "The absence of a burned wooden log after fire reduces it to ash",
            sanskrit: "नाशजन्यः प्रध्वंसः",
            answer: "pradhvamsa",
            explanation: "Destruction generates प्रध्वंसाभावः: it has a definite beginning (सादिः) and lasts forever (अनन्तः)."
          },
          {
            id: "a8",
            prompt: "'Earth is not Water' (protecting the distinct essence of each substance)",
            sanskrit: "पृथिवी जलं न",
            answer: "anyonya",
            explanation: "Denying identity (तादात्म्यम्) between Earth and Water is अन्योन्याभावः!"
          }
        ]
      },
      {
        id: "r6_s2",
        title: "कर्म, सामान्यम् & अयुतसिद्ध Lab",
        engine: "concept_duel",
        badge: "Final Categories",
        sutraIds: [65, 66, 67, 68, 69, 70],
        intro: "Master the remaining categories (सूत्राणि 65–70): the 5 motions, सत्ता, अयुतसिद्ध pairs, and न्याय's closure of the 7 पदार्थाः.",
        questions: [
          {
            prompt: "According to सूत्रम् 65, why does न्याय say the Soul (आत्मा) does NOT physically move during transmigration?",
            sanskrit: "पृथिव्यादिचतुष्टयमनोमात्रवृत्ति कर्म ॥६५॥",
            options: [
              "कर्म (motion) resides ONLY in the 4 elements and atomic Mind; an all-pervading (विभु) Soul cannot change spatial location",
              "Because the Soul is made of आकाशम्",
              "Because कर्म is an illusion",
              "Because only Water and Air have motion"
            ],
            correct: 0,
            explanation: "Motion requires changing spatial conjunctions — possible only for finite corporeal substances (4 elements + Mind). Only the atomic मनः and subtle body migrate!"
          },
          {
            prompt: "Which of the five कर्माणि is defined as 'the cause of conjunction close to the body' (शरीरसंनिकृष्टसंयोगहेतुः)?",
            sanskrit: "शरीरसंनिकृष्टसंयोगहेतुराकुञ्चनम् ॥६५॥",
            options: [
              "आकुञ्चनम् (Contraction)",
              "प्रसारणम् (Expansion)",
              "उत्क्षेपणम् (Throwing upward)",
              "अपक्षेपणम् (Throwing downward)"
            ],
            correct: 0,
            explanation: "आकुञ्चनम् pulls limbs/parts closer to the body; प्रसारणम् extends them away; उत्क्षेपणम् upward; अपक्षेपणम् downward; everything else (walking, spinning, bending) is गमनम्!"
          },
          {
            prompt: "In which categories does सामान्यम् (Universal) reside, and what is the highest universal (परसामान्यम्) in सूत्रम् 66?",
            sanskrit: "सामान्यं द्रव्यगुणकर्मवृत्ति। परं सत्ता ॥६६॥",
            options: [
              "Resides in द्रव्यम्, गुणः, and कर्म only; the highest universal is सत्ता (Existence/Being)",
              "Resides in all 7 पदार्थाः including अभावः; highest is गोत्वम्",
              "Resides only in Eternal Substances; highest is विशेषः",
              "Resides only in Earth; highest is पृथिवीत्वम्"
            ],
            correct: 0,
            explanation: "सामान्यम् resides strictly in द्रव्यम्, गुणः, and कर्म (never in another सामान्यम्, विशेषः, समवायः, or अभावः — preventing infinite regress). सत्ता is the highest universal."
          },
          {
            prompt: "Which pair is NOT an अयुतसिद्ध (inseparable) pair bound by समवायः (सूत्रम् 68)?",
            sanskrit: "अयुतसिद्धवृत्तिः समवायः ॥६८॥",
            options: [
              "A monkey sitting on a tree branch (or a book resting on a table)",
              "Threads (parts) and Cloth (whole)",
              "Color (quality) and Rose (substance)",
              "Individual cow (व्यक्तिः) and Cowness (जातिः)"
            ],
            correct: 0,
            explanation: "A monkey and a tree can exist independently of each other — their temporary contact is संयोगः (Conjunction), NOT समवायः! The 5 अयुतसिद्ध pairs are: part–whole, substance–quality, substance–action, individual–universal, and eternal substance–विशेषः."
          },
          {
            prompt: "Compare the temporal boundaries of प्रागभावः and प्रध्वंसाभावः (सूत्रम् 69):",
            sanskrit: "अनादिः सान्तः प्रागभावः। सादिरनन्तः प्रध्वंसः ॥६९॥",
            options: [
              "प्रागभावः is Beginningless + Has an End (अनादिः, सान्तः); प्रध्वंसः Has a Beginning + Endless (सादिः, अनन्तः)",
              "Both are beginningless and endless",
              "प्रागभावः has a beginning and is endless; प्रध्वंसः is beginningless with an end",
              "Both begin and end at the same instant"
            ],
            correct: 0,
            explanation: "A beautiful mirror symmetry! Before creation: अनादिः + सान्तः (प्रागभावः). After destruction: सादिः + अनन्तः (प्रध्वंसाभावः)."
          },
          {
            prompt: "In the Colophon (उपसंहारः), अन्नम्भट्ट states he composed तर्कसंग्रहः to harmonize the doctrines of which two sages/schools?",
            sanskrit: "कणादन्यायमतयोर्बालव्युत्पत्तिसिद्धये",
            options: [
              "कणादः (वैशेषिक ontology) and गौतमः (न्याय epistemology & logic)",
              "कपिलः (सांख्यम्) and चार्वाकः",
              "जैमिनिः (मीमांसा) and बुद्धः",
              "पतञ्जलिः (योगः) and शङ्करः"
            ],
            correct: 0,
            explanation: "तर्कसंग्रहः is the classic syncretic (समानतन्त्रम्) primer uniting कणादः's 7 वैशेषिक पदार्थाः with गौतमः's न्याय प्रमाणानि and logic!"
          }
        ]
      },
      {
        id: "r6_s3",
        title: "Grand तर्कसंग्रहः शास्त्रार्थः",
        engine: "concept_duel",
        badge: "Grand Gauntlet",
        sutraIds: [1, 11, 18, 19, 31, 37, 39, 44, 46, 63, 68, 69],
        intro: "Step into the पण्डित-सभा! A cross-text mastery gauntlet weaving together all 6 Realms of अन्नम्भट्ट's तर्कसंग्रहः.",
        questions: [
          {
            prompt: "Why does न्याय classify Gold (सुवर्णम्) under तेजस् (Fire/Light) rather than Earth (सूत्रम् 11)?",
            sanskrit: "आकरजं सुवर्णादि ॥११॥",
            options: [
              "It is mineral तेजस् (आकरजम्) — retaining luster and undergoing induced fluidity without losing weight even under extreme heat",
              "Because gold smells fragrant when heated",
              "Because gold possesses natural fluidity like water",
              "Because gold is all-pervading (विभु)"
            ],
            correct: 0,
            explanation: "Gold is the paradigm of आकरजं तेजस् (mine-born तेजस्), and in सूत्रम् 31 exhibits heat-induced fluidity (नैमित्तिकं द्रवत्वम्)!"
          },
          {
            prompt: "You omit the word 'गुणः' from the definition of Touch (स्पर्शः) — leaving 'त्वगिन्द्रियमात्रग्राह्यः स्पर्शः'. What exact defect occurs?",
            sanskrit: "त्वगिन्द्रियमात्रग्राह्यो गुणः स्पर्शः ॥२२॥",
            options: [
              "अतिव्याप्तिः into स्पर्शाभावः (Absence of Touch) and स्पर्शत्वम्, since an organ that grasps a quality also grasps its absence",
              "अव्याप्तिः excluding cool water",
              "असम्भवः in all elements",
              "बाधितः fallacy"
            ],
            correct: 0,
            explanation: "Remember the golden न्याय rule: 'यो गुणो येन इन्द्रियेण गृह्यते, तस्याभावः अपि तेन इन्द्रियेण गृह्यते'!"
          },
          {
            prompt: "In perceiving the universal 'Soundness' (शब्दत्वम्) while listening to a मन्त्रः, which of the 6 सन्निकर्षाः operates?",
            sanskrit: "शब्दत्वसाक्षात्कारे संनिकर्षः",
            options: [
              "समवेतसमवायः (Inherence in the Inherent)",
              "संयुक्तसमवेतसमवायः (Inherence in what inheres in the conjoined)",
              "समवायः (Inherence)",
              "विशेषणविशेष्यभावः"
            ],
            correct: 0,
            explanation: "Because the ear-cavity IS आकाशम्, Sound directly inheres in the ear (समवायः), and Soundness inheres in Sound (समवेतसमवायः) — no संयोगः step!"
          },
          {
            prompt: "Someone argues: “The mountain has smoke, because it has fire.” You counter with a red-hot iron ball (अयोगोलकः). What is the उपाधिः and what is the exact हेत्वाभासः?",
            sanskrit: "साध्यव्यापकत्वे सति साधनाव्यापकत्वमुपाधिः",
            options: [
              "उपाधिः = Contact with wet fuel (आर्द्रैन्धनसंयोगः); Fallacy = व्याप्यत्वासिद्धः",
              "उपाधिः = Mountain; Fallacy = आश्रयासिद्धः",
              "उपाधिः = Heat; Fallacy = बाधितः",
              "उपाधिः = Knowability; Fallacy = साधारणः सव्यभिचारः"
            ],
            correct: 0,
            explanation: "An उपाधिः pervades the साध्यम् (smoke → wet fuel) while failing to pervade the हेतुः (fire in a red-hot iron ball lacks wet fuel), rendering 'fire' व्याप्यत्वासिद्धः!"
          },
          {
            prompt: "Which set of 5 Qualities resides across ALL NINE द्रव्याणि (सर्वद्रव्यवृत्तिः)?",
            sanskrit: "नवद्रव्यवृत्तयः पञ्च गुणाः",
            options: [
              "संख्या (Number), परिमाणम् (Dimension), पृथक्त्वम् (Separateness), संयोगः (Conjunction), विभागः (Disjunction)",
              "रूपम्, रसः, गन्धः, स्पर्शः, शब्दः",
              "बुद्धिः, सुखम्, दुःखम्, इच्छा, द्वेषः",
              "गुरुत्वम्, द्रवत्वम्, स्नेहः, परत्वम्, अपरत्वम्"
            ],
            correct: 0,
            explanation: "सूत्राणि 24–28 establish these five general qualities as residing in all 9 substances — physical and non-physical alike!"
          },
          {
            prompt: "What is the असमवायिकारणम् (Non-inherent cause) of the COLOR of a woven cloth (पटरूपम्)?",
            sanskrit: "तन्तुरूपं पटरूपस्य ॥३७॥",
            options: [
              "The color of the threads (तन्तुरूपम्)",
              "The conjunction of the threads (तन्तुसंयोगः)",
              "The cloth itself (पटः)",
              "The weaver and loom"
            ],
            correct: 0,
            explanation: "Cloth is the समवायिकारणम् of cloth-color, and the color of the threads (inhering in the threads, which are the समवायिकारणम् of the cloth) is the असमवायिकारणम्!"
          },
          {
            prompt: "Which two of the following statements are BOTH true in तर्कसंग्रहः?",
            sanskrit: "तर्कसंग्रहसिद्धान्तः",
            options: [
              "मनः is atomic & infinite, while आत्मा is all-pervading & infinite (जीवात्मा) + one (परमात्मा)",
              "आकाशम् is made of eternal atoms, while Earth is all-pervading",
              "Memory (स्मृतिः) is the 5th प्रमाणम्, and तर्कः is valid प्रमा",
              "प्रागभावः is endless, while प्रध्वंसः is beginningless"
            ],
            correct: 0,
            explanation: "Spot on! मनः is atomic (अणु) and fixed one-per-soul (infinite); आत्मा is विभु (all-pervading), eternal, infinite as जीवात्मानः plus one omniscient परमात्मा!"
          },
          {
            prompt: "A child sees a striped animal in the zoo and remembers their parent saying 'A zebra is like a horse with stripes', then concludes 'This is denoted by the word zebra!' Which प्रमाणम् produced this knowledge?",
            sanskrit: "उपमितिकरणमुपमानम् ॥४७॥",
            options: [
              "उपमानम् (Comparison / Identification)",
              "अनुमानम् (केवलव्यतिरेकि Inference)",
              "प्रत्यक्षम् (निर्विकल्पकम् Perception)",
              "तर्कः (Counterfactual Reductio)"
            ],
            correct: 0,
            explanation: "Grasping the denotative link between a new word ('zebra' / 'गवयः') and a newly seen creature via similarity is the exact domain of उपमानम्!"
          }
        ]
      }
    ]
  }
];
