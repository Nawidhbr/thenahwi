# Persian glossary (fa)

Use these renderings everywhere: in the translations of the books, the lessons, the terms, the tests and the
interface. The running text keeps the technical terms (column "فارسی: in the text") as the ḥawza teaches ṣarf and naḥw
in Persian in Iran and Afghanistan (Ṣarf-i Mīr, ʿAwāmil, Hidāya, Ṣamadiyya, Sharḥ-i Amthila, the Jāmī, the
Mughnī; the Ḥanafī madāris of Afghanistan and Khorasan read Mīzān, Munshaʿib, Naḥw-i Mīr and the Kāfiya). When the
reader taps such a word, a pop-up gives the plain word (column "pop-up"; a dash: no pop-up). The pop-ups are in
`packages/content/glossary/fa.json`; keep that file in step with this list. The concepts and their order follow the
English source list, `packages/content/i18n/GLOSSARY.md`.

## Style

- Plain, clear standard Persian (as written in Iran and Afghanistan alike: no words of only one country where a
  shared one exists), in the register of the ḥawza's Persian shurūḥ: short sentences, the author's order; no
  paraphrase and no commentary in a translation.
- The technical terms are the Arabic terms as the Persian books write them (فعل ماضی، فعل مضارع، مصدر، اسم فاعل، اعراب،
  مرفوع، منصوب، مجرور، مجزوم، مبتدا، خبر، فاعل، مفعولٌ‌به). Persian letters ی and ک in the Persian text; the zero-width
  non-joiner where Persian writes it (می‌شود، کلمه‌ها، مفعول‌به); the izafe after ه as ٔ (جملهٔ اسمیّه، صیغهٔ مبالغه),
  otherwise unwritten; tashdīd on the terms where it helps reading (مرکّب، معتلّ، مذکّر، مؤنّث، جرّ).
- **Arabic examples** inside a passage stay in Arabic script, fully vocalised, with the meaning after them in
  Persian: «قَامَ زَيْدٌ (زید برخاست)». Arabic quotations, forms and paradigms are copied exactly as in the source,
  with Arabic ي and ك.
- Where the English gives an English word with its transliteration ("the doer (fāʿil)"), the Persian term already is
  that Arabic term, so it is written once (فاعل). No Latin transliterations in brackets in the running text, and no
  Persian-grammar terms that stand for something else (نهاد، گزاره، مسند، مسندالیه، متمّم، حرف اضافه are not used).
- Proper names in Persian script, without the Arabic article, as in the Persian books: سیبویه، ابن مالک، ابن آجرّوم، ابن
  هشام، عبدالقاهر جرجانی، میر سید شریف جرجانی، برکوی، ابن حاجب؛ Zayd and ʿAmr: زید، عمرو. Book titles: آجرّومیّه،
  الفیّه، کافیه، عوامل، هدایة النحو، نحو میر، میزان الصرف، قطر الندی.
- Dates as in the English (“723/1323”); “d.” becomes “درگذشتهٔ” (“(درگذشتهٔ 723ق/1323م)”). Quotation marks « ».
- Headings of the book are translated: «باب کلام»، «باب اعراب»، «فصل».
- **Reserved words.** Some terms are also everyday Persian words; do not use them in their everyday sense:
  - کلمه only for the word of the grammarians (اسم، فعل، حرف); a word in general is واژه;
  - حرف for a particle and for a letter, as the books say; where they must be kept apart: «حرف (حرف معنا)» and «حرف
    (حرف الفبا)»; in everyday sense “speech, talk” never حرف, but سخن;
  - خبر only for the predicate (news: آگاهی); حال only for the ḥāl (a state in general: وضع، چگونگی); صفت only for the
    adjective (naʿt), a quality in general: ویژگی؛ باب only for a chapter and a conjugation class.

## Words

### The two sciences and speech

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | علم صرف | دانش ساختمان کلمه |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | علم نحو | دانش ترکیب جمله و حرکت آخر کلمه |
| The word | الكَلِمَةُ | کلمه | لفظ مفرد معنادار |
| Speech | الكَلَامُ | کلام | سخنی که فایدهٔ تامّ دهد |
| Utterance | اللَّفْظُ | لفظ | — |
| Compound | المُرَكَّبُ | مرکّب | — |
| Conveying a complete meaning | المُفِيدُ | مفید | — |
| By convention | بِالوَضْعِ | به وضع (به قرارداد عرب) | — |
| Conjugation | التَّصْرِيفُ | تصریف؛ گردان (verb: صرف کردن، گرداندن) | ساختن صیغه‌های دیگر از یک کلمه |
| A conjugation table | الأَمْثِلَةُ | امثله؛ صرف صغیر / صرف کبیر | — |
| Heard / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | سماعی / قیاسی | — |

### The kinds of word

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The noun | الاسْمُ | اسم | — |
| The verb | الفِعْلُ | فعل | — |
| The particle | الحَرْفُ | حرف | — |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | حرفی که برای معنایی آمده است | — |
| Sign | العَلَامَةُ | علامت (نشانه) | — |
| Nunation | التَّنْوِينُ | تنوین | — |
| The article al- | الأَلِفُ وَاللَّامُ | الف و لام | — |
| The particles of khafḍ | حُرُوفُ الخَفْضِ | حروف خفض (حروف جرّ) | — |
| The particles of oath | حُرُوفُ القَسَمِ | حروف قسم | — |
| The quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | تاء تأنیث ساکن | — |
| Definite / indefinite | المَعْرِفَةُ / النَّكِرَةُ | معرفه / نکره | شناخته / ناشناخته |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | ضمیر، مضمر | — |
| The proper name | العَلَمُ | عَلَم | — |
| The demonstrative | اسْمُ الإِشَارَةِ | اسم اشاره | — |
| The vague noun | الاسْمُ المُبْهَمُ | اسم مبهم | — |
| The relative noun | الاسْمُ المَوْصُولُ | اسم موصول | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | مذکّر / مؤنّث | — |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى / الجَمْعُ | مفرد (واحد) / مثنّی (تثنیه) / جمع | — |
| The sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | جمع مذکّر سالم | — |
| The sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | جمع مؤنّث سالم | — |
| The broken plural | جَمْعُ التَّكْسِيرِ | جمع مکسّر (جمع تکسیر) | — |
| The five nouns | الأَسْمَاءُ الخَمْسَةُ | اسماء خمسه | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | افعال خمسه | — |
| The diptote | غَيْرُ المُنْصَرِفِ | غیر منصرف | اسمی که تنوین نمی‌پذیرد |

### Root and pattern

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The morphological scale | المِيزَانُ الصَّرْفِيُّ | میزان صرفی (وزن) | سنجیدن کلمه با ف ع ل |
| The bare form | المُجَرَّدُ | مجرّد (ثلاثی مجرّد) | تنها حروف اصلی |
| The augmented form | المَزِيدُ | مزیدٌفیه (ثلاثی مزید) | با حرف زائد |
| Root / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | حروف اصلی / حروف زائد | — |
| The fāʾ, ʿayn, lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | فاءالفعل، عین‌الفعل، لام‌الفعل | حرف اصلی اوّل، دوم، سوم |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | ثلاثی / رباعی | — |
| Conjugation class | البَابُ | باب | — |
| Pattern | الوَزْنُ | وزن | — |
| Form | الصِّيغَةُ | صیغه | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | حرکت / متحرّک / ساکن | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … | فتحه (زبر)، ضمّه (پیش)، کسره (زیر)، سکون، تشدید | — |
| The model verb of a pattern (the weighed word) | المَوْزُونُ | موزون | — |
| Regular (forms of a table) | المُطَّرِدُ | مطّرد | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | حروف حلقی | — |
| Attached form (mulḥaq) / attachment (ilḥāq) | المُلْحَقُ / الإِلْحَاقُ | ملحق / الحاق | — |
| The meanings of the bābs: transitivity, multiplying, sharing, compliance, effort, intensifying the intransitive | التَّعْدِيَةُ، التَّكْثِيرُ، المُشَارَكَةُ، المُطَاوَعَةُ، التَّكَلُّفُ، مُبَالَغَةُ اللَّازِمِ | تعدیه، تکثیر، مشارکت، مطاوعه، تکلّف، مبالغهٔ لازم | — |
| The eight divisions (bare / augmented, triliteral / quadriliteral, sound / not sound) | الأَقْسَامُ الثَّمَانِيَةُ | اقسام هشتگانه | — |

