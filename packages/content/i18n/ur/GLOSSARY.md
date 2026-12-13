# Urdu glossary (ur)

Use these renderings everywhere: in the translations of the books, the lessons, the terms, the tests and the
interface. The running text keeps the technical terms (column "اردو: in the text") as the dars-i niẓāmī teaches ṣarf
and naḥw in Urdu (Mīzān al-ṣarf, Munshaʿib, Ṣarf-i Mīr, ʿIlm al-ṣīgha, Panj Ganj, Naḥw-i Mīr, Hidāyat al-naḥw, the
Kāfiya), in Deobandi and Barelvi madrasas alike. When the reader taps such a word, a pop-up gives the plain word
(column "pop-up"; a dash: no pop-up). The pop-ups are in `packages/content/glossary/ur.json`; keep that file in step
with this list. The concepts and their order follow the English source list, `packages/content/i18n/GLOSSARY.md`.

## Style

- Plain, clear Urdu prose in Urdu script (no Roman Urdu), in the register of the Urdu shurūḥ of the dars-i niẓāmī:
  ordinary syntax, one idea per sentence, the author's order; no paraphrase and no commentary in a translation.
- The technical terms are the Arabic terms as the Urdu madrasa writes them (فعلِ ماضی، فعلِ مضارع، مصدر، اسمِ فاعل،
  اعراب، مرفوع، منصوب، مجرور، مجزوم، مبتدا، خبر، فاعل، مفعول بہ). Izafat is written with a zer where it helps reading
  (فعلِ ماضی، اسمِ فاعل، جمعِ مکسر); after ہ with ۂ (جملۂ اسمیہ، جملۂ فعلیہ). Keep the standard spellings مستثنیٰ،
  منادیٰ، معنیٰ، مثنّٰی/تثنیہ، اولیٰ.
- **Arabic examples** inside a passage stay in Arabic script, fully vocalised, with the meaning after them in Urdu:
  “قَامَ زَيْدٌ (زید کھڑا ہوا)”. Arabic quotations, forms and paradigms are copied exactly as in the source, with
  Arabic ي and ك; the Urdu text around them uses ی and ک.
- Where the English gives an English word with its transliteration ("the doer (fāʿil)"), the Urdu term already is that
  Arabic term, so it is written once (فاعل). No Latin transliterations in brackets in the running text; where the
  text discusses the Arabic word itself, write that word in Arabic script. No English grammar words (subject,
  object, verb …) and no Urdu-grammar words that stand for something else (فعلِ متعدی is the Arabic sense only).
- Proper names in Urdu script, without the Arabic article, as in the Urdu books: سیبویہ، ابنِ مالک، ابنِ آجرُّوم، ابنِ
  ہشام، عبد القاہر جرجانی، سید شریف جرجانی، برکوی، ابنِ حاجب؛ Zayd and ʿAmr: زید، عمرو. Book titles: آجرومیہ، الفیہ،
  کافیہ، مأۃ عامل (شرحِ مائۃ عامل)، ہدایۃ النحو، نحوِ میر، میزان الصرف، قطر الندیٰ.
- Dates as in the English (“723/1323”); “d.” becomes “وفات” (“(وفات 723ھ/1323ء)”).
- Headings of the book are translated: “باب: کلام”، “اعراب کا باب”، “فصل”.
- **Reserved words.** Some terms are also everyday Urdu words; do not use them in their everyday sense, or the reader
  gets a wrong pop-up:
  - کلمہ only for the word of the grammarians (اسم، فعل، حرف); a word in general is لفظ, but لفظ is also a term
    (lafẓ): in running prose “بات”، “جملہ” where possible;
  - حرف for a particle and for a letter, as the madrasa says; where they must be kept apart, a particle is “حرف
    (حرفِ معنی)” and a letter “حرف (حرفِ تہجی)”;
  - خبر only for the predicate (news: اطلاع); حال only for the ḥāl (a state in general: کیفیت، صورت); صفت only for
    the adjective (naʿt), a quality in general: خوبی؛ باب only for a chapter and a conjugation class;
  - عامل only for the governor; تمیز in everyday Urdu is “manners”: the term is always تمییز (two yāʾs).

## Words

### The two sciences and speech

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | علمِ صرف | کلمے کی بناوٹ کا علم |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | علمِ نحو | جملے کی ترکیب اور آخری حرکت کا علم |
| The word | الكَلِمَةُ | کلمہ | با معنی مفرد لفظ |
| Speech | الكَلَامُ | کلام | پوری بات کا فائدہ دینے والا مرکب |
| Utterance | اللَّفْظُ | لفظ | — |
| Compound | المُرَكَّبُ | مرکب | — |
| Conveying a complete meaning | المُفِيدُ | مفید | — |
| By convention | بِالوَضْعِ | وضع سے (عرب کی وضع کے مطابق) | — |
| Conjugation | التَّصْرِيفُ | تصریف؛ گردان (verb: گردان کرنا) | ایک کلمے سے دوسرے صیغے نکالنا |
| A conjugation table | الأَمْثِلَةُ | گردان؛ صرفِ صغیر / صرفِ کبیر | — |
| Heard / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | سماعی / قیاسی | — |

### The kinds of word

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The noun | الاسْمُ | اسم | — |
| The verb | الفِعْلُ | فعل | — |
| The particle | الحَرْفُ | حرف | — |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | وہ حرف جو کسی معنی کے لیے آئے | — |
| Sign | العَلَامَةُ | علامت | — |
| Nunation | التَّنْوِينُ | تنوین | — |
| The article al- | الأَلِفُ وَاللَّامُ | الف لام | — |
| The particles of khafḍ | حُرُوفُ الخَفْضِ | حروفِ خفض (حروفِ جار) | — |
| The particles of oath | حُرُوفُ القَسَمِ | حروفِ قسم | — |
| The quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | تائے تانیث ساکنہ | — |
| Definite / indefinite | المَعْرِفَةُ / النَّكِرَةُ | معرفہ / نکرہ | معین / غیر معین |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | ضمیر، مضمر | — |
| The proper name | العَلَمُ | علَم | — |
| The demonstrative | اسْمُ الإِشَارَةِ | اسمِ اشارہ | — |
| The vague noun | الاسْمُ المُبْهَمُ | اسمِ مبہم | — |
| The relative noun | الاسْمُ المَوْصُولُ | اسمِ موصول | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | مذکر / مؤنث | — |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى / الجَمْعُ | واحد (مفرد) / تثنیہ / جمع | — |
| The sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | جمعِ مذکر سالم | — |
| The sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | جمعِ مؤنث سالم | — |
| The broken plural | جَمْعُ التَّكْسِيرِ | جمعِ مکسر (جمعِ تکسیر) | — |
| The five nouns | الأَسْمَاءُ الخَمْسَةُ | اسمائے خمسہ | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | افعالِ خمسہ | — |
| The diptote | غَيْرُ المُنْصَرِفِ | غیر منصرف | وہ اسم جس پر تنوین نہ آئے |

### Root and pattern

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The morphological scale | المِيزَانُ الصَّرْفِيُّ | میزانِ صرفی (وزن) | ف ع ل سے کلمے کو تولنا |
| The bare form | المُجَرَّدُ | مجرد (ثلاثی مجرد) | صرف اصلی حروف |
| The augmented form | المَزِيدُ | مزید فیہ (ثلاثی مزید فیہ) | زائد حروف والا |
| Root / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | حروفِ اصلیہ / حروفِ زائدہ | — |
| The fāʾ, ʿayn, lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | فاء کلمہ، عین کلمہ، لام کلمہ | پہلا، دوسرا، تیسرا اصلی حرف |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | ثلاثی / رباعی | — |
| Conjugation class | البَابُ | باب | — |
| Pattern | الوَزْنُ | وزن | — |
| Form | الصِّيغَةُ | صیغہ (جمع: صیغے) | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | حرکت / متحرک / ساکن | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … | فتحہ (زبر)، ضمہ (پیش)، کسرہ (زیر)، سکون (جزم)، تشدید | — |
| The model verb of a pattern (the weighed word) | المَوْزُونُ | موزون | — |
| Regular (forms of a table) | المُطَّرِدُ | مطّرد | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | حروفِ حلقی | — |
| Attached form (mulḥaq) / attachment (ilḥāq) | المُلْحَقُ / الإِلْحَاقُ | ملحق / الحاق | — |
| The meanings of the bābs: transitivity, multiplying, sharing, compliance, effort, intensifying the intransitive | التَّعْدِيَةُ، التَّكْثِيرُ، المُشَارَكَةُ، المُطَاوَعَةُ، التَّكَلُّفُ، مُبَالَغَةُ اللَّازِمِ | تعدیہ، تکثیر، مشارکت، مطاوعت، تکلّف، لازم کا مبالغہ | — |
| The eight divisions (bare / augmented, triliteral / quadriliteral, sound / not sound) | الأَقْسَامُ الثَّمَانِيَةُ | اقسامِ ثمانیہ | — |

