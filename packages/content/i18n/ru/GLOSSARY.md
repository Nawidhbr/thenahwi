# Russian glossary (ru)

Use these renderings everywhere: in the lessons of the books, the translations of the passages, the terms, the tests
and the interface. The running text uses the technical words of the column «в тексте», as Russian-language madrasa
books and the Russian Arabist grammars write ṣarf and naḥw; the column «пояснение» is the plain word for a pop-up
(`packages/content/glossary/ru.json`, not written yet: keep it in step with this list when it is made). The layout
follows the English source list, `packages/content/i18n/GLOSSARY.md`.

## Style

- Clear standard Russian for Russian-speaking Muslims (Russia, the Caucasus, Central Asia) and students of Arabic:
  short sentences, the author's order, no paraphrase and no commentary in a translation of a passage. Impersonal or
  «мы» as the English does; «вы» where the English addresses the reader. Write ё.
- **Terms.** Where the English uses an English word (the noun, the verb, the particle, the past tense, the pattern,
  the active participle), use the Russian word of the list («имя», «глагол», «частица», «прошедшее время», «модель»,
  «действительное причастие»). Where the English uses the transliterated term (fāʿil, mubtadaʾ, khabar, maṣdar,
  iʿrāb, rafʿ, the muḍāriʿ), use its Cyrillic form from the list («фаиль», «мубтада», «хабар», «масдар», «иъраб»,
  «рафъ», «мудари»). "The doer (fāʿil)" at a first definition becomes «деятель (фаиль)», after that «фаиль» alone.
  One concept, one word, in every book.
- **Cyrillic forms of the terms** (fixed in the list below, not made anew): ʿayn is «ъ» after or before a consonant
  and between short vowels (иъраб, фиъль, мафъуль, рафъ, маъна), and is left out at the start of a word, after a long
  vowel and at the end after a vowel (ильм, фаиль, мудари, марфу); hamza likewise (мубтада, наиб, раъс); no long
  vowels; ṣ ḍ ṭ ẓ ḥ are с д т з х; th and dh are с and з; q is к; j is дж; l before a is «ля» (калям, ляфз, лязим),
  at the end and before a consonant «ль» (фиъль, фаиль, амиль), except in «Аллах». The article is «аль-», assimilated
  before the sun letters (ас-сарф, ан-нахв, ар-рафъ). Terms are declined as Russian nouns where they take Russian
  endings («иъраба», «фаилем», «масдары», «мубтада» and «бина» indeclinable).
- **Arabic examples inside the Russian text** (lessons, tasks, tests, passages): in Cyrillic transliteration with
  the case endings, then the meaning in «…»: кама Зайдун «Зайд встал», раайту Зайдан «я увидел Зайда», марарту
  би-Зайдин «я прошёл мимо Зайда». The transliteration is made by script from the English one (the rule above, with
  the article joined: фи ль-байти, ва-с-сарф), never by hand, so it is the same in every book
  (`/home/claude/ru-tools/translit.py`: the draft writes ⟦qāma Zaydun⟧ and the script converts it). Arabic script
  is copied, never retyped.
- No Latin letters with marks (ā, ṣ, ḥ, ʿ) in Russian text, and no Latin transliterations in running text: the
  Arabic and its transliteration stand at the head of every term and lesson.
- Names in the forms of Russian Islamic studies, the article in lower case with a hyphen (capital at the start of a
  sentence): Сибавейхи, аль-Халиль, аль-Кисаи, аль-Фарра, аль-Мубаррад, Ибн Джинни, аз-Замахшари, Абд аль-Кахир
  аль-Джурджани, Ибн аль-Хаджиб, Ибн Малик, Ибн Хишам, ас-Суюти, Ибн Аджуррум, ар-Ради, Сейид Шариф аль-Джурджани
  (Мир Сейид Шариф), аз-Зинджани, Имам Биргиви (аль-Биргиви), Ахмад ибн Али ибн Масуд, Зайд, Амр, Бакр, Халид.
  God is «Аллах», the Prophet «Пророк».
- Book titles in «…», declined as nouns where they end like Russian nouns: «Аджуррумия» («Аджуррумии»),
  «Альфия», «Катр ан-нада», «Кафия», «Шафия», «Изхар аль-асрар» («Изхар»), «Хидаят ан-нахв», «Иззи»
  («ат-Тасриф аль-Иззи»), «Марах аль-арвах», «Амсила», «Бина аль-афъаль» («Бина»), «Максуд», «Авамиль» (of
  al-Birgivi), «Сто амилей» («Миат амиль», of al-Jurjānī), «Ламийят аль-афъаль», «Мизан ас-сарф» («Мизан»),
  «Нахв-и Мир», «аль-Мабади» (the term course of this site), «аль-Китаб» of Сибавейхи.
- Quotation marks «…», inside „…“. Dates as in the English («723/1323»); "d." is «ум.»; centuries in Roman numerals
  («VIII/XIV век»). Numbers and plurals as Russian writes them (1 урок, 2 урока, 5 уроков).