### The verb and its tenses

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The past tense | الفِعْلُ المَاضِي | فعل ماضی | گذشته |
| The present–future tense | الفِعْلُ المُضَارِعُ | فعل مضارع | حال و آینده |
| The imperative | فِعْلُ الأَمْرِ | امر (امر حاضر، امر غائب) | فرمان |
| The prohibition | النَّهْيُ | نهی (نهی حاضر، نهی غائب) | بازداشتن |
| The negation / of the past | النَّفْيُ / الجَحْدُ | نفی / جحد (نفی جحد با لم) | — |
| The question | الاسْتِفْهَامُ | استفهام | پرسش |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | معلوم (معروف) / مجهول | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | لازم / متعدّی | — |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | غائب / مخاطب (حاضر) / متکلّم | — |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ | حروف مضارعه (اَتَین) | — |
| The nūn of emphasis | نُونُ التَّوْكِيدِ | نون تأکید ثقیله / خفیفه | — |
| Negation of the past with lam (absolute denial) | جَحْدٌ مُطْلَقٌ | جحد مطلق | — |
| Negation with lammā (comprehensive denial) | جَحْدٌ مُسْتَغْرِقٌ | جحد مستغرق | — |
| Negation of the present (with mā) | نَفْيُ الحَالِ | نفی حال | — |
| Negation of the future (with lā) / its emphatic form (with lan) | نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | نفی استقبال / تأکید نفی استقبال | — |
| Command / prohibition to the absent (third person) | أَمْرُ الغَائِبِ / نَهْيُ الغَائِبِ | امر غائب / نهی غائب | — |
| Command / prohibition to the one present (second person) | أَمْرُ الحَاضِرِ / نَهْيُ الحَاضِرِ | امر حاضر / نهی حاضر | — |
| The verb of wonder (how … !) | فِعْلُ التَّعَجُّبِ | فعل تعجّب | — |
| The ghābir (an old name of the muḍāriʿ) | الغَابِرُ | غابر | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | فعل تامّ / فعل ناقص | — |

### Sound and weak

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The sound verb | الصَّحِيحُ | صحیح | — |
| The weak verb | المُعْتَلُّ | معتلّ | — |
| Wholly sound | السَّالِمُ | سالم | — |
| Doubled | المُضَاعَفُ | مضاعف | — |
| With hamza | المَهْمُوزُ | مهموز | — |
| Weak first letter | المِثَالُ | مثال | — |
| Weak middle letter | الأَجْوَفُ | اجوف | — |
| Weak last letter | النَّاقِصُ | ناقص | — |
| Doubly weak | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | لفیف مقرون / لفیف مفروق | — |
| The weak letters | حُرُوفُ العِلَّةِ | حروف علّه (و، ی، ا) | — |
| Change of a weak letter | الإِعْلَالُ | اعلال | — |
| Assimilation | الإِدْغَامُ | ادغام | — |
| Replacing a letter | الإِبْدَالُ | ابدال | — |
| The seven divisions (ṣaḥīḥ, mithāl, ajwaf, nāqiṣ, lafīf, muḍāʿaf, mahmūz) | الأَقْسَامُ السَّبْعَةُ | اقسام هفتگانه | — |
| Hamza as first / second / third root letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | مهموز الفاء / العین / اللام | — |
| Doubling (of the last two root letters) | التَّضْعِيفُ | تضعیف | — |
| Two like letters / assimilation necessary, permitted, impossible | المُتَجَانِسَانِ / إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | دو حرف همجنس / ادغام واجب، جایز، ممتنع | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | سکون عارضی / اصلی | — |

### Derived nouns

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The verbal noun | المَصْدَرُ | مصدر | — |
| The active participle | اسْمُ الفَاعِلِ | اسم فاعل | کننده |
| The passive participle | اسْمُ المَفْعُولِ | اسم مفعول | کار بر او واقع شده |
| The derived noun | المُشْتَقُّ | مشتق | — |
| The maṣdar mīmī | المَصْدَرُ المِيمِيُّ | مصدر میمی | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | صفت مشبّهه | — |
| The elative | اسْمُ التَّفْضِيلِ | اسم تفضیل | — |
| The noun of time / of place | اسْمُ الزَّمَانِ / المَكَانِ | اسم زمان / اسم مکان (اسم ظرف) | — |
| The noun of instrument | اسْمُ الآلَةِ | اسم آلت (اسم آله) | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | صیغهٔ مبالغه | — |
| The noun of one act / of the manner | بِنَاءُ المَرَّةِ / بِنَاءُ النَّوْعِ | بنای مرّه / بنای نوع | — |
| The diminutive | اسْمُ التَّصْغِيرِ | اسم تصغیر | — |
| The relative adjective (nisba) | الاسْمُ المَنْسُوبُ | اسم منسوب | — |

### Iʿrāb and bināʾ

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| Inflection of the ending | الإِعْرَابُ | اعراب | دگرگونی آخر کلمه |
| Fixed ending | البِنَاءُ | بنا | ثابت ماندن آخر کلمه |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | انواع اعراب | — |
| Inflected / fixed | المُعْرَبُ / المَبْنِيُّ | معرب / مبنی | — |
| Rafʿ / marfūʿ | الرَّفْعُ / مَرْفُوعٌ | رفع / مرفوع | — |
| Naṣb / manṣūb | النَّصْبُ / مَنْصُوبٌ | نصب / منصوب | — |
| Khafḍ, jarr | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | خفض (جرّ) / مخفوض (مجرور) | — |
| Jazm / majzūm | الجَزْمُ / مَجْزُومٌ | جزم / مجزوم | — |
| The governor / the governed | العَامِلُ / المَعْمُولُ | عامل / معمول | — |
| Verbal / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | عامل لفظی / عامل معنوی | — |
| Dropping | الحَذْفُ | حذف | — |
| Implied | التَّقْدِيرُ، مُقَدَّرٌ | تقدیر، مقدّر (تقدیری) | — |
| In the place of | فِي مَحَلِّ … | در محلّ رفع / نصب … (محلّاً مرفوع) | — |
| The effect of governing | العَمَلُ | عمل | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | اعراب لفظی / تقدیری / محلّی | — |
| Of complete / incomplete iʿrāb | تَامُّ الإِعْرَابِ / نَاقِصُ الإِعْرَابِ | تامّ‌الاعراب / ناقص‌الاعراب | — |
| Governed in itself / by following; the word followed | مَعْمُولٌ بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | معمول به اصالت / به تبعیّت؛ متبوع | — |
| The six nouns (the five nouns with hanū) | الأَسْمَاءُ السِّتَّةُ | اسماء ستّه | — |

