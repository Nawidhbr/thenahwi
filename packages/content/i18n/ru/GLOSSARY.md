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
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 1: entries 1–130, following the Nuzha bullets above): the entry
  opens with the name, no «Что же касается»; "X said (in Y):" «X сказал (в «Y»):» without quotation marks; "studied
  with" «занимался у», "read (X) with" «читал (X) у», "heard X / heard from X" «слушал X / слушал у X», "transmitted
  from" «передавал от», "related from" «передал от», "gave him a licence" «дал ему разрешение»; "took the chair"
  «занял кафедру»; a muʿīd "repetitor" «муид»; "short chains" «высокие иснады»; "the two sciences of principles" «обе
  науки об основах»; "inheritance shares" «доли наследства»; "scrupulous" «богобоязненно осторожный»; "Mecca the
  Ennobled" «Почитаемая Мекка»; a madrasa with its article («в аш-Шайхунийе», «в аль-Масрурийе»); "Of his poetry:" «Из
  его стихов:», "His are these lines:" «Ему принадлежат такие строки:»; "with bāʾ" «через ба»; years in figures «в 414
  году», dates «в ночь на пятницу, первого джумады аль-уля 697 года». The notes: "The print has X" «В издании «X»»,
  "The print's heading" «Заголовок в издании», "Vowels of X are ours" «Огласовка X наша», "the scan" «скан», "(dots)"
  «(по точкам)». Names: jj «джж» by hand where the script gives «дждж» (Ибн аль-Хаджж, Ибн ан-Наджжар, аз-Заджжаджи),
  -Allāh joined (Хавтуллах, Саадуллах, Атауллах, Хибатуллах, Вахбатуллах), Ибн аль-Базиш, ад-Димьяти, Ибн аль-Лятти;
  Tashīl «ат-Тасхиль». Places: Хаэн, Гуадис, Эльвира, Ронда, Баса, Херес, Сеута, Кесада, Тлемсен, Бона, Велес
  (Баллиш), Сильвес, Беха, Малатья, Алеппо, Иерусалим.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 3: entries 239–351, following the part 1 bullet above): "the very
  learned" (al-ʿallāma) «великий знаток»; "the hadith master" (ḥāfiẓ) «хафиз»; "gave legal opinions / fatwās" «давал
  фетвы»; "assistant teacher" «помощник преподавателя»; "the two principles" «две науки об основах»; "the Book [of
  Sībawayh]" «„аль-Китаб“ [Сибавейхи]»; "I say:" «Я говорю:»; "End of quotation." «Конец цитаты.»; "a juzʾ" «джуз»;
  "the history of Granada" «„История Гранады“»; brackets of the English kept («[Ибн аль-Хатиб] сказал»). The notes: "p. N:"
  «С. N:», "«X» as printed" ««X» — так в издании», "printed in figures, ٧٩٩, and kept so" «напечатан цифрами, ٧٩٩, и так
  сохранён», "transcribed / written as printed" «передано / написано как в издании», "the English follows it" «перевод
  следует этому», "no. 1456" «№ 1456», tāʾ marbūṭa «та марбута», ẓāʾ «за (ظ)». Places: Альхесирас (al-Jazīra), Альмерия,
  Аркос, Кутанда, Мекнес, Сфакс, Нефта, Тозер, Дамиетта, Пандж-Дих, Дияр-Бакр, Ахваз.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 2: entries 131–238, following the part 1 bullet above): "I say:"
  «Я говорю:»; "The History of Granada says:" «В «Истории Гранады» сказано:»; a book of Classes «Табакат …»
  («Табакат грамматистов», «Табакат чтецов Корана»), the author's "Greater Classes / Ṭabaqāt" «Большие табакат», a
  class «табака»; "recited to me / us" «продекламировал мне / нам»; "the great scholar" «великий учёный», "the very
  learned" «учёнейший»; "vizier" «визирь»; "the language" beside "Arabic" «лексика» («арабский язык и лексика»); in
  spelling glosses «с фатхой на ха без точки», «ба с одной точкой», «шин с точками», «удвоенный нун», and ḍād / ẓāʾ /
  hāʾ «дад (ض) / за (ظ) / ха (ه)» where they could be confused; "no. 134" «№ 134». The notes: "written so" «так и
  написано», "vowels uncertain" «огласовка не установлена», "the reading uncertain" «чтение не установлено», "printed
  in figures, ٥١٩, and kept so" «напечатан цифрами, ٥١٩, и так и сохранён», "which the English follows" «которой
  следует перевод». Names: Ибн Сида (Ibn Sīdah, not the script's «Сидах»), Сайф ад-Даула and Адуд ад-Даула (as on the
  pages), «Тарих аль-Ислам» (Islām by hand). Places: Гранада, Малага, Альмерия, Дения, Валенсия, Эвора, Танжер,
  Хатива, Калатрава, Ньебла, Эсиха, Морон, Велес-Малага, Пурчена, Баэса, Толедо, Бурса, Хама, Асуан, Кус, Забид,
  Казарун, Майяфарикин, Ирбиль, Самарра.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 4: entries 352–500, following the part 1–3 bullets above):
  "the rational (and the transmitted) sciences" «рациональные (и передаваемые) науки»; al-maʿānī, al-bayān, al-badīʿ
  «маани, баян, бади»; "Miṣr" «Миср» (not «Египет», which is "Egypt"); "in the decade of 640" «в 640-х годах»,
  "780-odd" «780 с лишним»; "market inspector" «рыночный смотритель»; "the Sacred Mosque" «Запретная мечеть», "the
  Sanctuary" «Святыня»; caliphs' titles joined and undeclined after the declined name («аль-Каим би-амри-ллах», «сына
  ан-Насира ли-дини-ллах», «ар-Ради би-ллах»); "proof-texts" (shawāhid) «свидетельства»; qāf named with its letter,
  «каф (ق)», since «каф» is also kāf; the word mart (Abū Miḥlam) «„март“», quoted where it is named as a word. Names:
  аль-Баали (al-Baʿlī), аль-Хорезми (al-Khwārazmī), аль-Каллявси, Ибн Аби аль-Азхар. Places: Эстепона, Гвадалахара,
  Сидония, Льейда (Лерида in the notes, as the English), Бадахос, Лиссабон, Мардин, Манбидж, Триполи Сирийский,
  Кесария, ар-Рамля, Биджая, Газна, Тус, Бухара.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 6: entries 625–782, following the Nuzha bullets): "X said:"
  «X сказал:», "The author of al-Durar said" «Автор „ад-Дурар“ сказал:», "X mentions him" «Его упоминает X»; "gave him
  a licence" «дал ему разрешение»; a sharḥ «комментарий к „…“» (Qurʾān commentary «толкование Корана»); "the Greater
  Ṭabaqāt" «„Большие Табакат“»; the repetitor (muʿīd) «муид»; spelling glosses by the vowel's name («с даммой на ха с
  точкой, затем ра без огласовки, затем фа»); the notes: "written so" «так и написано», "doubtful" «сомнительно»,
  "vowels a guess" «огласовка — догадка», "vocalisation uncertain" «огласовка не установлена», "no. 678" «№ 678».
  Places: Хатива (Játiva), Гуадикс, Хаэн, Оргива, Андуджар, Мурсия, Альмерия, Альхесирас, Беха. al-Maʿbadī
  «аль-Маабади», kept apart from «аль-Мабади» (the term course).
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 7: entries 783–940, following the part 1–6 bullets above): the
  notes: "kept in the Arabic" «сохранено в арабском тексте», "perhaps read X" «возможно, следует читать X», "read X"
  «прочитано X»; "the Rāfiḍa" «рафидиты», "the Umayyad Mosque" «мечеть Омейядов», kāf named «каф (ك)» beside «каф (ق)».
  Names: aw as «ав» by the script (аль-Амаш, аль-Авфи, аль-Хавфи, ат-Тавхиди, Абу Авн), the Buyids «Муайяд ад-Даула»,
  «Рукн ад-Даула», «Фахр ад-Даула», Тузун (Tūzūn, as the people page says the Bughya writes it), Барзавейх, аль-Ахфаш
  Младший where the English says "the Younger". Places: Уэска, Лоха, Хеврон, Убеда, Райя, Джазират Шукр, Джазират
  Тариф, Кали Каля, Дияр Бакр.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 15: entries 2074–2205, following the part 1–7 bullets above): the
  Follower (tābiʿī) «табиин»; "the Feast of Fast-Breaking" «праздник разговения»; "boon companion" «сотрапезник»; the
  Ustādār «устадар»; "rajaz poems" «поэмы размером раджаз»; a sharḥ «комментарий к „…“» throughout the part;
  "the sciences of meanings and of eloquence" «науки маани и баян»; Ibn Iyāz «Ибн Ияз», Makkī ibn Rayyān «Макки ибн
  Райян». Places: Ориуэла, Мурвьедро (Murbayṭar), Альсира (Jazīrat Shuqr, «Джазират Шукр»), Ларанда, Тудела,
  Санта-Мария, Тозер, Баса.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 14: entries 1912–2073, following the part 1–7 bullets above):
  "generation" (ṭabaqa) «табака» («в четвёртой табаке грамматистов Кайруана»); "syntax" / "syntactic analysis"
  (iʿrāb) «иъраб»; "the science of meanings" «наука маани», "the sciences of meaning and eloquence" «науки смыслов и
  красноречия»; "legal theory" «основы права»; "the Followers" «табиины»; "the followers of ray (the Ḥanafīs)» «люди
  мнения»; "deputy judge" «заместитель судьи», "judge of the army" «войсковой судья»; "Shaykh al-Islām" «Шейх
  аль-Ислам»; "nunation" «танвин»; "with the undotted ʿayn" «через айн без точки», "with a on the jīm" «с фатхой на
  джиме»; a pen «перо» (not «калам», beside «калям»). Names: Фиррух (Fīrruh), Ибн ат-Тайлясан, Ибн аль-Муставфи,
  Мураджжа / Муарридж / Муфарридж (jj «джж»), Маммавейх / Маттавейх / Сальмавейх, ар-Раййи / аль-Хуваййи (yy by the
  script), Каанаб (Qaʿnab, like Кааб), Кавсун, Ним аль-Халяф (Niʿm), Eve «Хавва». Places in the text: Хой, Каср Абд
  аль-Карим, Баальбек, Сивас, Малатья, Марракеш, Бадахос, Эсиха, Херес, Сильвес, Биджая, Мерв ар-Руд, Шираз, Тебриз.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 12: entries 1594–1758, following the part 1–7 bullets above):
  "Print's footnote" «Сноска издания», "the manuscript" (al-aṣl) «рукопись»; "The entry has only its heading" «Статья
  состоит только из заголовка»; "syndic" (naqīb) «накиб» («накиб поэтов», «накиб потомков Али»); a khānqāh «ханака»;
  "the Old Mosque" «Старая мечеть»; "Between the Two Palaces" «Между двумя дворцами»; "timekeeping" «наука о времени»;
  "inspector of the army" «надзиратель войска»; "decipherer" «дешифровщик»; "notary witnesses" «нотариальные
  свидетели»; pun glosses kept as the English gives them («превосходство (табриз)», «сочинение (атф, а также
  доброта)»); kāf / qāf in spelling glosses «на кафе, ك» / «на кафе, ق», dāl / dhāl «даль без точки» / «заль с точкой».
  Names: Ибн Аби Рукаб (Rukab, as the current English), Халяф (Khalaf, by the script and the people pages), Нум
  аль-Халяф (Nuʿm, as this part's English), аль-Маляки (al-Mālaqī, by the script, beside the place Малага), аль-Халяби,
  аз-Зинджани (the people page), Ибн Сида, Ибн аль-Базиш, Ибн Бархан, ат-Тавхиди, Ала ад-Дин (ʿAlāʾ al-Dīn) beside
  аль-Аля (al-ʿAlāʾ alone), Насруллах / Фадлуллах / Зиядатуллах / Хибатуллах (Allāh joined), Хаскавейх, Кура
  ан-Намль, Ибн аль-Катта, Абу аль-Юмн аль-Кинди. Places: Приего (Bāgha), Майорка, Конья, Рум, Баакуба, Кальваз, Рас
  Айн, Дарайя, Исна, Дувин (as the English, Duwīn), Тебриз, Мерв, Баса, Кесада, Гуадикс, Сале, Тинмал, Такрур.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 10: entries 1244–1421, following the part 1–8 bullets above): in an
  isnād "X told us" «X рассказал нам» (as the Nuzha), "X related to us" «X передал нам», "wrote to me, from X" «написал
  мне — от X»; "Al-Bulgha / Al-Durar says:" «В «аль-Булге» / «ад-Дурар» сказано:»; "the Maker" (al-ṣāniʿ) «Создатель»,
  "handiwork" (ṣunʿ) «создание», so the ḥadīth reads «Аллах — создатель всякого создающего»; "the great mosque" of a
  town «соборная мечеть», "the Great Mosque of Aleppo / of Miṣr" «Великая мечеть», "the Mosque of ʿAmr" «мечеть
  Амра»; "the Manṣūrī Hospital" «Мансурийская больница»; "confidential secretary" «тайный секретарь»; Transoxiana
  «Мавераннахр»; the Almoravids «Альморавиды»; Tīmūr Lang «Тимур Ланг»; spelling glosses as part 8 («с гласным у
  после ха с точкой»), "a single b" (not doubled) «неудвоенный ба», "the undotted s" «син без точек». Names: Ṣāʿid
  «Саид» (falls together with Saʿīd), Сальмавейх, Шуайб ибн Абяд аль-Авраби, Абу Мадьян, аль-Лавши, Риби ибн Хираш,
  Ибн Аби ад-Дав; Iṣlāḥ in titles «Ислях» by the script («Ислях аль-мантик», «Тахзиб аль-Ислях»). Places: Сантарен
  (Santarém), Лерида (where the English writes Lérida), Осуна, Унда, Сирякус, Самхуд, Кифт, Кина, Даманхур, Алус,
  Синдж, Каср Хаджжадж, аль-Бира.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 11: entries 1422–1593, following the part 1–7 bullets above):
  "X says" of a book («Al-Durar says», «The History of Granada says», «Al-Ṭāliʿ al-saʿīd says», «Al-Bulgha says») «В «X»
  сказано:»; "Battle-Days (of the Arabs)" «дни сражений (арабов)»; "the Antichrist" «Даджжаль»; "held a teaching seat"
  «вёл занятия»; "high police command" «высшая полиция»; "attested / notary witness" «признанный / нотариальный
  свидетель»; "epistolographer" «составитель посланий»; the notes: "kept in the Arabic" «что сохранено в арабском
  тексте», "(so, in the genitive)" «(так, в джарре)», "the print has no Qurʾān brackets; ﴿﴾ are added here" «в издании
  нет коранических скобок; ﴿﴾ добавлены здесь». Titles in -ия decline to -ии («к „Альфии“», «к „аш-Шафии“»), in -ийя to
  -ийе («в аш-Шатибийе»). Names: Ибн Аби Рукаб, Ибн Саййид ан-Нас, ас-Саййид, Ибн Фиррух, Зиядатуллах, Ибн Бархан.
  Places: Альсира (Jazīrat Shuqr), Сегура, Эсиха, Махдия, Аден, Исфараин, Тверия, Кайруан, Бильбайс, Исна, Самхуд,
  Бамбан, Дунайсир, Мардин, Хама.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 13: entries 1759–1911, following the part 1–7 bullets above):
  "the Successors" «табиины»; "Shaykh al-Islām" «шейх аль-ислам»; "the Seven Readers" «семь чтецов»; "the two Ṭāʾīs"
  «два таийца»; "the land of the Rūm" «земли Рума»; "the master X" (al-ustādh, a title) «наставник X», "a master
  grammarian" «мастер-грамматист»; "So far X." «Конец слов X.»; the grammar riddles with the terms (фаиль, мафъуль,
  мубтада, хабар, рафъ / насб / джазм, «двухпадежное», «танвин»). The notes: "here stands the heading «…»" «здесь
  стоит заголовок «…»», "the corrector's footnote reads" «сноска корректора гласит», "so in the margin of the
  manuscript" «так на полях рукописи», "a blank in the manuscript" «пропуск в рукописи». Names: ʿAlāʾ al-Dīn «Ала
  ад-Дин» (as parts 2, 3, 8; al-ʿAlāʾ «аль-Ала»), Ibn Buwayh «Бувайх», Fannākhusraw, al-Shaṭṭanawfī «аш-Шаттанавфи»,
  al-Thaʿlabī «ас-Саалаби», Ibn Juzayy «Ибн Джузайй», al-Uzhiyya «аль-Узхийя» (by hand: the script gives «ж»), Iṣlāḥ
  «Ислях» (by the script). Places: Хеврон, Кифт, Асьют, Ухаза, Таиз, Ньебла.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, part 16: preface, introduction, closing, appendix, places, following the
  Nuzha and part 1–7 bullets above): the chains: "X told us" (ḥaddathanā) «X рассказал нам», "X informed us"
  (akhbaranā) «X сообщил нам», "from X" «от X»; "by hearing" «путём слушания», "by reading" «путём чтения», "by licence"
  «по разрешению», "by permission" (idhnan) «с позволения», "by word of mouth / from his own mouth" «устно», "in
  writing" «письменно», "by dictation / dictating" «под диктовку / диктуя», "by handing over the book" «путём передачи
  книги», "as I read to him / as it was read to him" «когда я читал ему / когда ему читали», "being present as a
  child" «присутствуя ребёнком», "(Another chain:)" «(Другая цепь:)», "(change of chain)" «(смена цепи)», "two degrees
  higher" «на две ступени выше», "with a higher chain" «с более высокой цепью», "handed down by grammarians at every
  link of its chain" «передан грамматистами на каждом звене его цепи», "counted them off in my hand" «отсчитал их на
  моей руке»; the blessing formulas between commas, as in the Nuzha; the author's Musalsalāt «„Мусальсалят“», his
  Greater Ṭabaqāt «„Большие табакат“». The appendix: letter headings «Алиф», «Ба», «Та», «Са (ث)», «Джим», «Ха без
  точки», «Ха с точкой», «Даль», «Заль», «Ра», «Зай», «Син», «Шин», «Сад», «Дад (ض)», «Та (ط)», «За (ظ)», «Айн»,
  «Гайн», «Фа», «Каф (ق)», «Каф (ك)», «Лям», «Мим», «Нун», «Ха (ه)», «Вав», «Я»; spelling keys «через удвоенный ба и
  заль с точкой», «с фатхой на зай», «с касрой на сине»; "they come below" «они приводятся ниже»; a vowel-length pair
  Cyrillic cannot show named by its alif («ас-Сагани, с алифом … ас-Сагани, без алифа»). Places: Беха (Beja,
  Portugal) beside Беджа (Béja, Tunisia), Кус (Qus and Qūṣ), Васит, Забид, Медина-Сидония, Эль-Ксар-эль-Кебир,
  Нисибин, Бост, Хой, Кум, Тикрит, Верхний Египет.