- Headings of a book are translated: «Глава о калям», «Глава об иърабе», «Раздел».
- Verse in a passage: one line per hemistich pair, the halves split by " / ", as in the English.
- **Reserved words**, not to be used in their everyday sense:
  - «род» only for grammatical gender (мужской / женский род); the jins of the lā of negation is «весь вид»
    («ля, отрицающая весь вид»), a sort in general is «разновидность»;
  - «баб» only for the conjugation class (баб насара); a chapter of a book is «глава»;
  - «хабар» only for the predicate; news is «новости»; «халь» only for the ḥāl (a state in general is «состояние»);
  - «частица» only for the ḥarf as a kind of word; a letter of the alphabet is «буква»;
  - «модель» only for the wazn; «форма» for the ṣīgha;
  - «подлежащее» only for the mubtadaʾ (in pop-ups and first definitions), never for the fāʿil («деятель»).

## Words

### The two sciences and speech

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | сарф, наука сарф (ильм ас-сарф) | наука о строении слова |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | нахв, наука нахв (ильм ан-нахв) | наука о связи слов и окончаниях |
| The word | الكَلِمَةُ | слово; калима (where the Arabic word is meant) | одно слово с одним смыслом |
| Speech (a complete statement) | الكَلَامُ | калям (речь) | законченное высказывание |
| Utterance | اللَّفْظُ | ляфз (произнесённое) | звук с буквами |
| Compound | المُرَكَّبُ | составное (мураккаб) | из двух слов и более |
| Conveying a complete meaning | المُفِيدُ | дающее законченный смысл (муфид) | — |
| By convention (of the Arabs) | بِالوَضْعِ | по установлению (би-ль-вадъ) | — |
| Conjugation (deriving the forms) | التَّصْرِيفُ | тасриф (образование форм) | спряжение и образование форм |
| A conjugation table, paradigm | الأَمْثِلَةُ، التَّصْرِيفُ | таблица форм, парадигма (амсила) | — |
| Heard / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | самаи (известное по слышанному) / кыяси (по аналогии) | — |

### The kinds of word

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The noun | الاِسْمُ | имя (исм) | — |
| The verb | الفِعْلُ | глагол (фиъль) | — |
| The particle | الحَرْفُ | частица (харф) | слово, смысл которого виден только с другими словами |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | частица, пришедшая для смысла | — |
| Sign (mark) of a kind | العَلَامَةُ | признак (аляма) | — |
| Nunation | التَّنْوِينُ | танвин | нун на конце имени, не пишущийся буквой |
| The article al- | الأَلِفُ وَاللَّامُ | алиф и лям (артикль аль-) | — |
| Particles of khafḍ | حُرُوفُ الخَفْضِ، حُرُوفُ الجَرِّ | частицы хафда, частицы джарра (предлоги) | — |
| Particles of oath | حُرُوفُ القَسَمِ | частицы клятвы | — |
| Quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | неогласованная та женского рода | — |
| Definite / indefinite | المَعْرِفَةُ / النَّكِرَةُ | определённое (маърифа) / неопределённое (накира) | — |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | местоимение (дамир, мудмар) | — |
| The proper name | العَلَمُ | имя собственное (алям) | — |
| The demonstrative | اسْمُ الإِشَارَةِ | указательное имя (исм аль-ишара) | — |
| The vague noun | الاسْمُ المُبْهَمُ | неясное имя (мубхам) | указательные и относительные имена |
| The relative noun | الاسْمُ المَوْصُولُ | относительное имя (исм мавсуль) | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | мужской / женский род (музаккар / муаннас) | — |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى / الجَمْعُ | единственное / двойственное / множественное число (муфрад / мусанна / джамъ) | — |
| Sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | правильное множественное мужского рода | — |
| Sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | правильное множественное женского рода | — |
| Broken plural | جَمْعُ التَّكْسِيرِ | ломаное множественное (джамъ ат-таксир) | — |
| The five nouns / the six nouns | الأَسْمَاءُ الخَمْسَةُ / السِّتَّةُ | пять имён / шесть имён | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | пять глаголов | — |
| The diptote | مَا لَا يَنْصَرِفُ، غَيْرُ المُنْصَرِفِ | двухпадежное имя (гайр мунсариф) | имя без танвина |

### Root and pattern

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The morphological scale | المِيزَانُ الصَّرْفِيُّ | морфологическая мера (мизан) | мера слова по ف ع ل |
| The bare form | المُجَرَّدُ | простой (муджаррад) | без добавленных букв |
| The augmented form | المَزِيدُ | приращённый (мазид) | с добавленными буквами |
| Root letters / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | коренные буквы / добавочные буквы | — |
| fāʾ, ʿayn, lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | фа, айн, лям глагола (первая, вторая, третья коренная) | — |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | трёхбуквенный / четырёхбуквенный | — |
| Conjugation class | البَابُ | баб (баб насара) | класс спряжения |
| Pattern | الوَزْنُ | модель (вазн) | — |
| Form | الصِّيغَةُ | форма (сига) | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | огласовка / огласованный / неогласованный (сакин) | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … الشَّدَّةُ | фатха, дамма, касра, сукун, шадда | — |
| The weighed word | المَوْزُونُ | взвешиваемое слово (мавзун) | — |
| Regular | المُطَّرِدُ | регулярный | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | гортанные буквы | — |
| Mulḥaq / ilḥāq | المُلْحَقُ / الإِلْحَاقُ | приравненный (мульхак) / приравнивание (ильхак) | — |
| Meanings of the bābs | التَّعْدِيَةُ، التَّكْثِيرُ، المُشَارَكَةُ، المُطَاوَعَةُ، التَّكَلُّفُ، مُبَالَغَةُ اللَّازِمِ | переходность, умножение, взаимность, подчинение действию (мутаваа), усилие, усиление непереходного | — |
| The eight divisions | الأَقْسَامُ الثَّمَانِيَةُ | восемь разделов | — |