### The sentence

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The sentence | الجُمْلَةُ | جمله | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | جملهٔ اسمیّه | — |
| The subject (mubtadaʾ) | المُبْتَدَأُ | مبتدا | — |
| The predicate (khabar) | الخَبَرُ | خبر | — |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | جملهٔ فعلیّه | — |
| The doer (fāʿil) | الفَاعِلُ | فاعل | — |
| The direct object | المَفْعُولُ بِهِ | مفعولٌ‌به | — |
| The deputy of the doer | نَائِبُ الفَاعِلِ | نائب فاعل (مفعولی که فاعلش نام برده نشده) | — |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ | شرط / جزا (جواب شرط) | — |
| Muḍāf / muḍāf ilayhi | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | اضافه: مضاف / مضافٌ‌الیه | — |

### The governors (ʿawāmil)

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | کانَ و اخوات آن (افعال ناقصه) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | اِنَّ و اخوات آن (حروف مشبّهه بالفعل) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | ظَنَنتُ و اخوات آن (افعال قلوب) | — |
| The noun / predicate of kāna, inna | اسْمُ كَانَ … | اسم کان، خبر کان؛ اسم اِنّ، خبر اِنّ | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | لای نفی جنس | — |
| Nawāṣib / jawāzim | النَّوَاصِبُ / الجَوَازِمُ | نواصب / جوازم | — |
| Mā and lā that resemble laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | ما و لای مشبّه به لیس | — |
| The complete vague noun (a number before its tamyīz) | الاسْمُ المُبْهَمُ التَّامُّ | اسم مبهم تامّ | — |
| The meaning of the verb (a word that governs by it) | مَعْنَى الفِعْلِ | معنای فعل | — |

### The objects and other manṣūb nouns

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The absolute object | المَفْعُولُ المُطْلَقُ | مفعول مطلق | — |
| The adverb of time / of place | ظَرْفُ الزَّمَانِ / المَكَانِ | ظرف زمان / ظرف مکان (مفعولٌ‌فیه) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ | مفعولٌ‌له (مفعول من اجله) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | مفعولٌ‌معه | — |
| The state | الحَالُ | حال (ذوالحال) | — |
| The specification | التَّمْيِيزُ | تمییز (ممیَّز) | — |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | استثنا / مستثنی (مستثنی‌منه) | — |
| The vocative | المُنَادَى | منادا (حرف ندا) | — |
| Speech affirmative / negative; complete / incomplete (in the exception) | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | موجَب / منفی؛ تامّ / ناقص | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | استثنای منقطع | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ (ذُو الحَالِ) | ذوالحال | — |
| The kinds of munādā: single proper name, intended / unintended indefinite, muḍāf, like the muḍāf | المُفْرَدُ العَلَمُ، النَّكِرَةُ المَقْصُودَةُ وَغَيْرُ المَقْصُودَةِ، المُضَافُ، المُشَبَّهُ بِالمُضَافِ | مفرد عَلَم، نکرهٔ مقصوده / غیر مقصوده، مضاف، شبیه به مضاف | — |

### The followers (tawābiʿ)

| English | Arabic | فارسی: in the text | pop-up |
|---|---|---|---|
| The followers | التَّوَابِعُ | توابع (تابع) | — |
| The adjective / the described | النَّعْتُ / المَنْعُوتُ | صفت (نعت) / موصوف (منعوت) | — |
| The conjunction / its particles | العَطْفُ / حُرُوفُ العَطْفِ | عطف / حروف عطف؛ معطوف، معطوفٌ‌علیه | — |
| The emphasis | التَّوْكِيدُ | تأکید (مؤکَّد) | — |
| The substitute | البَدَلُ | بدل (مبدلٌ‌منه) | — |
| The explicative apposition | عَطْفُ البَيَانِ | عطف بیان | — |
| The kinds of badal: of the whole, of the part, of inclusion, of mistake | بَدَلُ الكُلِّ، بَدَلُ البَعْضِ، بَدَلُ الاشْتِمَالِ، بَدَلُ الغَلَطِ | بدل کل، بدل بعض، بدل اشتمال، بدل غلط | — |

## Choices between competing terms

- khafḍ and jarr: the translation of a book keeps the word of the book (خفض، مخفوض in the Ājurrūmiyya; جرّ، مجرور in
  the ʿAwāmil and the Hidāya); in explanations «خفض (جرّ)».
- maʿlūm / maʿrūf: Iranian books say معلوم, Afghan Ḥanafī primers often معروف; the translation keeps the word of the
  book, and explanations say معلوم.
- mukhāṭab / ḥāḍir: مخاطب in the text; حاضر where the book says it (امر حاضر).
- The forms of a paradigm are named as in Persian ṣarf: صیغهٔ مفرد مذکّر غائب، مثنّای مذکّر غائب، جمع مذکّر غائب …
  متکلّم وحده، متکلّم مع الغیر.
- The augmented forms by their maṣdar (باب اِفعال، باب تفعیل، باب مفاعله …); the bare bābs by their example
  (نَصَرَ یَنصُرُ، ضَرَبَ یَضرِبُ …).
- مفعولٌ‌به, مفعولٌ‌فیه, مفعولٌ‌له, مفعولٌ‌معه with the tanwīn and the non-joiner, as the ḥawza writes them; in
  plain prose «مفعول‌به» is also accepted as a pop-up form.
- مسند / مسند الیه: not used for mubtadaʾ and khabar in our own explanations (Style), but kept where a book itself
  uses them as its terms (Naḥw-i Mīr: «مسند الیه … مبتدا گویند»), written as the book writes them: «مسند الیه».
- In the lessons of the two Persian books (Mīzān al-ṣarf, Naḥw-i Mīr) a sentence the English quotes from the book is
  given in the book's own Persian words, in « », copied from the passage; the book's terms are then the lesson's terms
  (مستقبل beside مضارع, حاضر for the second person, ماضی قریب / بعید / استمراری / احتمالی / تمنّائی).

## Words met in the books (added by the translator)