### The verb and its tenses

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The past tense | الفِعْلُ المَاضِي | فعلِ ماضی | گزرا ہوا زمانہ |
| The present–future tense | الفِعْلُ المُضَارِعُ | فعلِ مضارع | حال اور مستقبل |
| The imperative | فِعْلُ الأَمْرِ | امر (امرِ حاضر، امرِ غائب) | حکم |
| The prohibition | النَّهْيُ | نہی (نہیِ حاضر، نہیِ غائب) | منع کرنا |
| The negation / of the past | النَّفْيُ / الجَحْدُ | نفی / جحد (نفیِ جحد بلم) | — |
| The question | الاسْتِفْهَامُ | استفہام | سوال |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | معروف / مجہول | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | لازم / متعدی | — |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | غائب / حاضر (مخاطب) / متکلم | — |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ | علاماتِ مضارع (حروفِ اَتَین) | — |
| The nūn of emphasis | نُونُ التَّوْكِيدِ | نونِ تاکید ثقیلہ / خفیفہ | — |
| Negation of the past with lam (absolute denial) | جَحْدٌ مُطْلَقٌ | جحدِ مطلق | — |
| Negation with lammā (comprehensive denial) | جَحْدٌ مُسْتَغْرِقٌ | جحدِ مستغرق | — |
| Negation of the present (with mā) | نَفْيُ الحَالِ | نفیِ حال | — |
| Negation of the future (with lā) / its emphatic form (with lan) | نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | نفیِ استقبال / تاکیدِ نفیِ استقبال | — |
| Command / prohibition to the absent (third person) | أَمْرُ الغَائِبِ / نَهْيُ الغَائِبِ | امرِ غائب / نہیِ غائب | — |
| Command / prohibition to the one present (second person) | أَمْرُ الحَاضِرِ / نَهْيُ الحَاضِرِ | امرِ حاضر / نہیِ حاضر | — |
| The verb of wonder (how … !) | فِعْلُ التَّعَجُّبِ | فعلِ تعجب | — |
| The ghābir (an old name of the muḍāriʿ) | الغَابِرُ | غابر | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | فعلِ تام / فعلِ ناقص | — |

### Sound and weak

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The sound verb | الصَّحِيحُ | صحیح | — |
| The weak verb | المُعْتَلُّ | معتل | — |
| Wholly sound | السَّالِمُ | سالم | — |
| Doubled | المُضَاعَفُ | مضاعف | — |
| With hamza | المَهْمُوزُ | مہموز | — |
| Weak first letter | المِثَالُ | مثال | — |
| Weak middle letter | الأَجْوَفُ | اجوف | — |
| Weak last letter | النَّاقِصُ | ناقص | — |
| Doubly weak | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | لفیف مقرون / لفیف مفروق | — |
| The weak letters | حُرُوفُ العِلَّةِ | حروفِ علت (و، ی، ا) | — |
| Change of a weak letter | الإِعْلَالُ | تعلیل (اعلال) | — |
| Assimilation | الإِدْغَامُ | ادغام | — |
| Replacing a letter | الإِبْدَالُ | ابدال | — |
| The seven divisions (ṣaḥīḥ, mithāl, ajwaf, nāqiṣ, lafīf, muḍāʿaf, mahmūz) | الأَقْسَامُ السَّبْعَةُ | ہفت اقسام | — |
| Hamza as first / second / third root letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | مہموز الفاء / العین / اللام | — |
| Doubling (of the last two root letters) | التَّضْعِيفُ | تضعیف | — |
| Two like letters / assimilation necessary, permitted, impossible | المُتَجَانِسَانِ / إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | دو ہم جنس حرف / ادغامِ واجب، جائز، ممتنع | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | سکونِ عارضی / اصلی | — |

### Derived nouns

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The verbal noun | المَصْدَرُ | مصدر | — |
| The active participle | اسْمُ الفَاعِلِ | اسمِ فاعل | کام کرنے والا |
| The passive participle | اسْمُ المَفْعُولِ | اسمِ مفعول | جس پر کام ہوا |
| The derived noun | المُشْتَقُّ | مشتق | — |
| The maṣdar mīmī | المَصْدَرُ المِيمِيُّ | مصدرِ میمی | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | صفتِ مشبہ | — |
| The elative | اسْمُ التَّفْضِيلِ | اسمِ تفضیل | — |
| The noun of time / of place | اسْمُ الزَّمَانِ / المَكَانِ | اسمِ ظرف: ظرفِ زمان / ظرفِ مکان | — |
| The noun of instrument | اسْمُ الآلَةِ | اسمِ آلہ | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | مبالغہ کا صیغہ (اسمِ مبالغہ) | — |
| The noun of one act / of the manner | بِنَاءُ المَرَّةِ / بِنَاءُ النَّوْعِ | اسمِ مرّہ / اسمِ نوع | — |
| The diminutive | اسْمُ التَّصْغِيرِ | اسمِ تصغیر | — |
| The relative adjective (nisba) | الاسْمُ المَنْسُوبُ | اسمِ منسوب | — |

### Iʿrāb and bināʾ

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| Inflection of the ending | الإِعْرَابُ | اعراب | آخر کا بدلنا |
| Fixed ending | البِنَاءُ | بنا | آخر کا نہ بدلنا |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | اعراب کی قسمیں | — |
| Inflected / fixed | المُعْرَبُ / المَبْنِيُّ | معرب / مبنی | — |
| Rafʿ / marfūʿ | الرَّفْعُ / مَرْفُوعٌ | رفع / مرفوع | — |
| Naṣb / manṣūb | النَّصْبُ / مَنْصُوبٌ | نصب / منصوب | — |
| Khafḍ, jarr | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | خفض (جر) / مخفوض (مجرور) | — |
| Jazm / majzūm | الجَزْمُ / مَجْزُومٌ | جزم / مجزوم | — |
| The governor / the governed | العَامِلُ / المَعْمُولُ | عامل / معمول | — |
| Verbal / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | عاملِ لفظی / عاملِ معنوی | — |
| Dropping | الحَذْفُ | حذف | — |
| Implied | التَّقْدِيرُ، مُقَدَّرٌ | تقدیر، مقدّر (تقدیری) | — |
| In the place of | فِي مَحَلِّ … | محلاً مرفوع / منصوب … | — |
| The effect of governing | العَمَلُ | عمل | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | اعرابِ لفظی / تقدیری / محلی | — |
| Of complete / incomplete iʿrāb | تَامُّ الإِعْرَابِ / نَاقِصُ الإِعْرَابِ | تامُّ الاعراب / ناقصُ الاعراب | — |
| Governed in itself / by following; the word followed | مَعْمُولٌ بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | اصالتاً / تبعاً معمول؛ متبوع | — |
| The six nouns (the five nouns with hanū) | الأَسْمَاءُ السِّتَّةُ | اسمائے ستّہ | — |

### The sentence

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The sentence | الجُمْلَةُ | جملہ | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | جملۂ اسمیہ | — |
| The subject (mubtadaʾ) | المُبْتَدَأُ | مبتدا | — |
| The predicate (khabar) | الخَبَرُ | خبر | — |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | جملۂ فعلیہ | — |
| The doer (fāʿil) | الفَاعِلُ | فاعل | — |
| The direct object | المَفْعُولُ بِهِ | مفعول بہ | — |
| The deputy of the doer | نَائِبُ الفَاعِلِ | نائبِ فاعل (مفعولِ ما لم یسمَّ فاعلہ) | — |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ | شرط / جزا (جوابِ شرط) | — |
| Muḍāf / muḍāf ilayhi | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | اضافت: مضاف / مضاف الیہ | — |

### The governors (ʿawāmil)

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | کانَ اور اس کے اخوات (افعالِ ناقصہ) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | اِنَّ اور اس کے اخوات (حروفِ مشبّہ بالفعل) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | ظنَنتُ اور اس کے اخوات (افعالِ قلوب) | — |
| The noun / predicate of kāna, inna | اسْمُ كَانَ … | کان کا اسم، کان کی خبر؛ اِنّ کا اسم، اِنّ کی خبر | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | لائے نفیِ جنس | — |
| Nawāṣib / jawāzim | النَّوَاصِبُ / الجَوَازِمُ | نواصب / جوازم | — |
| Mā and lā that resemble laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | لیس کے مشابہ ما اور لا | — |
| The complete vague noun (a number before its tamyīz) | الاسْمُ المُبْهَمُ التَّامُّ | اسمِ مبہمِ تام | — |
| The meaning of the verb (a word that governs by it) | مَعْنَى الفِعْلِ | معنیِ فعل | — |

### The objects and other manṣūb nouns

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The absolute object | المَفْعُولُ المُطْلَقُ | مفعولِ مطلق | — |
| The adverb of time / of place | ظَرْفُ الزَّمَانِ / المَكَانِ | ظرفِ زمان / ظرفِ مکان (مفعول فیہ) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ | مفعول لہ (مفعول من اجلہ) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | مفعول معہ | — |
| The state | الحَالُ | حال (ذو الحال) | — |
| The specification | التَّمْيِيزُ | تمییز (ممیَّز) | — |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | استثنا / مستثنیٰ (مستثنیٰ منہ) | — |
| The vocative | المُنَادَى | منادیٰ (حرفِ ندا) | — |
| Speech affirmative / negative; complete / incomplete (in the exception) | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | موجب / منفی؛ تام / ناقص | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | استثنائے منقطع | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ (ذُو الحَالِ) | ذو الحال | — |
| The kinds of munādā: single proper name, intended / unintended indefinite, muḍāf, like the muḍāf | المُفْرَدُ العَلَمُ، النَّكِرَةُ المَقْصُودَةُ وَغَيْرُ المَقْصُودَةِ، المُضَافُ، المُشَبَّهُ بِالمُضَافِ | مفرد علَم، نکرۂ مقصودہ / غیر مقصودہ، مضاف، مشابہ بالمضاف | — |

### The followers (tawābiʿ)

| English | Arabic | اردو: in the text | pop-up |
|---|---|---|---|
| The followers | التَّوَابِعُ | توابع (تابع) | — |
| The adjective / the described | النَّعْتُ / المَنْعُوتُ | صفت (نعت) / موصوف (منعوت) | — |
| The conjunction / its particles | العَطْفُ / حُرُوفُ العَطْفِ | عطف / حروفِ عطف؛ معطوف، معطوف علیہ | — |
| The emphasis | التَّوْكِيدُ | تاکید (مؤکَّد) | — |
| The substitute | البَدَلُ | بدل (مبدل منہ) | — |
| The explicative apposition | عَطْفُ البَيَانِ | عطفِ بیان | — |
| The kinds of badal: of the whole, of the part, of inclusion, of mistake | بَدَلُ الكُلِّ، بَدَلُ البَعْضِ، بَدَلُ الاشْتِمَالِ، بَدَلُ الغَلَطِ | بدلِ کل، بدلِ بعض، بدلِ اشتمال، بدلِ غلط | — |

