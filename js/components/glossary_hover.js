/* ============================================================================
   NYĀYA GLOSSARY HOVER ENGINE (glossary_hover.js)
   Converts IAST/Roman Sanskrit terms in English prose into Devanāgarī and
   annotates difficult philosophical English words with hover-only tooltips.
   Exposes window.NYAYA_GLOSSARY.
   ============================================================================ */
(function (global) {
  'use strict';

  /* --------------------------------------------------------------------------
     1. SANSKRIT LEXICON (Devanāgarī, IAST, optional Padaccheda/Split, Meaning)
     -------------------------------------------------------------------------- */
  var SANSKRIT_ENTRIES = {
    // Core Treatise & Framework
    tarkasamgraha: {
      dev: 'तर्कसङ्ग्रहः',
      iast: 'Tarkasaṃgraha',
      split: 'तर्क + सङ्ग्रहः',
      meaning: 'Compendium of Logic — Annambhaṭṭa’s classic primer of Nyāya-Vaiśeṣika philosophy.',
      aliases: ['Tarkasaṃgraha']
    },
    nyaya_vaisesika: {
      dev: 'न्यायवैशेषिकम्',
      iast: 'Nyāya-Vaiśeṣika',
      split: 'न्याय + वैशेषिकम्',
      meaning: 'The syncretic school uniting Nyāya epistemology/logic with Vaiśeṣika ontology.',
      aliases: ['Nyāya-Vaiśeṣika']
    },
    navya_nyaya: {
      dev: 'नव्यन्यायः',
      iast: 'Navya-Nyāya',
      split: 'नव्य + न्यायः',
      meaning: 'The “New Logic” tradition characterized by ultra-precise technical definitions.',
      aliases: ['Navya-Nyāya']
    },
    nyayasutra: {
      dev: 'न्यायसूत्रम्',
      iast: 'Nyāyasūtra',
      split: 'न्याय + सूत्रम्',
      meaning: 'The foundational aphorisms of the Nyāya school composed by Sage Gautama.',
      aliases: ['Nyāyasūtra']
    },
    nyaya: {
      dev: 'न्यायः',
      iast: 'Nyāya',
      meaning: 'The classical Indian school of logic, epistemology, and rational inquiry.',
      aliases: ['Nyāya']
    },
    vaisesika: {
      dev: 'वैशेषिकम्',
      iast: 'Vaiśeṣika',
      devPlural: 'वैशेषिकाः',
      meaning: 'The classical atomistic school of ontology founded by Sage Kaṇāda.',
      aliases: ['Vaiśeṣika', 'Vaiśeṣikas']
    },
    mangalacarana: {
      dev: 'मङ्गलाचरणम्',
      iast: 'Maṅgalācaraṇa',
      split: 'मङ्गल + आचरणम्',
      meaning: 'An auspicious opening invocation performed to remove obstacles to completing a treatise.',
      aliases: ['Maṅgalācaraṇa']
    },
    visvesa: {
      dev: 'विश्वेशः',
      iast: 'Viśveśa',
      split: 'विश्व + ईशः',
      meaning: 'Lord of the Universe — the Supreme Deity invoked at the start of Tarkasaṃgraha.',
      aliases: ['Viśveśa']
    },
    anubandha_catustaya: {
      dev: 'अनुबन्धचतुष्टयम्',
      iast: 'Anubandha-catuṣṭaya',
      split: 'अनुबन्ध + चतुष्टयम्',
      meaning: 'The four preliminary requisites of a treatise: audience, subject, purpose, and relation.',
      aliases: ['Anubandha-catuṣṭaya']
    },
    balah: {
      dev: 'बालाः',
      iast: 'bālāḥ',
      meaning: 'Beginners or students newly entering the disciplined study of Nyāya logic.',
      aliases: ['bālāḥ']
    },
    sukhabodha: {
      dev: 'सुखबोधः',
      iast: 'sukhabodha',
      split: 'सुख + बोधः',
      meaning: 'Easy, clear, and effortless comprehension of a philosophical subject.',
      aliases: ['sukhabodha']
    },
    samanatantra: {
      dev: 'समानतन्त्रम्',
      iast: 'samānatantra',
      split: 'समान + तन्त्रम्',
      meaning: 'Allied or sister philosophical systems (Nyāya and Vaiśeṣika) that share core doctrines.',
      aliases: ['samānatantra']
    },
    tattva_jnana: {
      dev: 'तत्त्वज्ञानम्',
      iast: 'tattva-jñāna',
      split: 'तत्त्व + ज्ञानम्',
      meaning: 'True knowledge of reality as it actually is, which dispels fundamental ignorance.',
      aliases: ['Tattva-jñāna', 'tattva-jñāna']
    },
    mithya_jnana: {
      dev: 'मिथ्याज्ञानम्',
      iast: 'mithyā-jñāna',
      split: 'मिथ्या + ज्ञानम्',
      meaning: 'False cognition or misconception about the nature of the self and reality.',
      aliases: ['mithyā-jñāna']
    },
    nihsreyasa: {
      dev: 'निःश्रेयसम्',
      iast: 'niḥśreyasa',
      split: 'निः + श्रेयसम्',
      meaning: 'The highest good or ultimate liberation (mokṣa) from the cycle of suffering.',
      aliases: ['Niḥśreyasa', 'niḥśreyasa']
    },
    mahamahopadhyaya: {
      dev: 'महामहोपाध्यायः',
      iast: 'Mahāmahopādhyāya',
      split: 'महा + महा + उपाध्यायः',
      meaning: 'Traditional honorific title meaning “Great Teacher of Great Teachers.”',
      aliases: ['Mahāmahopādhyāya']
    },
    sri: {
      dev: 'श्री',
      iast: 'Śrī',
      meaning: 'Auspicious honorific prefix denoting reverence and spiritual splendor.',
      aliases: ['Śrī']
    },
    kanada: {
      dev: 'कणादः',
      iast: 'Kaṇāda',
      split: 'कण + अदः',
      meaning: 'Founder of the Vaiśeṣika school and author of the Vaiśeṣikasūtra.',
      aliases: ['Kaṇāda']
    },
    carvaka: {
      dev: 'चार्वाकः',
      iast: 'Cārvāka',
      meaning: 'The classical Indian materialist school accepting only direct perception and four elements.',
      aliases: ['Cārvāka']
    },
    mimamsa: {
      dev: 'मीमांसा',
      iast: 'Mīmāṃsā',
      devPlural: 'मीमांसकाः',
      meaning: 'The Vedic hermeneutics school emphasizing ritual injunction and eternal scriptural sound.',
      aliases: ['Mīmāṃsā', 'Mīmāṃsakas']
    },
    samkhya: {
      dev: 'साङ्ख्यम्',
      iast: 'Sāṃkhya',
      meaning: 'The dualistic classical school distinguishing pure consciousness (Puruṣa) from matter (Prakṛti).',
      aliases: ['Sāṃkhya']
    },
    apoha: {
      dev: 'अपोहः',
      iast: 'Apoha',
      split: 'अप + ऊहः',
      meaning: 'Buddhist nominalist theory that words signify meaning solely by excluding what they are not.',
      aliases: ['Apoha']
    },

    // Seven Padārthas (Categories)
    saptapadartha: {
      dev: 'सप्तपदार्थाः',
      iast: 'saptapadārthāḥ',
      split: 'सप्त + पदार्थाः',
      meaning: 'The seven fundamental categories of reality in Vaiśeṣika ontology.',
      aliases: ['saptapadārthāḥ', 'saptapadārtha']
    },
    padartha: {
      dev: 'पदार्थः',
      iast: 'padārtha',
      devPlural: 'पदार्थाः',
      split: 'पद + अर्थः',
      meaning: 'A fundamental category of reality; literally, “the referent of a word.”',
      aliases: ['padārtha', 'padārthas']
    },
    dravya: {
      dev: 'द्रव्यम्',
      iast: 'dravya',
      devPlural: 'द्रव्याणि',
      meaning: 'Substance — the independent substratum in which qualities and actions inhere.',
      aliases: ['dravya', 'dravyas']
    },
    dravyatva: {
      dev: 'द्रव्यत्वम्',
      iast: 'dravyatva',
      split: 'द्रव्य + त्वम्',
      meaning: 'Substanceness — the universal common to all nine substances.',
      aliases: ['dravyatva']
    },
    guna: {
      dev: 'गुणः',
      iast: 'guṇa',
      devPlural: 'गुणाः',
      meaning: 'Quality — a passive attribute that inheres in a substance without possessing qualities itself.',
      aliases: ['guṇa', 'guṇas']
    },
    visesa_guna: {
      dev: 'विशेषगुणः',
      iast: 'viśeṣaguṇa',
      devPlural: 'विशेषगुणाः',
      split: 'विशेष + गुणः',
      meaning: 'Specific quality — a quality unique to one or a few specific substances (e.g., smell in earth).',
      aliases: ['viśeṣaguṇa', 'viśeṣaguṇas']
    },
    gunasraya: {
      dev: 'गुणाश्रयः',
      iast: 'guṇāśraya',
      split: 'गुण + आश्रयः',
      meaning: 'Substratum of qualities — a defining mark of substance (dravya).',
      aliases: ['guṇāśraya']
    },
    agantuka_guna: {
      dev: 'आगन्तुकगुणः',
      iast: 'āgantuka-guṇa',
      split: 'आगन्तुक + गुणः',
      meaning: 'Adventitious quality — a non-essential attribute that arises contingently, like cognition in the soul.',
      aliases: ['āgantuka-guṇa']
    },
    karma: {
      dev: 'कर्म',
      iast: 'karma',
      meaning: 'Action or motion — the dynamic category residing solely in corporeal substances.',
      aliases: ['karma']
    },
    samanya: {
      dev: 'सामान्यम्',
      iast: 'sāmānya',
      meaning: 'Universal or generality — an eternal, singular class-essence inhering in many individuals.',
      aliases: ['sāmānya']
    },
    para_samanya: {
      dev: 'परसामान्यम्',
      iast: 'para-sāmānya',
      split: 'पर + सामान्यम्',
      meaning: 'The highest universal (Sattā / Existence) that pervades all substances, qualities, and actions.',
      aliases: ['para-sāmānya']
    },
    jati: {
      dev: 'जातिः',
      iast: 'jāti',
      meaning: 'Natural class-universal (synonym of sāmānya), such as cowness or substanceness.',
      aliases: ['jāti']
    },
    jatibadhaka: {
      dev: 'जातिबाधकः',
      iast: 'jātibādhaka',
      devPlural: 'जातिबाधकाः',
      split: 'जाति + बाधकः',
      meaning: 'Impediment to a genuine universal — Udayana’s six conditions blocking false universals.',
      aliases: ['jātibādhaka', 'jātibādhakas']
    },
    satta: {
      dev: 'सत्ता',
      iast: 'sattā',
      meaning: 'Existence or Being — the supreme universal (para-sāmānya) uniting substance, quality, and action.',
      aliases: ['sattā', 'Sattā']
    },
    gotva: {
      dev: 'गोत्वम्',
      iast: 'gotva',
      split: 'गो + त्वम्',
      meaning: 'Cowness — the stock Nyāya example of a lower universal inhering in all cows.',
      aliases: ['gotva']
    },
    visesa: {
      dev: 'विशेषः',
      iast: 'viśeṣa',
      devPlural: 'विशेषाः',
      meaning: 'Ultimate particularity — the self-differentiating feature distinguishing eternal substances.',
      aliases: ['viśeṣa', 'viśeṣas']
    },
    svato_vyavartaka: {
      dev: 'स्वतोव्यावर्तकः',
      iast: 'svato-vyāvartaka',
      split: 'स्वतः + व्यावर्तकः',
      meaning: 'Self-differentiating — able to distinguish itself without needing another differentiator.',
      aliases: ['svato-vyāvartaka']
    },
    samavaya: {
      dev: 'समवायः',
      iast: 'samavāya',
      meaning: 'Inherence — the single, eternal, inseparable relation binding whole and parts, substance and quality.',
      aliases: ['samavāya', 'Samavāya']
    },
    ayutasiddha: {
      dev: 'अयुतसिद्धम्',
      iast: 'ayutasiddha',
      split: 'अ + युत + सिद्धम्',
      meaning: 'Inseparably related — pairs of entities where one cannot exist apart from the other.',
      aliases: ['ayutasiddha']
    },
    yutasiddha: {
      dev: 'युतसिद्धम्',
      iast: 'yutasiddha',
      split: 'युत + सिद्धम्',
      meaning: 'Separately existing — entities capable of existing independently before coming into contact.',
      aliases: ['yutasiddha']
    },
    abhava: {
      dev: 'अभावः',
      iast: 'abhāva',
      split: 'अ + भावः',
      meaning: 'Non-existence or absence — the seventh objective category of reality in Nyāya-Vaiśeṣika.',
      aliases: ['abhāva']
    },
    pragabhava: {
      dev: 'प्रागभावः',
      iast: 'prāgabhāva',
      split: 'प्राक् + अभावः',
      meaning: 'Prior non-existence — beginningless absence of an effect before its production, ended upon creation.',
      aliases: ['prāgabhāva', 'Prāgabhāva']
    },
    pradhvamsabhava: {
      dev: 'प्रध्वंसाभावः',
      iast: 'pradhvaṃsābhāva',
      split: 'प्रध्वंस + अभावः',
      meaning: 'Posterior non-existence — absence of an object after its destruction; has a beginning but no end.',
      aliases: ['pradhvaṃsābhāva', 'pradhvaṃsa', 'Pradhvaṃsa']
    },
    atyantabhava: {
      dev: 'अत्यन्ताभावः',
      iast: 'atyantābhāva',
      split: 'अत्यन्त + अभावः',
      meaning: 'Absolute non-existence — timeless absence of a thing across past, present, and future.',
      aliases: ['atyantābhāva', 'Atyantābhāva']
    },
    anyonyabhava: {
      dev: 'अन्योन्याभावः',
      iast: 'anyonyābhāva',
      split: 'अन्योन्य + अभावः',
      meaning: 'Mutual non-existence — the difference between two distinct entities (“a pot is not a cloth”).',
      aliases: ['anyonyābhāva', 'Anyonyābhāva']
    },
    samsarga: {
      dev: 'संसर्गः',
      iast: 'saṃsarga',
      meaning: 'Relational connection (such as contact or inherence) negated in relational absence.',
      aliases: ['saṃsarga']
    },
    tadatmya: {
      dev: 'तादात्म्यम्',
      iast: 'tādātmya',
      split: 'तत् + आत्म्यम्',
      meaning: 'Identity — the relation negated in mutual non-existence (anyonyābhāva).',
      aliases: ['tādātmya']
    },
    pratiyogi: {
      dev: 'प्रतियोगी',
      iast: 'pratiyogī',
      split: 'प्रति + योगी',
      meaning: 'Counter-positive — the specific entity whose absence is being asserted (e.g., pot in “absence of pot”).',
      aliases: ['pratiyogī']
    },

    // Nine Substances (Dravyas)
    prthivi: {
      dev: 'पृथिवी',
      iast: 'pṛthivī',
      meaning: 'Earth — the substance uniquely characterized by the quality of smell (gandha).',
      aliases: ['pṛthivī']
    },
    ap: {
      dev: 'अप्',
      iast: 'ap',
      meaning: 'Water — the substance uniquely characterized by natural cold touch (śīta-sparśa).',
      aliases: ['ap'],
      parenOnly: true
    },
    ap_avayavas: {
      dev: 'अप-अवयवाः',
      iast: 'ap-avayavas',
      split: 'अप् + अवयवाः',
      meaning: 'Water particles that bind earthy dust or flour together through viscidity (sneha).',
      aliases: ['ap-avayavas']
    },
    parthiva_avayavas: {
      dev: 'पार्थिवावयवाः',
      iast: 'pārthiva-avayavas',
      split: 'पार्थिव + अवयवाः',
      meaning: 'Earthy constituent particles that impart secondary taste or smell to other substances.',
      aliases: ['pārthiva-avayavas']
    },
    tejas: {
      dev: 'तेजस्',
      iast: 'tejas',
      meaning: 'Light or fire — the substance uniquely characterized by hot touch (uṣṇa-sparśa).',
      aliases: ['tejas']
    },
    vayu: {
      dev: 'वायुः',
      iast: 'vāyu',
      meaning: 'Air — the colorless substance characterized by neither-hot-nor-cool touch.',
      aliases: ['vāyu', 'Vāyu']
    },
    akasa: {
      dev: 'आकाशः',
      iast: 'ākāśa',
      meaning: 'Ether or space-medium — the single, eternal, all-pervading substratum of sound.',
      aliases: ['ākāśa']
    },
    kala: {
      dev: 'कालः',
      iast: 'kāla',
      meaning: 'Time — the single, eternal, all-pervading substance explaining past, present, and future.',
      aliases: ['kāla']
    },
    dik: {
      dev: 'दिक्',
      iast: 'dik',
      meaning: 'Spatial direction — the single, eternal, all-pervading substance explaining east, west, far, and near.',
      aliases: ['dik']
    },
    atman: {
      dev: 'आत्मन्',
      iast: 'ātman',
      meaning: 'Soul or Self — the eternal substratum of cognition, divided into Supreme Soul and individual souls.',
      aliases: ['ātman', 'Ātman', 'ātmā']
    },
    paramatman: {
      dev: 'परमात्मन्',
      iast: 'Paramātman',
      split: 'परम + आत्मन्',
      meaning: 'The Supreme Soul (Īśvara) — singular, omniscient, and the efficient creator of the cosmos.',
      aliases: ['Paramātman']
    },
    jivatman: {
      dev: 'जीवात्मन्',
      iast: 'Jīvātman',
      devPlural: 'जीवात्मानः',
      split: 'जीव + आत्मन्',
      meaning: 'The individual soul — distinct in each body, eternal, all-pervading, and subject to karma.',
      aliases: ['Jīvātman', 'Jīvātmans']
    },
    jiva: {
      dev: 'जीवः',
      iast: 'jīva',
      devPlural: 'जीवाः',
      meaning: 'An individual embodied soul experiencing pleasure, pain, and karmic fruit.',
      aliases: ['jīva', 'jīvas']
    },
    isvara: {
      dev: 'ईश्वरः',
      iast: 'Īśvara',
      meaning: 'God, the Supreme Soul — singular, omniscient, eternal, and author of the Vedas.',
      aliases: ['Īśvara']
    },
    isvara_samketa: {
      dev: 'ईश्वरसङ्केतः',
      iast: 'Īśvara-saṃketa',
      split: 'ईश्वर + सङ्केतः',
      meaning: 'Divine convention — God’s will establishing the denotative power (śakti) of words.',
      aliases: ['Īśvara-saṃketa']
    },
    manas: {
      dev: 'मनस्',
      iast: 'manas',
      meaning: 'Mind — the eternal, atomic internal sense organ mediating cognition, pleasure, and pain.',
      aliases: ['manas']
    },
    antarindriya: {
      dev: 'अन्तरिन्द्रियम्',
      iast: 'antarindriya',
      split: 'अन्तः + इन्द्रियम्',
      meaning: 'Internal sense organ — the mind (manas), which directly perceives inner mental states.',
      aliases: ['antarindriya']
    },
    jnanadhikarana: {
      dev: 'ज्ञानाधिकरणम्',
      iast: 'jñānādhikaraṇa',
      split: 'ज्ञान + अधिकरणम्',
      meaning: 'Substratum of cognition — the defining characteristic of the Soul (Ātman).',
      aliases: ['jñānādhikaraṇa']
    },
    yugapajjnananutpatti: {
      dev: 'युगपज्ज्ञानानुत्पत्तिः',
      iast: 'yugapajjñānānutpatti',
      split: 'युगपत् + ज्ञान + अनुत्पत्तिः',
      meaning: 'Non-simultaneity of cognitions — the key proof that the mind (manas) is atomic in size.',
      aliases: ['yugapajjñānānutpatti']
    },
    atma_manah_samyoga: {
      dev: 'आत्ममनःसंयोगः',
      iast: 'ātma-manaḥ-saṃyoga',
      split: 'आत्म + मनः + संयोगः',
      meaning: 'Conjunction of Soul and Mind — the non-inherent cause required for every cognition.',
      aliases: ['ātma-manaḥ-saṃyoga']
    },

    // Atomism, Body, Senses & Subtypes of Elements
    paramanu: {
      dev: 'परमाणुः',
      iast: 'paramāṇu',
      devPlural: 'परमाणवः',
      split: 'परम + अणुः',
      meaning: 'Ultimate atom — an eternal, partless, imperceptible constituent of earth, water, fire, and air.',
      aliases: ['paramāṇu', 'paramāṇus']
    },
    dvyanuka: {
      dev: 'द्व्यणुकम्',
      iast: 'dvyaṇuka',
      split: 'द्वि + अणुकम्',
      meaning: 'Dyad — an imperceptible composite formed by the conjunction of two ultimate atoms.',
      aliases: ['dvyaṇuka']
    },
    tryanuka: {
      dev: 'त्र्यणुकम्',
      iast: 'tryaṇuka',
      split: 'त्रि + अणुकम्',
      meaning: 'Triad — the smallest perceptible macroscopic particle, formed from three dyads.',
      aliases: ['tryaṇuka']
    },
    anu: {
      dev: 'अणुः',
      iast: 'aṇu',
      meaning: 'Atomic or minute magnitude — the infinitesimal dimension of atoms and the mind.',
      aliases: ['aṇu']
    },
    parimandalya: {
      dev: 'पारिमाण्डल्यम्',
      iast: 'pārimāṇḍalya',
      meaning: 'Globular infinitesimal dimension unique to eternal atoms (paramāṇus).',
      aliases: ['pārimāṇḍalya']
    },
    parama_mahat: {
      dev: 'परममहत्',
      iast: 'parama-mahat',
      split: 'परम + महत्',
      meaning: 'Infinite all-pervading magnitude belonging to ākāśa, time, space, and soul.',
      aliases: ['parama-mahat']
    },
    mahat: {
      dev: 'महत्',
      iast: 'mahat',
      meaning: 'Large or macroscopic magnitude, beginning with the triad (tryaṇuka).',
      aliases: ['mahat']
    },
    dirgha: {
      dev: 'दीर्घम्',
      iast: 'dīrgha',
      meaning: 'Long dimension — one of the four kinds of magnitude (parimāṇa).',
      aliases: ['dīrgha']
    },
    hrasva: {
      dev: 'ह्रस्वम्',
      iast: 'hrasva',
      meaning: 'Short dimension — one of the four kinds of magnitude (parimāṇa).',
      aliases: ['hrasva']
    },
    vibhu: {
      dev: 'विभुः',
      iast: 'vibhu',
      meaning: 'All-pervading or ubiquitous — present everywhere simultaneously (ākāśa, kāla, dik, ātman).',
      aliases: ['vibhu']
    },
    murta: {
      dev: 'मूर्तम्',
      iast: 'mūrta',
      meaning: 'Corporeal or having finite dimension — capable of motion (earth, water, fire, air, mind).',
      aliases: ['mūrta']
    },
    avayava: {
      dev: 'अवयवः',
      iast: 'avayava',
      devPlural: 'अवयवाः',
      meaning: 'Constituent part of a composite whole (or one of the five limbs of a Nyāya syllogism).',
      aliases: ['avayava', 'avayavas']
    },
    avayavi: {
      dev: 'अवयवी',
      iast: 'avayavī',
      meaning: 'The composite whole — a newly emergent entity inhering in its constituent parts.',
      aliases: ['avayavī']
    },
    sarira: {
      dev: 'शरीरम्',
      iast: 'śarīra',
      meaning: 'Physical body — the locus of the soul’s experience of pleasure and pain.',
      aliases: ['śarīra']
    },
    indriya: {
      dev: 'इन्द्रियम्',
      iast: 'indriya',
      devPlural: 'इन्द्रियाणि',
      meaning: 'Sense organ — an instrument of direct perceptual cognition.',
      aliases: ['indriya', 'indriyas']
    },
    visaya: {
      dev: 'विषयः',
      iast: 'viṣaya',
      meaning: 'External object of experience or the content apprehended by a cognition.',
      aliases: ['viṣaya']
    },
    ghrana: {
      dev: 'घ्राणम्',
      iast: 'ghrāṇa',
      meaning: 'Olfactory sense organ (nose) — earthy in nature, apprehending smell.',
      aliases: ['ghrāṇa']
    },
    rasana: {
      dev: 'रसनम्',
      iast: 'rasana',
      meaning: 'Gustatory sense organ (tongue) — watery in nature, apprehending taste.',
      aliases: ['rasana']
    },
    caksus: {
      dev: 'चक्षुस्',
      iast: 'cakṣus',
      meaning: 'Visual sense organ (eye) — luminous/fiery in nature, apprehending color and form.',
      aliases: ['cakṣus']
    },
    tvak: {
      dev: 'त्वक्',
      iast: 'tvak',
      meaning: 'Tactile sense organ (skin) — airy in nature, pervading the body to apprehend touch.',
      aliases: ['tvak']
    },
    srotra: {
      dev: 'श्रोत्रम्',
      iast: 'śrotra',
      meaning: 'Auditory sense organ — the ākāśa enclosed within the ear-cavity, apprehending sound.',
      aliases: ['śrotra']
    },
    nayana_rasmi: {
      dev: 'नयनरश्मिः',
      iast: 'nayana-raśmi',
      split: 'नयन + रश्मिः',
      meaning: 'Visual ray — the subtle ray of light projected from the eye to contact distant objects.',
      aliases: ['nayana-raśmi']
    },
    prapyakaritva: {
      dev: 'प्राप्यकारित्वम्',
      iast: 'prāpyakāritva',
      split: 'प्राप्य + कारित्वम्',
      meaning: 'Direct-contact theory of perception — senses must physically reach their object to perceive it.',
      aliases: ['prāpyakāritva']
    },
    atindriya: {
      dev: 'अतीन्द्रियम्',
      iast: 'atīndriya',
      split: 'अति + इन्द्रियम्',
      meaning: 'Supersensible or imperceptible — beyond the reach of ordinary external sense organs.',
      aliases: ['atīndriya']
    },
    bhauma: {
      dev: 'भौमम्',
      iast: 'bhauma',
      meaning: 'Earthly fire — light/fire fueled by terrestrial wood or fuel.',
      aliases: ['bhauma']
    },
    divya: {
      dev: 'दिव्यम्',
      iast: 'divya',
      meaning: 'Celestial fire — light/fire fueled by water, such as lightning and solar radiance.',
      aliases: ['divya']
    },
    audarya: {
      dev: 'औदर्यम्',
      iast: 'audarya',
      meaning: 'Gastric fire — the internal digestive heat that metabolizes food and drink.',
      aliases: ['audarya']
    },
    akaraja: {
      dev: 'आकरजम्',
      iast: 'ākaraja',
      split: 'आकर + जम्',
      meaning: 'Mineral fire — luminous metallic substances such as gold mined from the earth.',
      aliases: ['ākaraja']
    },
    adityaloka: {
      dev: 'आदित्यलोकः',
      iast: 'Ādityaloka',
      split: 'आदित्य + लोकः',
      meaning: 'The solar realm — the cosmic region of fiery/luminous bodies.',
      aliases: ['Ādityaloka']
    },
    varuna: {
      dev: 'वरुणः',
      iast: 'Varuṇa',
      meaning: 'The cosmic deity presiding over the watery realm (Varuṇaloka).',
      aliases: ['Varuṇa']
    },
    prana: {
      dev: 'प्राणः',
      iast: 'prāṇa',
      meaning: 'Vital breath — air functioning inside a living body to sustain physiological life.',
      aliases: ['prāṇa']
    },
    apana: {
      dev: 'अपानः',
      iast: 'apāna',
      meaning: 'Downward-moving vital air governing elimination and lower bodily functions.',
      aliases: ['apāna']
    },
    vyana: {
      dev: 'व्यानः',
      iast: 'vyāna',
      meaning: 'Pervasive vital air circulating throughout the entire body.',
      aliases: ['vyāna']
    },
    udana: {
      dev: 'उदानः',
      iast: 'udāna',
      meaning: 'Upward-moving vital air governing speech, effort, and upward movement.',
      aliases: ['udāna']
    },
    samana: {
      dev: 'समानः',
      iast: 'samāna',
      meaning: 'Equalizing vital air aiding digestion and nutrient assimilation.',
      aliases: ['samāna']
    },

    // 24 Qualities (Guṇas) & Related Concepts
    rupa: {
      dev: 'रूपम्',
      iast: 'rūpa',
      meaning: 'Color or visible form — the quality apprehended solely by the visual sense (cakṣus).',
      aliases: ['rūpa']
    },
    udbhuta_rupa: {
      dev: 'उद्भूतरूपम्',
      iast: 'udbhūta-rūpa',
      split: 'उद्भूत + रूपम्',
      meaning: 'Manifest color — visible color required for an object to be perceived by the eye.',
      aliases: ['udbhūta-rūpa']
    },
    citra_rupa: {
      dev: 'चित्ररूपम्',
      iast: 'citra-rūpa',
      split: 'चित्र + रूपम्',
      meaning: 'Variegated color — treated in Nyāya as a single distinct color belonging to a multi-colored whole.',
      aliases: ['citra-rūpa', 'citra']
    },
    rupatva: {
      dev: 'रूपत्वम्',
      iast: 'rūpatva',
      split: 'रूप + त्वम्',
      meaning: 'Colorness — the universal inhering in all instances of color.',
      aliases: ['rūpatva']
    },
    rasa: {
      dev: 'रसः',
      iast: 'rasa',
      meaning: 'Taste — the sixfold quality (sweet, sour, salty, bitter, pungent, astringent) grasped by the tongue.',
      aliases: ['rasa']
    },
    gandha: {
      dev: 'गन्धः',
      iast: 'gandha',
      meaning: 'Smell — the defining quality of earth, apprehended solely by the nose.',
      aliases: ['gandha']
    },
    sparsa: {
      dev: 'स्पर्शः',
      iast: 'sparśa',
      meaning: 'Touch — the quality apprehended solely by the tactile organ (cool, hot, or temperate).',
      aliases: ['sparśa']
    },
    sita_sparsa: {
      dev: 'शीतस्पर्शः',
      iast: 'śīta-sparśa',
      split: 'शीत + स्पर्शः',
      meaning: 'Cold touch — the unique defining quality of water (ap).',
      aliases: ['śīta-sparśa']
    },
    anusnasita: {
      dev: 'अनुष्णाशीतः',
      iast: 'anuṣṇāśīta',
      split: 'अन् + उष्ण + अशीतः',
      meaning: 'Neither hot nor cold — the temperate touch characteristic of earth and air.',
      aliases: ['anuṣṇāśīta']
    },
    pakaja: {
      dev: 'पाकजम्',
      iast: 'pākaja',
      split: 'पाक + जम्',
      meaning: 'Produced by heat/baking — chemical change of color, taste, smell, or touch in earthy atoms.',
      aliases: ['pākaja']
    },
    apakaja: {
      dev: 'अपाकजम्',
      iast: 'apākaja',
      split: 'अ + पाक + जम्',
      meaning: 'Not produced by heat — qualities in water, fire, and air unaffected by baking.',
      aliases: ['apākaja']
    },
    pilupakavada: {
      dev: 'पीलुपाकवादः',
      iast: 'Pīlupākavāda',
      split: 'पीलु + पाक + वादः',
      meaning: 'Vaiśeṣika doctrine that heat decomposes a clay pot into individual atoms (pīlu) before baking them.',
      aliases: ['Pīlupākavāda']
    },
    pilu: {
      dev: 'पीलुः',
      iast: 'pīlu',
      meaning: 'An individual atom (paramāṇu) undergoing transformation by heat in Vaiśeṣika chemistry.',
      aliases: ['pīlu']
    },
    samkhya_guna: {
      dev: 'सङ्ख्या',
      iast: 'saṃkhyā',
      meaning: 'Number — the quality serving as the basis for counting from one up to parārdha.',
      aliases: ['saṃkhyā']
    },
    ekatva: {
      dev: 'एकत्वम्',
      iast: 'ekatva',
      split: 'एक + त्वम्',
      meaning: 'Oneness or unity — eternal in eternal substances and non-eternal in composite things.',
      aliases: ['ekatva']
    },
    dvitva: {
      dev: 'द्वित्वम्',
      iast: 'dvitva',
      split: 'द्वि + त्वम्',
      meaning: 'Duality or twoness — generated temporarily by an observer’s enumerative cognition (apekṣābuddhi).',
      aliases: ['dvitva']
    },
    bahutva: {
      dev: 'बहुत्वम्',
      iast: 'bahutva',
      split: 'बहु + त्वम्',
      meaning: 'Plurality — numbers of three or more, which generate macroscopic size in triads.',
      aliases: ['bahutva']
    },
    parardha: {
      dev: 'परार्धः',
      iast: 'parārdha',
      split: 'पर + अर्धः',
      meaning: 'Traditional Sanskrit large number (10¹⁷) marking the upper limit of standard enumeration.',
      aliases: ['parārdha']
    },
    apeksabuddhi: {
      dev: 'अपेक्षाबुद्धिः',
      iast: 'apekṣābuddhi',
      split: 'अपेक्षा + बुद्धिः',
      meaning: 'Enumerative cognition (“this is one, and this is one”) that produces duality and higher numbers.',
      aliases: ['apekṣābuddhi']
    },
    parimana: {
      dev: 'परिमाणम्',
      iast: 'parimāṇa',
      meaning: 'Magnitude or dimension — the quality serving as the basis for measurement.',
      aliases: ['parimāṇa']
    },
    prthaktva: {
      dev: 'पृथक्त्वम्',
      iast: 'pṛthaktva',
      split: 'पृथक् + त्वम्',
      meaning: 'Separateness — the positive quality enabling the judgment “this is separate from that.”',
      aliases: ['pṛthaktva']
    },
    samyoga: {
      dev: 'संयोगः',
      iast: 'saṃyoga',
      split: 'सम् + योगः',
      meaning: 'Conjunction — temporary physical contact between two previously separate substances.',
      aliases: ['saṃyoga']
    },
    avyapyavrtti: {
      dev: 'अव्याप्यवृत्तिः',
      iast: 'avyāpyavṛtti',
      split: 'अव्याप्य + वृत्तिः',
      meaning: 'Non-pervasive occurrence — a quality residing in only part of its locus (e.g., monkey on a branch).',
      aliases: ['avyāpyavṛtti']
    },
    vibhaga: {
      dev: 'विभागः',
      iast: 'vibhāga',
      split: 'वि + भागः',
      meaning: 'Disjunction — the quality that destroys a prior conjunction between two substances.',
      aliases: ['vibhāga']
    },
    paratva: {
      dev: 'परत्वम्',
      iast: 'paratva',
      split: 'पर + त्वम्',
      meaning: 'Remoteness or priority — spatial farness or temporal seniority.',
      aliases: ['paratva']
    },
    aparatva: {
      dev: 'अपरत्वम्',
      iast: 'aparatva',
      split: 'अपर + त्वम्',
      meaning: 'Proximity or posteriority — spatial nearness or temporal juniority.',
      aliases: ['aparatva']
    },
    dikkrta: {
      dev: 'दिक्कृतम्',
      iast: 'dikkṛta',
      split: 'दिक् + कृतम्',
      meaning: 'Spatially determined — remoteness or nearness based on physical distance.',
      aliases: ['dikkṛta']
    },
    kalakrta: {
      dev: 'कालकृतम्',
      iast: 'kālakṛta',
      split: 'काल + कृतम्',
      meaning: 'Temporally determined — elderness or younger age based on time.',
      aliases: ['kālakṛta']
    },
    gurutva: {
      dev: 'गुरुत्वम्',
      iast: 'gurutva',
      split: 'गुरु + त्वम्',
      meaning: 'Heaviness or weight — the non-inherent cause of an unsupported object’s initial downward fall.',
      aliases: ['gurutva']
    },
    adyapatana: {
      dev: 'आद्यपतनम्',
      iast: 'ādyapatana',
      split: 'आद्य + पतनम्',
      meaning: 'Initial downward fall — caused by heaviness (gurutva), whereas subsequent motion is sustained by momentum.',
      aliases: ['ādyapatana']
    },
    dravatva: {
      dev: 'द्रवत्वम्',
      iast: 'dravatva',
      split: 'द्रव + त्वम्',
      meaning: 'Fluidity — the non-inherent cause of initial flowing (syandana), either natural or heat-induced.',
      aliases: ['dravatva']
    },
    syandana: {
      dev: 'स्यन्दनम्',
      iast: 'syandana',
      meaning: 'Flowing or trickling — the downward flowing motion caused by fluidity (dravatva).',
      aliases: ['syandana']
    },
    samsiddhika: {
      dev: 'सांसिद्धिकम्',
      iast: 'sāṃsiddhika',
      meaning: 'Natural or intrinsic — fluidity inherent to water without external heating.',
      aliases: ['sāṃsiddhika']
    },
    naimittika: {
      dev: 'नैमित्तिकम्',
      iast: 'naimittika',
      meaning: 'Induced or instrumental — fluidity produced by heat, as in melted ghee or gold.',
      aliases: ['naimittika']
    },
    ghrta: {
      dev: 'घृतम्',
      iast: 'ghṛta',
      meaning: 'Clarified butter (ghee) — classic example of earthy substance with heat-induced fluidity.',
      aliases: ['ghṛta']
    },
    sneha: {
      dev: 'स्नेहः',
      iast: 'sneha',
      meaning: 'Viscidity — the cohesive quality unique to water that binds dry particles into a lump.',
      aliases: ['sneha']
    },
    sabda: {
      dev: 'शब्दः',
      iast: 'śabda',
      meaning: 'Sound (quality of ākāśa grasped by the ear) or Verbal Testimony (the fourth pramāṇa).',
      aliases: ['śabda']
    },
    sabdatva: {
      dev: 'शब्दत्वम्',
      iast: 'śabdatva',
      split: 'शब्द + त्वम्',
      meaning: 'Soundness — the universal inhering in all sounds, perceived via samaveta-samavāya.',
      aliases: ['śabdatva']
    },
    dhvanyatmaka: {
      dev: 'ध्वन्यात्मकः',
      iast: 'dhvanyātmaka',
      split: 'ध्वनि + आत्मकः',
      meaning: 'Inarticulate sound — non-linguistic sounds such as thunder or drumbeats.',
      aliases: ['dhvanyātmaka']
    },
    varnatmaka: {
      dev: 'वर्णात्मकः',
      iast: 'varṇātmaka',
      split: 'वर्ण + आत्मकः',
      meaning: 'Articulate sound — spoken phonemes and syllables capable of conveying meaning.',
      aliases: ['varṇātmaka']
    },
    varna: {
      dev: 'वर्णः',
      iast: 'varṇa',
      devPlural: 'वर्णाः',
      meaning: 'Articulate speech-sound or phoneme (letter) of a language.',
      aliases: ['varṇas']
    },
    vicitaranganyaya: {
      dev: 'वीचितरङ्गन्यायः',
      iast: 'vīcitaraṅganyāya',
      split: 'वीचि + तरङ्ग + न्यायः',
      meaning: 'Wave-propagation maxim — sound travels from source to ear like concentric ripples on water.',
      aliases: ['vīcitaraṅganyāya']
    },
    buddhi: {
      dev: 'बुद्धिः',
      iast: 'buddhi',
      meaning: 'Cognition or awareness — the quality of the soul that illuminates objects, divided into memory and experience.',
      aliases: ['buddhi']
    },
    jnana: {
      dev: 'ज्ञानम्',
      iast: 'jñāna',
      meaning: 'Knowledge or cognition — synonymous with buddhi in Nyāya epistemology.',
      aliases: ['jñāna']
    },
    sukha: {
      dev: 'सुखम्',
      iast: 'sukha',
      meaning: 'Pleasure — the quality of the soul experienced by everyone as agreeable and desirable.',
      aliases: ['sukha']
    },
    anukula_vedaniya: {
      dev: 'अनुकूलवेदनीयम्',
      iast: 'anukūla-vedanīya',
      split: 'अनुकूल + वेदनीयम्',
      meaning: 'Experienced as agreeable or favorable — the defining mark of pleasure (sukha).',
      aliases: ['anukūla-vedanīya']
    },
    duhkha: {
      dev: 'दुःखम्',
      iast: 'duḥkha',
      meaning: 'Pain or suffering — the quality of the soul experienced by everyone as disagreeable.',
      aliases: ['duḥkha']
    },
    pratikula_vedaniya: {
      dev: 'प्रतिकूलवेदनीयम्',
      iast: 'pratikūla-vedanīya',
      split: 'प्रतिकूल + वेदनीयम्',
      meaning: 'Experienced as disagreeable or aversive — the defining mark of pain (duḥkha).',
      aliases: ['pratikūla-vedanīya']
    },
    iccha: {
      dev: 'इच्छा',
      iast: 'icchā',
      meaning: 'Desire — the wish or longing arising in the soul toward something perceived as beneficial.',
      aliases: ['icchā']
    },
    kama: {
      dev: 'कामः',
      iast: 'kāma',
      meaning: 'Longing or desire — synonym used by Annambhaṭṭa to define icchā.',
      aliases: ['kāma']
    },
    istasadhanata_jnana: {
      dev: 'इष्टसाधनताज्ञानम्',
      iast: 'iṣṭasādhanatā-jñāna',
      split: 'इष्ट + साधनता + ज्ञानम्',
      meaning: 'Cognition that an action is a means to a desired goal — the psychological trigger of desire.',
      aliases: ['iṣṭasādhanatā-jñāna']
    },
    anistasadhanata_jnana: {
      dev: 'अनिष्टसाधनताज्ञानम्',
      iast: 'aniṣṭasādhanatā-jñāna',
      split: 'अनिष्ट + साधनता + ज्ञानम्',
      meaning: 'Cognition that something brings an undesired result — the trigger of aversion.',
      aliases: ['aniṣṭasādhanatā-jñāna']
    },
    dvesa: {
      dev: 'द्वेषः',
      iast: 'dveṣa',
      meaning: 'Aversion or hostility — mental repulsion toward what is perceived as painful.',
      aliases: ['dveṣa']
    },
    krodha: {
      dev: 'क्रोधः',
      iast: 'krodha',
      meaning: 'Anger or aversion — term used in Tarkasaṃgraha to define dveṣa.',
      aliases: ['krodha']
    },
    prayatna: {
      dev: 'प्रयत्नः',
      iast: 'prayatna',
      meaning: 'Volition or effort — active mental exertion in the soul initiating physical action.',
      aliases: ['prayatna']
    },
    krti: {
      dev: 'कृतिः',
      iast: 'kṛti',
      meaning: 'Volitional effort — synonym of prayatna, the internal impulse driving bodily action.',
      aliases: ['kṛti']
    },
    pravrtti: {
      dev: 'प्रवृत्तिः',
      iast: 'pravṛtti',
      split: 'प्र + वृत्तिः',
      meaning: 'Volitional engagement or pursuit toward obtaining a desired object.',
      aliases: ['pravṛtti']
    },
    nivrtti: {
      dev: 'निवृत्तिः',
      iast: 'nivṛtti',
      split: 'नि + वृत्तिः',
      meaning: 'Volitional withdrawal or avoidance of an undesired object.',
      aliases: ['nivṛtti']
    },
    dharma_adharma: {
      dev: 'धर्माधर्मौ',
      iast: 'dharma-adharma',
      split: 'धर्म + अधर्मौ',
      meaning: 'Moral merit and demerit — the twin unseen karmic qualities governing future experience.',
      aliases: ['dharma-adharma']
    },
    dharma: {
      dev: 'धर्मः',
      iast: 'dharma',
      meaning: 'Moral merit (produced by righteous action) or an essential property/attribute of a thing.',
      aliases: ['dharma']
    },
    adharma: {
      dev: 'अधर्मः',
      iast: 'adharma',
      split: 'अ + धर्मः',
      meaning: 'Moral demerit — unseen karmic stain produced by prohibited or unrighteous actions.',
      aliases: ['adharma']
    },
    adrsta: {
      dev: 'अदृष्टम्',
      iast: 'adṛṣṭa',
      split: 'अ + दृष्टम्',
      meaning: 'The Unseen — latent moral potency (dharma and adharma) residing in the soul.',
      aliases: ['adṛṣṭa']
    },
    samskara: {
      dev: 'संस्कारः',
      iast: 'saṃskāra',
      meaning: 'Latent disposition or faculty — threefold: momentum (vega), memory trace (bhāvanā), and elasticity.',
      aliases: ['saṃskāra']
    },
    vega: {
      dev: 'वेगः',
      iast: 'vega',
      meaning: 'Momentum or velocity — the physical disposition sustaining continued motion in corporeal bodies.',
      aliases: ['vega']
    },
    bhavana: {
      dev: 'भावना',
      iast: 'bhāvanā',
      meaning: 'Mental impression or memory trace — the latent imprint of experience in the soul that yields memory.',
      aliases: ['bhāvanā']
    },
    sthitisthapaka: {
      dev: 'स्थितिस्थापकः',
      iast: 'sthitisthāpaka',
      split: 'स्थिति + स्थापकः',
      meaning: 'Elasticity — the disposition enabling a stretched or bent object (like a bow or mat) to regain its shape.',
      aliases: ['sthitisthāpaka']
    },
    kata: {
      dev: 'कटः',
      iast: 'kaṭa',
      meaning: 'A woven straw mat — classic Nyāya illustration of elasticity (sthitisthāpaka) when unrolled.',
      aliases: ['kaṭa']
    },

    // Five Actions (Karmas)
    utksepana: {
      dev: 'उत्क्षेपणम्',
      iast: 'utkṣepaṇa',
      split: 'उत् + क्षेपणम्',
      meaning: 'Throwing upward — action causing conjunction with an upper spatial region.',
      aliases: ['utkṣepaṇa']
    },
    apaksepana: {
      dev: 'अपक्षेपणम्',
      iast: 'apakṣepaṇa',
      split: 'अप + क्षेपणम्',
      meaning: 'Throwing downward — action causing conjunction with a lower spatial region.',
      aliases: ['apakṣepaṇa']
    },
    akuncana: {
      dev: 'आकुञ्चनम्',
      iast: 'ākuñcana',
      meaning: 'Contraction — action drawing parts closer to the center of the body.',
      aliases: ['ākuñcana']
    },
    prasarana: {
      dev: 'प्रसारणम्',
      iast: 'prasāraṇa',
      split: 'प्र + सारणम्',
      meaning: 'Expansion or extension — action stretching parts away from the center.',
      aliases: ['prasāraṇa']
    },
    gamana: {
      dev: 'गमनम्',
      iast: 'gamana',
      meaning: 'General locomotion — all forms of movement other than the first four specific actions.',
      aliases: ['gamana']
    },

    // Epistemology, Cognition & Validity
    smrti: {
      dev: 'स्मृतिः',
      iast: 'smṛti',
      meaning: 'Memory or recollection — cognition generated solely from latent mental impressions (bhāvanā).',
      aliases: ['smṛti']
    },
    anubhava: {
      dev: 'अनुभवः',
      iast: 'anubhava',
      split: 'अनु + भवः',
      meaning: 'Direct apprehension or presentational cognition — any cognition distinct from memory.',
      aliases: ['anubhava']
    },
    prama: {
      dev: 'प्रमा',
      iast: 'pramā',
      meaning: 'Valid cognition — true apprehension that accurately represents an object as it actually is.',
      aliases: ['pramā']
    },
    aprama: {
      dev: 'अप्रमा',
      iast: 'apramā',
      split: 'अ + प्रमा',
      meaning: 'Invalid cognition — erroneous or uncertain apprehension (doubt, error, or hypothetical reasoning).',
      aliases: ['apramā']
    },
    yathartha: {
      dev: 'यथार्थम्',
      iast: 'yathārtha',
      split: 'यथा + अर्थम्',
      meaning: 'True or corresponding to reality — apprehending a property in an object that genuinely has it.',
      aliases: ['yathārtha', 'yathārthā']
    },
    ayathartha: {
      dev: 'अयथार्थम्',
      iast: 'ayathārtha',
      split: 'अ + यथार्थम्',
      meaning: 'False or non-corresponding — attributing a property to an object that lacks it.',
      aliases: ['ayathārtha', 'ayathārthā']
    },
    tatprakaraka: {
      dev: 'तत्प्रकारकम्',
      iast: 'tatprakāraka',
      split: 'तत् + प्रकारकम्',
      meaning: 'Having that qualifier — cognition presenting an object under its actual qualifying attribute.',
      aliases: ['tatprakāraka']
    },
    prakara: {
      dev: 'प्रकारः',
      iast: 'prakāra',
      meaning: 'Qualifier or mode of presentation — the attribute under which an object is cognized.',
      aliases: ['prakāra']
    },
    visesya: {
      dev: 'विशेष्यम्',
      iast: 'viśeṣya',
      meaning: 'Qualificand — the chief subject or locus being qualified by an attribute in a judgment.',
      aliases: ['viśeṣya']
    },
    pramana: {
      dev: 'प्रमाणम्',
      iast: 'pramāṇa',
      devPlural: 'प्रमाणानि',
      split: 'प्र + मानम्',
      meaning: 'Valid means of knowledge — the special instrumental cause (karaṇa) of true cognition.',
      aliases: ['pramāṇa', 'pramāṇas']
    },
    jyestha_pramana: {
      dev: 'ज्येष्ठप्रमाणम्',
      iast: 'jyeṣṭha-pramāṇa',
      split: 'ज्येष्ठ + प्रमाणम्',
      meaning: 'The foremost means of knowledge — perception (pratyakṣa), on which all other pramāṇas depend.',
      aliases: ['jyeṣṭha-pramāṇa']
    },
    prameya: {
      dev: 'प्रमेयम्',
      iast: 'prameya',
      devPlural: 'प्रमेयाणि',
      meaning: 'Object of valid knowledge — anything knowable through a pramāṇa.',
      aliases: ['prameya', 'prameyas']
    },
    abhidheya: {
      dev: 'अभिधेयम्',
      iast: 'abhidheya',
      meaning: 'Nameable — capable of being denoted by a word; every real entity is nameable in Nyāya.',
      aliases: ['abhidheya']
    },
    anyathakhyati: {
      dev: 'अन्यथाख्यातिः',
      iast: 'anyathākhyāti',
      split: 'अन्यथा + ख्यातिः',
      meaning: 'Nyāya theory of error — misapprehending one real object as another real object recalled from elsewhere.',
      aliases: ['anyathākhyāti', 'Anyathākhyāti']
    },
    sukti: {
      dev: 'शुक्तिः',
      iast: 'śukti',
      meaning: 'Mother-of-pearl (oyster shell) — classic example of perceptual illusion when mistaken for silver.',
      aliases: ['śukti']
    },
    samsaya: {
      dev: 'संशयः',
      iast: 'saṃśaya',
      meaning: 'Doubt — wavering cognition attributing conflicting properties to one object (“post or person?”).',
      aliases: ['saṃśaya', 'Saṃśaya']
    },
    viparyaya: {
      dev: 'विपर्ययः',
      iast: 'viparyaya',
      meaning: 'Error or misapprehension — definite false cognition, such as seeing silver in mother-of-pearl.',
      aliases: ['viparyaya']
    },
    tarka: {
      dev: 'तर्कः',
      iast: 'tarka',
      meaning: 'Hypothetical reasoning (reductio ad absurdum) — testing a hypothesis by showing absurd consequences.',
      aliases: ['tarka']
    },
    arthapatti: {
      dev: 'अर्थापत्तिः',
      iast: 'arthāpatti',
      split: 'अर्थ + आपत्तिः',
      meaning: 'Postulation or presumption — subsumed under inference (anumāna) in Nyāya.',
      aliases: ['arthāpatti']
    },
    anupalabdhi: {
      dev: 'अनुपलब्धिः',
      iast: 'anupalabdhi',
      split: 'अन् + उपलब्धिः',
      meaning: 'Non-apprehension — treated by Mīmāṃsā as a separate pramāṇa, but subsumed under perception in Nyāya.',
      aliases: ['anupalabdhi']
    },

    // Causality (Kāraṇa & Kārya)
    karana_instrument: {
      dev: 'करणम्',
      iast: 'karaṇa',
      devPlural: 'करणानि',
      meaning: 'Special instrumental cause — the extraordinary, operative cause directly producing an effect.',
      aliases: ['karaṇa', 'karaṇas']
    },
    karana_cause: {
      dev: 'कारणम्',
      iast: 'kāraṇa',
      meaning: 'Cause — an invariable and unconditional antecedent of an effect.',
      aliases: ['kāraṇa']
    },
    karya: {
      dev: 'कार्यम्',
      iast: 'kārya',
      meaning: 'Effect — the counter-positive of its own prior non-existence (that which newly comes into being).',
      aliases: ['kārya']
    },
    samavayikarana: {
      dev: 'समवायिकारणम्',
      iast: 'samavāyikāraṇa',
      split: 'समवायि + कारणम्',
      meaning: 'Inherent (material) cause — the substratum in which the effect inheres (e.g., threads for cloth).',
      aliases: ['samavāyikāraṇa', 'samavāyī']
    },
    asamavayikarana: {
      dev: 'असमवायिकारणम्',
      iast: 'asamavāyikāraṇa',
      split: 'अ + समवायि + कारणम्',
      meaning: 'Non-inherent cause — a quality or action co-inhering with the effect (e.g., conjunction of threads).',
      aliases: ['asamavāyikāraṇa', 'asamavāyī']
    },
    nimitta_karana: {
      dev: 'निमित्तकारणम्',
      iast: 'nimitta-kāraṇa',
      split: 'निमित्त + कारणम्',
      meaning: 'Efficient or instrumental cause — any cause other than inherent and non-inherent (e.g., loom, weaver).',
      aliases: ['nimitta-kāraṇa', 'nimittakāraṇa', 'nimitta']
    },
    sadharana_nimitta_karana: {
      dev: 'साधारणनिमित्तकारणम्',
      iast: 'sādhāraṇa-nimitta-kāraṇa',
      split: 'साधारण + निमित्त + कारणम्',
      meaning: 'Universal efficient cause — common causal background of all effects (God, time, space, adṛṣṭa).',
      aliases: ['sādhāraṇa-nimitta-kāraṇa']
    },
    niyatapurvavrttitva: {
      dev: 'नियतपूर्ववृत्तित्वम्',
      iast: 'niyatapūrvavṛttitva',
      split: 'नियत + पूर्व + वृत्तित्वम्',
      meaning: 'Invariable antecedence — consistently preceding the effect immediately before it occurs.',
      aliases: ['niyatapūrvavṛttitva']
    },
    ananyathasiddhatva: {
      dev: 'अनन्यथासिद्धत्वम्',
      iast: 'ananyathāsiddhatva',
      split: 'अन् + अन्यथा + सिद्धत्वम्',
      meaning: 'Unconditionality — being genuinely indispensable rather than a coincidental or redundant antecedent.',
      aliases: ['ananyathāsiddhatva']
    },
    vyaparavat: {
      dev: 'व्यापारवत्',
      iast: 'vyāpāravat',
      split: 'व्यापार + वत्',
      meaning: 'Possessing an intermediate operation (vyāpāra) — the Navya-Nyāya criterion of a karaṇa.',
      aliases: ['vyāpāravat']
    },
    avantara_vyapara: {
      dev: 'अवान्तरव्यापारः',
      iast: 'avāntara-vyāpāra',
      split: 'अवान्तर + व्यापारः',
      meaning: 'Intermediate causal operation linking the instrument (karaṇa) to its final effect.',
      aliases: ['avāntara-vyāpāra']
    },
    vyapara: {
      dev: 'व्यापारः',
      iast: 'vyāpāra',
      meaning: 'Operative link — an intermediate event produced by the instrument that directly yields the effect.',
      aliases: ['vyāpāra']
    },
    asatkaryavada: {
      dev: 'असत्कार्यवादः',
      iast: 'Asatkāryavāda',
      split: 'असत् + कार्य + वादः',
      meaning: 'Nyāya-Vaiśeṣika doctrine that an effect is a genuinely new creation not pre-existing in its cause.',
      aliases: ['Asatkāryavāda']
    },
    arambhavada: {
      dev: 'आरम्भवादः',
      iast: 'Ārambhavāda',
      split: 'आरम्भ + वादः',
      meaning: 'Doctrine of new origination (synonym of Asatkāryavāda) — effects begin afresh from their causes.',
      aliases: ['Ārambhavāda']
    },
    satkaryavada: {
      dev: 'सत्कार्यवादः',
      iast: 'Satkāryavāda',
      split: 'सत् + कार्य + वादः',
      meaning: 'Sāṃkhya doctrine that the effect already pre-exists latently inside its material cause.',
      aliases: ['Satkāryavāda']
    },

    // Perception (Pratyakṣa)
    pratyaksa_pramana: {
      dev: 'प्रत्यक्षप्रमाणम्',
      iast: 'pratyakṣa-pramāṇa',
      split: 'प्रत्यक्ष + प्रमाणम्',
      meaning: 'Perception as the primary valid means of knowledge via sense-object contact.',
      aliases: ['pratyakṣa-pramāṇa']
    },
    manasa_pratyaksa: {
      dev: 'मानसप्रत्यक्षम्',
      iast: 'mānasa-pratyakṣa',
      split: 'मानस + प्रत्यक्षम्',
      meaning: 'Internal mental perception — direct apprehension of pleasure, pain, desire, and cognition by the mind.',
      aliases: ['mānasa-pratyakṣa']
    },
    pratyaksa: {
      dev: 'प्रत्यक्षम्',
      iast: 'pratyakṣa',
      split: 'प्रति + अक्षम्',
      meaning: 'Direct perception — cognition generated by contact between a sense organ and its object.',
      aliases: ['pratyakṣa']
    },
    nirvikalpaka: {
      dev: 'निर्विकल्पकम्',
      iast: 'nirvikalpaka',
      split: 'निः + विकल्पकम्',
      meaning: 'Indeterminate perception — raw, pre-conceptual awareness prior to name, class, or qualifier.',
      aliases: ['nirvikalpaka']
    },
    savikalpaka: {
      dev: 'सविकल्पकम्',
      iast: 'savikalpaka',
      split: 'स + विकल्पकम्',
      meaning: 'Determinate perception — structured propositional perception grasping an object with its qualifiers.',
      aliases: ['savikalpaka']
    },
    laukika_sannikarsa: {
      dev: 'लौकिकसन्निकर्षाः',
      iast: 'laukika-sannikarṣas',
      split: 'लौकिक + सन्निकर्षाः',
      meaning: 'The six ordinary modes of sensory contact connecting sense organs to substances, qualities, universals, and absences.',
      aliases: ['laukika-sannikarṣas']
    },
    sannikarsa: {
      dev: 'सन्निकर्षः',
      iast: 'sannikarṣa',
      meaning: 'Sense-object contact — the sixfold operative relation enabling direct perception.',
      aliases: ['sannikarṣa']
    },
    samyukta_samaveta_samavaya: {
      dev: 'संयुक्तसमवेतसमवायः',
      iast: 'saṃyukta-samaveta-samavāya',
      split: 'संयुक्त + समवेत + समवायः',
      meaning: 'Inherence in what inheres in the conjoined — contact grasping universals of qualities (e.g., colorness).',
      aliases: ['saṃyukta-samaveta-samavāya']
    },
    samyukta_samavaya: {
      dev: 'संयुक्तसमवायः',
      iast: 'saṃyukta-samavāya',
      split: 'संयुक्त + समवायः',
      meaning: 'Inherence in the conjoined — contact grasping qualities or universals residing in a perceived substance.',
      aliases: ['saṃyukta-samavāya']
    },
    samaveta_samavaya: {
      dev: 'समवेतसमवायः',
      iast: 'samaveta-samavāya',
      split: 'समवेत + समवायः',
      meaning: 'Inherence in the inherent — contact by which the ear perceives the universal “soundness” in sound.',
      aliases: ['samaveta-samavāya']
    },
    visesana_visesya_bhava: {
      dev: 'विशेषणविशेष्यभावः',
      iast: 'viśeṣaṇa-viśeṣya-bhāva',
      split: 'विशेषण + विशेष्य + भावः',
      meaning: 'Qualifier-qualificand relation — the sixth sensory contact enabling direct perception of absence and inherence.',
      aliases: ['viśeṣaṇa-viśeṣya-bhāva']
    },
    dittha: {
      dev: 'डित्थः',
      iast: 'Ḍittha',
      meaning: 'Traditional placeholder proper name (“John Doe”) used in Nyāya examples of determinate perception.',
      aliases: ['Ḍittha']
    },
    brahmana: {
      dev: 'ब्राह्मणः',
      iast: 'Brāhmaṇa',
      meaning: 'Stock Nyāya example of a class-qualifier in the determinate judgment “This is Ḍittha, a Brāhmaṇa.”',
      aliases: ['Brāhmaṇa']
    },

    // Inference (Anumāna) & Syllogism
    anumana: {
      dev: 'अनुमानम्',
      iast: 'anumāna',
      split: 'अनु + मानम्',
      meaning: 'Inference — the valid means of inferential knowledge based on invariable concomitance (vyāpti).',
      aliases: ['anumāna']
    },
    anumiti: {
      dev: 'अनुमितिः',
      iast: 'anumiti',
      split: 'अनु + मितिः',
      meaning: 'Inferential cognition — the resulting knowledge produced by subsumptive reflection (parāmarśa).',
      aliases: ['anumiti']
    },
    anumiti_pratibandhaka: {
      dev: 'अनुमितिप्रतिबन्धकः',
      iast: 'anumiti-pratibandhaka',
      split: 'अनुमिति + प्रतिबन्धकः',
      meaning: 'Blocker of inference — a recognized logical defect (hetvābhāsa) whose awareness halts valid inference.',
      aliases: ['anumiti-pratibandhaka']
    },
    anumeya: {
      dev: 'अनुमेयम्',
      iast: 'anumeya',
      meaning: 'Inferable — known through logical inference rather than direct sensory contact.',
      aliases: ['anumeya']
    },
    vyapti: {
      dev: 'व्याप्तिः',
      iast: 'vyāpti',
      meaning: 'Invariable concomitance — universal co-presence of probans and probandum (“wherever smoke, there fire”).',
      aliases: ['vyāpti']
    },
    lingaparamarsa: {
      dev: 'लिङ्गपरामर्शः',
      iast: 'liṅgaparāmarśa',
      split: 'लिङ्ग + परामर्शः',
      meaning: 'Subsumptive reflection on the logical mark — recognizing that the subject possesses a sign pervaded by the probandum.',
      aliases: ['liṅgaparāmarśa']
    },
    paramarsa: {
      dev: 'परामर्शः',
      iast: 'parāmarśa',
      split: 'परा + मर्शः',
      meaning: 'Subsumptive reflection — the immediate synthesis uniting pakṣadharmatā and vyāpti to trigger inference.',
      aliases: ['parāmarśa', 'Parāmarśa']
    },
    linga: {
      dev: 'लिङ्गम्',
      iast: 'liṅga',
      meaning: 'Logical mark or sign (probans/hetu) that indicates the presence of an unperceived probandum.',
      aliases: ['liṅga']
    },
    hetu: {
      dev: 'हेतुः',
      iast: 'hetu',
      devPlural: 'हेतवः',
      meaning: 'Probans or logical reason (middle term) cited to prove the probandum (e.g., smoke).',
      aliases: ['hetu', 'hetus']
    },
    sadhya: {
      dev: 'साध्यम्',
      iast: 'sādhya',
      meaning: 'Probandum (major term) — the property sought to be proved in the subject (e.g., fire).',
      aliases: ['sādhya']
    },
    paksa: {
      dev: 'पक्षः',
      iast: 'pakṣa',
      meaning: 'Subject of inference (minor term) — the locus where the probandum is initially doubted (e.g., mountain).',
      aliases: ['pakṣa']
    },
    paksadharmata: {
      dev: 'पक्षधर्मता',
      iast: 'pakṣadharmatā',
      split: 'पक्ष + धर्मता',
      meaning: 'Presence of the logical reason (hetu) in the subject of inference (pakṣa).',
      aliases: ['pakṣadharmatā']
    },
    sapaksa: {
      dev: 'सपक्षः',
      iast: 'sapakṣa',
      split: 'स + पक्षः',
      meaning: 'Similar instance — a locus where the probandum is already known with certainty to exist (e.g., kitchen).',
      aliases: ['sapakṣa']
    },
    vipaksa: {
      dev: 'विपक्षः',
      iast: 'vipakṣa',
      split: 'वि + पक्षः',
      meaning: 'Dissimilar instance — a locus where the probandum is definitely known to be absent (e.g., lake).',
      aliases: ['vipakṣa']
    },
    svarthanumana: {
      dev: 'स्वार्थानुमानम्',
      iast: 'svārthānumāna',
      split: 'स्व + अर्थ + अनुमानम्',
      meaning: 'Inference for oneself — private mental reasoning leading to personal conviction.',
      aliases: ['svārthānumāna']
    },
    pararthanumana: {
      dev: 'परार्थानुमानम्',
      iast: 'parārthānumāna',
      split: 'पर + अर्थ + अनुमानम्',
      meaning: 'Inference for others — formal five-membered syllogism stated to convince another person.',
      aliases: ['parārthānumāna']
    },
    svartha: {
      dev: 'स्वार्थम्',
      iast: 'svārtha',
      split: 'स्व + अर्थम्',
      meaning: 'For oneself — internal inference conducted for one’s own understanding.',
      aliases: ['svārtha']
    },
    parartha: {
      dev: 'परार्थम्',
      iast: 'parārtha',
      split: 'पर + अर्थम्',
      meaning: 'For others — formally articulated inference aimed at demonstrating a truth to an interlocutor.',
      aliases: ['parārtha']
    },
    bhuyodarsana: {
      dev: 'भूयोदर्शनम्',
      iast: 'bhūyodarśana',
      split: 'भूयः + दर्शनम्',
      meaning: 'Repeated observation of co-presence used to grasp invariable concomitance (vyāpti).',
      aliases: ['bhūyodarśana']
    },
    upadhi_nirasa: {
      dev: 'उपाधिनिरासः',
      iast: 'upādhi-nirāsa',
      split: 'उपाधि + निरासः',
      meaning: 'Elimination of vitiating conditions (upādhis) to confirm a genuine universal concomitance.',
      aliases: ['upādhi-nirāsa']
    },
    upadhi: {
      dev: 'उपाधिः',
      iast: 'upādhi',
      devPlural: 'उपाधयः',
      meaning: 'Limiting adjunct or vitiating condition — a hidden factor that pervades the probandum but not the probans.',
      aliases: ['upādhi', 'upādhis']
    },
    sopadhika: {
      dev: 'सोपाधिकः',
      iast: 'sopādhika',
      split: 'स + उपाधिकः',
      meaning: 'Conditioned by a vitiating adjunct (upādhi), rendering a purported concomitance fallacious.',
      aliases: ['sopādhika']
    },
    ardrendhanasamyoga: {
      dev: 'आर्द्रेंधनसंयोगः',
      iast: 'ārdrendhanasaṃyoga',
      split: 'आर्द्र + इन्धन + संयोगः',
      meaning: 'Contact with wet fuel — classic example of an upādhi that conditions smoke from fire.',
      aliases: ['ārdrendhanasaṃyoga']
    },
    pancavayava_vakya: {
      dev: 'पञ्चावयववाक्यम्',
      iast: 'pañcāvayava-vākya',
      split: 'पञ्च + अवयव + वाक्यम्',
      meaning: 'The classical five-membered Nyāya syllogism: pratijñā, hetu, udāharaṇa, upanaya, and nigamana.',
      aliases: ['pañcāvayava-vākya']
    },
    nyaya_prayoga: {
      dev: 'न्यायप्रयोगः',
      iast: 'nyāya-prayoga',
      split: 'न्याय + प्रयोगः',
      meaning: 'Formal syllogistic demonstration employed in Nyāya debate and teaching.',
      aliases: ['nyāya-prayoga']
    },
    pratijna: {
      dev: 'प्रतिज्ञा',
      iast: 'pratijñā',
      meaning: 'Proposition or thesis — the first member of the Nyāya syllogism (“The mountain has fire”).',
      aliases: ['pratijñā', 'Pratijñā']
    },
    udaharana: {
      dev: 'उदाहरणम्',
      iast: 'udāharaṇa',
      meaning: 'Example — the third member stating the universal rule with a concrete instance (“like a kitchen”).',
      aliases: ['udāharaṇa', 'Udāharaṇa']
    },
    upanaya: {
      dev: 'उपनयः',
      iast: 'upanaya',
      meaning: 'Application — the fourth member applying the universal rule to the present subject.',
      aliases: ['upanaya']
    },
    nigamana: {
      dev: 'निगमनम्',
      iast: 'nigamana',
      meaning: 'Conclusion — the fifth member restating the thesis as formally proven.',
      aliases: ['nigamana']
    },
    anvayavyatireki: {
      dev: 'अन्वयव्यतिरेकी',
      iast: 'anvayavyatireki',
      split: 'अन्वय + व्यतिरेकी',
      meaning: 'Positive-and-negative inference — supported by both positive co-presence and negative co-absence.',
      aliases: ['anvayavyatireki']
    },
    kevalanvayi: {
      dev: 'केवलान्वयी',
      iast: 'kevalānvayi',
      split: 'केवल + अन्वयी',
      meaning: 'Purely positive inference — where the probandum is universal and no negative instance exists.',
      aliases: ['kevalānvayi', 'Kevalānvayi']
    },
    kevalavyatireki: {
      dev: 'केवलव्यतिरेकी',
      iast: 'kevalavyatireki',
      split: 'केवल + व्यतिरेकी',
      meaning: 'Purely negative inference — established solely through negative concomitance (vyatireka).',
      aliases: ['kevalavyatireki']
    },
    anvaya: {
      dev: 'अन्वयः',
      iast: 'anvaya',
      meaning: 'Positive concomitance — agreement in presence (“wherever smoke is, fire is”).',
      aliases: ['anvaya']
    },
    vyatireka: {
      dev: 'व्यतिरेकः',
      iast: 'vyatireka',
      meaning: 'Negative concomitance — agreement in absence (“wherever fire is absent, smoke is absent”).',
      aliases: ['vyatireka']
    },

    // Fallacies (Hetvābhāsas)
    hetvabhasa: {
      dev: 'हेत्वाभासः',
      iast: 'hetvābhāsa',
      devPlural: 'हेत्वाभासाः',
      split: 'हेतु + आभासः',
      meaning: 'Fallacy of the reason — a defective pseudo-reason that merely mimics a valid probans.',
      aliases: ['hetvābhāsa', 'hetvābhāsas']
    },
    savyabhicara: {
      dev: 'सव्यभिचारः',
      iast: 'savyabhicāra',
      split: 'स + व्यभिचारः',
      meaning: 'Erratic or inconclusive fallacy — a reason that deviates from the probandum.',
      aliases: ['savyabhicāra', 'Savyabhicāra']
    },
    anaikantika: {
      dev: 'अनैकान्तिकः',
      iast: 'anaikāntika',
      split: 'अन् + एकान्तिकः',
      meaning: 'Inconclusive fallacy (synonym of savyabhicāra) — a reason pointing to more than one outcome.',
      aliases: ['anaikāntika']
    },
    sadharana: {
      dev: 'साधारणः',
      iast: 'sādhāraṇa',
      meaning: 'Too-wide erratic fallacy — a reason present even where the probandum is absent (e.g., knowability).',
      aliases: ['sādhāraṇa', 'Sādhāraṇa']
    },
    asadharana_dharma: {
      dev: 'असाधारणधर्मः',
      iast: 'asādhāraṇa dharma',
      split: 'असाधारण + धर्मः',
      meaning: 'Unique differentiating property that exclusively defines a category without overlapping others.',
      aliases: ['asādhāraṇa dharma']
    },
    asadharana: {
      dev: 'असाधारणः',
      iast: 'asādhāraṇa',
      split: 'अ + साधारणः',
      meaning: 'Too-narrow erratic fallacy — a reason restricted solely to the subject, absent in all similar and dissimilar loci.',
      aliases: ['asādhāraṇa', 'Asādhāraṇa']
    },
    anupasamhari: {
      dev: 'अनुपसंहारी',
      iast: 'anupasaṃhārī',
      split: 'अन् + उपसंहारी',
      meaning: 'Non-exclusive erratic fallacy — where the subject is “everything,” leaving no independent corroborating example.',
      aliases: ['anupasaṃhārī', 'Anupasaṃhārī']
    },
    viruddha: {
      dev: 'विरुद्धः',
      iast: 'viruddha',
      meaning: 'Contradictory fallacy — a reason that invariably proves the exact opposite of the probandum.',
      aliases: ['viruddha']
    },
    satpratipaksa: {
      dev: 'सत्प्रतिपक्षः',
      iast: 'satpratipakṣa',
      split: 'सत् + प्रतिपक्षः',
      meaning: 'Counter-balanced fallacy — an inference neutralized by an equally strong counter-reason proving the opposite.',
      aliases: ['satpratipakṣa', 'Satpratipakṣa']
    },
    asiddha: {
      dev: 'असिद्धः',
      iast: 'asiddha',
      split: 'अ + सिद्धः',
      meaning: 'Unestablished fallacy — a reason whose locus, presence, or concomitance is unproven.',
      aliases: ['asiddha']
    },
    asrayasiddha: {
      dev: 'आश्रयासिद्धः',
      iast: 'āśrayāsiddha',
      split: 'आश्रय + असिद्धः',
      meaning: 'Unestablished locus — a fallacy whose subject itself is fictitious (e.g., “the sky-lotus is fragrant”).',
      aliases: ['āśrayāsiddha', 'Āśrayāsiddha']
    },
    svarupasiddha: {
      dev: 'स्वरूपासिद्धः',
      iast: 'svarūpāsiddha',
      split: 'स्वरूप + असिद्धः',
      meaning: 'Unestablished in itself — a reason that simply does not exist in the subject (e.g., “sound is visible”).',
      aliases: ['svarūpāsiddha', 'Svarūpāsiddha']
    },
    vyapyatvasiddha: {
      dev: 'व्याप्यत्वासिद्धः',
      iast: 'vyāpyatvāsiddha',
      split: 'व्याप्यत्व + असिद्धः',
      meaning: 'Unestablished concomitance — a reason whose universal pervasion fails due to a vitiating condition (upādhi).',
      aliases: ['vyāpyatvāsiddha', 'Vyāpyatvāsiddha']
    },
    badhita: {
      dev: 'बाधितः',
      iast: 'bādhita',
      meaning: 'Sublated fallacy — a thesis directly contradicted by a stronger valid cognition such as perception.',
      aliases: ['bādhita', 'Bādhita']
    },
    krtaka: {
      dev: 'कृतकम्',
      iast: 'kṛtaka',
      meaning: 'Produced or created — a reason proving non-eternality, contradicting a thesis of eternality.',
      aliases: ['kṛtaka']
    },

    // Comparison (Upamāna) & Verbal Testimony (Śabda)
    upamana: {
      dev: 'उपमानम्',
      iast: 'upamāna',
      split: 'उप + मानम्',
      meaning: 'Comparison or analogy — the third pramāṇa yielding knowledge of a word-object denotation via similarity.',
      aliases: ['upamāna', 'Upamāna']
    },
    upamiti: {
      dev: 'उपमितिः',
      iast: 'upamiti',
      split: 'उप + मितिः',
      meaning: 'Assimilative identification — knowing that a newly encountered object bears a remembered name.',
      aliases: ['upamiti']
    },
    gavaya: {
      dev: 'गवयः',
      iast: 'gavaya',
      meaning: 'Wild ox — the classic Nyāya example of learning an unfamiliar species by similarity to a cow.',
      aliases: ['gavaya']
    },
    samjna_samjni_sambandha: {
      dev: 'संज्ञासंज्ञिसम्बन्धः',
      iast: 'saṃjñā-saṃjñi-sambandha',
      split: 'संज्ञा + संज्ञि + सम्बन्धः',
      meaning: 'Name-named relation — the exact denotative link established through comparison (upamāna).',
      aliases: ['saṃjñā-saṃjñi-sambandha']
    },
    samjna: {
      dev: 'संज्ञा',
      iast: 'saṃjñā',
      meaning: 'Name or linguistic designation attached to an object.',
      aliases: ['saṃjñā']
    },
    sabdabodha: {
      dev: 'शाब्दबोधः',
      iast: 'śābdabodha',
      split: 'शाब्द + बोधः',
      meaning: 'Verbal comprehension — structured understanding of sentence meaning produced by testimony.',
      aliases: ['śābdabodha', 'Śābdabodha']
    },
    sabda_jnana: {
      dev: 'शाब्दज्ञानम्',
      iast: 'śābda-jñāna',
      split: 'शाब्द + ज्ञानम्',
      meaning: 'Verbal knowledge generated from listening to or reading a trustworthy utterance.',
      aliases: ['śābda-jñāna', 'śābda']
    },
    apta_vakya: {
      dev: 'आप्तवाक्यम्',
      iast: 'āpta-vākya',
      split: 'आप्त + वाक्यम्',
      meaning: 'Statement of a trustworthy authority — the defining form of valid verbal testimony.',
      aliases: ['āpta-vākya']
    },
    apta: {
      dev: 'आप्तः',
      iast: 'āpta',
      meaning: 'Trustworthy speaker — one who knows the truth directly and speaks it without deceit.',
      aliases: ['āpta']
    },
    vakya: {
      dev: 'वाक्यम्',
      iast: 'vākya',
      meaning: 'Sentence — a meaningful collection of words united by expectancy, compatibility, and proximity.',
      aliases: ['vākya']
    },
    pada: {
      dev: 'पदम्',
      iast: 'pada',
      devPlural: 'पदानि',
      meaning: 'Word — a linguistic unit endowed with denotative potency (śakti).',
      aliases: ['pada', 'padas']
    },
    padartha_smrti: {
      dev: 'पदार्थस्मृतिः',
      iast: 'padārtha-smṛti',
      split: 'पदार्थ + स्मृतिः',
      meaning: 'Recollection of word-meanings — the intermediate operation leading to sentence comprehension.',
      aliases: ['padārtha-smṛti']
    },
    sakti: {
      dev: 'शक्तिः',
      iast: 'śakti',
      meaning: 'Denotative potency — the conventional power by which a word signifies its meaning.',
      aliases: ['śakti']
    },
    abhidha: {
      dev: 'अभिधा',
      iast: 'abhidhā',
      meaning: 'Primary literal denotation — the direct expressive function of a word.',
      aliases: ['abhidhā']
    },
    samketa: {
      dev: 'सङ्केतः',
      iast: 'saṃketa',
      meaning: 'Linguistic convention fixing the relation between a word and its referent.',
      aliases: ['saṃketa']
    },
    akanksa_viraha: {
      dev: 'आकाङ्क्षाविरहः',
      iast: 'ākāṅkṣā-viraha',
      split: 'आकाङ्क्षा + विरहः',
      meaning: 'Lack of syntactic expectancy — disqualifying a disconnected list of words from forming a sentence.',
      aliases: ['ākāṅkṣā-viraha']
    },
    akanksa: {
      dev: 'आकाङ्क्षा',
      iast: 'ākāṅkṣā',
      meaning: 'Syntactic expectancy — mutual grammatical dependence of words needed to complete a sentence.',
      aliases: ['ākāṅkṣā', 'Ākāṅkṣā']
    },
    yogyata_viraha: {
      dev: 'योग्यताविरहः',
      iast: 'yogyatā-viraha',
      split: 'योग्यता + विरहः',
      meaning: 'Lack of semantic compatibility — as in the nonsensical phrase “sprinkle with fire.”',
      aliases: ['yogyatā-viraha']
    },
    yogyata: {
      dev: 'योग्यता',
      iast: 'yogyatā',
      meaning: 'Semantic compatibility — logical coherence among word-meanings without factual absurdity.',
      aliases: ['yogyatā', 'Yogyatā']
    },
    sannidhi_abhava: {
      dev: 'सन्निध्यभावः',
      iast: 'sannidhi-abhāva',
      split: 'सन्निधि + अभावः',
      meaning: 'Absence of contiguity — excessive delay between uttered words that prevents sentence understanding.',
      aliases: ['sannidhi-abhāva']
    },
    sannidhi: {
      dev: 'सन्निधिः',
      iast: 'sannidhi',
      meaning: 'Proximity or contiguity — uttering words without undue interruption so they form one sentence.',
      aliases: ['sannidhi']
    },
    tatparya: {
      dev: 'तात्पर्यम्',
      iast: 'tātparya',
      meaning: 'Speaker’s intention — contextual purport disambiguating polysemous words in a sentence.',
      aliases: ['tātparya']
    },
    prahara: {
      dev: 'प्रहरः',
      iast: 'prahara',
      meaning: 'A traditional three-hour time division — cited to illustrate broken contiguity when words are hours apart.',
      aliases: ['prahara']
    },
    laukika: {
      dev: 'लौकिकम्',
      iast: 'laukika',
      meaning: 'Secular or worldly — human testimony whose validity depends on the speaker’s trustworthiness.',
      aliases: ['laukika']
    },
    apauruseya: {
      dev: 'अपौरुषेयः',
      iast: 'apauruṣeya',
      split: 'अ + पौरुषेयः',
      meaning: 'Authorless / non-human — Mīmāṃsā view of the Vedas, contrasted with Nyāya’s view of divine authorship.',
      aliases: ['apauruṣeya']
    },

    // Definition, Logic & Methodological Terms
    laksana: {
      dev: 'लक्षणम्',
      iast: 'lakṣaṇa',
      meaning: 'Technical definition — a unique mark free from under-extension, over-extension, and impossibility.',
      aliases: ['lakṣaṇa']
    },
    avyapti: {
      dev: 'अव्याप्तिः',
      iast: 'avyāpti',
      split: 'अ + व्याप्तिः',
      meaning: 'Defect of under-extension — a definition too narrow to cover all members of its target class.',
      aliases: ['avyāpti']
    },
    ativyapti: {
      dev: 'अतिव्याप्तिः',
      iast: 'ativyāpti',
      split: 'अति + व्याप्तिः',
      meaning: 'Defect of over-extension — a definition too broad that accidentally includes non-members.',
      aliases: ['ativyāpti']
    },
    asambhava: {
      dev: 'असम्भवः',
      iast: 'asambhava',
      split: 'अ + सम्भवः',
      meaning: 'Defect of impossibility — a defining mark completely absent from the target class.',
      aliases: ['asambhava']
    },
    vyavartaka_dharma: {
      dev: 'व्यावर्तकधर्मः',
      iast: 'vyāvartaka-dharma',
      split: 'व्यावर्तक + धर्मः',
      meaning: 'Differentiating property — an exclusive attribute setting one substance apart from all others.',
      aliases: ['vyāvartaka-dharma']
    },
    avacchedaka: {
      dev: 'अवच्छेदकः',
      iast: 'avacchedaka',
      meaning: 'Limiter or determinant — a Navya-Nyāya device specifying the exact mode under which a relation holds.',
      aliases: ['avacchedaka']
    },
    laghava: {
      dev: 'लाघवम्',
      iast: 'lāghava',
      meaning: 'Principle of parsimony (economy of assumption) — preferring the simplest sufficient hypothesis.',
      aliases: ['lāghava']
    },
    parisesa: {
      dev: 'परिशेषः',
      iast: 'pariśeṣa',
      split: 'परि + शेषः',
      meaning: 'Argument by elimination — establishing a conclusion by ruling out all rival alternatives.',
      aliases: ['pariśeṣa']
    },
    anavastha: {
      dev: 'अनवस्था',
      iast: 'anavasthā',
      split: 'अन् + अवस्था',
      meaning: 'Infinite regress — an endless chain of explanations that fails to reach a stable foundation.',
      aliases: ['anavasthā']
    },
    vada: {
      dev: 'वादः',
      iast: 'vāda',
      meaning: 'Truth-seeking philosophical debate conducted between teacher and student or honest seekers.',
      aliases: ['vāda']
    },
    siddhanta: {
      dev: 'सिद्धान्तः',
      iast: 'siddhānta',
      split: 'सिद्ध + अन्तः',
      meaning: 'Established philosophical conclusion or doctrinal tenet.',
      aliases: ['siddhānta']
    },
    para: {
      dev: 'परम्',
      iast: 'para',
      meaning: 'Higher or wider — as in the supreme universal (Sattā) covering the broadest scope.',
      aliases: ['para'],
      parenOnly: true
    },
    apara: {
      dev: 'अपरम्',
      iast: 'apara',
      split: 'अ + परम्',
      meaning: 'Lower or narrower — as in subordinate universals like substanceness or cowness.',
      aliases: ['apara']
    },
    anadi: {
      dev: 'अनादिः',
      iast: 'anādi',
      split: 'अन् + आदिः',
      meaning: 'Beginningless — existing without any prior temporal origin (e.g., prāgabhāva).',
      aliases: ['anādi']
    },
    santa: {
      dev: 'सान्तः',
      iast: 'sānta',
      split: 'स + अन्तः',
      meaning: 'Having an end — ceasing to exist at a definite point in time.',
      aliases: ['sānta']
    },
    sadi: {
      dev: 'सादिः',
      iast: 'sādi',
      split: 'स + आदिः',
      meaning: 'Having a beginning — coming into existence at a definite point in time.',
      aliases: ['sādi']
    },
    ananta: {
      dev: 'अनन्तः',
      iast: 'ananta',
      split: 'अन् + अन्तः',
      meaning: 'Endless or infinite — continuing without ever terminating.',
      aliases: ['ananta']
    },
    mula: {
      dev: 'मूलम्',
      iast: 'mūla',
      meaning: 'Root text — the original terse Sanskrit sūtra text without commentary.',
      aliases: ['mūla']
    }
  };

  /* --------------------------------------------------------------------------
     2. DIFFICULT / PHILOSOPHICAL ENGLISH LEXICON
     -------------------------------------------------------------------------- */
  var ENGLISH_ENTRIES = {
    inherence: {
      term: 'Inherence',
      meaning: 'An eternal, inseparable relation binding a quality, action, or whole to its underlying substance.',
      aliases: ['inherence', 'inherent', 'inheres', 'inhere', 'inhering', 'inherently']
    },
    non_inherent: {
      term: 'Non-inherent',
      meaning: 'A causal quality or action closely linked to the material cause (such as thread-conjunction producing cloth).',
      aliases: ['non-inherent']
    },
    substratum: {
      term: 'Substratum',
      meaning: 'The underlying support or foundation in which qualities, actions, or absences reside.',
      aliases: ['substratum', 'substrata']
    },
    concomitance: {
      term: 'Concomitance',
      meaning: 'The constant, unfailing co-occurrence of two properties (such as smoke always accompanied by fire).',
      aliases: ['concomitance']
    },
    syllogism: {
      term: 'Syllogism',
      meaning: 'A structured formal argument moving from stated premises and examples to a proven conclusion.',
      aliases: ['syllogism', 'syllogistic']
    },
    fallacy: {
      term: 'Fallacy',
      meaning: 'A hidden flaw in reasoning that makes an argument invalid despite appearing persuasive.',
      aliases: ['fallacy', 'fallacies', 'fallacious']
    },
    cognition: {
      term: 'Cognition',
      meaning: 'Any conscious mental act of knowing, perceiving, remembering, or judging an object.',
      aliases: ['cognition', 'cognitions', 'cognitive', 'cognized']
    },
    apprehension: {
      term: 'Apprehension',
      meaning: 'Direct mental grasp or awareness of an object, distinct from mere recollection.',
      aliases: ['apprehension', 'apprehends', 'apprehended', 'apprehending', 'apprehend']
    },
    misapprehension: {
      term: 'Misapprehension',
      meaning: 'A definite but mistaken cognition that misidentifies an object as something else.',
      aliases: ['misapprehension']
    },
    determinate: {
      term: 'Determinate',
      meaning: 'Clearly structured and conceptual — grasping an object together with its name, class, and qualities.',
      aliases: ['determinate']
    },
    indeterminate: {
      term: 'Indeterminate',
      meaning: 'Raw, pre-conceptual sensory awareness before the mind applies names or categories.',
      aliases: ['indeterminate']
    },
    antecedent: {
      term: 'Antecedent',
      meaning: 'Something that occurs immediately before an event as a necessary precursor.',
      aliases: ['antecedent', 'antecedence']
    },
    emergent: {
      term: 'Emergent',
      meaning: 'A genuinely new whole or property that arises from combining parts rather than pre-existing in them.',
      aliases: ['emergent']
    },
    reciprocal: {
      term: 'Reciprocal',
      meaning: 'Mutual or two-way — holding equally between both members of a pair.',
      aliases: ['reciprocal']
    },
    qualifier: {
      term: 'Qualifier',
      meaning: 'A distinguishing attribute or property used to describe a subject in a judgment.',
      aliases: ['qualifier', 'qualifiers']
    },
    qualificand: {
      term: 'Qualificand',
      meaning: 'The main subject or entity being characterized by a qualifier in a judgment.',
      aliases: ['qualificand']
    },
    invariable: {
      term: 'Invariable',
      meaning: 'Unchanging and exceptionless — holding true in every instance without fail.',
      aliases: ['invariable', 'invariably']
    },
    contingent: {
      term: 'Contingent',
      meaning: 'Dependent on external conditions rather than existing necessarily or eternally.',
      aliases: ['contingent']
    },
    extrinsic: {
      term: 'Extrinsic',
      meaning: 'Coming from outside a thing’s own essential nature.',
      aliases: ['extrinsic']
    },
    intrinsic: {
      term: 'Intrinsic',
      meaning: 'Belonging naturally and essentially to a thing by its own constitution.',
      aliases: ['intrinsic', 'intrinsically']
    },
    adventitious: {
      term: 'Adventitious',
      meaning: 'Acquired or incidental rather than permanently built into a thing’s essence.',
      aliases: ['adventitious']
    },
    disjunction: {
      term: 'Disjunction',
      meaning: 'The physical separation of two substances that were previously in contact.',
      aliases: ['disjunction']
    },
    conjunction: {
      term: 'Conjunction',
      meaning: 'Temporary physical contact between two distinct substances.',
      aliases: ['conjunction']
    },
    impetus: {
      term: 'Impetus',
      meaning: 'Driving force or momentum that keeps a moving body in motion.',
      aliases: ['impetus']
    },
    elasticity: {
      term: 'Elasticity',
      meaning: 'The physical tendency of a bent or stretched object to spring back to its original shape.',
      aliases: ['elasticity']
    },
    colophon: {
      term: 'Colophon',
      meaning: 'The closing inscription of a classical text naming its author, title, and completion.',
      aliases: ['colophon']
    },
    ontology: {
      term: 'Ontology',
      meaning: 'The branch of philosophy studying what kinds of entities fundamentally exist.',
      aliases: ['ontology', 'ontological']
    },
    epistemology: {
      term: 'Epistemology',
      meaning: 'The branch of philosophy investigating the nature, sources, and validity of knowledge.',
      aliases: ['epistemology', 'epistemological', 'epistemic']
    },
    soteriology: {
      term: 'Soteriology',
      meaning: 'The philosophical or spiritual doctrine concerning ultimate liberation from suffering.',
      aliases: ['soteriology']
    },
    sublated: {
      term: 'Sublated',
      meaning: 'Overturned or decisively refuted by a stronger, undeniable source of knowledge.',
      aliases: ['sublated', 'sublation']
    },
    counterbalanced: {
      term: 'Counter-balanced',
      meaning: 'Neutralized by an equally strong opposing argument proving the exact contrary.',
      aliases: ['counter-balanced', 'counterbalanced']
    },
    unestablished: {
      term: 'Unestablished',
      meaning: 'Lacking proof — a logical reason whose existence, locus, or rule is unverified.',
      aliases: ['unestablished']
    },
    erratic: {
      term: 'Erratic',
      meaning: 'Inconsistent or wandering — a logical reason that fails to stay tied to its conclusion.',
      aliases: ['erratic']
    },
    contradictory: {
      term: 'Contradictory',
      meaning: 'Directly opposing or proving the exact negation of the intended claim.',
      aliases: ['contradictory', 'contradicted']
    },
    denotative: {
      term: 'Denotative',
      meaning: 'Directly pointing to or naming an object by established linguistic convention.',
      aliases: ['denotative', 'denoted', 'denotation']
    },
    expectancy: {
      term: 'Expectancy',
      meaning: 'The grammatical need of one word for another to complete a coherent sentence.',
      aliases: ['expectancy']
    },
    proximity: {
      term: 'Proximity',
      meaning: 'Closeness in space or uninterrupted closeness in time between spoken words.',
      aliases: ['proximity', 'proximate']
    },
    contiguity: {
      term: 'Contiguity',
      meaning: 'Immediate adjacency without gaps — required between words of a spoken sentence.',
      aliases: ['contiguity']
    },
    efficacy: {
      term: 'Efficacy',
      meaning: 'The capacity of a cause or instrument to produce its intended effect.',
      aliases: ['efficacy']
    },
    pervasion: {
      term: 'Pervasion',
      meaning: 'Universal coverage — when one property is invariably accompanied by another everywhere.',
      aliases: ['pervasion', 'pervades', 'pervade', 'pervaded', 'pervading', 'pervasive']
    },
    locus: {
      term: 'Locus',
      meaning: 'The specific place, subject, or substratum in which a property or absence is located.',
      aliases: ['locus', 'loci']
    },
    corporeal: {
      term: 'Corporeal',
      meaning: 'Having a finite physical form or body capable of motion in space.',
      aliases: ['corporeal']
    },
    incorporeal: {
      term: 'Incorporeal',
      meaning: 'Lacking a finite physical body; immaterial or all-pervading.',
      aliases: ['incorporeal']
    },
    perceptible: {
      term: 'Perceptible',
      meaning: 'Capable of being directly grasped by the external sense organs.',
      aliases: ['perceptible', 'perceptibility']
    },
    imperceptible: {
      term: 'Imperceptible',
      meaning: 'Too subtle or immaterial to be sensed directly, known only through inference.',
      aliases: ['imperceptible']
    },
    viscidity: {
      term: 'Viscidity',
      meaning: 'The cohesive, binding stickiness of water that clumps dry powders like flour together.',
      aliases: ['viscidity']
    },
    fluidity: {
      term: 'Fluidity',
      meaning: 'The physical quality that causes a liquid or melted substance to flow.',
      aliases: ['fluidity']
    },
    transmigration: {
      term: 'Transmigration',
      meaning: 'The passage of the individual soul from one embodied life to another driven by karma.',
      aliases: ['transmigration']
    },
    omniscient: {
      term: 'Omniscient',
      meaning: 'Possessing complete, direct, and eternal knowledge of all things.',
      aliases: ['omniscient']
    },
    superimposition: {
      term: 'Superimposition',
      meaning: 'Mentally projecting the attributes of one remembered thing onto a different perceived object.',
      aliases: ['superimposition']
    },
    recollection: {
      term: 'Recollection',
      meaning: 'Memory — recalling a past experience solely from stored mental impressions.',
      aliases: ['recollection']
    },
    inference: {
      term: 'Inference',
      meaning: 'Deriving new knowledge of an unseen fact from an observed sign and a universal rule.',
      aliases: ['inference', 'inferential']
    },
    perception: {
      term: 'Perception',
      meaning: 'Direct, immediate knowledge gained through contact between a sense organ and an object.',
      aliases: ['perception', 'perceptual']
    },
    comparison: {
      term: 'Comparison',
      meaning: 'Learning what an unfamiliar name refers to by noting its similarity to a known object.',
      aliases: ['comparison']
    },
    testimony: {
      term: 'Testimony',
      meaning: 'Valid knowledge obtained from the truthful, competent words of a trustworthy speaker.',
      aliases: ['testimony']
    },
    non_existence: {
      term: 'Non-existence',
      meaning: 'Objective absence of a thing — recognized in Nyāya as a real, perceivable category.',
      aliases: ['non-existence']
    },
    negation: {
      term: 'Negation',
      meaning: 'The denial or absence of an entity, property, or identity.',
      aliases: ['negation']
    },
    counterpositive: {
      term: 'Counter-positive',
      meaning: 'The specific object whose absence is asserted (e.g., “pot” in “there is no pot”).',
      aliases: ['counter-positive', 'counterpositive']
    },
    attribute: {
      term: 'Attribute',
      meaning: 'A characteristic quality or property belonging to a substance or subject.',
      aliases: ['attribute', 'attributes']
    },
    predicable: {
      term: 'Predicable',
      meaning: 'Capable of being logically affirmed or stated about a subject.',
      aliases: ['predicable']
    },
    definiendum: {
      term: 'Definiendum',
      meaning: 'The exact term or concept that a definition sets out to define.',
      aliases: ['definiendum']
    },
    definiens: {
      term: 'Definiens',
      meaning: 'The defining phrase or unique mark used to specify the meaning of a term.',
      aliases: ['definiens']
    },
    probans: {
      term: 'Probans',
      meaning: 'The observed logical reason or evidence (hetu) used to prove a conclusion (e.g., smoke).',
      aliases: ['probans']
    },
    probandum: {
      term: 'Probandum',
      meaning: 'The claim or property to be proved in an inference (e.g., fire on the mountain).',
      aliases: ['probandum']
    },
    subsumptive: {
      term: 'Subsumptive',
      meaning: 'Bringing a particular case under a universal rule to trigger a logical conclusion.',
      aliases: ['subsumptive']
    },
    parsimony: {
      term: 'Parsimony',
      meaning: 'Economy of thought — choosing the simplest explanation that accounts for all the facts.',
      aliases: ['parsimony']
    },
    regress: {
      term: 'Infinite Regress',
      meaning: 'An endless chain of explanations where each step requires yet another step before it.',
      aliases: ['regress']
    },
    syncretic: {
      term: 'Syncretic',
      meaning: 'Harmoniously blending two allied philosophical systems into one unified framework.',
      aliases: ['syncretic']
    },
    dialectical: {
      term: 'Dialectical',
      meaning: 'Relating to structured philosophical debate, questioning, and logical refutation.',
      aliases: ['dialectical']
    },
    volition: {
      term: 'Volition',
      meaning: 'Conscious mental effort or willpower that initiates intentional action.',
      aliases: ['volition', 'volitional']
    },
    aversion: {
      term: 'Aversion',
      meaning: 'Mental repulsion or hostility toward something experienced as painful.',
      aliases: ['aversion']
    },
    olfactory: {
      term: 'Olfactory',
      meaning: 'Relating to the sense of smell.',
      aliases: ['olfactory']
    },
    gustatory: {
      term: 'Gustatory',
      meaning: 'Relating to the sense of taste.',
      aliases: ['gustatory']
    },
    tactile: {
      term: 'Tactile',
      meaning: 'Relating to the sense of touch.',
      aliases: ['tactile']
    },
    auditory: {
      term: 'Auditory',
      meaning: 'Relating to the sense of hearing.',
      aliases: ['auditory']
    },
    variegated: {
      term: 'Variegated',
      meaning: 'Displaying multiple mixed colors treated as one unified color-pattern in Nyāya.',
      aliases: ['variegated']
    },
    infinitesimal: {
      term: 'Infinitesimal',
      meaning: 'Immeasurably tiny — the partless atomic scale of ultimate atoms and the mind.',
      aliases: ['infinitesimal']
    },
    enumerative: {
      term: 'Enumerative',
      meaning: 'Relating to mentally counting items one by one (“this is one, and this is one”).',
      aliases: ['enumerative']
    },
    propositional: {
      term: 'Propositional',
      meaning: 'Structured as a complete subject-predicate judgment that can be true or false.',
      aliases: ['propositional']
    },
    assimilative: {
      term: 'Assimilative',
      meaning: 'Identifying a newly seen object by matching it with a remembered description.',
      aliases: ['assimilative']
    },
    syntactic: {
      term: 'Syntactic',
      meaning: 'Relating to grammatical structure and how words connect in a sentence.',
      aliases: ['syntactic']
    },
    semantic: {
      term: 'Semantic',
      meaning: 'Relating to the actual meaning and logical sense of words and sentences.',
      aliases: ['semantic']
    },
    infallibility: {
      term: 'Infallibility',
      meaning: 'Complete freedom from error or falsehood.',
      aliases: ['infallibility']
    },
    reductio: {
      term: 'Reductio',
      meaning: 'Short for reductio ad absurdum — disproving a claim by showing it leads to an absurdity.',
      aliases: ['reductio']
    },
    particularity: {
      term: 'Particularity',
      meaning: 'The ultimate unique feature (viśeṣa) that distinguishes one eternal entity from another.',
      aliases: ['particularity', 'particularities']
    },
    locomotion: {
      term: 'Locomotion',
      meaning: 'General physical movement from one place to another.',
      aliases: ['locomotion']
    },
    potency: {
      term: 'Potency',
      meaning: 'An inherent or conventional power enabling a word or cause to produce its effect.',
      aliases: ['potency']
    },
    cohesion: {
      term: 'Cohesion',
      meaning: 'The binding force that holds separate particles together into a unified mass.',
      aliases: ['cohesion', 'cohesive']
    },
    pluralism: {
      term: 'Pluralism',
      meaning: 'The metaphysical view that reality consists of many distinct, real entities rather than one.',
      aliases: ['pluralism', 'pluralistic']
    },
    reductionism: {
      term: 'Reductionism',
      meaning: 'Explaining complex realities (like mind or wholes) as nothing more than basic physical parts.',
      aliases: ['reductionism']
    },
    individuation: {
      term: 'Individuation',
      meaning: 'What makes an entity a distinct individual separate from every other entity.',
      aliases: ['individuation']
    },
    adjunct: {
      term: 'Adjunct',
      meaning: 'An external limiting condition (upādhi) that qualifies or restricts a general property.',
      aliases: ['adjunct', 'adjuncts', 'adjunctness']
    },
    metaphysical: {
      term: 'Metaphysical',
      meaning: 'Concerning the deepest fundamental structure and principles of reality.',
      aliases: ['metaphysical']
    },
    empirical: {
      term: 'Empirical',
      meaning: 'Grounded in direct sensory observation and lived experience.',
      aliases: ['empirical']
    }
  };

  /* --------------------------------------------------------------------------
     3. SINGLE-PASS REGEX COMPILER (Longest-Match-First, Unicode-Safe)
     -------------------------------------------------------------------------- */
  var ALIAS_MAP = Object.create(null);
  var allAliases = [];

  function registerEntries(entries, kind) {
    var keys = Object.keys(entries);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var entry = entries[key];
      var list = entry.aliases || [];
      for (var j = 0; j < list.length; j++) {
        var alias = list[j];
        var lower = alias.toLowerCase();
        if (!ALIAS_MAP[lower]) {
          ALIAS_MAP[lower] = {
            kind: kind,
            key: key,
            parenOnly: Boolean(entry.parenOnly),
            isPlural: Boolean(entry.devPlural && /s$/i.test(alias) && alias.toLowerCase() !== entry.iast.toLowerCase())
          };
          allAliases.push(alias);
        }
      }
    }
  }

  registerEntries(SANSKRIT_ENTRIES, 'skt');
  registerEntries(ENGLISH_ENTRIES, 'eng');

  // Sort longest-first so compound terms always match before sub-terms
  allAliases.sort(function (a, b) {
    return b.length - a.length;
  });

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Full Latin + IAST diacritic word character class
  var WORD_CHARS = 'A-Za-z0-9_ĀāĪīŪūṚṛṜṝḶḷḸḹṂṃṀṁḤḥṄṅÑñṬṭḌḍṆṇŚśṢṣ';
  var MASTER_RE = new RegExp(
    '(?<![' + WORD_CHARS + '])(' + allAliases.map(escapeRegex).join('|') + ')(?![' + WORD_CHARS + '])',
    'gi'
  );

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Annotates plain English/IAST text safely in a single pass:
   * - Escapes HTML first
   * - Replaces Sanskrit IAST terms with Devanāgarī wrapped in .gloss-skt
   * - Wraps difficult English terms in .gloss-eng preserving capitalization
   * - Never double-wraps or corrupts HTML tags
   */
  function annotate(plainText) {
    if (plainText == null) return '';
    var escaped = escapeHtml(plainText);
    if (!escaped) return '';

    return escaped.replace(MASTER_RE, function (match, _g1, offset, fullStr) {
      var info = ALIAS_MAP[match.toLowerCase()];
      if (!info) return match;

      if (info.parenOnly) {
        var prev = offset > 0 ? fullStr.charAt(offset - 1) : '';
        var next = fullStr.charAt(offset + match.length) || '';
        if (prev !== '(' || next !== ')') return match;
      }

      if (info.kind === 'skt') {
        var skt = SANSKRIT_ENTRIES[info.key];
        var displayDev = (info.isPlural && skt.devPlural) ? skt.devPlural : skt.dev;
        return '<span class="gloss-term gloss-skt" tabindex="0" data-gloss-key="skt:' + info.key + '">' + displayDev + '</span>';
      }

      return '<span class="gloss-term gloss-eng" tabindex="0" data-gloss-key="eng:' + info.key + '">' + match + '</span>';
    });
  }

  function getEntry(glossKey) {
    if (!glossKey || typeof glossKey !== 'string') return null;
    var sep = glossKey.indexOf(':');
    if (sep < 0) return null;
    var kind = glossKey.slice(0, sep);
    var key = glossKey.slice(sep + 1);
    if (kind === 'skt' && SANSKRIT_ENTRIES[key]) {
      return { kind: 'skt', data: SANSKRIT_ENTRIES[key] };
    }
    if (kind === 'eng' && ENGLISH_ENTRIES[key]) {
      return { kind: 'eng', data: ENGLISH_ENTRIES[key] };
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     4. SCOPED CSS + HOVER-ONLY FLOATING LIQUID GLASS TOOLTIP
     -------------------------------------------------------------------------- */
  function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('nyaya-gloss-styles')) return;

    var style = document.createElement('style');
    style.id = 'nyaya-gloss-styles';
    style.textContent = [
      '.gloss-term {',
      '  position: relative;',
      '  display: inline;',
      '  cursor: help;',
      '  border-radius: 4px;',
      '  padding: 0 2px;',
      '  transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease, text-shadow 160ms ease;',
      '  outline: none;',
      '}',
      '.gloss-term.gloss-skt {',
      '  font-family: var(--font-dev, "Noto Sans Devanagari", "Hind", sans-serif);',
      '  font-weight: 600;',
      '  font-size: 1.04em;',
      '  color: var(--text-dev, var(--text-primary, #FFF8E7));',
      '  border-bottom: 1.5px dotted var(--accent-secondary, #F5B841);',
      '}',
      '.gloss-term.gloss-skt:hover,',
      '.gloss-term.gloss-skt:focus-visible {',
      '  background-color: var(--accent-secondary-soft, rgba(245, 184, 65, 0.16));',
      '  border-bottom-style: solid;',
      '  color: var(--accent-secondary, #F5B841);',
      '}',
      '.gloss-term.gloss-eng {',
      '  border-bottom: 1.5px dotted var(--accent-primary, #60A5FA);',
      '}',
      '.gloss-term.gloss-eng:hover,',
      '.gloss-term.gloss-eng:focus-visible {',
      '  background-color: var(--accent-soft, rgba(96, 165, 250, 0.15));',
      '  border-bottom-style: solid;',
      '  color: var(--accent-primary, #60A5FA);',
      '}',
      '#nyaya-gloss-tooltip {',
      '  position: fixed;',
      '  top: 0;',
      '  left: 0;',
      '  z-index: 99999;',
      '  pointer-events: none;',
      '  width: max-content;',
      '  max-width: min(330px, calc(100vw - 24px));',
      '  padding: 11px 14px;',
      '  border-radius: 14px;',
      '  background: var(--glass-surface-elevated, rgba(24, 33, 56, 0.92));',
      '  backdrop-filter: var(--glass-backdrop, blur(22px) saturate(165%));',
      '  -webkit-backdrop-filter: var(--glass-backdrop, blur(22px) saturate(165%));',
      '  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.16));',
      '  box-shadow: var(--shadow-glass, 0 20px 48px -12px rgba(0, 0, 0, 0.6));',
      '  color: var(--text-primary, #F4F7FF);',
      '  font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, sans-serif);',
      '  line-height: 1.45;',
      '  opacity: 0;',
      '  visibility: hidden;',
      '  transform: translate3d(0, 4px, 0) scale(0.98);',
      '  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 150ms cubic-bezier(0.22, 1, 0.36, 1), visibility 150ms ease;',
      '}',
      '#nyaya-gloss-tooltip.is-visible {',
      '  opacity: 1;',
      '  visibility: visible;',
      '  transform: translate3d(0, 0, 0) scale(1);',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-head {',
      '  display: flex;',
      '  align-items: baseline;',
      '  flex-wrap: wrap;',
      '  gap: 6px 8px;',
      '  margin-bottom: 5px;',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-dev {',
      '  font-family: var(--font-dev, "Noto Sans Devanagari", sans-serif);',
      '  font-size: 1.12rem;',
      '  font-weight: 700;',
      '  color: var(--accent-secondary, #F5B841);',
      '  line-height: 1.25;',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-iast {',
      '  font-family: var(--font-serif, Georgia, serif);',
      '  font-style: italic;',
      '  font-size: 0.88rem;',
      '  color: var(--text-secondary, #C5D0E6);',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-eng {',
      '  font-size: 0.94rem;',
      '  font-weight: 700;',
      '  color: var(--accent-primary, #60A5FA);',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-split {',
      '  display: flex;',
      '  align-items: baseline;',
      '  gap: 6px;',
      '  margin: 0 0 6px 0;',
      '  padding: 4px 8px;',
      '  border-radius: 8px;',
      '  background: var(--accent-secondary-soft, rgba(245, 184, 65, 0.12));',
      '  font-size: 0.82rem;',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-split-label {',
      '  font-size: 0.68rem;',
      '  font-weight: 700;',
      '  letter-spacing: 0.06em;',
      '  text-transform: uppercase;',
      '  color: var(--text-muted, #8B9BB8);',
      '  flex-shrink: 0;',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-split-val {',
      '  font-family: var(--font-dev, "Noto Sans Devanagari", sans-serif);',
      '  font-weight: 600;',
      '  color: var(--text-dev, var(--text-primary, #FFF8E7));',
      '}',
      '#nyaya-gloss-tooltip .gloss-tip-meaning {',
      '  font-size: 0.83rem;',
      '  color: var(--text-primary, #F4F7FF);',
      '  margin: 0;',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function initTooltipSystem() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.getElementById('nyaya-gloss-tooltip')) return;

    injectStyles();

    var tip = document.createElement('div');
    tip.id = 'nyaya-gloss-tooltip';
    tip.setAttribute('role', 'tooltip');
    tip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tip);

    var activeTarget = null;
    var touchActive = false;

    function buildTooltipHtml(entryObj) {
      if (entryObj.kind === 'skt') {
        var d = entryObj.data;
        var html = '<div class="gloss-tip-head">' +
          '<span class="gloss-tip-dev">' + escapeHtml(d.dev) + '</span>' +
          '<span class="gloss-tip-iast">' + escapeHtml(d.iast) + '</span>' +
          '</div>';
        if (d.split) {
          html += '<div class="gloss-tip-split">' +
            '<span class="gloss-tip-split-label">Split</span>' +
            '<span class="gloss-tip-split-val">' + escapeHtml(d.split) + '</span>' +
            '</div>';
        }
        html += '<p class="gloss-tip-meaning">' + escapeHtml(d.meaning) + '</p>';
        return html;
      }

      var e = entryObj.data;
      return '<div class="gloss-tip-head">' +
        '<span class="gloss-tip-eng">' + escapeHtml(e.term) + '</span>' +
        '</div>' +
        '<p class="gloss-tip-meaning">' + escapeHtml(e.meaning) + '</p>';
    }

    function positionTooltip(anchor) {
      var rect = anchor.getBoundingClientRect();
      var vw = window.innerWidth || document.documentElement.clientWidth;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var margin = 12;
      var gap = 10;

      // Measure rendered dimensions
      var tipW = tip.offsetWidth;
      var tipH = tip.offsetHeight;

      // Prefer above; flip below if not enough room above
      var top = rect.top - tipH - gap;
      if (top < margin) {
        top = rect.bottom + gap;
      }
      if (top + tipH > vh - margin) {
        top = Math.max(margin, vh - tipH - margin);
      }

      var left = rect.left + (rect.width / 2) - (tipW / 2);
      if (left < margin) {
        left = margin;
      } else if (left + tipW > vw - margin) {
        left = Math.max(margin, vw - tipW - margin);
      }

      tip.style.top = Math.round(top) + 'px';
      tip.style.left = Math.round(left) + 'px';
    }

    function showTooltip(target) {
      var key = target.getAttribute('data-gloss-key');
      var entryObj = getEntry(key);
      if (!entryObj) return;

      activeTarget = target;
      tip.innerHTML = buildTooltipHtml(entryObj);
      positionTooltip(target);
      tip.classList.add('is-visible');
      tip.setAttribute('aria-hidden', 'false');
    }

    function hideTooltip() {
      activeTarget = null;
      tip.classList.remove('is-visible');
      tip.setAttribute('aria-hidden', 'true');
    }

    // Delegated hover & keyboard focus listeners
    document.addEventListener('mouseover', function (e) {
      if (touchActive) return;
      var el = e.target && e.target.closest ? e.target.closest('.gloss-term') : null;
      if (el && el !== activeTarget) {
        showTooltip(el);
      }
    });

    document.addEventListener('mouseout', function (e) {
      if (touchActive || !activeTarget) return;
      var from = e.target && e.target.closest ? e.target.closest('.gloss-term') : null;
      var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.gloss-term') : null;
      if (from === activeTarget && to !== activeTarget) {
        hideTooltip();
      }
    });

    document.addEventListener('focusin', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('.gloss-term') : null;
      if (el) {
        showTooltip(el);
      }
    });

    document.addEventListener('focusout', function (e) {
      if (!activeTarget) return;
      var from = e.target && e.target.closest ? e.target.closest('.gloss-term') : null;
      if (from === activeTarget) {
        hideTooltip();
      }
    });

    // Touch tap toggle support
    document.addEventListener('touchstart', function (e) {
      touchActive = true;
      var el = e.target && e.target.closest ? e.target.closest('.gloss-term') : null;
      if (el) {
        if (activeTarget === el) {
          hideTooltip();
        } else {
          showTooltip(el);
        }
      } else if (activeTarget) {
        hideTooltip();
      }
    }, { passive: true });

    document.addEventListener('mousemove', function () {
      if (touchActive) touchActive = false;
    }, { passive: true });

    // Hide cleanly on scroll, resize, or Escape
    window.addEventListener('scroll', function () {
      if (activeTarget) hideTooltip();
    }, { passive: true, capture: true });

    window.addEventListener('resize', function () {
      if (activeTarget) hideTooltip();
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeTarget) {
        hideTooltip();
      }
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initTooltipSystem);
    } else {
      initTooltipSystem();
    }
  }

  /* --------------------------------------------------------------------------
     5. PUBLIC API
     -------------------------------------------------------------------------- */
  global.NYAYA_GLOSSARY = {
    annotate: annotate,
    getEntry: getEntry,
    sanskritCount: Object.keys(SANSKRIT_ENTRIES).length,
    englishCount: Object.keys(ENGLISH_ENTRIES).length,
    version: '1.0.0'
  };
})(typeof window !== 'undefined' ? window : this);