| English | Arabic | فارسی: in the text |
|---|---|---|
| The firmly placed noun / not firmly placed | الْمُتَمَكِّنُ / غَيْرُ الْمُتَمَكِّنِ | اسم متمکّن / غیر متمکّن |
| What is fixed in origin | مَبْنِيُّ الْأَصْلِ | مبنیّ اصل |
| The iḍāfa / bināʾ / tanwīn-keeping compound | الْمُرَكَّبُ الْإِضَافِيُّ / الْبِنَائِيُّ / مَنْعُ الصَّرْفِ | مرکّب اضافی / بنائی / منع صرف |
| Vague nouns; allusive nouns | الْمُبْهَمَاتُ؛ الْكِنَايَاتُ | مبهمات؛ کنایات |
| Nouns of verbs; nouns of sounds | أَسْمَاءُ الْأَفْعَالِ؛ أَسْمَاءُ الْأَصْوَاتِ | اسمای افعال؛ اسمای اصوات |
| Plural of few / of many; the furthest plural | جَمْعُ الْقِلَّةِ / الْكَثْرَةِ؛ مُنْتَهَى الْجُمُوعِ | جمع قلّت / کثرت؛ منتهی الجموع |
| Maqṣūr / manqūṣ | الْمَقْصُورُ / الْمَنْقُوصُ | مقصور / منقوص |
| Leaning (of a participle on a word before it) | الِاعْتِمَادُ | اعتماد |
| The complete noun (before its tamyīz) | الِاسْمُ التَّامُّ | اسم تامّ |
| Joining by a particle | عَطْفُ النَّسَقِ | عطف نسق (عطف به حرف) |
| The passive / its marfūʿ (Indian books) | فِعْلُ / مَفْعُولُ مَا لَمْ يُسَمَّ فَاعِلُهُ | فعل / مفعول ما لم یسمّ فاعله |
| Verbs of nearness; of praise and blame | أَفْعَالُ الْمُقَارَبَةِ؛ أَفْعَالُ الْمَدْحِ وَالذَّمِّ | افعال مقاربه؛ افعال مدح و ذمّ |
| The particles that do not govern | الْحُرُوفُ غَيْرُ الْعَامِلَةِ | حروف غیر عامله |
| The kinds of tanwīn | تَنْوِينُ التَّمَكُّنِ، التَّنْكِيرِ، الْعِوَضِ، الْمُقَابَلَةِ، التَّرَنُّمِ | تنوین تمکّن، تنکیر، عوض، مقابله، ترنّم |
| The nūn of iʿrāb | نُونُ الْإِعْرَابِ | نون اعرابی |
| The separating alif | الْأَلِفُ الْفَاصِلَةُ | الف فاصل |
| The hamza of connection | هَمْزَةُ الْوَصْلِ | همزهٔ وصل |
| The engine (the site's conjugation tool) | — | ابزار صرف فعل |
| Contest (the verb of outdoing, yafʿulu) | الْمُغَالَبَةُ | مغالبه |
| The two ways (a muḍāriʿ with either vowel) | الْوَجْهَانِ | دو وجه |
| The noun of once / the manner (fiʿla) | اسْمُ الْمَرَّةِ / الْهَيْئَةُ | اسم مرّه / هیئت |
| Waṣf, waṣfiyya (cause of the diptote) | الْوَصْفُ / الْوَصْفِيَّةُ | وصف / وصفیّت (not صفت) |
| What a particle of jarr is attached to | الْمُتَعَلَّقُ | متعلَّق |
| The settled / the idle adverb | الظَّرْفُ الْمُسْتَقَرُّ / اللَّغْوُ | ظرفِ مستقرّ / ظرفِ لغو |
| Dropping and joining | الْحَذْفُ وَالْإِيصَالُ | حذف و ایصال |
| Vague / limited adverb of place | ظَرْفُ مَكَانٍ مُبْهَمٌ / مَحْدُودٌ | ظرفِ مکانِ مبهم / محدود |
| Cancelling / suspending (verbs of the heart); cancelled | الْإِلْغَاءُ / التَّعْلِيقُ؛ مُلْغًى | الغا / تعلیق؛ ملغی |
| The lightened particles (in, an, kaʾan, lākin) | الْمُخَفَّفَةُ | مخفّفه (تخفیف یافتن) |
| The pronoun of the matter | ضَمِيرُ الشَّأْنِ | ضمیرِ شأن |
| Fully conjugated / not conjugated (verb) | الْمُتَصَرِّفُ / غَيْرُ الْمُتَصَرِّفِ | متصرّف / غیرِ متصرّف |
| The words of requital (two-verb jawāzim) | كَلِمُ الْمُجَازَاةِ | کلمِ مجازات |
| The fāʾ of the response | فَاءُ الْجَزَاءِ | فای جزا |
| The verbs of beginning | أَفْعَالُ الشُّرُوعِ | افعالِ شروع |
| The question of the kohl | مَسْأَلَةُ الْكُحْلِ | مسئلهٔ کحل |
| The counted noun | الْمَعْدُودُ | معدود |
| Parsing | الْإِعْرَابُ (التَّرْكِيبُ) | ترکیب (ترکیب کردن) |
| Pronoun / visible noun; hidden / showing; necessarily / possibly hidden | الْمُضْمَرُ / الْمُظْهَرُ؛ الْمُسْتَتِرُ / الْبَارِزُ؛ وَاجِبُ / جَائِزُ الِاسْتِتَارِ | مضمر / مظهر؛ مستتر / بارز؛ واجب‌الاستتار / جایزالاستتار |
| A preposition with its majrūr | الْجَارُّ وَالْمَجْرُورُ | جارّ و مجرور |
| The referent in a khabar sentence; the link of a ḥāl sentence | الْعَائِدُ؛ الرَّابِطُ | عائد؛ رابط |
| The pronoun of separation | ضَمِيرُ الْفَصْلِ | ضمیرِ فصل |
| What is said after a verb of saying; understood as a single word | مَقُولُ الْقَوْلِ؛ فِي تَأْوِيلِ الْمُفْرَدِ | مقولِ قول؛ در تأویلِ مفرد |
| The wāw of company | وَاوُ الْمَعِيَّةِ | واوِ معیّت |
| A sentence that states something | الْجُمْلَةُ الْخَبَرِيَّةُ | جملهٔ خبریّه |
| Affirmative speech (in the exception) | الْكَلَامُ الْمُوجَبُ | کلامِ موجَب |
| More eloquent (usage) | الْأَفْصَحُ | بر وجهِ افصح (never «بنا بر») |
| The future (Marāḥ's name for the muḍāriʿ) | الْمُسْتَقْبَلُ | مستقبل (the book's word; مضارع where the English says muḍāriʿ) |
| The pillars of the bābs (ḍaraba, qatala, ʿalima) | دَعَائِمُ الْأَبْوَابِ | دعائم ابواب (one: دعامه) |
| The branches of the triliteral / quadriliteral | مُنْشَعِبَةُ الثُّلَاثِيِّ / الرُّبَاعِيِّ | منشعبهٔ ثلاثی / رباعی (شاخه‌ها) |
| Conformity (a form changed to match its fellows) | الْمُشَاكَلَةُ | مشاکله |
| The comprehensive principle of iʿlāl (fifteen cases) | الْأَصْلُ الشَّامِلُ | اصل شامل |
| A strong barrier / not a strong barrier | حَاجِزٌ حَصِينٌ / غَيْرُ حَصِينٍ | حاجز حصین / غیر حصین |
| Moving the vowel back | نَقْلُ الْحَرَكَةِ | نقل حرکت |
| Ishmām (a touch of ḍamma, qīla) | الْإِشْمَامُ | اشمام |
| Transposition of root letters | الْقَلْبُ الْمَكَانِيُّ | قلب مکانی (مقلوب) |
| The letters of substitution; necessary / optional and regular; allowed, not regular | حُرُوفُ الْإِبْدَالِ؛ وُجُوبًا / جَوَازًا مُطَّرِدًا؛ جَائِزٌ غَيْرُ مُطَّرِدٍ | حروف ابدال؛ واجب و مطّرد / جایز و مطّرد؛ جایز غیر مطّرد |
| Whispered / voiced; raised / covered / lowered letters | الْمَهْمُوسَةُ / الْمَجْهُورَةُ؛ الْمُسْتَعْلِيَةُ / الْمُطْبَقَةُ / الْمُنْخَفِضَةُ | مهموسه / مجهوره؛ مستعلیه / مطبقه / منخفضه |
| The seat of the hamza (in writing) | صُورَةُ الْهَمْزَةِ | کرسی همزه |
| The hāʾ of the pause; the tāʾ marbūṭa | هَاءُ الْوَقْفِ؛ التَّاءُ الْمَرْبُوطَةُ | هاء وقف؛ تاء مدوّره |
| The implied difference (forms alike in sound) | الْفَرْقُ التَّقْدِيرِيُّ | فرق تقدیری |
| A change within a change; two changes in one word | الْإِعْلَالُ فِي الْإِعْلَالِ؛ اجْتِمَاعُ الْإِعْلَالَيْنِ | اعلال در اعلال؛ اجتماع دو اعلال |
| A state in general (of a weak letter: vowelled, quiescent) | — | وضع، صورت (never حالت/حال) |
| Reported iʿrāb / reporting (a word kept as heard) | الْإِعْرَابُ الْمَحْكِيُّ؛ الْحِكَايَةُ | اعراب محکی؛ حکایت |
| Built in origin / built by what comes upon it | مَبْنِيُّ الْأَصْلِ / مَبْنِيُّ الْعَارِضِ | مبنی اصل / مبنی عارض |
| Calling for help / lament (in calling) | الِاسْتِغَاثَةُ / النُّدْبَةُ | استغاثه / ندبه |
| The lām that tells apart (after the lightened inna) | اللَّامُ الْفَارِقَةُ | لام فارقه |
| The numbers of distribution (mathnā, thulāth) | أَلْفَاظُ الْعَدَدِ الْمَعْدُولَةُ | اعداد توزیع |
| Words of limit (qablu, baʿdu cut off from the iḍāfa) | الْغَايَاتُ | غایات (کلمه‌های غایت) |
| The specifier of a number | مُمَيِّزُ الْعَدَدِ | ممیِّز (عدد) |
| Those endowed with reason (of the sound masculine plural) | أُولُو الْعِلْمِ / الْعُقَلَاءُ | صاحبان خرد |
| The judgements of the ṣifa mushabbaha: best / good / ugly | أَحْسَنُ / حَسَنٌ / قَبِيحٌ | احسن / حسن / قبیح |
| Happening / lasting (participle vs. ṣifa mushabbaha) | الْحُدُوثُ / الثُّبُوتُ | حدوث / ثبوت |

## Encyclopedia: articles, concepts, library, scholars (added by the encyclopedia translator)

- Names in Persian script without al-: سیبویه، ابوالاسود دؤلی، خلیل، کسائی، فرّاء، مبرّد، ثعلب، زجّاج، زجّاجی، ابوعلی فارسی،
  ابن جنّی، ابن انباری، زبیدی، سیرافی، سیوطی، رضی‌الدین استرآبادی، جامی، عصام‌الدین؛ Birgivī = برگوی (as the lessons);
  Molla Câmî = «ملّا جامی»; Dunqūz = دنقوز; Kemalpaşazâde = کمال‌پاشازاده.
- Book titles in Persian script, ة in a construct or before an article (العوامل المائة، لامیّة الافعال)، ه at the end of
  a single nisba (الکافیه، الشافیه، الآجرّومیّه، الفوائد الضیائیّه); al-Kitāb = الکتاب.
- Centuries «سدهٔ چهارمِ هجری/دهمِ میلادی»; years «247ق/861م»; ca. = حدود.
- The Basrans / the Kufans = بصریان / کوفیان; the Baghdadis = بغدادیان; ṭabaqa(t) = طبقه/طبقات; entry = مدخل;
  reports (akhbār) = اخبار; handbook = متن درسی; students = طلّاب، طالب‌علم; the governor (political) = والی.
- Concepts: ʿilla (cause) = علّت; samāʿ / qiyās / ijmāʿ = سماع / قیاس / اجماع; shādhdh = شاذّ; ḍarūra = ضرورتِ شعری;
  taqdīr / maḥall = تقدیر / محلّ; khilāf = خلاف; matn, sharḥ, ḥāshiya, taqrīr, taʿlīq = متن، شرح، حاشیه، تقریر، تعلیق.
- Reserved words kept: a word in general = واژه; a state in general = چگونگی; a quality = ویژگی.
- Arabic the English gives only in transliteration is written in vocalised Arabic script; Latin never stays in Persian
  text ("The Nahwi" excepted).

## Interface of the redesign (added by the interface translator, 1 December 2026)

- Ṭabaqāt pages: a section of the Bughya = باب (باب {n} از {m}، بابِ پیشین / بعد); a part of its appendix = بخش;
  no. / nos. = شمارهٔ / شماره‌های; pages of the print = صفحه‌های چاپ; place = محل; from (a scholar's origin) = خاستگاه.
- The sciences' names beside their Arabic tags: نحو (ترکیب جمله)، صرف (ساختمان کلمه)، لغت (واژه‌شناسی)، بلاغت (معانی و
  بیان); the column = علم.
- “Taught on The Nahwi” = تدریس در The Nahwi; the timeline's years: {y}ق, the number nine written نُه.
- The cities of the prints (interface `places`, 1 December 2026): قاهره، کلکته، کمبریج، قسطنطنیه، کانپور، لکهنو.
- Level 0 (6 December 2026, interface translator): the stage Introduction مقدمه ("سطح 0 · مقدمه", before the stage
  مقدّماتی of level 1; not درآمد, which reads as income); "Before the madrasa" «پیش از مسیرهای مدرسه», not «پیش از
  مدرسه», which reads as before school.

## The ṭabaqāt: Nuzhat al-alibbāʾ (added by the translator of entries 34–99, 6 December 2026)

- Formulas of the entries: “As for X:” = «و امّا X:»; learned from / took from (أخذ عن) = «از … فرا گرفت»; transmitted
  from = «از … روایت کرد»; trustworthy = ثقه; client (mawlā) = مولا; “The author says” = «مؤلّف می‌گوید»; the Prophet's
  blessing = «صلّی الله علیه و سلّم»; Most High / mighty and glorious = «خدای تعالی» / «خدای عزّ و جلّ»; died in the year
  N = «در سال N درگذشت»; N nights before the end of a month = «N شب مانده از …».
- Grammarians named “the grammarian” = «…ِ نحوی» (سلمة بن عاصمِ نحوی); a misreading (taṣḥīf) = تصحیف; letters (adab) =
  ادب; the lexicon / language (lugha) = لغت; the ʿarabiyya = عربیّت; Sībawayh's Kitāb = «الکتابِ سیبویه».
- Words the English gives only in transliteration are written in vocalised Arabic script in « » (کنیز «رَجُلًا» را
  منصوب خواند); a Qurʾān verse is translated as the English renders it, with the reference «[قرآن 30:36]».
- Book titles the English translates are given by their Arabic titles in Persian script (کتاب معانی القرآن، اصلاح
  المنطق), with a short Persian gloss in brackets where the English explains the title.
- Notes on the reading: p. / pp. = ص / صص; as printed = «چنان‌که در چاپ آمده است»; written / read = «نوشته شد» /
  «خوانده شد»; vocalised = «حرکت‌گذاری شد»; margin heading = عنوان حاشیه; a reader's note in the margin = «یادداشت
  خواننده‌ای در حاشیه»; misprint = غلط چاپی; hemistich = مصراع; PDF = پی‌دی‌اف; “the English follows …” = «ترجمه از …
  پیروی می‌کند»; died: not in the entry = «درگذشت: در مدخل نیامده است»; c. = حدود.

## The ṭabaqāt: Nuzhat al-alibbāʾ (added by the translator of entries 1–33, preface, introduction and places, 6 December 2026)

- Blessings, as the Prophet's above: «علیه السلام»، «رضی الله عنه»؛ “God have mercy on him” = «خدای تعالی رحمتش کند».
  Commander of the Faithful = امیرالمؤمنین; the governor = والی, and «امیر» where he is addressed («ای امیر»).
- Isnāds: “X told us/me” (ḥaddathanā) = «X برای ما/برایم روایت کرد»; “X reported” (ḥakā) = «X گزارش کرده است»; “it is
  related” = «روایت شده است». Qurʾān reading / reader = قرائت / قاری; copyists (warrāqūn) = ورّاقان; the moderns
  (muḥdathūn) = محدَثان; the battle-days of the Arabs = ایّام عرب; reports, history (akhbār) = اخبار.
- Reserved words in narrative: no «در حالی که» or «احوال» (حال), no «خبر داد» (خبر): «و»، «با آنکه»، «آگاهی داد»،
  «از روزگارش پرسید»; a word in general = واژه (also “a mistake in a word”).
- Years as the English gives them: in words where it writes them in words («در سال صد و شصت و نه»), in digits where it
  gives digits. The title: Nuzhat al-alibbāʾ fī ṭabaqāt al-udabāʾ = «تفرّج خردمندان در طبقات ادیبان».
- Notes: handwritten marginal glosses = «حاشیه‌نویسی‌های دست‌نوشته»; the people file = «صفحهٔ او در دانشنامه»; the
  index = فهرست; cf. = «مقایسه کنید با»; our introduction's “our English under each paragraph” = «ترجمهٔ ما زیر هر بند».

## The ṭabaqāt: Nuzhat al-alibbāʾ, the conventions of the whole book (harmonised across the three parts, 6 December 2026)

- **One hand for the whole book** (these settle where the bullets above differ): an entry opens «و امّا X:»; took /
  learned from (أخذ عن) = «از … فرا گرفت», also in a chain of teachers; X related from Y = «X از Y روایت کرد»; “it is
  related / told / reported” = «روایت / حکایت / گزارش شده است»; “The author says” = «مؤلّف می‌گوید». Blessings: «صلّی
  الله علیه و سلّم»; «علیه السلام» (علیهم / علیها السلام; “blessing and peace be upon him” = «علیه الصلاة و السلام»),
  never «درود بر او باد»; «رضی الله عنه»; «خدایش رحمت کند» (with “exalted is He”: «خدای تعالی رحمتش کند»); «رحمت خدا بر
  او باد»; «خدای تعالی»، «خدای عزّ و جلّ»; the Messenger of God = رسول خدا. The Qurʾān reference always «[قرآن 30:36]»;
  a Qurʾān reading = قرائت (the science: قراءات), a reading of a verse or of the print = خوانش. Notes: «ص 332», «صص
  333–334»; «328ق/940م»; d. = درگذشتهٔ; c. = حدود; “died:” = «درگذشت:» and the death date / year = تاریخ / سال درگذشت
  (not وفات); “usually given as” = «معمولاً … گفته می‌شود»; “as printed” = «چنان‌که در چاپ آمده است»; “transcribed (and
  translated) as printed” = «چنان‌که در چاپ آمده است نوشته (و ترجمه) شد» (after “is printed X”: «… و همین‌گونه نوشته
  شد»); “margin heading”, “marginal heading”, “heading in the margin” = «عنوان حاشیه»; the index = فهرست (فهرست چاپ);
  cf. = «مقایسه کنید با»; see = «نک.»; sic = کذا; “the English” = ترجمه; no working remarks (files, ids, fields, the
  plan). Book titles: the Arabic title in Persian script, a short Persian gloss in brackets where the English explains
  it; Sībawayh's Kitāb = «الکتابِ سیبویه». Names as the people pages write them: an “Ibn X” that is the man's famous
  name keeps ابن after his nasab (یعقوب ابن سکّیت، عبدالله بن مسلم ابن قتیبه دینوری، محمّد بن حسن ابن درید، عبدالله بن
  جعفر ابن درستویه، محمّد بن احمد ابن کیسان); «ابی» and «بنی» before a name with a space (ابی طالب، بنی هاشم);
  اصفهانی, not اصبهانی; مقرئ; Burdhuwayh = برذویه wherever the same man is meant; آن‌ها / این‌ها with the non-joiner; the
  izafe kasra only as a reading aid, where a translator put it.

## Scholars from the Nuzha (91 new people pages, added by their translator, 13 December 2026)

- The two sources by short name: the Nuzha = نزهه, the Bughya = بغیه (full titles: نزهة الألبّاء، بغیة الوعاة); both
  books = «هر دو کتاب»; neither book = «هیچ‌یک از دو کتاب»; the print = چاپ («چاپِ نزهه»); quoted in / by = «به نقلِ
  بغیه / سیوطی»; after Yāqūt = «به پیرویِ یاقوت»; this site's translation of the Nuzha = «ترجمهٔ این سایت از نزهه».
- Roles: Qurʾān teacher (muqriʾ) = مقرئ; tutor = معلّم; boon companion = ندیم; chamberlain = حاجب (gloss «پرده‌دار»);
  secretary (kātib) = کاتب, secretaries as a class = دبیران; the blind (ḍarīr) = ضریر / نابینا; teller of reports =
  اخباری; weak (in ḥadīth criticism) = ضعیف; daughter's son = دخترزاده; sister's son = خواهرزاده; great-grandson = نتیجه.
- A vowel the English uses to tell two forms apart is described, not written as a single ḥaraka in Persian («با فتحهٔ
  با»، «با کسرهٔ قاف»), since the checks read a lone ḥaraka as Arabic; Arabic the English gives only in transliteration
  is vocalised Arabic in « » («تَفْعَلِينَ»، «سَدَاد»).
- Places: Burūjird = بروجرد; Gaza = غزّه; Ghazna = غزنه; Ghundijān = غندجان; India = هند; Khawāf = خواف; Sicily = صقلیّه;
  Thamānīn (near Mosul) = «ثمانین (نزدیکِ موصل)»; al-Nahrawān = نهروان; “after” in a death date = «پس از» (پس از
  428/1036–37). TDV = «دانشنامهٔ اسلامیِ دیانتِ ترکیه».

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 1–130, 13 December 2026)