### The verb and its tenses

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The past tense | الفِعْلُ المَاضِي | прошедшее время (мади) | — |
| The present–future tense | الفِعْلُ المُضَارِعُ | настояще-будущее время (мудари) | — |
| The imperative | فِعْلُ الأَمْرِ | повелительное наклонение (амр) | — |
| The prohibition | النَّهْيُ | запрещение (нахй) | — |
| Negation / negation of the past | النَّفْيُ / الجَحْدُ | отрицание (нафй) / отрицание прошедшего (джахд) | — |
| The question | الاسْتِفْهَامُ | вопрос (истифхам) | — |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | действительный (маълюм, маъруф) / страдательный (маджхуль) залог | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | непереходный (лязим) / переходный (мутаадди) | — |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | третье лицо (гаиб) / второе лицо (мухатаб, хадир) / первое лицо (мутакаллим) | — |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ (أَنَيْتُ) | приставки мудари («анайту») | — |
| The nūn of emphasis | نُونُ التَّوْكِيدِ الثَّقِيلَةُ / الخَفِيفَةُ | нун усиления, тяжёлый / лёгкий | — |
| Jaḥd muṭlaq | جَحْدٌ مُطْلَقٌ | абсолютное отрицание прошедшего (с лам) | — |
| Jaḥd mustaghriq | جَحْدٌ مُسْتَغْرِقٌ | всеохватное отрицание (с ламма) | — |
| Nafy al-ḥāl | نَفْيُ الحَالِ | отрицание настоящего (с ма) | — |
| Nafy al-istiqbāl / its emphatic form | نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | отрицание будущего (с ля) / усиленное отрицание будущего (с лан) | — |
| Amr / nahy al-ghāʾib | أَمْرُ الغَائِبِ / نَهْيُ الغَائِبِ | повеление / запрещение отсутствующему (третьему лицу) | — |
| Amr / nahy al-ḥāḍir | أَمْرُ الحَاضِرِ / نَهْيُ الحَاضِرِ | повеление / запрещение присутствующему (второму лицу) | — |
| The verb of wonder | فِعْلُ التَّعَجُّبِ | глагол удивления | — |
| The ghābir | الغَابِرُ | габир (старое название мудари) | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | полный / неполный глагол | — |

### Sound and weak

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The sound verb | الصَّحِيحُ | правильный глагол (сахих) | — |
| The weak verb | المُعْتَلُّ | слабый глагол (муътал) | со слабой коренной буквой |
| Wholly sound | السَّالِمُ | целый (салим) | без слабой буквы, хамзы и удвоения |
| Doubled | المُضَاعَفُ | удвоенный (мудааф) | — |
| With hamza | المَهْمُوزُ | хамзованный (махмуз) | — |
| Weak first letter | المِثَالُ | мисаль | слабая первая коренная |
| Weak middle letter | الأَجْوَفُ | полый (аджваф) | слабая вторая коренная |
| Weak last letter | النَّاقِصُ | недостаточный (накис) | слабая третья коренная |
| Doubly weak, joined / separated | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | ляфиф макрун / ляфиф мафрук | две слабые коренные |
| The weak letters | حُرُوفُ العِلَّةِ | слабые буквы (و ي ا) | — |
| Iʿlāl | الإِعْلَالُ | иълаль (изменение слабой буквы) | — |
| Idghām | الإِدْغَامُ | идгам (слияние букв) | — |
| Ibdāl | الإِبْدَالُ | ибдаль (замена буквы) | — |
| The seven divisions | الأَقْسَامُ السَّبْعَةُ | семь разделов | — |
| Hamza as first / second / third root letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | хамза на месте фа / айна / ляма | — |
| Doubling | التَّضْعِيفُ | удвоение (тадъиф) | — |
| Two like letters; idghām necessary, permitted, impossible | المُتَجَانِسَانِ؛ إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | две однородные буквы; идгам обязательный, допустимый, невозможный | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | случайный / исконный сукун | — |

### Derived nouns

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The verbal noun | المَصْدَرُ | масдар (отглагольное имя) | имя действия |
| The active participle | اسْمُ الفَاعِلِ | действительное причастие (исм аль-фаиль) | — |
| The passive participle | اسْمُ المَفْعُولِ | страдательное причастие (исм аль-мафъуль) | — |
| The derived noun | المُشْتَقُّ | производное имя (муштакк) | — |
| Maṣdar mīmī | المَصْدَرُ المِيمِيُّ | масдар мими | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | уподобленное прилагательное (сифа мушаббаха) | — |
| The elative | اسْمُ التَّفْضِيلِ | имя превосходства (исм ат-тафдиль) | — |
| The noun of time / of place | اسْمُ الزَّمَانِ / اسْمُ المَكَانِ | имя времени / имя места | — |
| The noun of instrument | اسْمُ الآلَةِ | имя орудия | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | форма усиления (мубалага) | — |
| One act / manner | بِنَاءُ المَرَّةِ / بِنَاءُ النَّوْعِ | имя однократности / имя образа действия | — |
| The diminutive | اسْمُ التَّصْغِيرِ | уменьшительное имя (тасгир) | — |
| The nisba | الاسْمُ المَنْسُوبُ | относительное прилагательное (нисба) | — |