## Choices between competing terms

- khafḍ and jarr: the translation of a book keeps the word of the book (خفض، مخفوض in the Ājurrūmiyya; جر، مجرور in
  the ʿAwāmil, the Hidāya and Naḥw-i Mīr); in explanations “خفض (جر)”.
- maʿlūm / maʿrūf: Urdu madrasas say معروف; a book that says مَعْلُوم keeps it in the Arabic, and the Urdu is معروف.
- mukhāṭab / ḥāḍir: Urdu madrasas say حاضر (واحد مذکر حاضر); مخاطب where the book says it.
- The forms of a paradigm are named as in Urdu ṣarf: واحد مذکر غائب، تثنیہ مذکر غائب، جمع مذکر غائب، واحد مؤنث
  غائبہ … واحد متکلم، جمع متکلم.
- The augmented forms by their maṣdar (بابِ اِفعال، بابِ تفعیل، بابِ مفاعلہ …); the bare bābs by their example
  (نصَر ینصُر، ضرَب یضرِب …).
- مصدر has the plural مصادر; صیغہ: صیغے (oblique صیغوں); جمعِ مکسر, not جمعِ تکسیر, in running text.
- naʿt: the books that say النَّعْت (al-Ājurrūmiyya) are translated نعت, with «نعت (صفت)» at its first mention, since in
  everyday Urdu نعت is a poem in praise of the Prophet ﷺ; the term page and running prose say صفت.
- Arabic examples in a translation keep their vowels; the names of particles and terms written in Urdu (اِنّ، ثُمّ، اِلّا)
  carry only the marks a reader needs.
- Site and course names (27 November 2026): The Nahwi and The Mantiqi stay in Latin letters, as in The Mantiqi's Urdu
  interface; al-Mabādiʾ is المبادی. The other titles: میزان الصرف، نحوِ میر، مأۃ عامل، ہدایۃ النحو، کافیہ، شرحِ جامی،
  شافیہ، الامثلہ، بناء الافعال، المقصود، العزی، مراح الارواح، العوامل (of Birgivī)، اظہار الاسرار، آجرومیہ، لامیۃ
  الافعال، قطر الندیٰ، الفیہ. The article stays where the bare word is an everyday word (المبادی، الامثلہ، المقصود،
  العزی، العوامل).
- The madrasa paths: ہندوستانی، عثمانی، مغاربی (مدرسہ، راستہ); the stages ابتدائی، متوسط، اعلیٰ.
- Vowel marks (tashkīl) are حرکات, never اعراب, which is only the term iʿrāb.
- In tables the column of persons is صیغہ; the persons are named واحد مذکر غائب، تثنیہ مذکر غائب، جمع مذکر غائب،
  واحد مؤنث غائبہ، تثنیہ مؤنث غائبہ، جمع مؤنث غائبہ، واحد مذکر حاضر … واحد مؤنث حاضرہ، تثنیہ مؤنث حاضرہ، جمع مؤنث
  حاضرہ، واحد متکلم، جمع متکلم; in running text "the speaker with others" is متکلم مع الغیر.
- A form that the English gives only in transliteration (faʿalū, fī l-bayti) is written in Arabic script, vocalised;
  a root is written with spaced letters (ن ص ر); a pattern as an Arabic word (فَعَلَ، اِسْتَفْعَلَ).
- Mīzān al-ṣarf: its tense names as in the book (مستقبل، حال، ماضی مطلق / قریب / بعید / استمراری / احتمالی /
  تمنائی); نفیِ تاکید بلن، نفیِ جحد بلم؛ نونِ ثقیلہ / خفیفہ؛ الفِ فاصلہ؛ ہمزۂ وصل؛ لامِ امر؛ لائے نہی، لائے نافیہ؛
  the mnemonic of the weak letters «آی» (as the print), the signs of the muḍāriʿ أَتَيْنَ.
- Hidāyat al-naḥw (round 2, lessons 13–72), as the Urdu shurūḥ say them: مفعولِ ما لم یسمَّ فاعلہ؛ مسند الیہ / مسند بہ؛
  ابتدا (the abstract governor)؛ نکرہ جس میں تخصیص ہو؛ ضمیرِ عائد؛ ناسخ (for the cancellers in a table)؛ تحذیر؛ «تفسیر کی
  شرط پر» and اشتغال؛ مندوب، ندبہ؛ ترخیم، مرخّم؛ لامِ استغاثہ؛ مشابہ بالمضاف؛ نکرۂ مقصودہ / غیر مقصودہ؛ ظرفِ مبہم / محدود؛
  مستثنیٰ متصل / منقطع / مفرغ؛ کلامِ موجب / غیر موجب؛ ممیز (the counted noun after a number)؛ اضافتِ معنوی / لفظی؛
  «انفصال کی نیت میں»؛ تبعیت / بالاصالت؛ صفتِ سببی؛ عطفِ نسق؛ تاکیدِ لفظی / معنوی؛ بدلِ کل، بعض، اشتمال، غلط؛
  بالفعل / بالقوہ (built in fact / inflected in potential)؛ ضمیرِ مستتر؛ ضمیرِ شان / قصہ؛ فصل؛ مبہمات؛ غایات؛ کنایات؛
  اسمائے افعال؛ اصوات؛ مرکبات؛ جمعِ قلت / کثرت؛ حدوث / ثبوت؛ اعتماد (of the participle)؛ احسن / حسن / قبیح (the
  eighteen questions)؛ الغا / تعلیق؛ کانِ تامہ / ناقصہ / زائدہ؛ افعالِ مقاربہ (رجا، حصول، شروع)؛ جامد؛ مخصوص بالمدح؛
  مجاوزت، استعلا، الصاق، استعانت، تعدیہ، اختصاص؛ مَا کافّہ؛ لامِ فارقہ؛ استدراک، تمنی، ترجی؛ اضراب؛ حروفِ تنبیہ، ایجاب،
  تحضیض؛ حرفِ توقع / تقریب؛ حرفِ ردع؛ أَنْ مفسرہ؛ تنوینِ تمکن، تنکیر، عوض، مقابلہ، ترنم؛ نونِ خفیفہ / ثقیلہ؛ التقائے ساکنین۔
  Quotations of the book in «…»; Qurʾān references as (البقرہ 2:221); the tribe Ṭayyiʾ is طے.
- Correction (27 November 2026, round 4): the Amthila's title is الامثلۃ المختلفہ (not الامثلہ, as in the list of titles
  above); in running text the series is امثلۂ مختلفہ.
- al-ʿAwāmil al-jadīda of Birgivī (round 4): title العوامل الجدیدہ (العوامل in running text); عواملِ سماعیہ / قیاسیہ /
  معنویہ (عاملِ لفظی / معنوی)؛ نوع for the five kinds of heard governor; معمولات، اصالتاً / تبعاً معمول، متبوع؛ حروفِ اضافت؛
  کافِ زائدہ؛ واوِ قسم، تائے قسم، جوابِ قسم؛ لغتِ عقیل؛ مَا حجازیہ، بنو تمیم؛ لیس کے مشابہ ما اور لا؛ استثنائے منقطع؛
  أَنْ مقدّرہ، لامِ كَيْ، لامِ جحود؛ کلماتِ شرط، شرط / جزا؛ اسمِ فعل؛ مسئلۂ کحل (the elative's narrow case)؛ ترکیب for
  the madrasa's parsing of a sentence; تامُّ الاعراب / ناقصُ الاعراب؛ حرکت کا حذف، آخری حرف کا حذف، نون کا حذف (Birgivī's
  three droppings)؛ اعرابِ لفظی / تقدیری / محلی، محلاً مجرور؛ نونِ نسوہ؛ جمع اور تثنیہ کے ملحق (أُولُو، عِشْرُونَ، اِثْنَانِ،
  كِلَا)؛ مکبّر / مصغر. Birgivī is برکوی (برگی کے محمد برکوی at the first mention), with the respectful plural.
- al-ʿIzzī (round 4): the book's السالم is سالم (not صحیح); مبنی للفاعل / للمفعول = معروف / مجہول («جس کا فاعل ذکر نہ کیا
  جائے»)؛ پہلا متحرک حرف؛ درج (connected speech)؛ اصلِ مرفوض؛ صیغے سے امر (امرِ حاضر)؛ امثلۂ خمسہ؛ تائے افتعال؛ اطباق / جہر؛
  اَصَمّ، مطابق؛ ادغامِ واجب / جائز / ممتنع، مدغم / مدغم فیہ، فکِّ ادغام؛ ضمیرِ مرفوع متحرک (a pronoun that begins with a
  consonant: ـتُ، ـنَ، ـنَا)؛ حروفِ مد و لین؛ ذو الثلاثہ، ذو الاربعہ؛ اعلال بالنقل / بالقلب / بالنقل والقلب (نقل، قلب)؛ تعویض؛
  صحت؛ لفیف مقرون / مفروق؛ کثرتِ استعمال؛ خلافِ قیاس؛ تخفیفِ ہمزہ؛ «مؤنث مذکر کی فرع ہے»، تائے طاریہ؛ اسمِ آلہ، اسمِ مرّہ،
  اسمِ نوع؛ تقدیر (the underlying form)؛ أَمَاتُوا (متروک کر دیا). Long vowels named in prose as «اُو»، «ای». ghazā: غزوہ کرنا.