- An entry opens with the name as the English gives it (no «و امّا»): «محمّد بن آدم بن کمال، ابوالمظفّر هرویِ نحوی.»;
  `name` renders the English name field (پسوند ة before بن: سمرة بن جندب، طلحة بن نوح). Formulas: X said (in his book) =
  «X (در …) گفت:»; took the chair / sat to teach = «بر مسند / کرسی تدریس نشست», «به تدریس / افاده نشست»; heard (from) X
  = «از X شنید»; gave him a licence = «به او اجازه داد»; were trained by him = «در دامن او پرورده شدند»; kept close to =
  «ملازم … شد»; short chains of transmission = «سندهای کوتاه»; the two sciences of principles = «دو علم اصول»; chief judge
  = قاضی‌القضات; judgeship = قضا; secretary (kātib) = کاتب, the secretary's art = کتابت, chancery = دیوان انشا; repetitor =
  معید; scholars who act on their knowledge = «عالمانی که به دانش خود عمل می‌کنند»; “I say:” = «می‌گویم:».
- Verse openers: “Of his poetry:” = «از شعر اوست:»; “His are these (lines):” = «این بیت‌ها از اوست:»; “And his are
  these:” = «و این‌ها نیز از اوست:». Dates: «روز دوشنبه، دهم ذوالقعدهٔ 607»، «شب جمعه، یکم جمادی‌الاولی 697»; months
  محرّم، صفر، ربیع‌الاوّل، ربیع‌الآخر، جمادی‌الاولی، جمادی‌الآخره، رجب، شعبان، رمضان، شوّال، ذوالقعده، ذوالحجّه.