### Iʿrāb and bināʾ

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| Inflection of the ending | الإِعْرَابُ | иъраб | изменение окончания |
| Fixed ending | البِنَاءُ | бина | неизменное окончание |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | четыре вида иъраба | — |
| Inflected / fixed | المُعْرَبُ / المَبْنِيُّ | муъраб (изменяемое) / мабни (неизменяемое) | — |
| Rafʿ / marfūʿ | الرَّفْعُ / مَرْفُوعٌ | рафъ / марфу (в рафъе) | состояние на -у |
| Naṣb / manṣūb | النَّصْبُ / مَنْصُوبٌ | насб / мансуб (в насбе) | состояние на -а |
| Khafḍ, jarr / makhfūḍ, majrūr | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | хафд, джарр / махфуд, маджрур | состояние на -и |
| Jazm / majzūm | الجَزْمُ / مَجْزُومٌ | джазм / маджзум | состояние глагола с сукуном |
| The governor / governed | العَامِلُ / المَعْمُولُ | амиль (управляющее) / маъмуль (управляемое) | — |
| Expressed / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | словесный / смысловой амиль | — |
| Heard / analogical governor | العَامِلُ السَّمَاعِيُّ / القِيَاسِيُّ | слышимый (самаи) / аналогический (кыяси) амиль | the Arabic term in brackets keeps it apart from иъраб слышимый (lafẓī) |
| Explicit noun / pronoun | الظَّاهِرُ / المُضْمَرُ | явное имя (захир) / местоимение (мудмар) | — |
| Attached / separate pronoun | المُتَّصِلُ / المُنْفَصِلُ | слитное / раздельное местоимение | — |
| Dropping | الحَذْفُ | опущение (хазф) | — |
| Implied | التَّقْدِيرُ، مُقَدَّرٌ | подразумеваемый (такдир, мукаддар) | — |
| In the place of | فِي مَحَلِّ … | на месте … (фи махалли …) | — |
| The effect of governing | العَمَلُ | действие амиля (амаль) | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | иъраб слышимый / подразумеваемый / по месту | — |
| Of complete / incomplete iʿrāb | تَامُّ الإِعْرَابِ / نَاقِصُ الإِعْرَابِ | с полным / неполным иърабом | — |
| Governed in itself / by following; the word followed | مَعْمُولٌ بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | управляемое само по себе / как последующее; предшествующее (матбу) | — |

### The sentence

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The sentence | الجُمْلَةُ | предложение (джумля) | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | именное предложение | начинается с имени |
| The subject (mubtadaʾ) | المُبْتَدَأُ | мубтада | подлежащее именного предложения |
| The predicate (khabar) | الخَبَرُ | хабар | сказуемое |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | глагольное предложение | начинается с глагола |
| The doer (fāʿil) | الفَاعِلُ | фаиль (деятель) | тот, кто совершает действие |
| The direct object | المَفْعُولُ بِهِ | прямое дополнение (мафъуль бихи) | — |
| The deputy of the doer | نَائِبُ الفَاعِلِ | наиб аль-фаиль (заместитель деятеля) | подлежащее страдательного глагола |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ، جَوَابُ الشَّرْطِ | условие (шарт) / ответ условия (джаза) | — |
| The genitive construction | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | идафа: мудаф / мудаф илейхи | — |

### The governors (ʿawāmil)

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | кана и её сёстры (неполные глаголы) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | инна и её сёстры (частицы, подобные глаголу) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | занна и её сёстры (глаголы сердца) | — |
| The noun / predicate of kāna, of inna | اسْمُ كَانَ … خَبَرُ إِنَّ | исм кана, хабар кана; исм инна, хабар инна | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | ля, отрицающая весь вид | — |
| Nawāṣib / jawāzim | النَّوَاصِبُ / الجَوَازِمُ | то, что ставит мудари в насб / в джазм (навасиб / джавазим) | — |
| Mā and lā like laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | ма и ля, подобные ляйса | — |
| The complete vague noun | الاسْمُ المُبْهَمُ التَّامُّ | полное неясное имя | — |
| The meaning of the verb | مَعْنَى الفِعْلِ | смысл глагола | — |

### The objects and other manṣūb nouns

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The absolute object | المَفْعُولُ المُطْلَقُ | абсолютное дополнение (мафъуль мутлак) | — |
| Adverb of time / place | ظَرْفُ الزَّمَانِ / ظَرْفُ المَكَانِ | обстоятельство времени / места (зарф, мафъуль фихи) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ | дополнение цели (мафъуль ли-аджлихи) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | дополнение сопровождения (мафъуль маъаху) | — |
| The state (ḥāl) | الحَالُ | халь (обстоятельство состояния) | — |
| The specification (tamyīz) | التَّمْيِيزُ | тамйиз (уточнение) | — |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | исключение (истисна) / исключаемое (мустасна) | — |
| The one called (munādā) | المُنَادَى | мунада (зовомый) | — |
| Affirmative / negative; complete / incomplete speech | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | утвердительная / отрицательная; полная / неполная речь | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | отделённое исключение | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ | сахиб аль-халь | — |
| Kinds of munādā | المُفْرَدُ العَلَمُ … المُشَبَّهُ بِالمُضَافِ | одиночное имя собственное, подразумеваемое / неподразумеваемое неопределённое, мудаф, подобное мудафу | — |

