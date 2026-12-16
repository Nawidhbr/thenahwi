# French glossary (fr)

Use these renderings everywhere: in the translations of the books, the lessons, the terms, the tests and the
interface. The readers are students of Arabic grammar in the Maghrib, West Africa, France and Belgium who study it the
traditional way (al-Âjurrûmiyya, Qatr al-nadâ, la Lâmiyya, al-'Izzî …). The running text uses the technical words
(column "in the text"); when the reader touches such a word, a pop-up gives the plain word (column "pop-up"; a dash:
no pop-up). The pop-ups will live in `packages/content/glossary/fr.json` (not written yet); keep it in step with this
list when it is made. The layout follows the English source list, `packages/content/i18n/GLOSSARY.md`.

## Style

- Clear standard French, for students and interested adults: short sentences, the author's order, no paraphrase and
  no commentary in a translation. The interface says "vous".
- **Transliteration** as French books of Arabic grammar write it: the English (ALA-LC) form without the dots, the long
  vowels with a circumflex, ʿayn and hamza as an apostrophe: nahw, sarf, i'râb, fâ'il, mubtada', maf'ûl, mudâri',
  mâdî, masdar, binâ', 'âmil, ma'mûl, tanwîn, hâl, tamyîz. Digraphs stay as in the English (sh, kh, dh, th, gh): khabar,
  shart, dhahaba. No other marks on Latin letters (no ā, ṣ, ḥ, ʿ, ʾ). The French accents (é è ê à ç ô ï) stay in
  French words. The article is written as in the English: al-fâ'il, al-mubtada', ism al-fâ'il, fî l-bayti.
  The site shows the transliteration plain (nahw, i'rab, fa'il, Sibawayh: `lib/plain-latin.ts`, `docs/i18n.md`):
  on French pages â î û stay only in French words (âge, île, connaît, sûr), so the content may keep them as here.
- Two letter names fall together without the dots: ṭāʾ and tāʾ (« tâ' »), ḥāʾ and hāʾ (« hâ' »). Where the text
  speaks of the letter itself and both could be meant, the Arabic letter follows in brackets: « le tâ' [ط] »,
  « le hâ' [ح] », « le hâ' [ه] ». sâd / sîn, dâd / dâl and zâ' / zây stay apart by their names.
- **Arabic examples** inside a passage: in this transliteration with the case endings, then the meaning in French
  quotation marks: qâma Zaydun « Zayd s'est levé », ra'aytu Zaydan « j'ai vu Zayd », marartu bi-Zaydin « je suis passé
  près de Zayd ». The Arabic script is copied, never retyped.
- Where the English gives an English word with its transliteration ("the doer (fāʿil)"), the French gives the French
  word with the same transliteration: « l'agent (fâ'il) »; after that the transliterated term alone, as in the English.
  Where the English uses only the transliteration, so does the French.
- No Western grammar words for the Arab terms: not "nominatif, accusatif, génitif, jussif" (say raf', nasb, jarr /
  khafd, jazm), not "complément du nom" for the idâfa, not "accompli / inaccompli" for mâdî / mudâri'.
- Proper names and book titles as French Islamic studies write them: Sîbawayh, al-Khalîl, Ibn Mâlik, Ibn Âjurrûm,
  Ibn Hishâm, Ibn al-Hâjib, al-Zamakhsharî, al-Suyûtî, 'Abd al-Qâhir al-Jurjânî, al-Sayyid al-Sharîf al-Jurjânî,
  al-Birgivî, al-Taftâzânî, al-Zanjânî; al-Âjurrûmiyya, l'Alfiyya, Qatr al-nadâ, la Lâmiyyat al-af'âl, al-Kâfiya,
  al-Shâfiya. The examples' people: Zayd, 'Amr, Bakr, Khâlid. The French article comes before a title only where
  French needs it ("la Lâmiyya", "l'Alfiyya"; "al-Âjurrûmiyya" keeps its own).
- Dates as in the English: « 723/1323 »; « d. » becomes « m. » (« (m. 723/1323) »).
- Punctuation in the French way: a space before « : ; ! ? », quotation marks « … » with spaces, inside them “…”.
  A heading of a book is translated: « Chapitre du discours », « Chapitre de l'i'râb », « Section ».
- **Reserved words**, which must not be used in their everyday sense, or the reader gets a wrong pop-up:
  - « mot » only for the kalima; a word in the everyday sense is « terme » or « vocable »;
  - « discours » only for the kalâm of the grammarians;
  - « particule » only for the harf that brings a meaning; a letter of the alphabet is « lettre »;
  - « sujet » only for the mubtada'; the fâ'il is « l'agent », never « sujet »;
  - « prédicat » only for the khabar; « classe » only for the bâb of the verbs; « schème » only for the wazn;
  - « état » only for the four states of i'râb (l'état de raf' …); the hâl is « le hâl (complément d'état) ».

## Words