- Notes: “The print has X” = «چاپ «X» دارد»; “read X” = «X خوانده شد»; the scan = اسکن; “vowels of X are ours” =
  «حرکات X از ماست»; heading of the print = «عنوان چاپ».

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 131–238, 13 December 2026)

- An entry opens with the print's heading as the English gives it (name, kunya, epithets), without «و امّا»; “the
  grammarian” after a name = «، نحوی،»; “X said:” = «X گفت:»; “I say:” (al-Suyūṭī's qultu) = «می‌گویم:»; “X mentions
  him (in Y)” = «X (در Y) از او یاد می‌کند»; “includes him in Y” = «او را در Y آورده است»; “The History of Granada
  says:” = «تاریخ غرناطه می‌گوید:»; “Among his verse / Of his poetry:” = «از شعر اوست:»; “He has:” = «او راست:»;
  “Among his works / books” = «از آثار / کتاب‌های اوست:»; composed (ṣannafa) = «تصنیف کرد»; read with (qaraʾa ʿalā) =
  «نزد … خواند»; heard (samiʿa) = «از … شنید»; licensed = «اجازه داد», by licence = «به اجازه»; learned the reading by
  recitation = «قرائت را به عرض … فرا گرفت»; the great scholar = علّامه; chief judge = قاضی‌القضات; “End of quotation”
  = «پایان نقل».
- Notes: “The print has X” = «در چاپ X آمده است» (or «چاپ X دارد»); “written so” = «همین‌گونه نوشته شد»; “printed in
  figures and kept so” = «به رقم … چاپ شده و همین‌گونه نگه داشته شده است»; the scan = اسکن; “vowels uncertain” =
  «حرکت‌ها نامطمئن است»; “the vowels are ours” = «حرکت‌ها از ماست».
- Months: ربیع‌الاوّل، ربیع‌الآخر، جمادی‌الاولی، جمادی‌الآخره، ذوالحجّه، شوّال، محرّم؛ dates in digits where the English
  has digits («در 3 شعبان 725 درگذشت»); the eve of Friday = «شبِ جمعه».
- Places of al-Andalus and the Maghrib by their Arabic names: اشبیلیه، قرطبه، غرناطه، مالقه، المریّه، بلنسیه، دانیه،
  شاطبه، جیّان، بیّاسه، وادی‌آش، طلیطله، سبته، فاس، تلمسان، طنجه، قسنطینه، صقلّیه؛ a modern name the English adds follows
  in Persian script in brackets («برشانه (پورچنا)»، «قلعهٔ رباح (کالاتراوا)»).

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 783–940, 13 December 2026)