### The followers (tawābiʿ)

| English | Arabic | в тексте | пояснение |
| --- | --- | --- | --- |
| The followers | التَّوَابِعُ | последующие (таваби) | — |
| The adjective / the word described | النَّعْتُ (الصِّفَةُ) / المَنْعُوتُ | определение (наът) / определяемое (манъут) | — |
| The conjunction / its particles | العَطْفُ / حُرُوفُ العَطْفِ | сочинение (атф) / сочинительные частицы | — |
| The emphasis | التَّوْكِيدُ | усиление (таукид) | — |
| The substitute | البَدَلُ | бадаль (замещение) | — |
| The explicative apposition | عَطْفُ البَيَانِ | пояснительное приложение (атф аль-баян) | — |
| Kinds of badal | بَدَلُ الكُلِّ … بَدَلُ الغَلَطِ | бадаль целого, части, включения, ошибки | — |

## Choices between competing terms

- иъраб, not «ирааб» or «и'раб»; фиъль, not «филь»; мафъуль, not «мафуль»: the ʿayn is kept as «ъ» where the
  madrasa books in Russian keep it (the rule in Style).
- khafḍ and jarr: «хафд» in al-Ājurrūmiyya and the books that say it, «джарр» elsewhere; al-Mabādiʾ says «хафд»
  and names «джарр» beside it, as the English does.
- mubtadaʾ is «мубтада», with «подлежащее» only to explain it; the fāʿil is «фаиль» («деятель»), never
  «подлежащее», so the two are not confused. khabar is «хабар», explained as «сказуемое».
- iḍāfa is «идафа» (Russian Arabist usage), not «изафа».
- The Western cases (именительный, винительный, родительный падеж) are not used for rafʿ, naṣb, khafḍ: write «рафъ»,
  «насб», «хафд/джарр», «джазм»; «в состоянии рафъ» may explain them. «склонение» and «спряжение» only where the
  English says "declension", "conjugation"; the taṣrīf of the madrasa is «тасриф».
- The augmented forms are named by their masdar (ифъаль, тафъиль, муфаала, тафаъуль, тафаул, инфиъаль, ифтиъаль,
  ифъиляль, истифъаль), never by «порода IV» (the lessons may add "form IV" as «IV порода» where the English does).
- The bābs of the bare triliteral by their verb: «баб насара», «баб дараба».
- maʿlūm and maʿrūf: the word of the book; the Russian is «действительный залог» for both. mukhāṭab and ḥāḍir:
  the word of the book; «второе лицо» for both.
- Persian verse inside an Arabic book is given in Cyrillic transliteration with its meaning, as the English does.
- musnad / musnad ilayhi (Naḥw-i Mīr) are «муснад» / «муснад илейхи», written by hand like «мудаф илейхи» (not
  «иляйхи» of the script); declined: «муснада», «муснадом», «муснад илейхи» indeclinable.
- The ṣila of a relative noun is «сыла» (by hand, not the script's «сила», which is a Russian word); first time
  «сыла (относительное предложение)».
- khabariyya / inshāʾiyya: «повествовательное / неповествовательное предложение», «инша» for the kind.
- The requital (jazāʾ) is «воздаяние (джаза)» in every book, as in al-Birgivī; the glossary's «ответ условия» only
  where the English says "answer".
- The book's own names of the objects stay in Cyrillic transliteration where the English keeps them (мафъуль мутлак,
  мафъуль фихи, мафъуль маъаху, мафъуль лаху, мафъуль бихи), indeclinable.
- ʿaṭf: «сочинение частицей (атф би-харф)», «пояснительное приложение (атф аль-баян)»; munṣarif / ghayr munṣarif
  stay «мунсариф / гайр мунсариф» where the book names them, otherwise «двухпадежное имя».
- The paradigm glosses (`/home/claude/ru-tools/para.py`): «он делает / сделает / непременно сделает», passive «с ним
  делают / сделают», imperative «сделай!», «пусть он сделает», prohibition «не делай!», «пусть он не делает».
- tanāzuʿ is «состязание (таназу)»; mughālaba (the verb of outdoing, Lāmiyya) «соперничество», so the two stay apart.
  ishtighāl «занятость (иштигаль)»; the ṣifa mushabbaha «уподобленное прилагательное» in every book (also where the
  English says "the adjective like the participle"); the waṣf «описательное слово»; jāmid «непроизводное».
- The mustathnā «исключаемое», al-mustathnā minhu «то, из чего исключают»; muttaṣil / munqaṭiʿ «связанное /
  отделённое исключение»; mufarragh «опустошённое исключение».
- iḍāfa maʿnawiyya / lafẓiyya «смысловая / словесная идафа»; tawkīd lafẓī / maʿnawī «словесное / смысловое усиление»;
  the badal of iḍrāb, ghalaṭ, nisyān «отступления, ошибки, забывчивости»; ʿadl (of the diptote) «отклонение».