- Bughyat al-wuʿāt (tabaqat, 13 December 2026, the sixteen parts merged and evened out; where the Bughya bullets above
  differ, this one decides; it supersedes part 14's «науки смыслов и красноречия» and its stray » after "Ḥanafīs)"):
  formulas: "X said:" «X сказал:», "X says:" of a person «X говорит:», "<a book> says:" «В «…» сказано:»; "took from"
  «учился у» ("took X from" «перенял X у»); "related from" «передал от», "transmitted from" «передавал от»; "read (X)
  with" «читал (X) у»; "Among / Of his verse:" «Из его стихов:», "He has these lines / verses:" «Ему принадлежат такие
  строки / стихи:»; "I say:" «Я говорю:»; "End of quotation." «Конец цитаты.»; "on the eve of" «в ночь на»; "or, it is
  said," «или, как говорят,»; "kept close to" «был неотлучно при»; "with its chain" «с иснадом» ("with his chain" «со
  своим иснадом»); a capital after the colon that opens quoted words, as the Nuzha (lower case after a colon that opens
  a list); the blessing formulas between commas; the Qurʾān «[Коран 2:23]». Terms: "grammar", the science of naḥw, is
  «нахв» in both books («грамматика» only for a grammar that is not naḥw; the Nuzha's entries 34–181 still write
  «грамматика» and are to follow); a sharḥ «комментарий к „…“» (a Qurʾān commentary, tafsīr, «толкование»); "the very
  learned" (al-ʿallāma) «великий знаток», "the most learned" «учёнейший», "the great scholar" «великий учёный»; the
  author's Greater Ṭabaqāt «„Большие табакат“» («Больших табакат»: the adjective declined, табакат not); "legal theory"
  «основы права», "legal theorist" «знаток основ права»; "disputed questions" «спорные вопросы»; "hadith master" and
  "ḥāfiẓ" «хафиз»; "renunciation" (zuhd) «отречение от мира», "asceticism" «аскетизм»; "the rational sciences"
  «рациональные науки»; "the Feast of Breaking the Fast" «праздник разговения», "of the Sacrifice" «праздник
  жертвоприношения»; "the sciences of meanings and eloquence" «науки маани и баян»; ṭabaqa «табака» where the English
  says class, «поколение» where it says generation. Titles: a book's own one-word title keeps its Arabic article also
  where the English says "the Kashshāf" («ат-Тасхиль», «аль-Кашшаф», «аль-Мугни», «аль-Минхадж», «аль-Ислях»,
  «аль-Макамат»); a genre word for someone's book follows the English («в своей „Рихле“», «его „Амали“»); «Альфия»,
  «Кафия», «Шафия» without it (Style above); a title in -а/-я is declined like «Альфии» («в „аль-Мукаффе“», «к
  „аль-Луме“», «в „ас-Сыле“»), a title of several words is not; al-Ṣila of Ibn Bashkuwāl and of Ibn al-Zubayr
  «ас-Сыла»; al-Lumaʿ «аль-Лума». The notes: "The print has X" «В издании X»; "read X" «прочитано X», "perhaps read"
  «возможно, следует читать»; "«X» as printed" «„X“ — так в издании», "written as printed" «написано как в издании»;
  "kept in the Arabic" «сохранено в арабском тексте»; "the vowels are ours" «огласовка наша», "uncertain" «не
  установлена», "doubtful" «сомнительна», "a guess" «догадка»; "the print's footnote" «сноска издания», "the
  corrector's footnote" «сноска корректора». Spelling glosses by the vowel's name on the letter («с фатхой на зае»,
  «с даммой на ха с точкой», «с касрой на сине», «без огласовки на нуне», «через ба»), never «с гласным а»; a letter
  name after «на» declined (зае, миме, нуне, кафе, ляме). Names: one person, one form, as the people pages, then the
  script (l before a «ля», aw «ав», no ъ): ас-Силафи, аль-Маляки, Аля ад-Дин (as аль-Аля), Абу Яля, Халяф, аль-Ляхми,
  аль-Халяби, аш-Шалявбин, ас-Сулями, аль-Хавляни, аль-Булькини, аль-Муалля, Джаляль ад-Дин, Салях ад-Дин (ас-Салях
  ас-Сафади), аль-Аляви, Ибн аль-Муставфи, Ибн аль-Джавзи, ат-Тавхиди, Ибн Аби Рукаб, Ибн Ияз, and Маслама as the Nuzha;
  where the English differs from a people page, or itself writes a name two ways (ад-Дабуси / ад-Даббуси), the English
  (Барзавейх 793, Тузун 809, аль-Абкаси 2163), as the other languages do. Places: one
  form for one place: Гуадикс, Алеппо, Льейда (Lleida and Lérida), Хатива (Játiva), Эвора, Сицилия, Магриб, Беха (Beja)
  beside Беджа (Béja), Бост, Сирьякус.
- Since 16 December 2026 the Nuzha writes «нахв» for the science of naḥw (was «грамматика», 108 places), as the Bughya does; «грамматист» stays for "grammarian" in both books.