- Formulas of the Bughya: “X said:” = «X گفت:»; “I say:” (al-Suyūṭī) = «می‌گویم:»; “Y, and Z after him, said” = «Y، و Z
  به پیرویِ او، گفت»; “so-and-so names him” = «او را چنین نام می‌برد»; the author of al-Durar / of the History of
  Granada = صاحب الدرر / صاحب تاریخ غرناطه; the Greater Ṭabaqāt = الطبقات الکبری; “excelled / became skilled in” =
  «سرآمد شد» / «چیره شد»; the two principles = اصلین; notary witness (shāhid) = شاهد عادل; repeater (mustamlī) =
  مستملی; deputy judge = نایب قاضی; by recitation (ʿarḍan) = به عرض.
- Months as the Nuzha writes them: محرّم، ربیع‌الاوّل، ربیع‌الآخر، جمادی‌الاولی، جمادی‌الآخره، ذوالقعده، ذوالحجّه
  (ذوالقعدهٔ 537). “340-odd” = «340 و اند»; “the decade of 330” = «دههٔ 330».
- Notes: “kept in the Arabic” = «که در متن عربی نگاه داشته شد»; “the metre needs X” = «وزن X را می‌خواهد»; “its
  vocalisation is a guess” = «حرکت‌گذاری آن حدسی است»; “the print gives the year in figures” = «چاپ سال … را با رقم
  می‌آورد».

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 1912–2073, 13 December 2026)

- Formulas: “He is mentioned in Jamʿ al-jawāmiʿ” = «در جمع الجوامع از او یاد شده است»; “We have given a hadith with his
  isnād in al-Ṭabaqāt al-kubrā” = «حدیثی از او را با اسنادش در الطبقات الکبری آورده‌ایم»; “the author of al-Bulgha /
  al-Mughrib said” = «صاحب البلغه / صاحب المغرب گفت:»; the print's footnote = «پانوشت چاپ»; muʾaddib = مؤدّب (where the
  English names it), a teacher in general = معلّم; “X told us, as I read to him” (akhbaranā) = «X برای ما روایت کرد، و
  من بر او می‌خواندم»; “recited to us, of his own composition” = «از سرودهٔ خود برای ما خواند».
- Places, by their Arabic names: Elvira = البیره (nisba البیری); Jerez = شریش; Écija = استجه; Silves = شلب; Badajoz =
  بطلیوس; Zaragoza = سرقسطه; Tudela = تطیله; Bijāya = بجایه; Qaṣr ʿAbd al-Karīm = قصر عبدالکریم; Āmid = «آمِد» (with
  شهر before it, so it is not read as a verb).

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 1244–1421, 13 December 2026)

- Isnāds that tell the two verbs apart: “X told us” (akhbaranā, أنا) = «X به ما آگاهی داد»; “X related to us”
  (ḥaddathanā, ثنا) = «X برای ما روایت کرد»; “X wrote to me” = «X به من نوشت»; “Y gave it (akhrajahu)” = «Y آن را
  آورده است»; “with this chain” = «با همین سند»; “on the conditions of the two shaykhs” = «بر شرط شیخین»; the six
  collections = کتب ستّه; the hadith authority of the world (musnid al-dunyā) = مُسندِ دنیا.
- Verdicts on transmitters: “there is no harm in him” = «باکی بر او نیست»; “truthful” (ṣadūq) = «صدوق است»; “declared
  him trustworthy” = «او را ثقه شمرد»; “held him weak” = «او را ضعیف دانست». The Followers = تابعین; the Sweeping Plague
  = طاعون جارف; “N days of the month remaining” = «N روز مانده از …» (nights: «N شب مانده از …»).
- Spelling glosses: dotted / undotted / single-dotted = «نقطه‌دار / بی‌نقطه / یک‌نقطه» («خای نقطه‌دار»، «طای
  بی‌نقطه»، «بای یک‌نقطه»); “without doubling” = «بی‌تشدید»; “doubled” = «مشدّد»; “ending in r” = «و راء در پایان».

## The ṭabaqāt: Bughyat al-wuʿāt (added by the translator of entries 1759–1911, 13 December 2026)

- Formulas: “So X mentions him, and he said:” = «X این‌گونه از او یاد می‌کند، و گفت:»; “X said in Y:” = «X در Y گفت:»;
  “mentioned above / earlier” = «که پیش‌تر یاد شد»; “it is also said N” = «(و گفته‌اند N)»; “it is thought” = «گویا»;
  the shares of inheritance = فرائض, an expert in them = فرضی, the circular cases = دوریّات; legal disagreement = خلاف;
  the criticism of transmitters = «جرح و تعدیل»; the sciences of the ancients = «علوم اوایل»; the proportioned script =
  «خطّ منسوب»; the frontier city [Alexandria] = «ثغر [اسکندریه]»; a riddle (lughz) = لغز («از لغزهای اوست:»).
- Notes: “Doubtful:” = «مشکوک:»; the corrector’s footnote = «پانوشت مصحّح»; “so in the manuscript” = «در نسخهٔ اصل چنین
  است»; “here stands the heading «…»” = «در اینجا عنوان «…» آمده است»; “the vocalisation of X is ours” = «حرکت‌گذاریِ X از
  ماست»; “written as printed; read X” = «چنان‌که در چاپ آمده است نوشته شد؛ X خوانده شد».
- Places: Algeciras = «الجزیرة الخضراء»; Niebla = لبله (nisba لبلی); Hebron = الخلیل; Qifṭ = قفط; Qūṣ = قوص; Isnā =
  اسنا; ʿAydhāb = عیذاب; Sousse = سوسه; Uḥāẓa = احاظه; Antioch = انطاکیه.