- hamzat al-qaṭʿ «разделительная хамза» (beside «соединительная хамза»); the jussive muḍāriʿ «мудари в джазме».
- A vowel "of the kind of" a letter (min jinsihi) is «однородная с ним огласовка», never «того рода».
- Iẓhār al-asrār (round 4): mutaʿallaq «то, с чем связана [частица] (мутаъалляк)»; ẓarf mustaqarr / laghw «устойчивый /
  праздный зарф»; the added particle (zāʾida) «добавочная частица»; a limited / vague adverb of place «ограниченное /
  неясное обстоятельство места»; al-ḥadhf wa-l-īṣāl «опущение и соединение»; the cancelling of inna and its sisters
  by mā «лишаются действия»; their meanings «утверждение (тахкик), уподобление, исправление (истидрак), желание,
  надежда»; ilghāʾ / taʿlīq of the verbs of the heart «отмена (ильга) / приостановка (таълик)», as in Qaṭr.
- A bāb of verbs that is not a conjugation class ("the class of kāna, of ʿalimtu, of aʿṭaytu") is «группа», since
  «баб» is reserved for the conjugation class.
- mutaṣarrif / jāmid verb «спрягаемый / неспрягаемый»; a real / verbal feminine «настоящий / словесный женский род»;
  the pronoun bāriz / mustatir «выступающее / скрытое», wājib / jāʾiz al-istitār «обязательно / возможно скрытое».
- iʿrāb lafẓī / taqdīrī / maḥallī «иъраб слышимый / подразумеваемый / по месту» (the list above), also where the English
  says "verbal iʿrāb"; the reported (maḥkī) iʿrāb «передаваемый иъраб», ḥikāya «передача».
- kalim al-mujāzāh «слова воздаяния»; a request sentence (inshāʾiyya) «предложение, выражающее требование»;
  al-kināyāt «слова иносказания»; the words of limit (ghāya) «слова предела»; mabnī al-aṣl / al-ʿāriḍ «построенное
  по происхождению / из-за того, что на него нашло»; the sounds (aṣwāt) «звуки».
- Bughyat al-wuʿāt of al-Suyūṭī «Бугят аль-вуъат» (short «Бугят», as «Нузхат» for the Nuzha), by the script.
- Hidāyat al-naḥw (hidaya, its own status file): isnād «отнесение (иснад)»; "told about / told with" «о нём сообщают /
  им сообщают»; "a complete benefit on which silence may follow" «полная польза, после которой уместно замолчать»;
  mutamakkin «прочно стоящее»; the nine causes of the diptote «отклонение (адль), описательность, женский род,
  определённость, иноязычность, множественное число, составность, добавочные алиф и нун, модель глагола»; the true /
  not true (verbal) feminine «истинный / неистинный (словесный) женский род»; ilghāʾ / taʿlīq «отмена / приостановка»;
  ḥudūth / thubūt «возникновение / постоянство»; jamʿ qilla / kathra «множественное малого / большого числа» (no
  transliteration: «касра» would clash with the vowel); the six things answered by the fāʾ «повеление, запрещение,
  вопрос, отрицание, пожелание, приглашение» (ʿarḍ is «приглашение», since «предложение» is the sentence).
- Marāḥ al-arwāḥ (marah, its own status file `STATUS-i18n-ru-marah.md`): the book's seven bābs (chapters by kind of
  root) «семь глав», its thirty-five bābs of the verb «бабы»; al-mustaqbal (its name for the muḍāriʿ) «будущее»;
  ishtiqāq «словопроизводство (иштикак)», small / great / greatest «малое / большое / величайшее»; mushākala
  «соответствие»; aṣl in the debate on the maṣdar «основа», the base of a changed form «исходная форма»; farʿ «ветвь»;
  makhraj «место образования»; mahmūsa / majhūra «глухие / звонкие»; mustaʿliya / muṭbaqa / munkhafiḍa «возвышенные /
  прикрытые / пониженные»; ibdāl «замена», wujūban / jawāzan muṭṭaridan «обязательно / необязательно и регулярно»; qalb
  (transposition) «перестановка»; ishmām «ишмам (оттенок даммы)»; bayna bayna «между-между»; the alif of ishbāʿ «алиф
  удлинения»; the hāʾ of pause «ха паузы»; mafrūq / maqrūn «разделённый / соединённый (ляфиф)»; the separating alif
  «разделяющий алиф».
