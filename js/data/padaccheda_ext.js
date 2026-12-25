// Padaccheda Extension (Remaining 32 Sutras of Annambhatta's Tarkasamgraha)
// Classic <script> compatible — merges into window.NYAYA_PADACCHEDA
(function () {
  window.NYAYA_PADACCHEDA = window.NYAYA_PADACCHEDA || {};

  var EXTRA = {
    13: {
      sutraId: 13,
      words: [
        { dev: "शरीरान्तःसंचारी", iast: "śarīrāntaḥsañcārī", meaning: "circulating inside the body" },
        { dev: "वायुः", iast: "vāyuḥ", meaning: "air" },
        { dev: "प्राणः", iast: "prāṇaḥ", meaning: "vital breath (prāṇa)" },
        { dev: "सः", iast: "saḥ", meaning: "it (vital breath)" },
        { dev: "च", iast: "ca", meaning: "and" },
        { dev: "एकः", iast: "ekaḥ", meaning: "one" },
        { dev: "अपि", iast: "api", meaning: "although / even though" },
        { dev: "उपाधिभेदात्", iast: "upādhibhedāt", meaning: "owing to the difference in limiting adjuncts" },
        { dev: "प्राणापानादिसंज्ञाम्", iast: "prāṇāpānādisaṃjñām", meaning: "designations such as prāṇa, apāna, etc." },
        { dev: "लभते", iast: "labhate", meaning: "acquires / obtains" }
      ]
    },

    23: {
      sutraId: 23,
      words: [
        { dev: "रूपादिचतुष्टयम्", iast: "rūpādicatuṣṭayam", meaning: "the tetrad beginning with color (color, taste, smell, touch)" },
        { dev: "पृथिव्याम्", iast: "pṛthivyām", meaning: "in earth" },
        { dev: "पाकजम्", iast: "pākajam", meaning: "produced by heat / baking" },
        { dev: "अनित्यम्", iast: "anityam", meaning: "non-eternal" },
        { dev: "च", iast: "ca", meaning: "and" },
        { dev: "अन्यत्र", iast: "anyatra", meaning: "elsewhere (in water, fire, and air)" },
        { dev: "अपाकजम्", iast: "apākajam", meaning: "not produced by heat" },
        { dev: "नित्यम्", iast: "nityam", meaning: "eternal" },
        { dev: "अनित्यम् च", iast: "anityam ca", meaning: "and non-eternal" },
        { dev: "नित्यगतम्", iast: "nityagatam", meaning: "residing in eternal things (atoms)" },
        { dev: "अनित्यगतम्", iast: "anityagatam", meaning: "residing in non-eternal things (composite effects)" }
      ]
    },

    24: {
      sutraId: 24,
      words: [
        { dev: "एकत्वादि", iast: "ekatvādi", meaning: "'oneness' and the like" },
        { dev: "व्यवहारहेतुः", iast: "vyavahārahetuḥ", meaning: "cause of worldly usage / expression" },
        { dev: "संख्या", iast: "saṃkhyā", meaning: "number" },
        { dev: "सा", iast: "sā", meaning: "it (number)" },
        { dev: "नवद्रव्यवृत्तिः", iast: "navadravyavṛttiḥ", meaning: "residing in all nine substances" },
        { dev: "एकत्वादिपरार्धपर्यन्ता", iast: "ekatvādiparārdhaparyantā", meaning: "extending from unity up to parārdha (10^17)" },
        { dev: "एकत्वम्", iast: "ekatvam", meaning: "unity / oneness" },
        { dev: "नित्यम्", iast: "nityam", meaning: "eternal (in eternal substances)" },
        { dev: "अनित्यम् च", iast: "anityam ca", meaning: "and non-eternal (in non-eternal substances)" },
        { dev: "द्वित्वादिकम्", iast: "dvitvādikam", meaning: "duality and higher numbers" },
        { dev: "तु", iast: "tu", meaning: "however / on the other hand" },
        { dev: "सर्वत्र", iast: "sarvatra", meaning: "everywhere" },
        { dev: "अनित्यम् एव", iast: "anityam eva", meaning: "non-eternal only" }
      ]
    },

    25: {
      sutraId: 25,
      words: [
        { dev: "मानव्यवहार", iast: "mānavyavahāra", meaning: "of the usage of measurement" },
        { dev: "असाधारणकारणम्", iast: "asādhāraṇakāraṇam", meaning: "special / uncommon cause" },
        { dev: "परिमाणम्", iast: "parimāṇam", meaning: "dimension / magnitude" },
        { dev: "नवद्रव्यवृत्ति", iast: "navadravyavṛtti", meaning: "residing in all nine substances" },
        { dev: "तत्", iast: "tat", meaning: "that" },
        { dev: "चतुर्विधम्", iast: "caturvidham", meaning: "of four kinds" },
        { dev: "अणु", iast: "aṇu", meaning: "atomic / minute" },
        { dev: "महत्", iast: "mahat", meaning: "large / great" },
        { dev: "दीर्घम्", iast: "dīrgham", meaning: "long" },
        { dev: "ह्रस्वम्", iast: "hrasvam", meaning: "short" },
        { dev: "च इति", iast: "ca iti", meaning: "and thus" }
      ]
    },

    26: {
      sutraId: 26,
      words: [
        { dev: "पृथग्व्यवहार", iast: "pṛthagvyavahāra", meaning: "of the usage 'separate'" },
        { dev: "असाधारणकारणम्", iast: "asādhāraṇakāraṇam", meaning: "special / uncommon cause" },
        { dev: "पृथक्त्वम्", iast: "pṛthaktvam", meaning: "separateness" },
        { dev: "सर्वद्रव्यवृत्ति", iast: "sarvadravyavṛtti", meaning: "residing in all substances" }
      ]
    },

    27: {
      sutraId: 27,
      words: [
        { dev: "संयुक्तव्यवहार", iast: "saṃyuktavyavahāra", meaning: "of the usage 'conjoined'" },
        { dev: "हेतुः", iast: "hetuḥ", meaning: "cause" },
        { dev: "संयोगः", iast: "saṃyogaḥ", meaning: "conjunction / contact" },
        { dev: "सर्वद्रव्यवृत्तिः", iast: "sarvadravyavṛttiḥ", meaning: "residing in all substances" }
      ]
    },

    28: {
      sutraId: 28,
      words: [
        { dev: "संयोगनाशकः", iast: "saṃyoganāśakaḥ", meaning: "destroyer of conjunction" },
        { dev: "गुणः", iast: "guṇaḥ", meaning: "quality" },
        { dev: "विभागः", iast: "vibhāgaḥ", meaning: "disjunction / separation" },
        { dev: "सर्वद्रव्यवृत्तिः", iast: "sarvadravyavṛttiḥ", meaning: "residing in all substances" }
      ]
    },

    29: {
      sutraId: 29,
      words: [
        { dev: "परापरव्यवहार", iast: "parāparavyavahāra", meaning: "of the usages 'remote' and 'proximate'" },
        { dev: "असाधारणकारणे", iast: "asādhāraṇakāraṇe", meaning: "the two special causes" },
        { dev: "परत्वापरत्वे", iast: "paratvāparatve", meaning: "remoteness and proximity" },
        { dev: "पृथिव्यादिचतुष्टयमनोवृत्तिनी", iast: "pṛthivyādicatuṣṭayamanovṛttinī", meaning: "residing in the four elements (earth, water, fire, air) and mind" },
        { dev: "द्विविधे", iast: "dvividhe", meaning: "of two kinds (dual)" },
        { dev: "दिक्कृते", iast: "dikkṛte", meaning: "spatial (produced by space)" },
        { dev: "कालकृते", iast: "kālakṛte", meaning: "temporal (produced by time)" },
        { dev: "दूरस्थे", iast: "dūrasthe", meaning: "in what is situated at a distance (spatial remoteness)" },
        { dev: "समीपस्थे", iast: "samīpasthe", meaning: "in what is situated nearby (spatial proximity)" },
        { dev: "ज्येष्ठे", iast: "jyeṣṭhe", meaning: "in the older / elder (temporal remoteness)" },
        { dev: "कनिष्ठे", iast: "kaniṣṭhe", meaning: "in the younger (temporal proximity)" }
      ]
    },

    35: {
      sutraId: 35,
      words: [
        { dev: "यथार्थानुभवः", iast: "yathārthānubhavaḥ", meaning: "valid apprehension (pramā)" },
        { dev: "चतुर्विधः", iast: "caturvidhaḥ", meaning: "of four kinds" },
        { dev: "प्रत्यक्ष", iast: "pratyakṣa", meaning: "perception (perceptual cognition)" },
        { dev: "अनुमिति", iast: "anumiti", meaning: "inferential cognition" },
        { dev: "उपमिति", iast: "upamiti", meaning: "assimilative identification" },
        { dev: "शाब्द", iast: "śābda", meaning: "verbal comprehension" },
        { dev: "भेदात्", iast: "bhedāt", meaning: "due to the division into" },
        { dev: "तत्करणम् अपि", iast: "tatkaraṇam api", meaning: "its instrumental cause also" },
        { dev: "अनुमान", iast: "anumāna", meaning: "inference (instrument)" },
        { dev: "उपमान", iast: "upamāna", meaning: "comparison / analogy (instrument)" },
        { dev: "शब्द", iast: "śabda", meaning: "verbal testimony (instrument)" }
      ]
    },

    36: {
      sutraId: 36,
      words: [
        { dev: "असाधारणम्", iast: "asādhāraṇam", meaning: "uncommon / special" },
        { dev: "कारणम्", iast: "kāraṇam", meaning: "cause" },
        { dev: "करणम्", iast: "karaṇam", meaning: "instrumental cause (decisive trigger)" },
        { dev: "कार्यनियतपूर्ववृत्ति", iast: "kāryaniyatapūrvavṛtti", meaning: "invariably preceding the effect" },
        { dev: "कार्यम्", iast: "kāryam", meaning: "effect" },
        { dev: "प्रागभावप्रतियोगि", iast: "prāgabhāvapratiyogi", meaning: "counter-positive of its antecedent non-existence" }
      ]
    },

    38: {
      sutraId: 38,
      words: [
        { dev: "तत्र", iast: "tatra", meaning: "among them" },
        { dev: "प्रत्यक्षज्ञानकरणम्", iast: "pratyakṣajñānakaraṇam", meaning: "instrumental cause of perceptual cognition" },
        { dev: "प्रत्यक्षम्", iast: "pratyakṣam", meaning: "perception" },
        { dev: "इन्द्रियार्थसंनिकर्षजन्यम्", iast: "indriyārthasannikarṣajanyam", meaning: "produced by sense-object contact" },
        { dev: "ज्ञानम्", iast: "jñānam", meaning: "cognition" },
        { dev: "द्विविधम्", iast: "dvividham", meaning: "of two kinds" },
        { dev: "निर्विकल्पकम्", iast: "nirvikalpakam", meaning: "indeterminate (pre-conceptual)" },
        { dev: "सविकल्पकम्", iast: "savikalpakam", meaning: "determinate (conceptual)" },
        { dev: "निष्प्रकारकम्", iast: "niṣprakārakam", meaning: "devoid of a qualifier (prakāra)" },
        { dev: "इदं किञ्चित्", iast: "idaṃ kiñcit", meaning: "'this is something' (nirvikalpaka example)" },
        { dev: "सप्रकारकम्", iast: "saprakārakam", meaning: "possessing a qualifier" },
        { dev: "डित्थः अयम्", iast: "ḍitthaḥ ayam", meaning: "'this is Ḍittha' (name qualifier)" },
        { dev: "ब्राह्मणः अयम्", iast: "brāhmaṇaḥ ayam", meaning: "'this is a Brāhmaṇa' (universal qualifier)" },
        { dev: "श्यामः अयम्", iast: "śyāmaḥ ayam", meaning: "'this is dark' (quality qualifier)" },
        { dev: "पाचकः अयम्", iast: "pācakaḥ ayam", meaning: "'this is a cook' (action qualifier)" }
      ]
    },

    41: {
      sutraId: 41,
      words: [
        { dev: "अनुमानम्", iast: "anumānam", meaning: "inference" },
        { dev: "द्विविधम्", iast: "dvividham", meaning: "of two kinds" },
        { dev: "स्वार्थम्", iast: "svārtham", meaning: "for oneself (private inference)" },
        { dev: "परार्थम्", iast: "parārtham", meaning: "for others (public demonstration)" },
        { dev: "स्वानुमितिहेतुः", iast: "svānumitihetuḥ", meaning: "cause of one's own inferential cognition" },
        { dev: "भूयोदर्शनेन", iast: "bhūyodarśanena", meaning: "through repeated observation" },
        { dev: "महानसादौ", iast: "mahānasādau", meaning: "in a kitchen and elsewhere" },
        { dev: "व्याप्तिम् गृहीत्वा", iast: "vyāptim gṛhītvā", meaning: "having grasped invariable concomitance" },
        { dev: "पर्वतसमीपम् गतः", iast: "parvatasamīpam gataḥ", meaning: "gone near a mountain" },
        { dev: "सन्दिहानः", iast: "sandihānaḥ", meaning: "doubting (whether fire is present)" },
        { dev: "व्याप्तिम् स्मरति", iast: "vyāptim smarati", meaning: "remembers the concomitance ('where smoke, there fire')" },
        { dev: "लिङ्गपरामर्शः", iast: "liṅgaparāmarśaḥ", meaning: "subsumptive reflection on the inferential mark" },
        { dev: "अनुमितिः", iast: "anumitiḥ", meaning: "inferential cognition ('the mountain has fire')" },
        { dev: "परम् प्रतिबोधयितुम्", iast: "param pratibodhayitum", meaning: "in order to convince another person" },
        { dev: "पञ्चावयववाक्यम्", iast: "pañcāvayavavākyam", meaning: "five-membered syllogistic statement" },
        { dev: "प्रतिपादितात् लिङ्गात्", iast: "pratipāditāt liṅgāt", meaning: "from the mark thus communicated" }
      ]
    },

    43: {
      sutraId: 43,
      words: [
        { dev: "स्वार्थानुमिति", iast: "svārthānumiti", meaning: "inference for oneself" },
        { dev: "परार्थानुमित्योः", iast: "parārthānumityoḥ", meaning: "and of inference for others (dual)" },
        { dev: "लिङ्गपरामर्शः", iast: "liṅgaparāmarśaḥ", meaning: "subsumptive reflection on the inferential mark" },
        { dev: "एव", iast: "eva", meaning: "alone / indeed" },
        { dev: "करणम्", iast: "karaṇam", meaning: "instrumental cause" },
        { dev: "तस्मात्", iast: "tasmāt", meaning: "therefore" },
        { dev: "अनुमानम्", iast: "anumānam", meaning: "inference (anumāna-pramāṇa)" }
      ]
    },

    44: {
      sutraId: 44,
      words: [
        { dev: "लिङ्गम्", iast: "liṅgam", meaning: "inferential mark / probans (hetu)" },
        { dev: "त्रिविधम्", iast: "trividham", meaning: "of three kinds" },
        { dev: "अन्वयव्यतिरेकि", iast: "anvayavyatireki", meaning: "positive-negative (having both co-presence & co-absence)" },
        { dev: "केवलान्वयि", iast: "kevalānvayi", meaning: "purely positive (only positive concomitance)" },
        { dev: "केवलव्यतिरेकि", iast: "kevalavyatireki", meaning: "purely negative (only negative concomitance)" },
        { dev: "अन्वयव्याप्तिः", iast: "anvayavyāptiḥ", meaning: "positive concomitance ('where smoke, there fire — kitchen')" },
        { dev: "व्यतिरेकव्याप्तिः", iast: "vyatirekavyāptiḥ", meaning: "negative concomitance ('where no fire, no smoke — lake')" },
        { dev: "अन्वयमात्रव्याप्तिकम्", iast: "anvayamātravyāptikam", meaning: "having positive concomitance alone" },
        { dev: "घटः अभिधेयः", iast: "ghaṭaḥ abhidheyaḥ", meaning: "'a pot is nameable'" },
        { dev: "प्रमेयत्वात्", iast: "prameyatvāt", meaning: "'because it is knowable' (universally present sādhya)" },
        { dev: "व्यतिरेकमात्रव्याप्तिकम्", iast: "vyatirekamātravyāptikam", meaning: "having negative concomitance alone" },
        { dev: "पृथिवी इतरेभ्यः भिद्यते", iast: "pṛthivī itarebhyaḥ bhidyate", meaning: "'earth differs from all other things'" },
        { dev: "गन्धवत्त्वात्", iast: "gandhavattvāt", meaning: "'because it possesses smell'" },
        { dev: "अन्वयदृष्टान्तः नास्ति", iast: "anvayadṛṣṭāntaḥ nāsti", meaning: "no positive example exists" },
        { dev: "पृथिवीमात्रस्य पक्षत्वात्", iast: "pṛthivīmātrasya pakṣatvāt", meaning: "because earth in its entirety is the subject (pakṣa)" }
      ]
    },

    45: {
      sutraId: 45,
      words: [
        { dev: "सन्दिग्धसाध्यवान्", iast: "sandigdhasādhyavān", meaning: "that in which the probandum (sādhya) is doubtful" },
        { dev: "पक्षः", iast: "pakṣaḥ", meaning: "subject of inference" },
        { dev: "धूमवत्त्वे हेतौ", iast: "dhūmavattve hetau", meaning: "when having smoke is the probans" },
        { dev: "पर्वतः", iast: "parvataḥ", meaning: "the mountain (pakṣa example)" },
        { dev: "निश्चितसाध्यवान्", iast: "niścitasādhyavān", meaning: "that in which the probandum is ascertained" },
        { dev: "सपक्षः", iast: "sapakṣaḥ", meaning: "similar instance (homologue)" },
        { dev: "महानसम्", iast: "mahānasam", meaning: "a kitchen (sapakṣa example)" },
        { dev: "निश्चितसाध्याभाववान्", iast: "niścitasādhyābhāvavān", meaning: "that in which the absence of the probandum is ascertained" },
        { dev: "विपक्षः", iast: "vipakṣaḥ", meaning: "dissimilar instance (heterologue)" },
        { dev: "महाह्रदः", iast: "mahāhradaḥ", meaning: "a great lake (vipakṣa example)" }
      ]
    },

    50: {
      sutraId: 50,
      words: [
        { dev: "आकाङ्क्षादिरहितम्", iast: "ākāṅkṣādirahitam", meaning: "devoid of expectancy and the like" },
        { dev: "वाक्यम्", iast: "vākyam", meaning: "sentence" },
        { dev: "अप्रमाणम्", iast: "apramāṇam", meaning: "not a valid means of knowledge" },
        { dev: "गौः अश्वः पुरुषः हस्ती", iast: "gauḥ aśvaḥ puruṣaḥ hastī", meaning: "'cow, horse, man, elephant' (unrelated nouns)" },
        { dev: "आकाङ्क्षाविरहात्", iast: "ākāṅkṣāvirahāt", meaning: "due to the lack of syntactic expectancy" },
        { dev: "अग्निना सिञ्चेत्", iast: "agninā siñcet", meaning: "'one should sprinkle with fire' (contradictory)" },
        { dev: "योग्यताविरहात्", iast: "yogyatāvirahāt", meaning: "due to the lack of semantic compatibility" },
        { dev: "प्रहरे प्रहरे", iast: "prahare prahare", meaning: "at intervals of three hours (prahara)" },
        { dev: "असहोच्चारितानि", iast: "asahoccāritāni", meaning: "uttered separately (not together)" },
        { dev: "गाम् आनय", iast: "gām ānaya", meaning: "'bring the cow'" },
        { dev: "सांनिध्याभावात्", iast: "sānnidhyābhāvāt", meaning: "due to the absence of contiguity" }
      ]
    },

    51: {
      sutraId: 51,
      words: [
        { dev: "वाक्यम्", iast: "vākyam", meaning: "sentence" },
        { dev: "द्विविधम्", iast: "dvividham", meaning: "of two kinds" },
        { dev: "वैदिकम्", iast: "vaidikam", meaning: "Vedic (scriptural)" },
        { dev: "लौकिकम्", iast: "laukikam", meaning: "secular (worldly / human)" },
        { dev: "ईश्वरोक्तत्वात्", iast: "īśvaroktatvāt", meaning: "because it is uttered by the Supreme Lord (Īśvara)" },
        { dev: "सर्वम् एव", iast: "sarvam eva", meaning: "all without exception" },
        { dev: "प्रमाणम्", iast: "pramāṇam", meaning: "valid means of knowledge" },
        { dev: "आप्तोक्तम्", iast: "āptoktam", meaning: "spoken by a trustworthy person (āpta)" },
        { dev: "अन्यत्", iast: "anyat", meaning: "other (spoken by an untrustworthy speaker)" },
        { dev: "अप्रमाणम्", iast: "apramāṇam", meaning: "invalid" }
      ]
    },

    52: {
      sutraId: 52,
      words: [
        { dev: "वाक्यार्थज्ञानम्", iast: "vākyārthajñānam", meaning: "comprehension of sentence meaning" },
        { dev: "शब्दज्ञानम्", iast: "śabdajñānam", meaning: "verbal cognition (śābdabodha)" },
        { dev: "तत्करणम्", iast: "tatkaraṇam", meaning: "its instrumental cause" },
        { dev: "शब्दः", iast: "śabdaḥ", meaning: "verbal testimony (word / speech)" }
      ]
    },

    53: {
      sutraId: 53,
      words: [
        { dev: "अयथार्थानुभवः", iast: "ayathārthānubhavaḥ", meaning: "invalid apprehension" },
        { dev: "त्रिविधः", iast: "trividhaḥ", meaning: "of three kinds" },
        { dev: "संशय-विपर्यय-तर्क-भेदात्", iast: "saṃśaya-viparyaya-tarka-bhedāt", meaning: "by division into doubt, error, and hypothetical reasoning" },
        { dev: "एकस्मिन् धर्मिणि", iast: "ekasmin dharmiṇi", meaning: "in one and the same subject" },
        { dev: "विरुद्धनानाधर्मवैशिष्ट्यावगाहि", iast: "viruddhanānādharmavaiśiṣṭyāvagāhi", meaning: "apprehending mutually incompatible characteristics" },
        { dev: "संशयः", iast: "saṃśayaḥ", meaning: "doubt" },
        { dev: "स्थाणुः वा पुरुषः वा", iast: "sthāṇuḥ vā puruṣaḥ vā", meaning: "'is this a post or a man?' (doubt example)" },
        { dev: "मिथ्याज्ञानम्", iast: "mithyājñānam", meaning: "false / erroneous cognition" },
        { dev: "विपर्ययः", iast: "viparyayaḥ", meaning: "error (e.g., 'silver' in mother-of-pearl)" },
        { dev: "व्याप्यारोपेण", iast: "vyāpyāropeṇa", meaning: "through the superimposition of the pervaded" },
        { dev: "व्यापकारोपः", iast: "vyāpakāropaḥ", meaning: "superimposition of the pervader" },
        { dev: "तर्कः", iast: "tarkaḥ", meaning: "hypothetical reasoning / reductio ad absurdum" },
        { dev: "यदि वह्निः न स्यात्", iast: "yadi vahniḥ na syāt", meaning: "'if there were no fire'" },
        { dev: "तर्हि धूमः अपि न स्यात्", iast: "tarhi dhūmaḥ api na syāt", meaning: "'then there would be no smoke either'" }
      ]
    },

    54: {
      sutraId: 54,
      words: [
        { dev: "स्मृतिः", iast: "smṛtiḥ", meaning: "memory / recollection" },
        { dev: "अपि", iast: "api", meaning: "also" },
        { dev: "द्विविधा", iast: "dvividhā", meaning: "of two kinds" },
        { dev: "यथार्था", iast: "yathārthā", meaning: "valid / accurate" },
        { dev: "अयथार्था", iast: "ayathārthā", meaning: "invalid / inaccurate" },
        { dev: "प्रमाजन्या", iast: "pramājanyā", meaning: "produced by valid cognition (pramā)" },
        { dev: "अप्रमाजन्या", iast: "apramājanyā", meaning: "produced by invalid cognition (apramā)" }
      ]
    },

    55: {
      sutraId: 55,
      words: [
        { dev: "सर्वेषाम्", iast: "sarveṣām", meaning: "by all (beings)" },
        { dev: "अनुकूलतया", iast: "anukūlatayā", meaning: "as agreeable / favorable" },
        { dev: "वेदनीयम्", iast: "vedanīyam", meaning: "experienced / felt" },
        { dev: "सुखम्", iast: "sukham", meaning: "pleasure" }
      ]
    },

    56: {
      sutraId: 56,
      words: [
        { dev: "सर्वेषाम्", iast: "sarveṣām", meaning: "by all (beings)" },
        { dev: "प्रतिकूलतया", iast: "pratikūlatayā", meaning: "as disagreeable / unfavorable" },
        { dev: "वेदनीयम्", iast: "vedanīyam", meaning: "experienced / felt" },
        { dev: "दुःखम्", iast: "duḥkham", meaning: "pain / suffering" }
      ]
    },

    57: {
      sutraId: 57,
      words: [
        { dev: "इच्छा", iast: "icchā", meaning: "desire" },
        { dev: "कामः", iast: "kāmaḥ", meaning: "longing / wish" }
      ]
    },

    58: {
      sutraId: 58,
      words: [
        { dev: "क्रोधः", iast: "krodhaḥ", meaning: "anger / hostility" },
        { dev: "द्वेषः", iast: "dveṣaḥ", meaning: "aversion" }
      ]
    },

    59: {
      sutraId: 59,
      words: [
        { dev: "कृतिः", iast: "kṛtiḥ", meaning: "purposeful mental exertion / effortful action" },
        { dev: "प्रयत्नः", iast: "prayatnaḥ", meaning: "volition / effort" }
      ]
    },

    60: {
      sutraId: 60,
      words: [
        { dev: "विहितकर्मजन्यः", iast: "vihitakarmajanyaḥ", meaning: "produced by scripturally enjoined actions" },
        { dev: "धर्मः", iast: "dharmaḥ", meaning: "merit (virtue)" }
      ]
    },

    61: {
      sutraId: 61,
      words: [
        { dev: "निषिद्धकर्मजन्यः", iast: "niṣiddhakarmajanyaḥ", meaning: "produced by scripturally prohibited actions" },
        { dev: "तु", iast: "tu", meaning: "on the other hand / whereas" },
        { dev: "अधर्मः", iast: "adharmaḥ", meaning: "demerit (vice)" }
      ]
    },

    62: {
      sutraId: 62,
      words: [
        { dev: "बुद्ध्यादयः", iast: "buddhyādayaḥ", meaning: "the qualities beginning with cognition (buddhi through adharma)" },
        { dev: "अष्टौ", iast: "aṣṭau", meaning: "eight" },
        { dev: "आत्ममात्र", iast: "ātmamātra", meaning: "solely in the soul (ātman)" },
        { dev: "विशेषगुणाः", iast: "viśeṣaguṇāḥ", meaning: "specific / distinctive qualities" }
      ]
    },

    63: {
      sutraId: 63,
      words: [
        { dev: "बुद्धि", iast: "buddhi", meaning: "cognition" },
        { dev: "इच्छा", iast: "icchā", meaning: "desire" },
        { dev: "प्रयत्नाः", iast: "prayatnāḥ", meaning: "and volition / effort" },
        { dev: "द्विविधाः", iast: "dvividhāḥ", meaning: "of two kinds" },
        { dev: "नित्याः", iast: "nityāḥ", meaning: "eternal" },
        { dev: "अनित्याः च", iast: "anityāḥ ca", meaning: "and non-eternal" },
        { dev: "ईश्वरस्य", iast: "īśvarasya", meaning: "of the Supreme Lord (Īśvara)" },
        { dev: "जीवस्य", iast: "jīvasya", meaning: "of the individual soul (jīva)" }
      ]
    },

    64: {
      sutraId: 64,
      words: [
        { dev: "संस्कारः", iast: "saṃskāraḥ", meaning: "faculty / latent impression" },
        { dev: "त्रिविधः", iast: "trividhaḥ", meaning: "of three kinds" },
        { dev: "वेगः", iast: "vegaḥ", meaning: "momentum / speed" },
        { dev: "भावना", iast: "bhāvanā", meaning: "mental impression / memory-trace" },
        { dev: "स्थितिस्थापकः", iast: "sthitisthāpakaḥ", meaning: "elasticity" },
        { dev: "पृथिव्यादिचतुष्टयमनोवृत्तिः", iast: "pṛthivyādicatuṣṭayamanovṛttiḥ", meaning: "residing in the four elements and mind (vega)" },
        { dev: "अनुभवजन्या", iast: "anubhavajanyā", meaning: "produced by direct apprehension" },
        { dev: "स्मृतिहेतुः", iast: "smṛtihetuḥ", meaning: "cause of memory" },
        { dev: "आत्ममात्रवृत्तिः", iast: "ātmamātravṛttiḥ", meaning: "residing solely in the soul (bhāvanā)" },
        { dev: "अन्यथाकृतस्य", iast: "anyathākṛtasya", meaning: "of that which has been altered / bent" },
        { dev: "पुनः तदवस्थापकः", iast: "punaḥ tadavasthāpakaḥ", meaning: "restoring it again to its original state" },
        { dev: "कटादिपृथिवीवृत्तिः", iast: "kaṭādipṛthivīvṛttiḥ", meaning: "residing in earthy substances such as a mat" }
      ]
    },

    67: {
      sutraId: 67,
      words: [
        { dev: "नित्यद्रव्यवृत्तयः", iast: "nityadravyavṛttayaḥ", meaning: "residing in eternal substances" },
        { dev: "व्यावर्तकाः", iast: "vyāvartakāḥ", meaning: "ultimate differentiators (distinguishing factors)" },
        { dev: "विशेषाः", iast: "viśeṣāḥ", meaning: "particularities" }
      ]
    },

    70: {
      sutraId: 70,
      words: [
        { dev: "सर्वेषाम्", iast: "sarveṣām", meaning: "of all" },
        { dev: "पदार्थानाम्", iast: "padārthānām", meaning: "entities / categories" },
        { dev: "यथायथम्", iast: "yathāyatham", meaning: "duly / respectively" },
        { dev: "उक्तेषु", iast: "ukteṣu", meaning: "within those enumerated above" },
        { dev: "अन्तर्भावात्", iast: "antarbhāvāt", meaning: "because of inclusion" },
        { dev: "सप्त एव", iast: "sapta eva", meaning: "seven only" },
        { dev: "पदार्थाः", iast: "padārthāḥ", meaning: "categories" },
        { dev: "इति सिद्धम्", iast: "iti siddham", meaning: "thus it is established" }
      ]
    }
  };

  Object.keys(EXTRA).forEach(function (k) {
    window.NYAYA_PADACCHEDA[k] = EXTRA[k];
  });
})();