- Interface (round 4, ui/p9.json): بغیۃ الوعاۃ؛ سیوطی؛ تذکرہ for a biographical "dictionary"؛ اہلِ لغت؛ اشاعت ("Edition")؛
  مصحح ("the corrector").
- Qaṭr al-nadā (round 4, qatr book translator): the book says جر in the chapter of iʿrāb and خفض in the chapter of the
  مخفوضات, and the Urdu follows it (جر / مجرور، خفض / مخفوض)؛ the chapter of the followers says نعت, with «نعت (صفت)» at its
  first mention (lesson 41); the ḥāl and the diptote's cause are وصف (not صفت), وصفیت؛ امثلۂ خمسہ؛ نونِ نسوہ؛ مائے مصدریہ،
  لَمَّا رابطہ؛ كَيْ مصدریہ؛ أَنَّ مخففہ؛ أَنْ مضمرہ، لامِ تعلیل، لامِ جحود، فائے سببیہ، واوِ معیت، نفیِ محض؛ جوابِ طلب، لامِ طلب،
  لائے طلب (دعا)؛ ادواتِ شرط، إِذَا فجائیہ؛ ضمیرِ مستتر / بارز، متصل / منفصل، وجوباً / جوازاً؛ علَمِ شخصی / جنسی، لقب، کنیت؛
  عائد، صلہ، الف لامِ موصولہ؛ الف لامِ عہدی / جنسی، استغراقِ افراد / صفات؛ رابط، ضمیرِ شان، ضمیرِ فصل؛ متعلقِ محذوف
  (مُسْتَقِرٌّ / اسْتَقَرَّ)؛ کانِ تامہ / زائدہ؛ مائے حجازیہ؛ مائے کافّہ؛ استدراک، ترجی، اشفاق؛ لامِ ابتدا؛ افعالِ قلوب، الغا، تعلیق،
  ملغیٰ، معلّق؛ اکلونی البراغیث کی لغت؛ اشتغال، مشغول عنہ، فعلِ مفسِّر، دو رخ والا جملہ؛ تنازع، اعمالِ اول / ثانی؛ فضلہ؛
  مختص و متصرف؛ اشمام؛ نکرۂ مقصودہ / غیر مقصودہ، ترخیم، مرخّم، مستغیث، مستغاث، ندبہ، مندوب، ہائے سکت؛ مفعول فیہ (ظرف)،
  مبہم؛ صاحبِ حال؛ تمییزِ نسبت، محوَّل / غیر محوَّل؛ كَمِ استفہامیہ / خبریہ (the particle in Arabic letters)؛ استثنائے متصل /
  منقطع / مفرغ؛ اضافتِ معنوی / لفظی؛ اعتماد؛ حکایتِ حال (حالِ ماضیہ)؛ الْمِثَالُ for the book's name of the intensive form
  (مبالغہ کا صیغہ)؛ ثبوت؛ مسئلۂ کحل؛ نعتِ سببی، قطع؛ تاکیدِ لفظی / معنوی؛ بدلِ کل، بعض، اشتمال، اضراب، غلط، نسیان؛ معدود؛
  عددِ ترتیبی؛ عدل، عجمہ، علمیت، صیغۂ منتہی الجموع؛ متفاوت؛ وقف، افصح؛ ہمزۂ وصل. Column heads: «Fixed on» مبنی بر.
  Qurʾān references as «(الروم 30:4)»، sūras 38 and 50 as «(سورۂ ص 38:24)»، «(سورۂ ق 50:…)» so they are not read as a page
  «(ص 5)». The everyday «ہر حال میں» is written «ہر صورت میں», since حال is reserved for the ḥāl.
- Iẓhār al-asrār of Birgivī (book translator, 28 November 2026; all 52 lessons): title اظہار الاسرار; the same Birgivī terms
  as the ʿAwāmil above (عواملِ سماعیہ / قیاسیہ، عاملِ معنوی، حروفِ مشبّہ بالفعل، مسئلۂ کحل، the three droppings، عقیل)، and:
  عمل for "the governing"؛ معرِب (muʿrib)؛ واسطہ (the intermediary)؛ متعلَّق؛ ظرفِ مستقر / ظرفِ لغو؛ حرفِ زائد؛ مفعول بہ غیر
  صریح؛ ظرفِ مکانِ مبہم / محدود؛ حذف و ایصال؛ مَا کافّہ؛ ملغیٰ for a cancelled particle، الغا / تعلیق؛ أَنْ مخففہ، افعالِ
  تحقیق، فاصل حرف؛ متصرف / غیر متصرف؛ کلماتِ مجازات for the book's "words of requital" (كَلِمُ الْمُجَازَاةِ; the ʿAwāmil's
  "words of condition" stay کلماتِ شرط)؛ اعتماد، مبالغہ کے اوزان؛ اسمِ منسوب، اسمِ مستعار؛ صلہ، عائد؛ ضمیرِ منتقل؛ اصالتاً /
  تبعاً معمول؛ واجب الاستتار / جائز الاستتار، ضمیرِ بارز / مستتر؛ مؤنثِ حقیقی / لفظی؛ ذوی العقول مذکر کی جمعِ مکسر؛ جملۂ
  خبریہ / انشائیہ؛ رابط (of a ḥāl sentence)؛ حروف کے ذریعے عطف؛ عطفِ بیان؛ اعرابِ محکی، حکایت؛ اسمِ منقوص؛ تنوینِ عوض؛
  مبنی الاصل / مبنی العارض؛ واجب البنا / جائز البنا؛ نونِ نسوہ. Reserved words kept apart: "the quality of iʿrāb" is کیفیت
  (not صفت); gender in agreement is تذکیر و تانیث (not جنس, kept for the genus); a state in general is حالت (حال is the ḥāl);
  the act of a doer is کام where فعل would be read as "verb". Sūrat Ṣād is written (سورۂ ص 38:30), so as not to read as a page.
- Lāmiyyat al-afʿāl (main translator, round 5, 1 December 2026; all 20 lessons): quotations of the verse in «…» in the
  تم imperative of the poem (لو، دو، رکھو), our own prose in آپ; "the conjugation tool" گردان کا آلہ؛ Volck فولک؛ Badr al-Dīn
  بدر الدین (ناظم کے بیٹے)؛ ناظم for the poet؛ مغالبہ (the verb of contest)؛ دو وجہیں / صرف کسرہ (two ways / kasra alone)؛ شہرت
  (usage) and سبب؛ مطاوعت کی تاء؛ حدوث؛ صفتِ مشبہ؛ اصل سے عدول؛ قیاس / سماع؛ ہیئت for the manner (fiʿla), not کیفیت؛ اسمِ مرّہ؛
  تائے تعویض؛ مصدرِ میمی؛ اسمِ زمان و مکان؛ «کثرت کی جگہ» for the land of abundance (مَفْعَلَةٌ)؛ اسمِ آلہ؛ تثلیث؛ "act" کام.
  Patterns and verbs with ہمزۂ وصل vocalised on the alif (اِسْتَفْعَلَ، اِسْتَقَامَ؛ passive اُسْتُخْرِجَ، اُخْتِيرَ).
- Marāḥ al-arwāḥ (main translator, round 5): title مراح الارواح (مراح in running text); al-mustaqbal مستقبل (the book's name
  for the muḍāriʿ; مضارع where the English says muḍāriʿ); bāb باب, both chapter and conjugation class; دَعَائِمُ الْأَبْوَابِ
  ابواب کے ستون؛ مُنْشَعِبَة شاخیں؛ ملحق، الحاق؛ مشاکلت؛ مداریت؛ متداخل لغات؛ بنو طے؛ اشتقاقِ صغیر / کبیر / اکبر؛ ضمیرِ متصل /
  منفصل، مستتر / بارز، واجب استتار؛ ابراز؛ قرینہ؛ معانقہ (lahu)؛ «مناسب مقدار» (al-qadr al-ṣāliḥ)؛ اشباع کا الف؛ لامِ ابتدا؛
  لامِ امر؛ امرِ غائب / حاضر؛ حروفِ زوائد؛ علامتِ مضارع (the prefix, حروفِ أَتَيْنَ)؛ «فرع کے لیے فرع»؛ رفع کا نون؛ نونِ نسوہ.
- Encyclopedia: articles, concepts, library, people (ur encyclopedia translator, 1 December 2026;
  staging/STATUS-i18n-ur-encyclopedia.md): centuries «دوسری صدی ہجری/آٹھویں صدی عیسوی»؛ بصری، کوفی، بغدادی (the two schools:
  دو مکاتب)؛ اخبار (روایات) at first mention, then روایات؛ the entry of a ṭabaqāt book اندراج (not ترجمہ)؛ طبقہ / طبقات؛
  تذکرہ؛ اہلِ لغت؛ ہجری تقویم؛ صحابہ؛ بدو (Bedouin; اعراب is reserved)؛ مولیٰ (client)؛ راوی؛ ندیم (boon companion)؛ اتالیق
  (tutor)؛ صعالیک شعرا (brigand poets)؛ ایامِ عرب؛ سبع معلقات؛ قراءاتِ شاذہ / متواتر قراءات؛ عصرِ احتجاج؛ دیانت اسلامی انسائیکلوپیڈیا
  (TDV)؛ طبع شدہ نسخہ (the print)؛ حضرت علی بن ابی طالب؛ امام ابو حنیفہ؛ امام برکوی؛ نبی ﷺ؛ dynasties: اموی، عباسی، بویہی،
  حمدانی، فاطمی، سلجوقی، ایوبی، مملوک، موحدین، حفصی، مرینی، ایلخانی، تیموری، بہمنی، مغل؛ رومی (Byzantine)؛ قشتالہ؛ زنج۔ Names in Urdu
  script without the article (زبیدی، ابنِ انباری، اخفشِ اکبر / اوسط / اصغر، ابنِ آجرُّوم، کمال پاشا زادہ، ملا جامی)؛ work titles in
  Urdu script (الکتاب، مأۃ عامل، الفیہ، شافیہ)؛ the library's `title` stays the English transliteration. Concept names are the
  Urdu terms (عامل، اعراب کی چار قسمیں، «وفیہ نظر» (اس میں کلام ہے)، نعت (صفت)، اسمِ ظرف (اسمِ زمان و مکان)، اعلال (تعلیل)).