- Encyclopedia (articles, concepts, library, people; `staging/STATUS-i18n-ru-encyclopedia.md`): ṭabaqāt «книги
  табакат», ṭabaqa «табака», an entry «статья», akhbār «ахбар» / «известия», the grammarians «грамматисты», Baghdadis
  «багдадцы», the Companions «сподвижники», a client (mawlā) «клиент», the masʾala zunbūriyya «осиный вопрос
  (аль-масъаля аз-зунбурийя)», samāʿ as a noun «самаъ» («сама» is a Russian word), qiyās «кыяс»; law and theology
  «право и богословие» (калям stays speech), the logical genus «джинс (общее)», never «род»; lugha «диалект» / «лугат»
  (not the singular «луга», a Russian word); a grammarian's made-up example «пример (мисаль)»; ṭāʾ «та (ط)» beside
  tāʾ «та»; al-ishtiqāq al-akbar «величайшее словопроизводство». Names: the glossary's forms, then the script without
  ъ (Масуд, Саид ибн Масада, Ибн Мути, аль-Маарри), with Саалаб, Сулейман, Яхья, Исмаил, Абдуллах / Убайдуллах /
  Джаруллах, Саад ад-Дин, аль-Астарабади, «джж» for jj (аз-Заджжадж), аль-Азхари, Ибн Халявейх, Нифтавейх by hand;
  book titles by the script, ъ kept («Маъани аль-Куръан», «аль-Муъарраб»), in running text and in the works lists
  alike, with «ат-Тасхиль» (not «Ташиль»), «Нузхат», «аль-Азхар» by hand. Places in their Russian forms (Каир, Дамаск, Кордова, Севилья, Хорезм, Хорасан, Герат,
  Тебриз, Рей, Тверия, Фес).
- The sciences as tags (interface `sciences`): «нахв (синтаксис)», «сарф (морфология)», «лугат (лексикография)»,
  «балага (риторика)»; a column or field of Arabic names "Arabic" «По-арабски»; "AH" after a year «г. х.».
- The cities of the prints (interface `places`, 1 December 2026), always in the nominative in brackets («издания
  (Каир)»): Каир, Калькутта, Кембридж, Константинополь, Канпур, Лакхнау.
- Level 0 (6 December 2026, interface translator): the stage Introduction «Введение» («Уровень 0 · Введение»), in prose
  «„аль-Мабади“ — введение (уровень 0)»; "Before the madrasa" «Перед медресе».
- Nuzhat al-alibbāʾ (tabaqat, 6 December 2026, part 3): "As for X:" «Что же касается X, то …»; "the grammarian" after a
  name «грамматист» (ан-Нахви only in the `name`); "took from" «учился у», "took it from" (the chain of the last entry)
  «перенял её от»; "transmitted from him" «от него передавал»; thiqa «надёжный»; "the ḥadīth scholars" «мухаддисы»; "man
  of letters" «литератор», "lexicographer" «лексикограф»; the muqriʾ «учитель чтения Корана», the Qurʾān reader «чтец
  Корана»; "in the caliphate of" «в халифат …»; the months in lower case, Рамадан capitalised (мухаррам, сафар, раби
  аль-авваль, раби аль-ахир, джумада аль-уля, джумада аль-ахира, раджаб, шаабан, шавваль, зу-ль-када, зу-ль-хиджа);
  "Q 53:50" «[Коран 53:50]»; "by licence" (ijāza) «по разрешению»; the notes: "Heading in the margin" «Заголовок на
  полях», "as printed" «так в издании», (sic) «(так!)», "died:" «Дата смерти:», "the English" «перевод».
- Nuzhat al-alibbāʾ (tabaqat, 6 December 2026, part 1: entries 1–33, preface, introduction, places): the title
  «Нузхат аль-алибба фи табакат аль-удаба» («Услада проницательных: о поколениях литераторов»); "Commander of the
  Faithful" «повелитель правоверных»; "governor" (amīr, wālī) «наместник»; "God, exalted is He" «Аллах Всевышний»,
  "mighty and majestic is He" «Могуч Он и Велик»; «мир ему», «да будет доволен им Аллах», «да благословит его Аллах и
  приветствует», «да помилует его Аллах»; kunya «кунья»; a scholar's ṣāḥib "companion" «спутник» («сподвижник» only for
  the Companions); Basran / Kufan «басриец / куфиец»; "the lexicon" «лексика»; al-ʿarabiyya «арабийя»; "prosody"
  «стихотворные размеры» («аруд» where the English names ʿarūḍ); "letters" (adab) «словесность»; Sībawayh's Book
  «„аль-Китаб“ Сибавейхи» throughout; ibn Abī «ибн Аби» (Али ибн Аби Талиб), by the script; Najd «Неджд», Kisrā «Кисра».
  Where Cyrillic loses a distinction the story turns on (masaḥa / maṣaḥa, Abū Ṣāliḥ / Sāliḥ), the letters are named
  «через син / через сад», as the Arabic says بالسين / بالصاد; jadhaʿ / jadiʿ «джазаъ / джадиъ», the final ʿayn kept by
  hand so that «джаза» (jazāʾ) is not matched. The cities of the entries: Александрия, Багдад, Басра, Динавар, Египет,
  Исфахан, Джурджан, Хорасан, Хорезм, Куфа, Мерв (Marw and Merv), Нишапур, Рей, Самарканд, Анбар.
- Nuzhat al-alibbāʾ (tabaqat, 6 December 2026, part 2: entries 34–99, following parts 1 and 3 above): "Arabic" «арабский
  язык» (the ʿarabiyya «арабийя»); the dhimmī «зимми»; the Magians «маджусы»; the miḥna «михна»; "mighty and glorious /
  majestic" «Могуч Он и Велик»; the caliphs' titles undeclined («в халифат аль-Мутасима би-ллах», «аль-Мутаваккилю
  аля-ллах»); in the grammar anecdotes "nominative / accusative / genitive / jussive / subjunctive" «рафъ / насб / джарр /
  джазм / насб» (the rule above); names: Шуба (Shuʿba, as the people page), Кааб (Kaʿb, like Саадан), Ибн аль-Хаййат,
  Хамдавейх, Рахавейх (-awayh as -авейх).