### The two sciences and speech

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | le sarf ('ilm al-sarf), la science du sarf | science de la forme des mots |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | le nahw ('ilm al-nahw), la science du nahw | science de la phrase et des finales |
| The word | الكَلِمَةُ | le mot (kalima) | un seul vocable porteur d'un sens |
| Speech (a complete statement) | الكَلَامُ | le discours (kalâm) | énoncé qui donne un sens complet |
| Utterance | اللَّفْظُ | l'énonciation (lafz) | son fait de lettres |
| Compound | المُرَكَّبُ | composé (murakkab) | fait de plus d'un mot |
| Conveying a complete meaning | المُفِيدُ | qui donne un sens complet (mufîd) | — |
| By convention (of the Arabs) | بِالوَضْعِ | par convention (bi-l-wad') | — |
| Conjugation | التَّصْرِيفُ | la conjugaison (tasrîf); conjuguer | tirer d'un mot d'autres formes |
| A conjugation table, paradigm | الأَمْثِلَةُ، التَّصْرِيفُ | le tableau de conjugaison (amthila) | — |
| Heard from the Arabs / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | samâ'î (transmis) / qiyâsî (par analogie) | entendu des Arabes / selon la règle |

### The kinds of word

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The noun | الاسْمُ | le nom (ism) | — |
| The verb | الفِعْلُ | le verbe (fi'l) | — |
| The particle | الحَرْفُ | la particule (harf) | mot qui ne prend son sens qu'avec un autre |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | une particule venue pour un sens | — |
| Sign (mark) of a kind | العَلَامَةُ | le signe ('alâma) | — |
| Nunation | التَّنْوِينُ | le tanwîn (nunation) | le son -n à la fin du nom |
| The article al- | الأَلِفُ وَاللَّامُ | l'article al- (alif et lâm) | — |
| The particles of khafḍ | حُرُوفُ الخَفْضِ، حُرُوفُ الجَرِّ | les particules du khafd (du jarr), les prépositions | — |
| The particles of oath | حُرُوفُ القَسَمِ | les particules du serment | — |
| The quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | le tâ' quiescent du féminin | — |
| Definite / indefinite | المَعْرِفَةُ / النَّكِرَةُ | défini (ma'rifa) / indéfini (nakira) | — |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | le pronom (damîr, mudmar) | — |
| The proper name | العَلَمُ | le nom propre ('alam) | — |
| The demonstrative | اسْمُ الإِشَارَةِ | le démonstratif (ism al-ishâra) | — |
| The vague noun | الاسْمُ المُبْهَمُ | le nom vague (ism mubham) | — |
| The relative noun | الاسْمُ المَوْصُولُ | le nom relatif (ism mawsûl) | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | masculin (mudhakkar) / féminin (mu'annath) | — |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى / الجَمْعُ | singulier (mufrad) / duel (muthannâ, tathniya) / pluriel (jam') | — |
| The sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | le pluriel masculin sain | — |
| The sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | le pluriel féminin sain | — |
| The broken plural | جَمْعُ التَّكْسِيرِ | le pluriel brisé (jam' al-taksîr) | — |
| The five nouns / the six nouns | الأَسْمَاءُ الخَمْسَةُ / السِّتَّةُ | les cinq noms / les six noms | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | les cinq verbes | — |
| The diptote | مَا لَا يَنْصَرِفُ، غَيْرُ المُنْصَرِفِ | le diptote (ghayr al-munsarif) | nom qui ne prend pas le tanwîn |
| Deflection (a cause of the diptote) | العَدْلُ | la déviation ('adl) | — |
| The pause / the hamza of connection | الوَقْفُ / هَمْزَةُ الوَصْلِ | la pause (waqf) / la hamza de liaison (hamzat al-wasl) | — |

### Root and pattern

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The morphological scale | المِيزَانُ الصَّرْفِيُّ | la balance morphologique (mîzân) | peser le mot sur ف ع ل |
| The bare form | المُجَرَّدُ | la forme nue (mujarrad) | les seules lettres radicales |
| The augmented form | المَزِيدُ | la forme augmentée (mazîd) | avec des lettres ajoutées |
| Root letters / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | les lettres radicales / les lettres ajoutées | — |
| The fāʾ, ʿayn and lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | le fâ', le 'ayn et le lâm du verbe | 1re, 2e, 3e lettre radicale |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | trilitère (thulâthî) / quadrilitère (rubâ'î) | — |
| Conjugation class | البَابُ | la classe (bâb): la classe de nasara | — |
| Pattern | الوَزْنُ | le schème (wazn) | — |
| Form | الصِّيغَةُ | la forme (sîgha) | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | la voyelle (haraka) / voyellé (mutaharrik) / quiescent (sâkin) | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … | la fatha, la damma, la kasra, le sukûn, la shadda | — |
| The model verb (the weighed word) | المَوْزُونُ | le mot pesé (mawzûn) | — |
| Regular (forms of a table) | المُطَّرِدُ | régulier (muttarid) | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | les lettres gutturales (hurûf al-halq) | — |
| Attached form / attachment | المُلْحَقُ / الإِلْحَاقُ | la forme rattachée (mulhaq) / le rattachement (ilhâq) | — |
| The meanings of the bābs | التَّعْدِيَةُ، التَّكْثِيرُ، المُشَارَكَةُ، المُطَاوَعَةُ، التَّكَلُّفُ، مُبَالَغَةُ اللَّازِمِ | la transitivité (ta'diya), la multiplication (takthîr), la réciprocité (mushâraka), l'acceptation de l'effet (mutâwa'a), l'effort (takalluf), l'intensification de l'intransitif | — |
| The eight / the seven divisions | الأَقْسَامُ الثَّمَانِيَةُ / السَّبْعَةُ | les huit divisions / les sept divisions | — |

### The verb and its tenses

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The past tense | الفِعْلُ المَاضِي | le passé (mâdî) | verbe de l'action passée |
| The present–future tense | الفِعْلُ المُضَارِعُ | le présent-futur (mudâri') | verbe du présent et du futur |
| The imperative | فِعْلُ الأَمْرِ | l'impératif (amr) | — |
| The prohibition | النَّهْيُ | l'interdiction (nahy) | — |
| The negation / the negation of the past | النَّفْيُ / الجَحْدُ | la négation (nafy) / la négation du passé (jahd) | — |
| The question | الاسْتِفْهَامُ | l'interrogation (istifhâm) | — |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | actif (ma'lûm, ma'rûf) / passif (majhûl) | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | intransitif (lâzim) / transitif (muta'addî) | — |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | la troisième personne (ghâ'ib) / la deuxième (mukhâtab, hâdir) / la première (mutakallim) | — |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ (أَنَيْتُ) | les préfixes du mudâri' (anaytu) | — |
| The nūn of emphasis, heavy / light | نُونُ التَّوْكِيدِ الثَّقِيلَةُ / الخَفِيفَةُ | le nûn d'insistance lourd / léger | — |
| Absolute denial (lam) / comprehensive denial (lammâ) | جَحْدٌ مُطْلَقٌ / جَحْدٌ مُسْتَغْرِقٌ | la négation absolue du passé (jahd mutlaq) / la négation englobante (jahd mustaghriq) | — |
| Negation of the present / of the future / its emphatic form | نَفْيُ الحَالِ / نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | la négation du présent (nafy al-hâl) / du futur (nafy al-istiqbâl) / la négation renforcée du futur | — |
| Command / prohibition to the absent; to the one present | أَمْرُ الغَائِبِ … أَمْرُ الحَاضِرِ … | l'ordre / l'interdiction à l'absent (amr / nahy al-ghâ'ib); au présent (amr / nahy al-hâdir) | — |
| The verb of wonder | فِعْلُ التَّعَجُّبِ | le verbe d'étonnement (fi'l al-ta'ajjub) | — |
| The ghābir | الغَابِرُ | le ghâbir (ancien nom du mudâri') | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | le verbe complet / incomplet | — |

### Sound and weak

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The sound verb | الصَّحِيحُ | le sain (sahîh) | sans lettre faible |
| The weak verb | المُعْتَلُّ | le faible (mu'tall) | avec une lettre faible |
| Wholly sound | السَّالِمُ | le sâlim (entièrement sain) | — |
| Doubled | المُضَاعَفُ | le géminé (mudâ'af) | — |
| With hamza | المَهْمُوزُ | le hamzé (mahmûz) | — |
| Weak first letter | المِثَالُ | le mithâl (à première radicale faible) | — |
| Hollow | الأَجْوَفُ | le concave (ajwaf) | deuxième radicale faible |
| Defective | النَّاقِصُ | le défectueux (nâqis) | troisième radicale faible |
| Doubly weak, joined / separated | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | le lafîf maqrûn / mafrûq (doublement faible, joint / séparé) | — |
| The weak letters | حُرُوفُ العِلَّةِ | les lettres faibles (hurûf al-'illa) | و ي ا |
| Change of a weak letter | الإِعْلَالُ | l'i'lâl (modification d'une lettre faible) | — |
| Assimilation | الإِدْغَامُ | l'assimilation (idghâm) | — |
| Replacing a letter | الإِبْدَالُ | la substitution (ibdâl) | — |
| Hamza as first / second / third letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | hamzé au fâ' / au 'ayn / au lâm | — |
| Doubling | التَّضْعِيفُ | le redoublement (tad'îf) | — |
| Two like letters; assimilation necessary, permitted, impossible | المُتَجَانِسَانِ؛ إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | deux lettres semblables; assimilation obligatoire, permise, impossible | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | sukûn accidentel / originel | — |

### Derived nouns

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The verbal noun | المَصْدَرُ | le nom verbal (masdar) | nom de l'action |
| The noun of a verb | اسْمُ الفِعْلِ | le nom de verbe (ism al-fi'l), never « nom verbal », which is the masdar | — |
| The active participle | اسْمُ الفَاعِلِ | le participe actif (ism al-fâ'il) | celui qui fait |
| The passive participle | اسْمُ المَفْعُولِ | le participe passif (ism al-maf'ûl) | celui qui subit |
| The derived noun | المُشْتَقُّ | le nom dérivé (mushtaqq) | — |
| The maṣdar mīmī | المَصْدَرُ المِيمِيُّ | le masdar mîmî (nom verbal en m-) | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | l'adjectif assimilé (al-sifa al-mushabbaha) | — |
| The elative | اسْمُ التَّفْضِيلِ | l'élatif (ism al-tafdîl) | plus, le plus |
| The noun of time / of place | اسْمُ الزَّمَانِ / المَكَانِ | le nom de temps / de lieu | — |
| The noun of instrument | اسْمُ الآلَةِ | le nom d'instrument | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | la forme intensive | — |
| The noun of one act / of the manner | بِنَاءُ المَرَّةِ / النَّوْعِ | le nom de fois / de manière | — |
| The diminutive | اسْمُ التَّصْغِيرِ | le diminutif (tasghîr) | — |
| The relative adjective | الاسْمُ المَنْسُوبُ | l'adjectif de relation (nisba) | — |

### Iʿrāb and bināʾ

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Inflection of the ending | الإِعْرَابُ | l'i'râb (variation de la finale) | la finale change selon le régissant |
| Fixed ending | البِنَاءُ | le binâ' (finale fixe) | la finale ne change pas |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | les quatre états de l'i'râb | — |
| Inflected / with a fixed ending | المُعْرَبُ / المَبْنِيُّ | mu'rab (déclinable) / mabnî (indéclinable) | — |
| The -u state / in it | الرَّفْعُ / مَرْفُوعٌ | le raf' (l'état en -u) / marfû' | — |
| The -a state / in it | النَّصْبُ / مَنْصُوبٌ | le nasb (l'état en -a) / mansûb | — |
| The -i state / in it | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | le khafd, le jarr (l'état en -i) / makhfûd, majrûr | — |
| The jazm / in it | الجَزْمُ / مَجْزُومٌ | le jazm (l'état du verbe avec sukûn) / majzûm | — |
| The governor / the governed word | العَامِلُ / المَعْمُولُ | le régissant ('âmil) / le régi (ma'mûl) | — |
| Expressed / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | le régissant exprimé (lafzî) / abstrait (ma'nawî) | — |
| Explicit noun / pronoun | الظَّاهِرُ / المُضْمَرُ | le nom apparent (zâhir) / le pronom (mudmar) | — |
| Attached / separate pronoun | المُتَّصِلُ / المُنْفَصِلُ | le pronom attaché (muttasil) / isolé (munfasil) | — |
| Dropping | الحَذْفُ | la suppression (hadhf) | — |
| Implied | التَّقْدِيرُ، مُقَدَّرٌ | sous-entendu (muqaddar, taqdîr) | — |
| In the place of | فِي مَحَلِّ … | en position de (fî mahall) … | — |
| The effect of governing | العَمَلُ | la rection ('amal) | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | i'râb apparent (lafzî) / sous-entendu (taqdîrî) / de position (mahallî) | — |
| Of complete / incomplete iʿrāb | تَامُّ / نَاقِصُ الإِعْرَابِ | d'i'râb complet / incomplet | — |
| Governed in itself / by following; the word followed | بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | régi par lui-même / par dépendance; le suivi (matbû') | — |

### The sentence

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The sentence | الجُمْلَةُ | la phrase (jumla) | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | la phrase nominale (jumla ismiyya) | phrase qui commence par un nom |
| The subject | المُبْتَدَأُ | le sujet (mubtada') | le nom par lequel on commence |
| The predicate | الخَبَرُ | le prédicat (khabar) | ce qu'on dit du sujet |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | la phrase verbale (jumla fi'liyya) | phrase qui commence par un verbe |
| The doer | الفَاعِلُ | l'agent (fâ'il) | celui qui fait l'action |
| The direct object | المَفْعُولُ بِهِ | le complément d'objet (maf'ûl bihi) | ce sur quoi tombe l'action |
| The deputy of the doer | نَائِبُ الفَاعِلِ | le substitut de l'agent (nâ'ib al-fâ'il); « l'objet dont l'agent n'est pas nommé » | — |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ، جَوَابُ الشَّرْطِ | la condition (shart) / la réponse de la condition (jawâb, jazâ') | — |
| The genitive construction | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | l'annexion (idâfa): l'annexé (mudâf) / le complément d'annexion (mudâf ilayhi) | — |

### The governors (ʿawāmil)

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | kâna et ses sœurs (les verbes incomplets) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | inna et ses sœurs (les particules semblables au verbe) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | zanantu et ses sœurs (les verbes du cœur) | — |
| The noun / the predicate of kāna, of inna | اسْمُ كَانَ، خَبَرُ كَانَ … | le nom de kâna, le prédicat de kâna; le nom de inna, le prédicat de inna | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | le lâ de négation générique | — |
| What puts the muḍāriʿ in naṣb / in jazm | النَّوَاصِبُ / الجَوَازِمُ | les nawâsib / les jawâzim | — |
| Mā and lā that resemble laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | mâ et lâ semblables à laysa | — |
| The complete vague noun | الاسْمُ المُبْهَمُ التَّامُّ | le nom vague complet | — |
| The meaning of the verb | مَعْنَى الفِعْلِ | le sens du verbe | — |

### The objects and other manṣūb nouns

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The absolute object | المَفْعُولُ المُطْلَقُ | le complément absolu (maf'ûl mutlaq) | — |
| The adverb of time / of place | ظَرْفُ الزَّمَانِ / المَكَانِ | le complément de temps / de lieu (zarf, maf'ûl fîhi) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ (لَهُ) | le complément de but (maf'ûl li-ajlihi) | — |
| The object of reason (Qatr's name for it) | المَفْعُولُ لَهُ | le complément de cause (maf'ûl lahu) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | le complément d'accompagnement (maf'ûl ma'ahu) | — |
| The state | الحَالُ | le hâl (complément d'état) | — |
| The specification | التَّمْيِيزُ | la spécification (tamyîz) | — |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | l'exception (istithnâ') / l'excepté (mustathnâ) | — |
| The vocative | المُنَادَى | l'interpellé (munâdâ) | celui qu'on appelle |
| Affirmative / negative; complete / incomplete | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | affirmatif / négatif; complet / incomplet | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | l'exception disjointe (munqati') | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ | le sâhib al-hâl (celui dont on décrit l'état) | — |
| The kinds of munādā | المُفْرَدُ العَلَمُ … | le nom propre simple, l'indéfini visé / non visé, l'annexé, le semblable à l'annexé | — |

### The followers (tawābiʿ)

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The followers | التَّوَابِعُ | les suivants (tawâbi') | mots qui suivent le précédent dans son i'râb |
| The adjective / the described | النَّعْتُ / المَنْعُوتُ | l'épithète (na't, sifa) / le qualifié (man'ût) | — |
| The conjunction / its particles | العَطْفُ / حُرُوفُ العَطْفِ | la coordination ('atf) / les particules de coordination | — |
| The emphasis | التَّوْكِيدُ | la corroboration (tawkîd) | — |
| The substitute | البَدَلُ | le permutatif (badal) | — |
| The explicative apposition | عَطْفُ البَيَانِ | l'apposition explicative ('atf al-bayân) | — |
| The kinds of badal | بَدَلُ الكُلِّ … | le badal du tout, de la partie, d'inclusion, d'erreur | — |
| The badal of turning away / of forgetting | بَدَلُ الإِضْرَابِ / بَدَلُ النِّسْيَانِ | le permutatif de revirement (idrâb) / d'oubli (nisyân); mistake (ghalat) « d'erreur » | — |
| Number / the counted noun / the ordinal | العَدَدُ / المَعْدُودُ / فَاعِلٌ مِنَ العَدَدِ | le nombre ('adad) / le nom compté (ma'dûd) / l'ordinal (sur le schème fâ'il) | — |

## Choices between competing terms

- khafḍ and jarr: the translation of a book keeps the word of the book (khafd, makhfûd in al-Âjurrûmiyya; jarr,
  majrûr in Qatr al-nadâ and most later books); in explanations « le khafd (jarr) ».
- « sujet » is the mubtada', never the fâ'il (« l'agent »); « prédicat » is the khabar.
- « tawkîd » of the followers is « la corroboration »; the nûn al-tawkîd of the verb is « le nûn d'insistance ».
- « badal » is « le permutatif », so that it is not confused with « le substitut de l'agent » (nâ'ib al-fâ'il).
- ma'lûm and ma'rûf, mukhâtab and hâdir: the word of the book; in French « actif », « deuxième personne » for both.
- The augmented forms by their masdar (la forme if'âl, la forme taf'îl, mufâ'ala …), never by Western numbers in a
  translation (a lesson may add « forme IV »); the bâbs of the bare verb by their example (la classe de nasara).
- The verbs of the tables: by their place in the paradigm (troisième personne du masculin singulier first).
- The persons of a table: « l'homme absent », « la femme absente » (ghâ'ib), « l'interlocuteur », « l'interlocutrice »
  (mukhâtab), « celui qui parle » (mutakallim); hâdir « celui qui est présent » (l'ordre à celui qui est présent).
- « classe » is the bâb only; the seven kinds of root (sahîh, mithâl, ajwaf, nâqis, lafîf, mudâ'af, mahmûz) are « les
  sept sortes ». The meanings of the augmented bâbs: mutâwa'a « l'acceptation de l'effet », mushâraka « la
  réciprocité », takthîr « la multiplication », takalluf « l'effort », ta'diya « rendre transitif ».
- « catégorie » for a class of words (« catégorie de kâna »), since « classe » is the bâb. Izhâr: « la séparation
  (izhâr) ». The hamza's takhfîf: « l'allègement ». Hurûf al-itbâq: « les lettres emphatiques (itbâq) ». Darj « la
  suite de la parole », ibtidâ' « le début de la parole ». Shart / jazâ': « la condition / la rétribution ».
- Round 3 (awamilmia, mizan, nahwmir, izhar): musnad / musnad ilayhi kept as such, introduced as « ce qui est
  attribué (musnad) » / « ce à quoi l'on attribue (musnad ilayhi) »; mutamakkin « bien établi »; the feminine
  haqîqî « réel » / lafzî « de forme »; qiyâsî « par règle » where the English says "by rule" (al-Birgivî), else
  « analogique »; samâ'î « entendu », « par usage entendu »; zarf mustaqarr « adverbe établi » / zarf laghw
  « adverbe vide »; al-hadhf wa-l-îsâl « supprimer et joindre »; muta'allaq « ce à quoi (la particule) se
  rattache »; ilghâ' « l'annulation » / ta'lîq « la suspension » (verbs of the heart); damîr al-sha'n « le pronom
  de l'affaire »; damîr al-fasl « le pronom de séparation »; muntahâ al-jumû' « le pluriel extrême »; the condition's
  jazâ' « la rétribution »; the passive « le verbe dont l'agent n'est pas nommé »; lan « la négation renforcée »,
  lam « la négation du passé (jahd) »; hâdir in the Persian tables « le masculin / féminin présent ».
- Round 4 (izhar L27–52, marah): mustatir « caché » / bâriz « apparent », muzhar « nom visible »; wâjib / jâ'iz
  al-istitâr « nécessairement / facultativement caché »; the follower sifa « l'épithète »; tawkîd lafzî / ma'nawî
  « la corroboration littérale / de sens »; 'atf al-bayân « l'apposition explicative »; badal kept as « badal »
  where the English keeps "badal"; i'râb lafzî / taqdîrî / mahallî « apparent / sous-entendu / de position »; mahkî
  « rapporté »; mabnî « fixe », "built on the ḍamma" « fixé sur la damma », mabnî al-asl / al-'ârid « fixe par
  origine / par accident »; munsarif « pleinement décliné »; the exception muttasil / munqati' « jointe /
  disjointe »; nawâsikh « les abrogateurs »; the hâl's sâhib « le possesseur », hay'a « la manière d'être »; the kâf
  of khitâb « le kâf d'adresse », the hâ' of tanbîh « le hâ' d'avertissement »; mushâkala « la conformité »; mulhaq
  « rattaché »; jinsiyya « d'un même genre »; "the proper measure" « la juste mesure »; ishbâ' « l'alif
  d'allongement »; af'âl al-qulûb « les verbes du cœur »; the Marâh's bâb « classe » (of conjugation) or « bâb /
  chapitre » (by kind of root).
- Round 5 (marah L17–62): hamzat al-qat' « la hamza de coupure (qat') » (hamzat al-wasl « de liaison »); itbâ'
  « suivre » / « par harmonie » (as the English "following" / "harmony"); the jazm of the verb never « jussif »:
  « au jazm », « le verbe au jazm »; the verb's nasb « au nasb » (never « subjonctif »); mabnî « fixe », binâ'
  « être fixe »; mahmûsa « chuchotées », majhûra « sonores », bayân « garder séparées »; musta'liya mutbaqa
  « élevées et couvertes », munkhafida « abaissées »; imtidâd al-sawt « la prolongation du son »; bayna bayna
  « entre-deux »; talyîn « l'adoucissement », takhfîf « l'allègement », qalb « le changement » (of a letter) and
  « l'inversion » where the English says "transposition"; the hamza's seat « le support »; ishmâm « l'ishmâm »
  (« une touche de damma »); haml « l'analogie », « traiter comme »; ta'wîd « la compensation »; idtirâb
  « l'agitation »; muttarid « régulier », wujûban / jawâzan « obligatoire / facultatif », "allowed but not regular"
  « permis mais non réguliers »; shâdhdh « irrégulier »; the madda letter « lettre de prolongation »; the yâ' of
  idâfa « le yâ' d'annexion » (« mon »); the lafîf « enroulé », mafrûq « séparé », maqrûn « joint »; ajwaf
  « concave » (« creux » only for the name's meaning); taqdîran « par supposition », the implied difference « la
  différence sous-entendue »; ṭāʾ in a passage about letters: « tâ' [ط] » every time, tâ' [ت] bracketed at its first
  mention in that passage.
- Round 5 (hidaya, all 72 lessons): mukhbar 'anhu / mukhbar bihi ("told about / told with") « ce dont on informe » /
  « ce par quoi on informe »; the mawdû' of a science « l'objet » (never « sujet »); isnâd « l'attribution »;
  kalima « une énonciation établie pour un sens unique »; fâ'ida « une information complète »; ahwâl al-awâkhir « les
  situations des finales »; lafzan / taqdîran « de façon apparente / de façon sous-entendue »; the explicit fâ'il
  (zâhir) « nom visible »; the causes of the diptote: 'adl, « la qualité d'adjectif », « la détermination », « l'origine
  étrangère », « la composition », « l'alif et le nûn ajoutés », « le schème du verbe », 'alamiyya « la qualité de nom
  propre »; tanâzu' « la rivalité »; tahdhîr « la mise en garde »; 'alâ sharîtat al-tafsîr « à condition
  d'explication »; tarkhîm « l'abrègement »; mandûb « celui qu'on pleure »; istighâtha « l'appel au secours »; the hâl
  shows « la manière d'être » (« état » stays for the states of i'râb); mustathnâ minhu « ce dont on excepte »,
  mufarragh « l'exception vidée », kalâm mûjab « un discours affirmatif »; idâfa ma'nawiyya / lafziyya « l'idâfa de
  sens / d'énonciation »; takhsîs « la particularisation »; mumayyiz « le spécifiant »; jam' qilla / kathra « le
  pluriel de petit / de grand nombre »; hudûth / thubût « l'advenue / la permanence »; af'âl al-muqâraba « les verbes
  d'approche », jâmid « figé »; al-makhsûs bi-l-madh « le désigné de la louange »; ilsâq « l'adhérence », mujâwaza
  « le dépassement », isti'lâ' « l'élévation », istidrâk « la rectification », tamannî / tarajjî « le souhait /
  l'espoir »; mâ al-kâffa « le mâ qui empêche »; al-lâm al-fâriqa « le lâm qui distingue »; tahdîd « l'incitation »,
  tawaqqu' « l'attente », taqrîb « le rapprochement »; rad' « la réprimande »; the kinds of tanwîn: tamakkun
  « l'établissement », tankîr « l'indétermination », 'iwad « la compensation », muqâbala « la correspondance »,
  tarannum « le chant »; « au sujet de » is avoided (« sujet » is reserved): « à propos de ».
- Encyclopédie (articles, notions, bibliothèque, savants; STATUS-i18n-fr-encyclopedia.md): the paths « cursus »
  (indien, ottoman, nord-africain); Basra / Kufa « Bassora / Koufa », the schools « les Basriens / les Koufiens »,
  Baghdadis « les Bagdadiens »; ṭabaqa(t) « tabaqa(t) », an entry « notice », akhbār « récits »; the hijri calendar
  « le calendrier de l'hégire »; centuries « au IVe/Xe siècle »; ilhāq « le rattachement » (« assimilation » is the
  idghām); « l'élatif », « l'adjectif assimilé », « la rection » ('amal); a weak view (ḍaʿīf, marjūḥ) « moins solide »
  (« faible » stays for the weak letters); akhfash « celui qui a la vue basse »; judge « cadi »; boon companion
  « commensal »; a person's speech « parler » (« discours » stays for kalâm); the classes of poets « rangs »; Turkish
  names without Turkish letters (Kemalpachazâde, Ibn Kemal; şeyhülislâm « shaykh al-islâm »); « tu » only in glosses
  of Arabic forms (« tu aides »), quoted speech between scholars in « vous ».
- The cities of the prints (interface `places`, 1 December 2026): Le Caire, Calcutta, Cambridge, Constantinople, Kanpur,
  Lucknow. Since « de » + « Le Caire » would need « du Caire », a template names the city in brackets: « l'édition
  (Le Caire, 1908) », never « l'édition de {place} ».
- Level 0 (6 December 2026, interface translator): the stage Introduction « Introduction » (« Niveau 0 · Introduction »),
  in prose « al-Mabâdi', l'introduction (niveau 0) »; "Before the madrasa" « Avant la madrasa ».
- Nuzhat al-alibbâ', entries 1–33 (6 December 2026, tabaqât translator): the formulas « qu'Il soit exalté » (exalted
  is He), « le Très-Haut » (Most High), « Puissant et Majestueux », « sur lui la paix », « que Dieu l'agrée », « que Dieu
  prie sur lui et le salue », « le Commandeur des croyants »; "took from X" « apprit auprès de X », "X took from him"
  « auprès de lui apprirent X »; mawlâ « client »; a lampoon « satire », « satiriser »; a transmitter ḍaʿīf « peu
  solide », a ḥadīth ṣaḥīḥ « authentique », a sound claim « exact » (« faible », « sain » stay for the letters); quoted
  speech in « vous », verse addressed to one person in « tu »; the notes: "Marginal heading" « Titre marginal », "as
  printed" « tel qu'imprimé », the print « l'édition », "died:" « Date de mort : », the people file « la fiche du
  savant »; where s/ṣ (or the like) is the point and the plain letters fall together, the Arabic letter follows in
  brackets: masaha [ص], Abû Sâlih [س]. Yahyâ ibn Ya'mur as on his page (the Nuzha's English has Ya'mar).
- Ṭabaqāt (Nuzhat al-alibbāʾ, entries 34–99, 6 December 2026): an entry « notice », "As for X: …" « Quant à X, … »;
  the lexicon (lugha) « la langue » (lexicographer « lexicographe »); grammar « la grammaire », Arabic (ʿarabiyya)
  « l'arabe » / « la 'arabiyya » as the English; trustworthy « digne de foi »; learned from / took from « apprit de » /
  « reçut de »; rare words (gharīb) « termes rares » and words of opposite meanings « termes à sens opposés » (« mot »
  is reserved; the encyclopedia's « mots rares », « mots à sens opposés » predate this); reports (akhbār) « récits »;
  letters (adab) « les lettres », man of letters « homme de lettres »; the Book of Sībawayh « le Kitâb de Sîbawayh » or
  « le Livre de Sîbawayh » as the English; nominative, accusative, genitive, jussive, subjunctive « raf', nasb, jarr,
  jazm, nasb »; the eulogy « que Dieu prie sur lui et le salue », God Most High « Dieu le Très-Haut », mighty and
  majestic « puissant et majestueux »; Q 4:176 « Coran 4:176 »; the Inquisition « la Mihna »; quoted speech, verse and
  proverbs in « vous », God and the Qur'ān's addressee in « tu »; in the notes: the print « l'édition », as printed « tel
  qu'imprimé », misprint « coquille », margin heading « titre marginal », "died: not in the entry" « mort : non indiquée
  dans la notice », "as the entry gives it" « comme la notice la donne », "the English" « la traduction », a word
  « terme », the word boundary « la limite entre les termes ».
- Ṭabaqāt (Nuzhat al-alibbāʾ, entries 100–181, 6 December 2026): "took from X" « reçut de X », "X took from him" « X
  reçut de lui », as in entries 34–99; a transmitter ḍaʿīf « peu solide », as in entries 1–33; the Qurʾān reader
  « le lecteur du Coran », the Qurʾān teacher (muqriʾ) « maître de récitation du Coran »; where the English says
  "morphology (taṣrīf)" « la morphologie (tasrîf) »; the parsing of the Qurʾān (Iʿrāb al-Qurʾān) « l'analyse
  grammaticale du Coran »; the book of the Governors (al-ʿAwāmil) « le livre des Régissants »; the marshal (naqīb)
  « le syndic (naqîb) »; the Master (Ibn al-ʿAmīd) « le Maître »; Letters (Rasāʾil, as a title) « Épîtres » (« lettre »
  is a letter of the alphabet); the schools « shâfi'ite, hanafite, hanbalite, mâlikite », « shî'ite, shî'isme »;
  "in the caliphate of" « sous le califat de »; around the reserved words: "in iḥrām" « en ihrâm », "in both states"
  « dans les deux cas » (« état »), "weak" in its everyday sense « sans force » (« faible »), "other subjects" « d'autres
  matières » (« sujet »), "speech" of a man « paroles, propos » (« discours »); verse addressed to people in « vous »,
  an apostrophe to a thing (a trial, the wind, a town, a dead donkey) and a gloss of an Arabic form (taribat yadâka
  « que tes mains… ») in « tu »; cities: Nichapour, Chiraz, Ispahan, Hérat, Mossoul, Alep, Cordoue, La Mecque; in the
  notes: "Heading in the margin:" « Titre dans la marge : », "as the English has it" « comme le donne la traduction »,
  "which the English follows" « que suit la traduction », "transcribed as printed" « transcrit tel qu'imprimé ».
- Ṭabaqāt, Nuzhat al-alibbāʾ, the whole book (13 December 2026, the three parts merged; this bullet decides where the
  three above differ): an entry « notice », "As for X: …" « Quant à X, … » (a colon only where names follow: « …,
  connu sous le nom de Burdhuwayh : Niftawayh … reçurent de lui »); "took from X" « reçut de X », "X took from him" « X
  reçut de lui » / « de lui reçurent X »; "learned from" « apprit de », "learned under", "studied with" « apprit /
  étudia auprès de », "read with" « lut auprès de », "transmitted from" « transmit de »; the formulas « qu'Il soit
  exalté », « le Très-Haut », ʿazza wa-jalla (mighty and majestic, mighty and glorious) « puissant et majestueux » in
  small letters, « sur lui la paix », « que Dieu l'agrée », « que Dieu lui fasse miséricorde », « que Dieu prie sur lui
  et le salue », "blessing and peace be upon him" « sur lui la prière et la paix », « le Commandeur des croyants »;
  « vous » for every person addressed (dialogue, letters, verse and proverbs, a master to a slave, a father to his
  child, a poet to his beloved or to himself), « tu » only for God addressed (Tu, Toi, Ton), the Qurʾān's own address
  (and al-Mutanabbî's imitation of it), a thing, place or animal addressed (the heart, the wind, a well, a liver, a
  town, a trial, a wolf, a dead donkey), and glosses of Arabic forms in the second person (taf'alîna « tu fais »,
  taribat yadâka « que tes mains… », the divorce formula « Tu es répudiée »); a word in the everyday sense « terme »
  (« termes rares », « le terme à la rime », « le premier terme du vers »), « mot » only for the kalima, "weak" in its
  everyday sense « sans force »; lugha (the lexicon, language) « la langue », as the encyclopedia (lexicographer
  « lexicographe »; "lexicography", where the English has it, « la lexicographie »); man of letters « lettré » (the
  title « sur les générations des lettrés »), letters (adab) « les lettres »; names as the French people pages (Yahyâ
  ibn Ya'mur, though the Nuzha's English has Ya'mar), cities as `places` and the encyclopedia (Bassora, Koufa, Bagdad,
  Khorassan, Merv, Ispahan, Nichapour, Chiraz, Mossoul, Alep), the months with capitals (Dhû al-Hijja, Rabî' al-Awwal,
  Ramadan); a title transliterated as the English, its gloss in brackets with a capital on the first noun (Kitâb
  Ma'ânî al-Qur'ân (Les Sens du Coran)), a title the English gives in English translated so (« Les Sens du Coran »);
  the Qurʾān « Coran 18:6 » in the English's brackets; years in the text as the English writes them (in words or
  figures); in the notes « 282/895 », « en 282/895 », « vers 180/796 », « (règne 467–487) », « au IVe/Xe siècle »,
  pages « p. 64 », « pp. 3–4 », « p. 333–334 »; the labels of the notes: the print « l'édition », the English « la
  traduction », the index « l'index », "Marginal heading:", "Heading in the margin:" « Titre marginal : », "The margin
  heading reads" « Le titre marginal porte », "as printed" « tel qu'imprimé », misprint « coquille », "died:" « Date
  de mort : » (« date de mort : » after a semicolon), "not in the entry" « non indiquée dans la notice », "usually
  given as" « d'ordinaire donnée en / vers », "as the entry gives it" « comme la notice la donne », "his page in the
  encyclopedia" « sa page dans l'encyclopédie ».
- Savants, the 91 pages from the Nuzha (13 December 2026, people translator): « la Nuzha », « la Bughya », "both books"
  « les deux livres », "has no entry on him" « ne lui consacre pas de notice », "the Nuzha's print" « l'édition de la
  Nuzha », "this site's translation of the Nuzha" « la traduction de la Nuzha sur ce site », "margin heading" « titre
  marginal »; the battle-days of the Arabs « les journées de combat des Arabes »; a written letter « missive » (« lettre »
  is the letter of the alphabet, Rasāʾil « épîtres »); a proof-verse (shāhid) « vers-témoin »; the imperfect, where the
  English says it, « le mudâri' » (not « inaccompli »); maqṣūr / mamdūd as a book's subject « les noms terminés par un
  alif bref et par un alif long »; ʿAbbāsid « abbasside »; a ḥadīth transmitter judged weak « peu solide ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 2074–2205 (13 December 2026, part 15; the Nuzha bullet above holds where it
  speaks): "X said:" « X a dit : », "related from" « rapporta de » (« X rapporta de lui »), "related hadith" « rapporta
  des hadîths », "heard from" « entendit de » ("heard X" « entendit X »), "So X names him" « Ainsi le nomme X », "X
  mentions him in the second generation of" « X le mentionne dans la deuxième génération de », "gave him a licence"
  « lui donna une licence », "the Follower" « le Successeur », "the judge" / "judgeship" « le cadi » / « la charge de
  cadi », "the secretary" « le secrétaire », "a leader in" « une sommité en », "the science of meanings" « la science
  des significations », "the principles" (uṣūl) « les fondements », "[7]20-odd" « [7]20 et quelques », dates « en Rajab
  410 », « le 6 Ramadan 542 », « en Jumâdâ II 577 »; cities in plain Latin (Malaga, Almeria, Santa Maria, Dénia,
  Algésiras, Tolède, Murcie, Valence, Fès, Marrakech, Tibériade); in the notes: "The print has X; read Y" « L'édition
  porte X ; lire Y », "Doubtful:" « Douteux : », "The vowels of X are uncertain." « Les voyelles de X sont
  incertaines. », "Print's footnote:" « Note de bas de page de l'édition : », "written as printed" « écrit tel
  qu'imprimé », "the original [manuscript]" « l'original [manuscrit] ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 1759–1911 (13 December 2026, tabaqât translator; the Nuzha bullets above apply,
  these add the Bughya's own formulas): an entry opens with the name as the English does (no « Quant à »); "X said:"
  « X a dit : », "X said in al-Durar:" « X a dit dans al-Durar : », "So X mentions him, and he said:" « C'est ainsi
  que X le mentionne, et il a dit : »; "heard X" / "heard from X" « entendit X », "heard [hadith] from X" « entendit
  [des hadiths] de X », "X heard from him" « X l'entendit »; "related / transmitted from" « rapporta / transmit de »;
  "gave him a licence", "by licence" « lui donna une licence », « par licence »; "took a chair for teaching"
  « prit une chaire d'enseignement »; the Qurʾān teacher « maître de récitation du Coran »; judge, office of judge
  « cadi », « la charge de cadi »; "the principles", "the two principles" « les fondements », « les deux fondements »;
  "the sciences of the ancients" « les sciences des Anciens »; "the Greater Ṭabaqāt" « les Grandes Tabaqât », "the
  History of Granada" « l'Histoire de Grenade »; "End of quotation." « Fin de la citation. »; "in the year 850 and
  some" « en l'an 850 et quelques »; "on the eve of Tuesday, 14 Rabīʿ I" « la nuit du mardi 14 Rabî' I »; the Feast of
  Breaking the Fast « la fête de la rupture du jeûne »; Ḥimṣ « Homs », Antioch « Antioche », Algeciras « Algésiras »,
  Asyūṭ « Assiout », Aswan « Assouan », Denia « Denia », the Maghrib « le Maghreb »; in the notes: "The print has «X»,
  written as printed; read Y" « L'édition porte « X », écrit tel qu'imprimé ; lu Y », "kept as printed" « conservé
  tel qu'imprimé », "perhaps X is meant" « peut-être faut-il entendre X », "Doubtful:" « Douteux : », "the corrector's
  footnote reads" « la note du correcteur porte », "so in the manuscript" « ainsi dans le manuscrit », "here stands the
  heading" « ici se trouve le titre », "the print heads the entry" « l'édition intitule la notice », "The vocalisation
  of «X» is ours" « La vocalisation de « X » est la nôtre », "printed in figures, kept so" « imprimé en chiffres,
  conservé ainsi »; the spelling glosses: "with u after the r and no vowel on the n" « avec u après le r et sans voyelle
  sur le n », "the one-dotted letter" « la lettre à un point », "the undotted ʿayn" « le 'ayn sans point »; a written
  letter « missive », as above.
- Ṭabaqāt, Bughyat al-wuʿāt, entries 783–940 (13 December 2026, part 7): "X said: he …" « X a dit : il … » (small
  letter after the colon where the English has one); "heard X" « entendit X », "heard from X" « entendit auprès de
  X », "heard hadith from" « entendit le hadith auprès de », "related from" « rapporta de », "from him related X" « de
  lui rapportèrent X », chain links "from X, from Y" « d'après X, d'après Y »; "I say:" « Je dis : »; "God Most High
  knows best" « Dieu le Très-Haut est plus savant »; "End of quotation." « Fin de la citation. »; "So says X" « Ainsi
  le dit X »; "So X names him, and he said" « C'est ainsi que le nomme X, qui a dit »; "Among his verse:" « Parmi ses
  vers : », "His are these lines:" « De lui sont ces vers : »; "the author of al-Durar" « l'auteur d'al-Durar », "the
  History of Granada" « l'Histoire de Grenade »; the Greater Ṭabaqāt « les Grandes Tabaqât »; the principles, the two
  principles « les fondements, les deux fondements », principles of law « les fondements du droit »; disputed questions
  « questions controversées »; the rational sciences « les sciences rationnelles »; renunciation (zuhd) « renoncement »;
  hadith master « maître du hadith », the ḥāfiẓ « le hâfiz », hadith scholar « traditionniste »; licence (ijāza)
  « licence »; "held the judgeship of X" « exerça la judicature de X », deputy judge « juge suppléant »; repetitor
  « répétiteur »; notary witness « témoin notarial »; boon companion « commensal »; "kept close to" « resta attaché à »;
  congregational mosque « mosquée du vendredi », the Great Mosque « la Grande Mosquée »; "340-odd" « 340 et quelques »;
  "in the decade of 330" « dans la décennie de 330 »; dates « le 13 Rajab 611 », « en Muharram 791 » (no article),
  « Jumâdâ I », « Rabî' II »; spelling glosses « avec un b sans voyelle », « avec un a sur le b », « avec u après le
  'ayn »; the West (al-gharb) « l'Occident », the Maghrib « le Maghreb »; cities Cordoue, Séville, Grenade, Murcie,
  Valence, Dénia, Saragosse, Hébron, Hama, Taëf, Boukhara, Marrakech, Kairouan, Ceuta, Écija; in the notes: "The print
  has X; read Y" « L'édition porte X ; lire Y », "kept in the Arabic" « conservé dans l'arabe », "kept as printed"
  « conservés tels qu'imprimés », "Doubtful:" « Incertain : », "its vocalisation is a guess" « sa vocalisation est une
  conjecture », "(for X)" « (pour X) », "the metre needs" « le mètre exige », "no. 920" « n° 920 ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 501–624 (13 December 2026, part 5; adds only what the bullets above leave open):
  "Of his verse:" « De ses vers : », "And by him:" « Et de lui : », "And of it:" « Et encore de ses vers : », "He has
  these lines:" « On a de lui ces vers : »; "He is mentioned again and again / repeatedly in Jamʿ al-jawāmiʿ" « Il est
  cité à maintes reprises / à plusieurs reprises dans Jam' al-jawâmi' »; "had a long reach in" « avait une vaste
  compétence en »; "class" of the grammarians (ṭabaqa) « tabaqa » (« classe » is reserved); "the Inspector of the
  Army" (Nāẓir al-Jaysh) « l'Inspecteur de l'armée »; "the Seven Readings" « les Sept Lectures »; "the pronoun that
  refers back" (ʿāʾid) « le pronom de rappel »; "parts of speech" of the word « espèces » (le mot a trois espèces);
  "the twelfth of Dhū al-Ḥijja 778" « le douze de Dhû al-Hijja 778 » (days in words where the English has words);
  verse in which God speaks to man in « tu »; cities Brousse (Bursa), Majorque, Lattaquié, Évora, Beja, Carmona,
  Quesada, Guadix, Vélez (Ballish), Aden; in the notes "written so" « écrit ainsi », "in the genitive" « au jarr »,
  "without the alif of the accusative" « sans l'alif du nasb ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 1912–2073 (13 December 2026, part 14; the bullets above hold): "syntax" where
  the Arabic has al-iʿrāb « l'i'râb », "syntactic analysis" « l'analyse grammaticale »; legal theory (uṣūl al-fiqh)
  « la théorie du droit »; inheritance law « le droit des successions »; inspector of the market (ḥisba) « inspecteur
  du marché (hisba) », the pious endowments « les fondations pieuses »; legal witness « témoin légal »; "the Followers"
  « les Successeurs »; "on the eve of Thursday" « la veille du jeudi » (as the Nuzha); around the reserved words: "in a
  state of ritual purity" « purifié rituellement », "sound in belief" « de croyance droite », "the men of the state"
  « les hommes du pouvoir », "feeble lines" « vers sans force », "a natural state (al-fiṭra)" « la disposition
  naturelle (al-fitra) », "word for word" « terme à terme », "a subject" (of study) « une matière ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 941–1080 (13 December 2026, part 8; adds only what the bullets above do not
  cover): a "class" of a ṭabaqāt book ("Al-Zubaydī mentions him in the third class of the grammarians of al-Andalus")
  « rang » (« dans le troisième rang des grammairiens d'al-Andalus »), as the classes of poets, since « classe » is
  reserved; "generation" stays « génération »; "sound in belief" « d'une croyance correcte » (« sain » is reserved);
  "a long reach in" « une vaste compétence en »; "morphology" alone « la morphologie »; "desinential inflection",
  "parsing" « l'i'râb »; a king's "subjects" « vassaux » (« sujet » is reserved); Rāfiḍī « râfidite », Karrāmī
  « karrâmite », the Ismāʿīlīs « les ismaéliens », a Magian « un mazdéen »; the protected people (ahl al-dhimma)
  « les gens protégés »; the excepted noun « le nom excepté »; a spelling gloss with ʿayn « avec a après le 'ayn »;
  cities Almeria, Nisibe, Ta'izz, Zabîd, Tripoli, Alexandrie, Jérusalem.
- Ṭabaqāt, Bughyat al-wuʿāt, entries 352–500 (13 December 2026, part 4; the bullets above apply, these add what they
  leave open): "He died in the year 774" « Il mourut en l'an 774 », "some say 243" « certains disent 243 »; "And he
  has:" (before verse) « Et de lui : », "He has these lines:" « Il a ces vers : »; the spelling glosses with the letter
  named « avec a sur le tâ' [ط] », « avec a sur le sîn sans points », « avec a après le q »; the town of Miṣr « Misr »,
  a Maghribī « le Maghrébin »; proof-texts that are not only verse « textes-témoins »; pious endowments (aḥbās, awqāf)
  « fondations pieuses »; around the reserved words: the ṭabaqa of a book « génération » (« classe » is the bâb), "a
  class of his own" « une catégorie à lui seul », the aḥwāl of the righteous « conditions spirituelles » and "his state"
  « sa condition » (« état »), "patterns" (abniya) « formes » (« schème » only for wazn, as "word-patterns" awzān
  « schèmes »); in the notes "vocalised by conjecture" « vocalisé par conjecture », "a syllable short of the metre"
  « auquel il manque une syllabe pour le mètre ».
- Ṭabaqāt, Bughyat al-wuʿāt, part 9 (entries 1081–1243, 13 December 2026, tabaqât translator; the Nuzha bullet above
  rules where they meet): an entry opens with the name as the English, no « Quant à »; "X said:" « X a dit : », "the
  author of al-Durar says:" « L'auteur d'al-Durar dit : », "I say:" « Je dis : », "End of quotation." « Fin de
  citation. », "Among his verse:" « Parmi ses vers : », "By him:" « De lui : »; "heard from X" « entendit auprès de X »,
  "heard hadith from X" « entendit le hadîth de X », "read X with Y" « lut X auprès de Y », "recited the Qurʾān to"
  « récita le Coran devant »; reliable / trustworthy (thiqa) « digne de foi »; the Qurʾān teacher (muqriʾ) « maître de
  récitation du Coran », a hadith memoriser « mémorisateur du hadîth », the ḥāfiẓ « le hâfiz », law (fiqh) « le
  droit », the law of inheritance « le droit des successions », the lexicon « la langue », lexicography « la
  lexicographie », man of letters « lettré »; Zubaydī's "class" « classe », "generation" « génération »; the Greater
  Ṭabaqāt « les Grandes Tabaqât »; "on the eve of Friday" « la veille du vendredi »; spelling glosses « (avec u après
  le 'ayn, sans voyelle sur le nûn et un râ' redoublé) », with [ح] / [ت] / [ط] after hâ' / tâ' as the Style says;
  notes: "the English reads X" « la traduction lit X », "read X" « lire X », "The vowels of X are ours" « Les voyelles
  de X sont les nôtres », "The day of death is printed «…» (17th)" « Le jour de la mort est imprimé « … » (le 17) »,
  the corrector's footnote « la note de bas de page du correcteur », "left open" (a year) « indéterminée », "no. 1213"
  « le n° 1213 »; avoided as reserved: « état » (condition, circonstance), « sain » (correct, de bon naturel),
  « faible » / « faiblesse » (mauvaise vue, trouble de la vue), « sujet » (à propos de, matière), « lettre » for a
  letter written (missive).
- Ṭabaqāt, Bughyat al-wuʿāt, entries 1594–1758 (13 December 2026, part 12; the bullets above hold, these add):
  Fusṭāṭ (Miṣr) « Fostat (Misr) », Rūm « le pays de Rûm », Bursa « Bursa », Vélez (Ballish) « Vélez (Ballish) »;
  "held the professorship / headship of X" « tint la chaire / la direction de X »; "X were trained by him" « X furent
  formés par lui »; "a part of hadith" (juzʾ) « un fascicule de hadith »; "the Seven" (readings) « les Sept »;
  "irregular readings" « lectures irrégulières »; mabnī in verse « indéclinable », jawāb al-sharṭ « la réponse de
  la condition »; "the ḥāfiẓ Ibn Ḥajar" « le hâfiz Ibn Hajar »; "So X names / describes him" « c'est ainsi qu'X le
  nomme / le décrit »; in the notes: "The entry has only its heading." « La notice n'a que son titre. », "the print
  vowels X" « l'édition vocalise X », "a defect of the impression" « un défaut de l'impression ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 1422–1593 (13 December 2026, part 11; adds only what the bullets above leave
  open): chief judge « grand cadi »; legal theorist « spécialiste des fondements du droit »; an attested witness (ʿadl)
  « témoin agréé »; market inspector (ḥisba) « inspecteur des marchés »; witty sayings « traits d'esprit » (« mot » is
  reserved); a speech, an oration (khuṭba) « harangue » (« discours » is reserved); "lexicography and syntax" « la
  lexicographie et le nahw »; the Byzantine Domesticus « le Domestique »; couching of the eye « abaisser la
  cataracte »; Játiva « Jativa »; Elvira, Alcira, Lorca, Segura, Jaén, Écija, Ceuta as the English.
- Ṭabaqāt, Bughyat al-wuʿāt, entries 625–782 (13 December 2026, part 6; adds only what the bullets above leave open):
  "some say" inside a name or a date « ou, selon certains, » (the Nuzha's form); "kept close to" « s'attacha à »;
  "later of X" « établi ensuite à X », "later al-X" (a nisba) « puis al-X »; "He has these lines:" « On lui doit ces
  vers : », "and he has this:" « et on lui doit ceci : »; "a part" of hadith (juzʾ) « un fascicule »; a commendation
  (taqrīẓ) « un éloge »; "Chief Judge" « grand cadi », the Hall of Justice (Dār al-ʿAdl) « la Maison de justice »;
  al-Dānī's "Classes of the Qurʾān Readers" « les Rangs des lecteurs du Coran » (« classe » is reserved); "the
  superlative form afʿal" « la forme de l'élatif af'al »; "weaker than a grammarian's argument" « plus chancelant que
  l'argument d'un grammairien » (« faible » is reserved); a mother speaking to her small daughter or son, and the
  dream-voice speaking to a man, in « vous » (the Nuzha rule); Spanish names of the English in plain Latin (Almeria,
  Jativa, Andujar (Andûjar), Orgiva), Mardin, le Fayoum, Damiette, Tlemcen, Minorque, la Crimée, Guadix (Wâdî Âsh); in
  the notes: "written so" « transcrit tel quel », "written as printed" « transcrit tel qu'imprimé », "vowels a guess"
  « voyelles conjecturales », "(no. 678)" « (n° 678) ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 239–351 (13 December 2026, part 3; the bullets above hold): "related hadith
  from X" « rapporta des hadîths de X », "heard hadith from" « entendit des hadîths de » (hadîth with the circumflex,
  as the Nuzha); "hadith master" « maître du hadîth », where the English writes ḥāfiẓ « le hâfiz »; "hadith scholar"
  « traditionniste »; "the very learned" « le très savant »; "chief judge" (also qāḍī al-jamāʿa) « grand cadi »;
  "Qurʾān commentator" « exégète du Coran »; "gave legal opinions" « donna des avis juridiques », where the English
  writes fatwā « fatwâ(s) »; "kept close to" « s'attacha à »; "assistant teacher" « répétiteur »; "He has these verses
  / lines:" « On lui doit ces vers : » (as the Nuzha), "Of his poetry:" « De sa poésie : »; "with twelve nights of
  Jumādā II left" « alors qu'il restait douze nuits de Jumâdâ II », "in mid-Jumādā I" « à la mi-Jumâdâ I », "around /
  shortly after 530" « vers / peu après 530 », "1 Rabīʿ II" « 1er Rabî' II »; "the two Iraqs" « les deux Irak »; "the
  other shore" (al-ʿudwa) « l'autre rive »; around the reserved words: "a sound mind" « un esprit droit », "sound in
  transmitting" « sûr dans la transmission », "the weak" (people) « les gens sans force », "a state (ḥāl)" in a pun
  « une situation (hâl) », "(rafʿ, the nominative)" in a pun « (raf', aussi l'état de raf') », "about it" « là-dessus »,
  « à son propos »; cities Fustât, Meknès, Tlemcen, Tozeur, Nefta, Sfax, Damiette, Almeria, Malaga; in the notes
  "printed in figures and kept so" « imprimée en chiffres et conservée ainsi », "the heading" of an entry « le titre de
  la notice », "the print's hāʾ" « le hâ' [ه] de l'édition ».
- Ṭabaqāt, Bughyat al-wuʿāt, entries 131–238 (13 December 2026, part 2; adds only what the bullets above leave open):
  a book the English calls "Classes" « Tabaqât » (« les Tabaqât des grammairiens », « les Tabaqât des lecteurs du
  Coran », « ses Tabaqât », « ce livre de tabaqât »), Zubaydī's "class" « génération »; "the agent" (al-wakīl) « le
  mandataire » (« agent » is the fâ'il); "the last word in" « sans égal pour », a pun « calembour » (« mot » is
  reserved); "takes every state" of a word's forms « prend toutes les formes », "in both his states" « dans l'une et
  l'autre de ses conditions » (« état » is reserved); "sound" of a transmitter or his copies « exact(es) » (« sain » is
  reserved); "Words Alike in Form and Different in Meaning" « les Termes semblables par la forme et différents par le
  sens »; elision before a cited Arabic form « le nûn d'ibn », « la hamza d'aym »; the Shār of Gharsīstān « le Shâr du
  Gharsîstân »; Morón « Moron », Purchena, Baeza, Calatrava, Tolède, Évora, Boukhara, Surra man ra'â (Samarra).
- Ṭabaqāt, Bughyat al-wuʿāt, entries 1–130 (13 December 2026, part 1; formulas not in the Nuzha bullets): "X said
  (in his History of Y):" « X dit (dans son Histoire de Y) : »; "heard X" « entendit X », "heard hadith from"
  « entendit le hadîth de », "related from" « rapporta de », "gave him a licence" « lui donna une licence »; dates « il
  naquit en l'an 607 », « le lundi dix Dhû al-Qa'da 607 », « la veille du vendredi, le premier Jumâdâ I 697 », « en
  Rabî' II 370 »; "Of his poetry:" « De sa poésie : », "Of his verse / Among his verse:" « De ses vers : » / « Parmi
  ses vers : », "His are these:" « On lui doit ces vers : »; judge « cadi », chief judge « grand cadi », judgeship « la
  charge de cadi / la judicature »; Qur'ân commentary « l'exégèse du Coran », the two sciences of principles « les deux
  sciences des fondements », inheritance shares « les parts d'héritage », legal answers « avis juridiques », repetitor
  « répétiteur », the ḥāfiẓ « le hâfiz », Shaykh al-Islām « le shaykh al-islâm », Muʿtazilī « mu'tazilite »; in the
  notes "The print has" « L'édition porte », "The print's heading is" « Le titre de l'édition est », "in the scan"
  « dans le scan », "read X" « lu X », "vowels ours" « les voyelles sont les nôtres », "written as printed" « écrit
  tel qu'imprimé », "entry no. 27" « la notice 27 »; "in that state" « en un pareil moment » (« état » is reserved),
  "these words" « ces paroles » (« mot » is reserved).
- Ṭabaqāt, Bughyat al-wuʿāt, preface, closing and the parts after the entries (13 December 2026, part 16; adds only
  what the bullets above leave open): the isnād "X told us" « X nous a rapporté », "told me" « m'a rapporté », "X
  informed us" « X nous a informés », "informed me" « m'a informé », "from X" « d'après X », "by hearing" « par
  audition », "by licence" « par licence », "under his general licence" « en vertu de sa licence générale », "by
  permission" « par permission », "by reading" « par lecture », "in writing" « par écrit », "dictating" « en dictant »,
  "by word of mouth" « de vive voix », "from his own mouth" « de sa propre bouche », "as I read to him" « pendant que je
  lisais devant lui », "as it was read to him (while I listened)" « pendant qu'on lisait devant lui (et que
  j'écoutais) », "(Another chain:)" « (Autre chaîne :) », "(change of chain)" « (changement de chaîne) », "By the same
  chain to X" « Par la même chaîne jusqu'à X », "two degrees higher" « deux degrés plus haut », "with a higher chain"
  « avec une chaîne plus haute », "handed down by grammarians at every link of its chain" « transmis par des
  grammairiens à chaque maillon de sa chaîne », "counted them off in my hand" « les compta dans ma main »; "A sound
  hadith" « Hadîth authentique »; in the prayer on Abraham, "bless" (ṣalli) « prie sur », "grant increase" (bārik)
  « bénis »; the lists of names: "several men" « plusieurs hommes », "they come below" « ils figurent plus bas »,
  "given above under bāʾ" « donné plus haut sous le bâ' », "the early / the later ones" « les anciens / les tardifs »,
  "with an undotted ḥāʾ" « avec un hâ' [ح] sans point », "a dotted khāʾ" « un khâ' pointé », "vowelled with a"
  « vocalisé en a », "unvowelled" « sans voyelle », "doubled" « redoublé »; the letter headings « Tâ' [ت] », « Hâ' [ح] »,
  « Tâ' [ط] », « Hâ' [ه] »; in the notes "its footnote" « sa note » / « la note de l'édition », "shown by an ellipsis"
  « marqué par des points de suspension », "a blank in the original" « un blanc dans l'original », "read as two items"
  « lire comme deux éléments », "the key" (the word in brackets) « la clé ».
- Ṭabaqāt, Bughyat al-wuʿāt, the whole book (13 December 2026, the sixteen parts evened out and merged; this bullet
  decides wherever the Bughya bullets above differ, and the Nuzha bullets hold where it is silent): "X said:" citing
  an authority « X a dit : » (« Yâqût a dit : », « Ibn Hajar a dit dans al-Durar : »), "X says:" « X dit : », speech
  in a story in the passé simple (« Il lui dit : »); a capital where quoted speech opens after the colon, as the Nuzha
  (« Yâqût a dit : Il était… », « Je dis : J'ai trouvé… »), not before an Arabic form (« Il dit : laysa… »); "took
  from" « reçut de », "related from" « rapporta de », "transmitted from" « transmit de », "read with" « lut auprès de
  »; "heard X" « entendit X », "heard from X" « entendit de X » (« d'Ibn Mâlik, d'Ibn 'Abd al-Dâ'im et d'autres »), "X
  heard from him" « X entendit de lui », "heard hadith from X" « entendit des hadîths de X »; "Among his verse:" «
  Parmi ses vers : », "Of his verse:" « De ses vers : », "Of his poetry:" « De sa poésie : », "He has these lines /
  verses:" « On lui doit ces vers : », "His are these lines:" « De lui sont ces vers : », "And he has:", "And by
  him:", "And of his:" « Et de lui : », "By him:" « De lui : », "And he has this:" « Et on lui doit ceci : », "He
  wrote:" « Il écrivit : »; "I say:" « Je dis : »; "End of quotation." « Fin de la citation. »; "on the eve of" « la
  veille du », "on the night of" « la nuit du »; "or, it is said," « ou, dit-on, », "or, some say," « ou, selon
  certains, », "(some say X)" « (certains disent X) », "it is also said" « on dit aussi »; the blessings as the Nuzha,
  and "blessed and exalted is He" « qu'Il soit béni et exalté », "God the Exalted" « Dieu le Très-Haut », "God knows
  best" « Dieu est plus savant »; the Qurʾān « (Coran 2:255) »; titles with the article as the English has it ("the
  Alfiyya" « l'Alfiyya », "al-Mufaṣṣal" « al-Mufassal », al-Âjurrûmiyya as the Style above); "the Greater Ṭabaqāt" «
  les Grandes Tabaqât »; a ṭabaqa of a ṭabaqāt book « rang » (« le troisième rang des grammairiens d'al-Andalus », «
  dans le rang d'al-Mubarrad »), never « classe » (reserved for the bâb), « génération » or « tabaqa », and
  "generation" « génération »; a book "Classes of X" « Tabaqât de X » (« les Tabaqât des lecteurs du Coran ») — this
  replaces the « classe » and « Fin de citation » of the part 9 bullet; legal theory, principles of law (uṣūl al-fiqh)
  « les fondements du droit » (« habile dans les fondements du droit »), legal theorist « spécialiste des fondements
  du droit »; disputed questions « questions controversées »; hadith master « maître du hadîth », the ḥāfiẓ « le hâfiz
  », hadith scholar « savant du hadîth », traditionist « traditionniste »; hadîth, hadîths with the circumflex, as the
  Nuzha; renunciation (zuhd) « renoncement », asceticism « ascèse »; the rational sciences « les sciences rationnelles
  »; the Feast of Breaking the Fast « la fête de la Rupture du jeûne », of Sacrifice « la fête du Sacrifice »; "kept
  close to" « s'attacha à »; "with its chain" « avec sa chaîne (de transmission) »; the Great Mosque « la Grande
  Mosquée », a great mosque « la grande mosquée », a congregational mosque « la mosquée du vendredi »; months as the
  English: Rabî' I, Rabî' II, Jumâdâ I, Jumâdâ II (not al-Awwal …), Ramadan, al-Muharram or Muharram as the English;
  days in words where the English has words (« le premier Safar », « le douze de Dhû al-Hijja »), in figures where it
  has figures (« le 13 Rajab 611 »); places one form each, as `places` and the encyclopedia: le Maghreb (al-Maghrib
  only in titles), Évora, la Sicile, Dénia, Almeria, Jativa, Malaga, Moron, Andujar, Orgiva, Vélez-Malaga, Fustât
  (Misr), Bursa, Béjaïa, Homs, Hama, Sanaa, Tikrit, Assiout, Mardin, Lérida, Merv, Ubeda, le Fayoum (Le Fayoum in
  `places`); the letter headings of the kunyas « Lettre alif », « Lettre tâ' [ت] », « Lettre 'ayn » (this replaces «
  Tâ' [ت] » of the part 16 bullet); names as the people pages (Ibn Barhân, Yahyâ ibn Ya'mur), and each entry's own
  form where the English keeps two men apart (Ibn Abî Rakb, no. 934; Ibn Abî al-Rakb; Ibn Abî Rukab); book numbers «
  n° 920 », « la notice n° 27 »; in the notes: "The print has X; read Y" « L'édition porte X ; lire Y » (the Bughya
  writes « lire »; the Nuzha keeps its « lu »), "written as printed" « écrit tel qu'imprimé » (agreeing: « écrite
  telle qu'imprimée »), "transcribed as printed" « transcrit tel qu'imprimé », "written so" « écrit ainsi », "kept so"
  « conservé ainsi », "kept as printed" « conservé tel qu'imprimé », "kept in the Arabic" « conservé dans l'arabe »,
  "Doubtful:" « Douteux : », "the vowels of X are ours" « les voyelles de X sont les nôtres », "the vocalisation of X
  is ours" « la vocalisation de X est la nôtre », "uncertain" « incertain(es) », "a guess" « une conjecture »,
  "Print's footnote:" « Note de bas de page de l'édition : », the corrector's footnote « la note du correcteur ».
- Since 16 December 2026 the Nuzha's notes say « lire X » too (was « lu X »), as the Bughya's do; « lu » stays only as a participle (« lu comme », « le terme lu »).