- Interface (redesign, 1 December 2026): the column "Science" and the science tags' titles: فن؛ علمِ نحو، علمِ صرف، علمِ لغت، علمِ
  بلاغت (the tags themselves stay Arabic)؛ "From" (a scholar's origin) وطن، "Place" مقام؛ a ṭabaqāt entry stays ترجمہ in the
  interface, as in the existing ṭabaqāt keys (تراجم، ترجمہ بہ ترجمہ)؛ the appendix "Part {n}" جز؛ the column "Print" طبع؛ "Menu" مینو.
- The cities of the prints (interface `places`, 1 December 2026): قاہرہ، کلکتہ، کیمبرج، قسطنطنیہ، کانپور، لکھنؤ.
- Level 0 (6 December 2026, interface translator): the stage Introduction تمہید ("مرحلہ 0 · تمہید"; in prose "المبادی،
  یعنی تمہید (مرحلہ 0)")؛ "Before the madrasa" مدرسے سے پہلے؛ مقدمہ stays a book's introduction.
- Nuzhat al-alibbāʾ (ṭabaqāt translator, part 1, 6 December 2026; entries 1–33, preface, introduction, cities): an entry
  opens «رہے X، تو …»; scholars in the respectful plural (انھوں نے)، others in the singular; "took from" … سے علم حاصل کیا،
  "read the Qurʾān with" … کے سامنے قرآن پڑھا؛ علیہ السلام، رضی اللہ عنہ، ﷺ (صلی اللہ علیہ وسلم)، رحمہ اللہ as the English
  has them؛ امیر المؤمنین؛ کنیت، لقب، مولیٰ (موالی)، اتالیق؛ عربیت (al-ʿarabiyya)، لغت، نادر الفاظ، روایات (akhbār)، ایامِ عرب؛
  اہلِ اہوا (sectarian views)؛ قدیم شعرا / نئے دور کے شعرا (not محدثین, which is the ḥadīth scholars)؛ کتابِ سیبویہ (الکتاب)؛
  طاعونِ جارف؛ years in words where the English has words («سنہ انہتر میں»)، in digits where it has digits؛ verse as run-on prose,
  in «…» where the English quotes it؛ Arabic words the story turns on in Arabic script, vocalised, after the Urdu
  («ہمارا باپ (أَبَانَا) …»)؛ Qurʾān references (الصافات 37:65). Notes on the print: طبع شدہ نسخہ، حاشیے کا عنوان، فہرست (the
  index)، «جیسا چھپا ہے»، طباعتی غلطی، ہاتھ سے لکھے حاشیائی حواشی، تطویل، «ص 54»، «اندراج 25»، عالم کا صفحہ (the people
  file). حال and خبر kept for the terms: "how are you" کیسے ہو / خیریت، "news" اطلاع، "obscure" الجھا ہوا (not مبہم).
- Nuzhat al-alibbāʾ, entries 100–181 (ṭabaqāt translator, part 3, 6 December 2026): «رہے X، تو …» for "As for X, he …";
  «سے علم حاصل کیا» (took from)، «ان سے روایت کی» (transmitted from him)، «سماع کیا» (heard)؛ ثقہ، مقری (Qurʾān reader or
  teacher)، لغوی، ادیب، اہلِ ادب؛ «… کی خلافت میں»؛ years as the English gives them: in words where it spells them out («سنہ تین
  سو چوّن میں»), else «345ھ»؛ ibn after a kunya is ابنِ where «Ibn X» is the man's known name (ابو بکر ابنِ درید، ابو بکر ابنِ
  شاذان، ابو الکرم ابنِ دباس), else بن (ابو علی بن ابی علی، ابو الحسن بن ابی بکر)؛ in the notes «حاشیے کا عنوان» (margin
  heading)، «جیسا چھپا ہے» (as printed)، «بعینہ» (sic)، «ص 343» (p.)، «وفات:» (died:)، «وفات کا خانہ» (the field `died`)،
  «ترجمہ» for "the English" (our translation)؛ السبع الطوال (the seven long odes)؛ مدرسہ نظامیہ؛ منجم (astrologer)؛ الشَّادِي
  vocalised in prose (شادی reads "wedding")؛ Persian puns in Urdu script (نمیدانی، زنخشری).
- Nuzhat al-alibbāʾ, entries 34–99 (ṭabaqāt translator, part 2, 6 December 2026), with parts 1 and 3: «رہے X، تو وہ …»؛
  «سے علم حاصل کیا» (learned / took from)، «سے روایت کی» (transmitted from)؛ «مصنف کہتے ہیں» (the author says)؛ dates «سن 214ھ میں»
  where the English has digits؛ کتابِ سیبویہ (الکتاب)؛ السبع الطوال؛ تصحیف (misreading)؛ ثقہ، مولیٰ، اتالیق، کاتب (secretary)، ندیم،
  بدو (Bedouin)؛ «وفات کی اطلاع» (news of a death; خبر stays the predicate)؛ the gates of Baghdad «دروازۂ شام / کوفہ / انبار / محول»
  (باب stays a chapter)؛ «…» for quotations and verse, ‹…› inside them؛ Qurʾān references «(النساء 4:176)»؛ in the notes, as part 1:
  طبع شدہ نسخہ، حاشیے کا عنوان، فہرست (the index)، «جیسا چھپا ہے»، طباعتی غلطی، «بعینہ» (sic)، «ص 176»، «اندراج 96»، «ترجمہ» (the
  English)، «وفات: اندراج میں مذکور نہیں» (died: not in the entry)؛ every entry has a `name` in Urdu script, in its scholar page's
  form where one exists («…، جو X کے نام سے معروف ہیں» for "known as").
- Nuzhat al-alibbāʾ, the whole book (harmoniser, 6 December 2026; settles where the bullets of parts 1–3 above differ):
  an entry opens «رہے X، تو …» (a comma before تو, also where the English has a colon); «… سے علم حاصل کیا» (took from,
  learned from)، «… سے روایت کی» (related, transmitted from)، «سماع کیا» (heard)؛ the blessings as the English has them:
  ﷺ، علیہ السلام، رضی اللہ عنہ، رحمہ اللہ، اللہ تعالیٰ، اللہ عز و جل (not عزّ و جلّ)؛ years in words where the English
  spells them out («سنہ ایک سو انچاس میں»)، «سنہ 225ھ میں» for "in the year 225" (سنہ, not سن, and always ھ; a bare «336ھ»
  only where the English has no "the year")، «328ھ/940ء» in the notes; months ذو القعدہ، ذو الحجہ (not ذی)، جمادی
  الآخرہ، ربیع الآخر؛ pages «ص 54»، «ص 333–334»، entries «اندراج 21»؛ in the notes «حاشیے کا عنوان» for every margin
  heading (not حاشیے کی سرخی or حاشیے میں عنوان)، «جیسا چھپا ہے» (as printed)، «جیسا چھپا ہے ویسا نقل کیا گیا»
  (transcribed as printed; also ویسا رکھا / لکھا گیا)، «X پڑھا گیا» (read X)، «بعینہ» (sic)، «طباعتی غلطی» (misprint)،
  فہرست (the index)، «طبع شدہ نسخے کی فہرست» (the print's index)، «ترجمہ» (the English)، «دائرۃ المعارف میں ان کا
  صفحہ» (his page in the encyclopedia; not عالم کا صفحہ)، «وفات:» (died:) with «اندراج میں مذکور نہیں»، «جیسا کہ اندراج دیتا ہے»، «عموماً … بتائی جاتی ہے» (usually given
  as; not عام طور پر)، «مقام:» (place:)؛ no working words in a note (the plan, the lead, the id, a field: «وفات کا خانہ»
  above is no longer used; "the death year here" is «یہاں سنِ وفات»)؛ the Qurʾān in «…» with its reference after it,
  «(آلِ عمران 3:92)»، in the notes «النجم 53:50»، words the English gives only in transliteration in Arabic script, vocalised,
  without ﴿﴾؛ quotations «…», inside them ‹…›، and in the notes a quoted rendering in «…»؛ کتابِ سیبویہ for "the Book of
  Sībawayh" and الکتاب for "the Book" (not «سیبویہ کی الکتاب»)؛ names as the scholar pages write them, without the
  article except in kunyas and compounds (ابو الحسن، عبد الرحمٰن) and in ہارون الرشید (رشید alone)؛ ابنِ where "Ibn X" is
  the man's known name, also inside a full name (ابو بکر محمد بن حسن ابنِ درید ازدی، ابو الحسین ابنِ منادی)، بن in a
  genealogy؛ معنی, as the rest of the Urdu site writes it (not معنیٰ).
- The 91 scholar pages of the Nuzha's grammarians (people translator, 13 December 2026): the two books by their full titles,
  نزہۃ الالباء and بغیۃ الوعاۃ (not نزہہ / بغیہ)؛ "both books" دونوں کتابیں، "neither book" دونوں میں سے کوئی کتاب؛ "X,
  quoted by al-Suyūṭī" «X، جن کا قول سیوطی نقل کرتے ہیں»، "al-Suyūṭī, after Yāqūt" «سیوطی، یاقوت کے حوالے سے»؛ "the year
  of death" سنِ وفات؛ "this site's translation of the Nuzha" اس سائٹ کا نزہۃ الالباء کا ترجمہ؛ daughter's son نواسا،
  great-grandson پڑپوتا؛ chamberlain حاجب؛ caliphs as «خلیفہ قادر باللہ»، «… کی خلافت میں»؛ the law of inheritance
  علمِ فرائض؛ free will (qadar) قدر؛ the anthropomorphists مجسمہ؛ objectionable traditions منکر روایات؛ parasang فرسخ؛
  the Ṭālibids طالبیین؛ a "parsing" of a verse ترکیب؛ the TDV دیانت اسلامی انسائیکلوپیڈیا (without "(TDV)")؛ a title with
  al-aʿrāb (Bedouins) keeps the hamza (الأعراب) so it is not read as اعراب؛ a number whose Urdu word is ambiguous
  (بہتر = 72 / "better") in digits.
- Bughyat al-wuʿāt, entries 131–238 (ṭabaqāt translator, part 2, 13 December 2026), with the Nuzha bullets above: an entry
  opens with its heading as the English has it («محمد بن حسن بن دینار، ابو العباس احول۔»)؛ "X said:" «X نے کہا:»؛ "The History
  of Granada says:" «تاریخِ غرناطہ میں ہے:»؛ "I say:" «میں کہتا ہوں:»؛ "End of quotation." «انتہیٰ۔»؛ "Among his verse:" / "Of his
  poetry:" «ان کے اشعار میں سے:»؛ "He died in 332" «انھوں نے 332ھ میں وفات پائی»؛ "read with" «کے سامنے پڑھا»، "studied with" «سے
  پڑھا»، "heard X" «X سے سماع کیا»، "learned the reading by recitation from" «سے قراءت عرض کے طور پر حاصل کی»، "licensed him" «انھیں
  اجازت دی»، "kept close to" «سے وابستہ رہے»، "held a chair for teaching" «تدریس کی مسند پر رہے»؛ "on the eve of Friday" «جمعہ کی شب»؛
  "or, it is said," «یا کہا جاتا ہے»؛ "(d. 249)" «(وفات 249ھ)»؛ "the 720s" «720ھ کی دہائی»؛ the rational sciences علومِ عقلیہ، legal
  theory اصولِ فقہ، theology علمِ کلام، the law of inheritance فرائض، the Greater Ṭabaqāt الطبقات الکبریٰ، the Feast of Sacrifice عید
  الاضحیٰ، the Master of the Zanj صاحب الزنج، the lands of Rūm / Byzantine territory بلادِ روم، the Franks فرنگی، chief judge قاضی
  القضاۃ، the very learned / the great scholar علامہ؛ "informed us" (akhbaranā) «نے بتایا» (خبر stays the predicate)؛ book titles the
  English gives as names (capitalised) in their Arabic form in Urdu script (کتاب الدواہی، الاشباہ، طبقات النحویین)، a description in
  lowercase translated («نحو پر ایک بڑی کتاب»)؛ "the Book [of Sībawayh]" «کتابِ [سیبویہ]»؛ an "entry" in another ṭabaqāt اندراج؛
  places of al-Andalus and the Maghrib: اشبیلیہ، قرطبہ، غرناطہ، مالقہ، المریہ، بلنسیہ، دانیہ، جیان، یابرہ (Evora)، شاطبی (of Játiva)،
  وادی آش، بیاسہ، طلیطلہ، سرقسطہ، مرسیہ، سبتہ، طنجہ، فاس، تلمسان، تونس، مورور، بلش، صقلیہ، مہدیہ، افریقیہ. In the notes: «طبع شدہ
  نسخے میں X ہے» (the print has X)، «جیسا چھپا ہے ویسا لکھا گیا» (written as printed)، «ویسا ہی لکھا گیا» (written so)، «عربی میں
  جیسا چھپا ہے ویسا رکھا گیا» (kept as printed in the Arabic)، «حرکات غیر یقینی ہیں» (vowels uncertain)، «حرکات ہماری ہیں» (the
  vowels are ours)، «طبع شدہ نسخے کا حاشیہ» / «مصحح کا حاشیہ» (the print's / the corrector's footnote)، «ہندسوں میں چھپا ہے اور ویسا ہی
  رکھا گیا» (printed in figures and kept so)، «جس کی پیروی ترجمہ کرتا ہے» (which the English follows)، «اسکین» (the scan)، «اندراج
  134» (no. 134).
- Bughyat al-wuʿāt, entries 1–130 (ṭabaqāt translator, part 1, 13 December 2026), with part 2's bullet above: "in the year
  414" «سنہ 414ھ میں» (the Nuzha rule), "after 750" «750ھ کے بعد»؛ "took the chair (to teach)" «… کے لیے مسندِ تدریس پر بیٹھے»؛
  "sat to teach" «افادے کے لیے بیٹھے»؛ "repetitor" معید؛ "resident of Mecca / of the Two Sanctuaries" «مکہ کے مقیم / حرمین کے
  مقیم»؛ "the two sciences of principles" دونوں اصول؛ "the secretary's art" فنِ کتابت؛ "the chancery" دیوانِ انشا؛ "the court of
  complaints" دیوانِ مظالم؛ "the majordomo" استادار؛ "the confidential secretary" کاتب السر؛ "eight nights before the end of
  Shawwāl" «شوال … کے ختم ہونے سے آٹھ راتیں پہلے»؛ day and month «دس ذو القعدہ 607ھ کو»، Jumādā I جمادی الاولیٰ، Rabīʿ I ربیع
  الاول؛ "the print's heading" «طبع شدہ نسخے کا عنوان»؛ a word-play the English glosses keeps the Arabic word, vocalised, in the
  bracket («عشق (صَبَابَة)»، «جَبَّانَة»).
- Bughyat al-wuʿāt, entries 239–351 (ṭabaqāt translator, part 3, 13 December 2026), with parts 1 and 2 above: "chief judge
  (qāḍī al-jamāʿa)" of the Maghrib قاضی الجماعہ (قاضی القضاۃ stays the eastern title)؛ "the hadith master X" «حافظ X»؛ "the
  latter" مؤخر الذکر؛ "the sense is يُقرئ, taught" «معنی يُقرئ کا ہے، یعنی … پڑھاتے تھے»؛ "the year is printed in figures, ٥٦٧,
  and kept so" «سنہ ہندسوں میں، ٥٦٧، چھپا ہے اور ویسا ہی رکھا گیا»؛ places: جزیرۂ خضرا (Algeciras)، شریش (Jerez)، ارکش (Arcos)،
  البیرہ (Elvira)، کتندہ (Cutanda)، مکناس (Meknes)، سفاقس، توزر، نفطہ، جبل الطارق؛ a ruler or patron in the singular
  (عبد المؤمن نے …، ابنِ ماسی … بھیجا کرتا تھا)؛ a pun keeps the Arabic word, vocalised, in the bracket (حِمَام، فَخَّار، أَبْرَمْتَنَا).
- Bughyat al-wuʿāt, entries 625–782 (ṭabaqāt translator, part 6, 13 December 2026), with parts 1–3 above: "the author of
  al-Durar / al-Bulgha / the History of Granada said:" «الدرر / البلغہ / تاریخِ غرناطہ کے مصنف نے کہا:»؛ "the sciences of the
  ancients" علومِ قدیمہ، "the sciences of the tongue" علومِ لسان؛ "deputy judge" نائب قاضی، "judge of the army" قاضیِ لشکر، "the
  Hall of Justice" دار العدل، "headship" (of a college or Sufi house) مشیخت، "preached / the preachership" خطابت کی / خطابت، "the
  inspectorate of markets (al-ḥisba)" «بازاروں کی نگرانی (الْحِسْبَة)»؛ "some say" «کچھ کہتے ہیں» / «کہا جاتا ہے»؛ "770-odd" «770ھ
  سے کچھ اوپر»؛ his sister's son بھانجا، maternal grandfather نانا؛ a spelling aid «— نقطے والی خاء پر ضمہ، راء ساکن، پھر فاء کے
  ساتھ —»؛ in the notes "vowels a guess" «حرکات قیاسی ہیں»، "doubtful" مشکوک؛ places: باجہ (Beja)، رندہ (Ronda)، منورقہ (Minorca)،
  ارجبہ (اورخیوا) (Órgiva)، اندوجر (آندوخار) (Andújar)، وادی آش (گوادیکس) (Guadix)، کریمیا (the Crimea)؛ the Campeador کمپیادور.
- Bughyat al-wuʿāt, entries 352–500 (ṭabaqāt translator, part 4, 13 December 2026), with parts 1–3 above: "dictation-taker",
  "the repeater" (al-mustamlī) مستملی؛ "by general licence" «اجازتِ عامہ کے ذریعے»؛ "the proportioned script" خطِ منسوب؛
  coded writing معمّا؛ the cooling screens خَیش؛ the waiting period of a slave girl استبرا؛ melancholy (al-sawdāʾ) سودا،
  obsessive doubts وسوسے؛ "the hospital" شفاخانہ؛ headship of a college مشیخت؛ "the Mālikī / Ḥanafī station" (in the
  Sanctuary) مصلّیٰ؛ "God Most High have mercy on him" «رحمہ اللہ تعالیٰ»، "be pleased with them" «رضی اللہ تعالیٰ عنہم»؛
  "the eve of Saturday" «ہفتے کی شب» (as «جمعہ کی شب»)؛ a word the story turns on in Arabic script, vocalised (مَرْت، جَبَل،
  قُطْرُب، خَطَائِطَ، كَيْفَمَا)؛ places: شذونہ (Medina Sidonia)، وادی الحجارہ (Guadalajara)، اصطبونہ (Estepona)، لاردہ
  (Lleida)، اشبونہ (Lisbon)، بطلیوس (Badajoz)، فرغلیط، اوبنہ، بجایہ، الجزائر، طریف، قیساریہ، طرابلس (of Syria «شام کا طرابلس»).
- Bughyat al-wuʿāt, entries 783–940 (ṭabaqāt translator, part 7, 13 December 2026), with parts 1–3 and 6 above: in the
  notes "kept in the Arabic" «جو عربی میں رکھا گیا ہے»، "(for X)" «(X کی جگہ)»، "no. 920" «اندراج 920»؛ "quire(s)" کراسہ /
  کراسے؛ "repeaters" (mustamlī) مستملی؛ "the declinable and the indeclinable" منصرف اور غیر منصرف؛ "the two Rabīʿs" دونوں ربیع؛
  "the Palace Mosque" جامع القصر، "the Umayyad Mosque" جامع اموی، "the Mosque of Ibn Ṭūlūn" جامع ابنِ طولون؛ "litharge" مردار
  سنگ؛ al-Shāfiʿī and Mālik as the Nuzha writes al-Shāfiʿī: امام شافعی، امام مالک؛ a sharīf in speech «شریف سید»؛ places:
  الخلیل (Hebron)، وشقہ (Huesca)، لوشہ (Loja)، استجہ (Écija)، ابدہ (Úbeda)، بطلیوس (Badajoz)، ریہ (Rayya)، جزیرۂ طریف،
  جزیرۂ شقر، قالی قلا.
- Bughyat al-wuʿāt, entries 1422–1593 (ṭabaqāt translator, part 11, 13 December 2026), with the parts above: "So al-Dhahabī
  mentions / names him, and said:" (كذا ذكره) «ذہبی نے ان کا ذکر اسی طرح کیا ہے، اور کہا:»، "so al-Abīwardī names him in his
  Muʿjam" «ابیوردی نے اپنی معجم میں ان کا نام اسی طرح لیا ہے»؛ "So I found it in the hand of Ibn Maktūm" «میں نے ابنِ مکتوم کی
  تحریر میں اسی طرح دیکھا»؛ "We have given his hadith with its chain in the Greater Ṭabaqāt" «ہم نے ان کی حدیث سند کے ساتھ الطبقات
  الکبریٰ میں بیان کی ہے»؛ "So says X." «یہ X کا قول ہے۔»؛ "his mind became confused" (ikhtalaṭa) «ان کے ذہن میں اختلاط آ گیا»؛
  "the 640s" «640ھ کی دہائی»؛ the Domesticus دمستق؛ in the notes: "Doubtful:" «مشکوک:»، "kept in the Arabic" «عربی میں جیسا چھپا
  ہے ویسا رکھا گیا»، "(so, in the genitive)" «(اسی طرح، مجرور)»، "The print gives the year in figures (٤٥٦)" «طبع شدہ نسخہ سال
  ہندسوں میں دیتا ہے (٤٥٦)»، "The print has no Qurʾān brackets; ﴿﴾ are added here to mark the verse" «طبع شدہ نسخے میں قرآنی قوسین
  نہیں؛ آیت کی نشان دہی کے لیے یہاں ﴿﴾ لگائی گئی ہیں»؛ places: شاطبہ (Játiva)، شقورہ (Segura)، لورقہ (Lorca)، جزیرۂ شقر (Alcira)،
  استجہ (Écija)، ریہ (Rayya)، دنیسر، اسنا، بمبان، سمہود، طبریہ، صیمر، اسفراین، عسکر مکرم.
- Bughyat al-wuʿāt, entries 501–624 (ṭabaqāt translator, part 5, 13 December 2026), with parts 1–3 and 6 above: the opening
  genealogy keeps بن throughout (محمد بن یوسف بن سعادہ)، ابنِ where "Ibn X" is used as the name (ابنِ سعادہ، عمر ابنِ شحنہ)؛
  "studied with" «سے پڑھا»، "kept close to" «سے وابستہ رہے»، "on the eve of Friday" «جمعہ کی شب»؛ "the Inspector of the Army"
  ناظر الجیش؛ "the Chief of Police" صاحب الشرطہ؛ "notary witness" عدالتی گواہ، "trustees and notaries" «امین اور عدول گواہ»؛
  "the proportioned script" خطِ منسوب؛ "disputed questions of law" خلافیات؛ "consumption" سل؛ Tamerlane تیمور لنگ؛ God's
  attributes «اللہ کے اوصاف» (صفت stays the naʿt)؛ "the hostage of the two prisons" «دو قید خانوں کا قیدی»؛ in the grammatical
  verse the terms themselves (منادیٰ مفرد، ضمہ، ظاہر / مضمر، جمعِ سالم / مکسر، معرفہ / نکرہ، غیر منصرف، اسمِ تفضیل، بدل، نعت،
  مصدر، ادغام / فک، تمییز، ماضی / مستقبل)، "the pronoun that refers back to the relative" «موصول کی طرف لوٹنے والی ضمیر»، "kam
  of report" کمِ خبریہ، "the idhā of surprise" اِذا فجائیہ، "the wāw of circumstance" واوِ حالیہ، "the fāʾ of the apodosis" فائے
  جزا؛ places: لوشہ (Loja)، قیجاطہ (Quesada)، میورقہ (Mallorca)، باغہ (Priego)، قرمونہ (Carmona)، شقر، تدمیر، برصہ (Bursa)، روم
  (Rūm, Anatolia)۔
- Bughyat al-wuʿāt, entries 941–1080 (ṭabaqāt translator, part 8, 13 December 2026): an entry opens with the name as the
  print gives it (no «رہے X، تو»)؛ «X نے کہا / کہتے ہیں:» for "X said / says:"؛ "He died in 709" «709ھ میں وفات پائی»؛
  "End of quotation" انتہیٰ؛ the Greater Ṭabaqāt الطبقات الکبریٰ؛ "the grammarians of al-Andalus" اندلس کے نحوی؛
  "class" (ṭabaqa) طبقہ؛ Qurʾān reader/teacher مقری؛ "of upright character" (ʿadāla) صاحبِ عدالت؛ in the notes «طبع
  شدہ نسخے میں «…» ہے، جو عربی متن میں ویسا ہی رکھا گیا؛ «…» پڑھا گیا» (the print has …, kept in the Arabic; read …)،
  «… ہماری قراءت ہے» (… is our reading; the name vocalised there, e.g. دَمْسِین)، «حرکات ہماری ہیں اور مشکوک ہیں»
  (the vocalisation is ours and doubtful)، مشکوک (doubtful)، «… پر حرکات نہیں دیتا» (does not vocalise)؛ a name that
  reads as an Urdu word is vocalised in the text (جُوان، حُبْشی)۔
- Bughyat al-wuʿāt, entries 1081–1243 (ṭabaqāt translator, part 9, 13 December 2026), with the parts above: in the notes
  "the English reads X" «ترجمہ X پڑھتا ہے»؛ "By him:" / "And by him:" (before verse) «ان ہی کا:» / «اور ان ہی کا:»؛ "So X
  names him" «X نے ان کا نام اسی طرح لیا ہے»؛ a running commentary (mamzūj) «متن کے ساتھ ملا کر لکھی گئی شرح»؛ rhetoric and
  style (al-maʿānī wa-l-bayān) معانی و بیان؛ Ibn Iyāz ابنِ اِیاز (with the zer, so it is not read Ayāz) and his teacher Saʿd
  ibn Aḥmad بیّانی؛ large spelled-out numbers in lakh and crore («ایک کروڑ تئیس لاکھ پندرہ ہزار چار سو بارہ»)، but 72 in
  digits (بہتر)؛ places: لبلہ (Niebla)، طبیرہ (Tavira)، بسطہ (Baza)، اقلیش (Uclés)، شنترین (Santarém)، توماثا، حلہ مزیدیہ.
- Bughyat al-wuʿāt, entries 1759–1911 (ṭabaqāt translator, part 13, 13 December 2026), with the parts above: riddles
  (alghāz, al-Sakhāwī's and al-Zamakhsharī's) پہیلیاں (معمّا stays coded writing)؛ the Sufi samāʿ محفلِ سماع (سماع stays
  hearing hadith)؛ "the circular cases" (of inheritance) دوری مسائل؛ "the Seven Readers" قرّائے سبعہ؛ "the Successors" تابعین؛
  "the compilers of the six collections" کتبِ ستہ کے مؤلفین؛ "the title Shāhanshāh" شہنشاہ؛ "lashes ʿadliyya" کوڑے عدلیہ؛ "the
  eye of the age" زمانے کی آنکھ؛ in the notes "here stands the heading «باب …»" «یہاں «باب …» کا عنوان ہے»، "the manuscript"
  (al-aṣl) اصل نسخہ، "a blank in the manuscript" «اصل نسخے میں خالی جگہ»؛ places: لبلہ (Niebla)، قلعۂ رباح (Calatrava)، سوسہ
  (Sousse)، عیذاب، صعید (Upper Egypt)، قفط، قوص، اسیوط، دندرہ، احاظہ، انقوریا.
- Bughyat al-wuʿāt, entries 1594–1758 (ṭabaqāt translator, part 12, 13 December 2026), with the parts above: "The entry has
  only its heading." «اندراج میں صرف اس کا عنوان ہے۔»؛ "pedantic affectation" (al-taqʿīr) «بناوٹی اور ثقیل الفاظ»؛ "assistant
  teacher" معید (as "repetitor")؛ "decipherer" (of ciphers and riddles) رموز کشا؛ "the Syndic of the Poets" شاعروں کا نقیب؛
  "syndic of the descendants of ʿAlī" علویوں کے نقیب؛ "foundling" لقیط؛ "Upper Egypt" صعیدِ مصر، "Lower Egypt" زیریں مصر؛ "the
  Seven" (readings) ساتوں قراءات؛ "the Day of Sacrifice" عید الاضحیٰ کا دن؛ places: سلا (Salé)، قونیہ (Konya)، کلواذا، تکرور،
  راس العین، کاظمہ، ویلیز (بلش) (Vélez)، داریا.
- Bughyat al-wuʿāt, the parts outside the entries (ṭabaqāt translator, part 16, 13 December 2026: preface, closing,
  introduction, appendix, cities): isnāds «X نے ہم سے بیان کیا» (told us)، «X نے ہمیں بتایا» (informed us)، «X سے، وہ Y
  سے» (from X, from Y)، «X تک اسی سند سے» (by the same chain to X)، «(دوسری سند:)»، «(تحویلِ سند)»، «عالی تر سند سے»،
  «سماع کے طریقے سے» (by hearing)، «اجازت کے طریقے سے» (by licence)، «اذن کے ذریعے» (by permission)، «بالمشافہ» (by word
  of mouth)، «جبکہ میں ان کے سامنے پڑھ رہا تھا» (as I read to him)، «ان کے سامنے پڑھے جانے کے ذریعے» (as it was read to
  him)، «املا کرا کر» (dictating)، «مناولہ»؛ the appendix: «حرفِ الف / حرفِ با …» for the letter headings، «کئی آدمی»
  (several men)، «ان کا ذکر آگے آتا ہے» (they come below)، «صاحبِ X» (the author of X)، an item of a list «مد»؛ letters
  «نقطے والی / بے نقطہ» (dotted / undotted)، «مشدد»، «ساکن»، «زبر / زیر / پیش»؛ طبقاتِ کبریٰ (the Greater Ṭabaqāt)،
  المسلسلات؛ مکۂ مشرفہ، مدینۂ شریفہ.
- Bughyat al-wuʿāt, entries 1912–2073 (ṭabaqāt translator, part 14, 13 December 2026), with the parts above: امام شافعی،
  امام مالک، امام ابو حنیفہ in prose only (in verse, as in a lampoon, the bare name: شافعی، مالک، نعمان)؛ Bāb al-Ṭāq stays باب
  الطاق, as the Nuzha writes it for the same man (al-Muʿāfā)؛ "the followers of ray" (the Ḥanafīs) اصحابِ رائے؛ "the great
  plague" (749) بڑا طاعون؛ "So-and-so" فلاں؛ in an isnād "as I read to him" «میں ان کے سامنے پڑھ رہا تھا»، "I hearing it
  from him" «میں ان سے سن رہا تھا»، "recited to us from his own mouth" «اپنی زبان سے سنایا»؛ places: شلب (Silves)، تطیلہ
  (Tudela; nisba تُطیلی)، آمد، عینتاب، صرخد، سیواس، ملطیہ، زبید، تعز، جبلِ صبر.
- Bughyat al-wuʿāt, the whole book (harmoniser, 13 December 2026; settles where the Bughya bullets above differ, and
  the Nuzha bullets hold where it says nothing): an entry opens with its heading as the English has it (no «رہے X، تو»);
  "X said:" «X نے کہا:»، "X says:" «X کہتے ہیں:»؛ "took from" «… سے علم حاصل کیا»، "related / transmitted from" «… سے روایت
  کی»، "read with" «… کے سامنے پڑھا»، "studied with" «… سے پڑھا»، "kept close to" «… سے وابستہ رہے»؛ "Of his verse:" /
  "Among his verse:" «ان کے اشعار میں سے:»، "He has these lines:" «ان کے یہ اشعار ہیں:»؛ "I say:" «میں کہتا ہوں:»؛ "End of
  quotation." «انتہیٰ۔» (not «اقتباس ختم ہوا»)؛ "He died in 370" «انھوں نے 370ھ میں وفات پائی», with the subject, as the
  Nuzha (also «انھوں نے رجب 751ھ میں …»), «سنہ …ھ» only where the English says "the year", «(وفات 745ھ)» for "(d. 745)";
  "on the eve of Friday" «جمعہ کی شب» (not «شبِ جمعہ»; Saturday ہفتے کی شب، ہفتے کے دن, not سنیچر)؛ "or, it is said,"
  «یا کہا جاتا ہے» (no commas, as the Nuzha)؛ "So X names him" «X نے ان کا نام اسی طرح لیا ہے»، "So X mentions / gives
  him" «X نے ان کا ذکر اسی طرح کیا ہے»؛ "took a (teaching) chair" «مسندِ تدریس سنبھالی»، "held a chair" «مسندِ تدریس پر
  رہے»، "sat to teach" «… پڑھانے کے لیے مسندِ تدریس پر بیٹھے» (always مسندِ تدریس, not «تدریس کی مسند»)؛ "with its chain"
  «سند کے ساتھ»، "through him" «ان کے واسطے سے»؛ in an isnād حدثنا "told us" «X نے ہم سے بیان کیا»، أخبرنا "informed us"
  «X نے ہمیں بتایا» (never «خبر دی»: خبر is the predicate)؛ the blessings as the English has them: ﷺ (no brackets)،
  رحمہ اللہ (not «اللہ ان پر رحم کرے»)، رضی اللہ عنہ، رضی اللہ تعالیٰ عنہ where the English adds "exalted is He"، عز و جل؛
  امام before Abū Ḥanīfa, al-Shāfiʿī and Mālik in prose («امام شافعی کا مذہب»، «مذہبِ امام مالک»), never in verse, in
  speech to them or in a nisba (شافعی، مالکی)؛ scholars and poets in the respectful plural, rulers and patrons in the
  singular؛ قاضی الجماعہ where the Arabic has قاضي الجماعة, قاضی القضاۃ elsewhere؛ the Qurʾān in «…» with «(الملک 67:14)»;
  terms: الطبقات الکبریٰ (also in the notes and the appendix; not «طبقاتِ کبریٰ»)، اصولِ فقہ (legal theory; دونوں اصول
  the two principles)، اختلافی مسائل (disputed questions; not خلافیات، مسائلِ خلاف)، «حافظِ حدیث» (a hadith master),
  «حافظ X» before a name، زہد / زاہد (renunciation; not ترکِ دنیا، بے رغبتی)، علومِ عقلیہ / علومِ نقلیہ (not عقلی علوم،
  معقولات)، عید الفطر، عید الاضحیٰ؛ book titles in their Arabic form with the article where the English has it (التسہیل،
  المفصل، الصحاح)، but کافیہ، شافیہ، الفیہ without it, as the titles above; a gloss after a title is left out, except
  where it explains a pun or a nickname (کتاب الجبال (پہاڑوں کی کتاب)، الفصوص («نگینے»)، the polemical titles of
  Ibn Diḥya and al-Kindī، ساجور الکلب (کتے کا پٹا)، the Bughya's own title in the preface), and a nickname keeps its
  gloss (اعلم (کٹے ہونٹ والے)، اخفشِ اکبر (بڑے)، ملک النحاۃ (نحویوں کا بادشاہ))؛ the modern name of an Andalusian place
  in brackets only where the English gives one, in Urdu script (بلش (ویلیز)، ارجبہ (اورخیوا)، قلعۂ رباح (کالاتراوا))؛ one
  form for one place, as the cities (part 16): یابرہ (Évora)، شاطبہ (Játiva; nisba شاطبی)، صقلیہ (Sicily)، مغرب (the
  Maghrib; مراکش is Marrakesh)، جزیرۂ خضرا (Algeciras)، غزنی (Ghazna)، حماہ (Hama)، صنعاء، اسفرائن، اصطبونہ (Estepona)،
  سفاقس، غرسیستان، اصفہان (Isfahan)، ہمذان / ہمذانی (Hamadhān) but ہمدان / ہمدانی (the tribe Hamdān)؛ nisbas as the
  English writes them: اصبہانی (al-Iṣbahānī)، اصفہانی (al-Iṣfahānī)، نیشاپوری (al-Naysābūrī)؛ names as the encyclopedia's
  people pages: داؤد، موسیٰ، عبد الرحمٰن، عبد المؤمن، علی بن مومن (ابنِ عصفور، as his page)، ابنِ آجرُّوم، صاحب بن عباد، ابنِ ولّاد، ابو عبید قاسم بن
  سلّام، ابنِ اِیاز، بیّانی، ابنِ ابی رُکَب (Rukab, also in a full name)، ابنِ شُمُنّی؛ حفيد پوتا or نواسا only where the text
  says which, else as written. In the notes: «طبع شدہ نسخے میں X ہے؛ Y پڑھا گیا» (the print has … ; read …)، «جیسا چھپا ہے
  ویسا لکھا گیا» (written as printed)، «ویسا ہی لکھا گیا» (written so; not «یوں ہی لکھا گیا»)، «، جو عربی میں رکھا گیا ہے»
  (kept in the Arabic)، «حرکات ہماری ہیں» (the vowels are ours)، «حرکات قیاسی ہیں» (a guess)، مشکوک for "doubtful" and غیر
  یقینی for "uncertain", as the English keeps them apart؛ «طبع شدہ نسخے کا حاشیہ» / «مصحح کا حاشیہ» (the print's / the
  corrector's footnote)، «جس کی پیروی ترجمہ کرتا ہے» (which the English follows)، «ترجمہ X پڑھتا ہے» (the English reads X)،
  «جیسا کہ ترجمے میں ہے» (as the English has it)؛ «ص 54»، «اندراج 27» (no. 27)؛ no working words in a note (an id, a field,
  a year "entered").