- Nuzhat al-alibbāʾ (tabaqat, 6 December 2026, the three parts merged; where the three bullets above differ, this one
  decides): "As for X:" «Что же касается X, то …»; "took from" (a teacher) «учился у», "took it from" in the chain
  «перенял её от»; "related from" «передал от»; "It is related" «Передают», "It is told" «Рассказывают», "It is said"
  «Говорят», "It is reported" «Сообщают»; "God Most High" and "God, exalted is He" alike «Аллах Всевышний» («Аллаха
  Всевышнего»), "mighty and majestic / glorious" «Могуч Он и Велик», "Glory be to God" «Пречист Аллах»; the formulas
  between commas, not in brackets (brackets only inside a list of titles): «мир ему», «да будет доволен им Аллах», «да
  благословит его Аллах и приветствует», «да помилует его Аллах»; the Qurʾān «[Коран 4:176]»; "jurist" «правовед»,
  "jurisprudence" «правоведение» (not «законовед»); a Kitāb title with the word after Китаб (and its article)
  capitalised, the article joined: «Китаб аль-Айн», «Китаб ат-Тасриф», «Китаб аль-Вакф ва-ль-ибтида», «Китаб ан-Накт
  ва-ш-шакль». Names as the people pages write them, the `name` as our English gives it (nothing added): Абу Дулаф (as
  on Qutrub's page), Кааб, Маан, Суфян, Саллям, аль-Майдани, Абд ас-Салям, аль-Хайят (al-Khayyāṭ, like аз-Зайят and
  Хайян; not «Хаййат»). The notes: a page «С. 17» at the start of a sentence and «с. 17» inside one, pp. «с. 3–4»;
  years as the English writes them (117/735, «ок. 155/772», «IV/X век»); "Marginal heading" / "The margin heading
  reads" / "Heading in the margin" «Заголовок на полях: „…“» (the Arabic in «…»); "«X» as printed" «„X“ — так в
  издании»; "transcribed as printed" «передано как в издании», "written as printed" «написано как в издании»; "read X"
  «прочитано X» («мы читаем» where the English says "we read"); (sic) «(так!)»; "the print vowels" «издание
  огласовывает»; the print's index (its فهرست of the entries) «оглавление», an entry of it «пункт оглавления»; "the
  English" «перевод»; "died:" «Дата смерти:», "not in the entry" «в статье не указана», "usually given as (c.) N"
  «обычно указывают (ок.) N», "no date is usually given" «обычно дата не приводится», "N as the entry gives it / gives
  it first / prefers" «N, как даёт статья / как статья даёт сначала / как предпочитает статья». No working remarks
  (plan, status, lead, ids, field names) in a note, even where the English still has one.
- Encyclopedia, the 91 scholar pages of the Nuzha's grammarians (13 December 2026, following the encyclopedia bullet
  above): the two sources «Нузхат» and «Бугят» («обе книги», «ни одна из двух книг»; "the Bughya's print" «издание
  „Бугят“», "the Nuzha's margin heading" «заголовок на полях „Нузхат“», "its English on this site" «её перевод на этом
  сайте»); ʿAlid «Алид», the Ṭālibids «Талибиды», Daylamī «дейлемского происхождения»; "tutor" «наставник»,
  "secretary" (kātib) «секретарь», "chamberlain" (al-Ḥājib) «камергер», "freedwoman" «вольноотпущенница», "slave-girl"
  «невольница»; "the ḥadīth critics" «знатоки хадиса», ḍaʿīf there «слабый»; "genealogist" «знаток генеалогий»,
  "philologist" «филолог»; "the Qurʾān readings" «чтения Корана», "the variant readings" «разночтения», "irregular"
  readings «отклоняющиеся (шазз)», "against the consensus" «вопреки единогласию»; "high chains" «высокие иснады»;
  "glosses" «глоссы»; "the shares of inheritance" «доли наследства»; the imperfect «мудари», the first and fourth form
  «I и IV порода (ифъаль)», "accusative by specification" «в насбе по выделению (ихтисас)»; the letters named «я», «та»,
  «зай», «ра», and ḥāʾ / khāʾ «ха без точки» / «ха с точкой», since «ха» falls together; months declined where Russian
  declines them («в шаабане», «джумады аль-уля», «раби аль-ахира»), «зу-ль-хиджа», «зу-ль-када» undeclined. Names: Ибн
  Бархан on the pages, as the English (the Nuzha's translation keeps Бурхан, as its English), Бурзувейх / Барзавейх,
  Ибн Дуруставейх, Себуктегин, Ибн аль-Араби (Ibn al-Aʿrābī) beside аль-Араби «Бедуин» (al-Aʿrābī); the family of
  al-Yazīdī «семья аль-Язиди» (not «Язидиды», which reads as the Yazidis); the caliphs al-Rāḍī «ар-Ради» and al-Muktafī /
  al-Muqtafī «аль-Муктафи» fall together with others in Cyrillic, and «в халифат …» or the date keeps them apart. Places:
  Боруджерд, Газа, Газна, Гундиджан, Индия, Хаваф, Сицилия, Саманин (близ Мосула), Нахраван.