## The ṭabaqāt: Bughyat al-wuʿāt, preface, closing, lists and hadith chapter (added by their translator, 13 December 2026)

- Isnāds: “X informed us/me” (akhbaranā) = «X به ما / به من آگاهی داد»; “X told us” (ḥaddathanā) = «X برای ما روایت کرد»;
  “I read with X” = «نزد X خواندم»; “as I read to him” = «و من بر او می‌خواندم»; “as it was read to him (while I
  listened)” = «به قرائت بر او (و من می‌شنیدم)»; by hearing = «به سماع»; by licence = «به اجازه» (general licence =
  «اجازهٔ عامّ»); by permission = «به اذن»; in writing = «به کتابت»; by handing over the book = «به مناوله»; dictating =
  «به املا»; by word of mouth = «شفاهاً»; being present as a child = «به حضور در کودکی»; “By the same chain to X” = «با
  همان سند تا X»; (another chain:) = «(سندی دیگر:)», (change of chain) = «(تحویل سند)»; N degrees higher = «N درجه
  عالی‌تر»; “handed down by grammarians at every link of its chain” = «در هر حلقهٔ سندش از نحویان روایت شده است»; the
  transmitter (musnid) = مسند; the Musalsalāt = المسلسلات; “there is no god but God” = «معبودی جز خدا نیست»; a Qurʾān
  verse in the English's ﴿ ﴾ keeps them, with «[قرآن 46:24]».
- The lists: “X: Y” stays «X: Y»; several men = «چند تن»; the best known = «مشهورترینشان»; the earlier / later ones =
  متقدّمان / متأخّران; “they come below” = «در ادامه می‌آیند»; “given above (under bāʾ)” = «پیش‌تر (زیر حرف باء) آمد»;
  an item = مورد, its key = «عنوانِ این مورد». Letters by their Arabic names (الف، باء، تاء، ثاء، جیم، حاء، خاء، دال، ذال،
  راء، زای، سین، شین، صاد، ضاد، طاء، ظاء، عین، غین، فاء، قاف، کاف، لام، میم، نون، هاء، واو، یاء); dotted / undotted =
  نقطه‌دار / بی‌نقطه; doubled / single / unvowelled = مشدّد / بی‌تشدید / ساکن; a vowel described («با فتحهٔ زای»); two
  forms that Persian script writes alike (al-Jazarī / al-Jazrī) as vocalised Arabic in « ».
- Places of the Bughya by their Arabic names: جزیرهٔ خضرا (Algeciras)، جزیرهٔ شقر (Alzira)، بطلیوس، بسطه، باجه (both Beja
  and Béja)، البیره، اصطبونه، وادی‌الحجاره، شذونه، مورور، باغه (Priego)، قیجاطه، شقوره، میورقه، منورقه، لارده، لبله،
  شنترین، یابره، طرطوشه، تطیله، اشونه، لوشه، لورقه، استجه، بلّش مالقه، قصر کبیر، لارنده، صعید، صعده، اربل.

## The ṭabaqāt: Bughyat al-wuʿāt, the conventions of the whole book (harmonised across the sixteen parts, 13 December 2026)

- **One hand for the whole book** (these settle where the Bughya bullets above differ; the Nuzha's forms hold where
  nothing is said): an entry opens with the name as the English gives it, never «و امّا»; X said = «X گفت:» (says =
  «می‌گوید:»); took from = «از … فرا گرفت»; related from = «از … روایت کرد»; read with = «نزد … خواند»; Of / Among
  his verse = «از شعر اوست:», his works / books = «از آثار / کتاب‌های اوست:»; I say = «می‌گویم:»; End of the quotation
  = «پایان نقل.»; on the eve of Friday = «در شب جمعه»; or, it is said, = «یا به قولی» (it is also said = «و نیز
  گفته‌اند»); kept close to = «ملازم … شد»; The History of Granada says = «تاریخ غرناطه می‌گوید:», the author of the
  History of Granada said = «صاحب تاریخ غرناطه گفت:», as the English has the one or the other; a life = «شرح حال», not
  زندگی‌نامه. Years: «در سال N درگذشت / زاده شد / زنده بود», «پس از / پیش از / حدود سال N»; the day of a month in
  digits or in words as the English gives it («3 محرّم 308»، «سیزدهم رجب»); ذوالقعده، ذوالحجّه, as the Nuzha. Blessings
  as the Nuzha («رضی الله تعالی عنه» where the English has “God Most High”); the Qurʾān «[قرآن 95:1]». Titles keep the
  article their Arabic has, also before their author (الصحاحِ جوهری، الکافیهٔ ابن حاجب، المغنیِ ابن هشام، الکتابِ سیبویه،
  التذکرهٔ خود), الفیّه excepted, and titles without one stay so (مغنی اللبیب، تلخیص المفتاح); the Greater Ṭabaqāt =
  «الطبقات الکبری»; “We have given his hadith / a hadith of his / a hadith through him with its chain in the Greater
  Ṭabaqāt” = «حدیث او را / حدیثی از او را / حدیثی را از طریق او با سندش در الطبقات الکبری آورده‌ایم»; with his chain =
  «با سندش». Terms: legal theory = «اصول فقه» (legal theorist = اصولی); the two principles = «دو علم اصول» (the
  English's bracket after it kept); disputed questions = «مسائل خلاف» (legal disagreement = خلاف); hadith master and
  ḥāfiẓ = «حافظ»; renunciation (zuhd) = «زهد»; the rational sciences = «علوم عقلی»; the sciences of the ancients = «علوم
  اوایل»; the Feast of Breaking the Fast = «عید فطر»; notary witness = «شاهد عادل»; مقرئ for المقرئ and قاری for القارئ, by
  the Arabic. Isnāds: «X به ما / به من آگاهی داد» for أخبرنا، أنا، أنبأنا and «X برای ما / برایم روایت کرد» for حدثنا،
  ثنا; as I read to him = «و من بر او می‌خواندم». After a kunya, «ابن» before the name the man is known by, a family
  name or a laqab (ابوبکر ابن عربی، ابوجعفر ابن زبیر، ابوعلی ابن ابی الاحوص), «بن» before his father's personal name
  (ابوعمرو بن علاء، ابوبکر بن عیّاش), and a people page's own form wins (ابوالحسین بن عبدالوارث); names otherwise as the
  people pages write them (صاحب بن عبّاد، ابوحنیفهٔ دینوری). Places, one form each: صقلّیه (صقلّی)، یابره، جزیرهٔ خضرا،
  مغرب، بیت‌المقدس، المریّه، مراکش، اسکندریه، مهدیه، حماه، شاطبه (Játiva)، افریقیه (Ifrīqiya) and آفریقا (Africa); a
  modern name the English adds stays in brackets («یابره (اوورا)»). Barzawayh = برزویه (no. 793 and the lists), but
  برذویه in the hadiths, where the English has Bardhawayh. Notes: “The print has X” = «چاپ «X» دارد»; “read X” = «X
  خوانده شد»; “written as printed” = «چنان‌که در چاپ آمده است نوشته شد», “written so” = «همین‌گونه نوشته شد»; “kept in
  the Arabic” = «که در متن عربی نگه داشته شد» (نگه, not نگاه); “the vowels of X are ours / uncertain” = «حرکت‌های X از
  ماست / نامطمئن است» (the vocalisation = حرکت‌گذاری); the print's footnote = «پانوشت چاپ», the corrector's =
  «پانوشت مصحّح»; a line of verse = بیت, a line of the print = سطر; no. 27 = «شمارهٔ 27»; the year is left open = «سال
  نامعیّن گذاشته شده است». The dash is « — ».
