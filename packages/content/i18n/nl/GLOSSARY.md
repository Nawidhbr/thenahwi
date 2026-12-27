# Nederlandse woordenlijst (nl)

Gebruik deze woorden overal: de begrippen en hun toetsen, de lessen van alle boeken, de interface en (later) de
encyclopedie. De lopende tekst gebruikt de vaktermen uit de kolom "In de tekst". Wie op zo'n woord tikt, krijgt een
pop-up met het gewone woord (kolom "Pop-up"; een streepje: geen pop-up). De pop-ups komen in
`packages/content/glossary/nl.json` (nog niet geschreven); houd dat bestand in de pas met deze lijst. De indeling volgt
de Engelse bronlijst, `packages/content/i18n/GLOSSARY.md`: Stijl, Woorden onder dezelfde koppen, Keuzes.

## Stijl

- Voor Nederlandse en Vlaamse moslimstudenten en lezers van islamstudies: helder, gewoon Nederlands, korte zinnen,
  actieve vorm. In de interface "je" (zoals een moderne Nederlandse site); in de lessen onpersoonlijk of "we", en "je"
  waar het Engels de lezer aanspreekt. Nooit "u" tegen de lezer; mensen in de verhalen spreken elkaar wel aan met "u"
  (zie Keuzes, 2026-12-13).
- **De Arabische vakterm leidt.** Waar het Engels een getranslitereerde term schrijft (fāʿil, mubtadaʾ, khabar, iʿrāb,
  rafʿ, maṣdar, muḍāriʿ, bāb, ḥāl, tamyīz, iḍāfa), schrijft het Nederlands dezelfde term, zonder tekens:
  fa'il, mubtada', khabar, i'rab, raf', masdar, mudari', bab, hal, tamyiz, idafa. Waar het Engels een Engels woord
  gebruikt (noun, verb, particle, sound, weak, pattern, governor, adjective), staat het Nederlandse woord van deze
  lijst. Waar een term voor het eerst in een les wordt uitgelegd, krijgt hij één keer de Nederlandse uitleg erbij:
  "de fa'il (de doener: wie de handeling verricht)", "de mubtada' (het onderwerp waarmee de zin begint)".
- Nederlandse schooltermen alleen waar ze echt passen, en dan naast de Arabische term: lijdend voorwerp (maf'ul
  bihi), onovergankelijk / overgankelijk (lazim / muta'addi), actief / passief, enkelvoud / tweevoud / meervoud,
  gebiedende wijs, bijvoeglijk naamwoord. Geen naamvallen (nominatief, accusatief, genitief) voor raf', nasb, jarr:
  die toestanden heten bij hun Arabische naam. "Onderwerp" is alleen de uitleg van de mubtada', nooit die van de fa'il
  (zie Keuzes).
- **Lidwoord.** Arabische vaktermen krijgen "de" (de fa'il, de mubtada', de khabar, de i'rab, de raf', de masdar, de
  mudari', de bab, de hal, de idafa, de mudaf, de tanwin, de sukun, de hamza); de Nederlandse woorden hun eigen
  lidwoord (het naamwoord, het werkwoord, het partikel, het patroon). Meervoud van een Arabische term met -s of
  -'s (de babs, de kalima's, de fa'ils), of met het Arabische meervoud waar het Engels dat geeft ('awamil, tawabi').
- **Geen tekens op Latijnse letters** die het Nederlands niet heeft: geen ā ī ū ṣ ḍ ṭ ẓ ḥ; 'ayn en hamza worden een
  rechte apostrof ' (i'rab, mubtada', 'amil, Ibn Ajurrum). Het Nederlands houdt ë ï é (geïnspireerd, reeël). De site
  haalt losse tekens weg bij het tonen, maar schrijf ze goed.
- **Arabisch blijft Arabisch**: elk Arabisch woord, voorbeeld en vervoegde vorm wordt precies overgenomen, met
  tashkil, nooit overgetypt. Transliteraties van voorbeelden zoals in het Engels, zonder tekens, de betekenis tussen
  aanhalingstekens: qama Zaydun "Zayd stond op". Uitgangen staan erbij (Zaydun, Zaydan, Zaydin).
- Patronen op de wortel ف ع ل (فَعَلَ يَفْعُلُ); de babs bij hun voorbeeldwerkwoord ("de bab van nasara"); de
  vermeerderde vormen bij hun masdar (if'al, taf'il, mufa'ala …), nooit met Westerse nummers als het Engels die niet
  geeft.
- **Namen** zoals in het Engels, zonder tekens, het lidwoord al- klein (al-Zanjani, al-Jurjani, al-Birgivi), aan het
  begin van een zin met hoofdletter: Sibawayh, Ibn Malik, Ibn Hisham, Ibn Ajurrum, al-Khalil, al-Kisa'i. Zayd en 'Amr
  blijven zoals ze zijn. Allah is "God" (in een citaat of formule "Allah" waar het Engels "Allah" schrijft), al-nabi
  "de Profeet"; zegenwensen: "zegen en vrede zij met hem", "moge God hem genadig zijn".
- **Titels van boeken**: het Nederlandse "de" vervangt het Arabische al-, de rest zoals in het Engels: de Ajurrumiyya,
  de Alfiyya, de Amthila, de Bina', de Maqsud, de 'Awamil, de Mizan, de Kafiya, de Shafiya, de Lamiyya, de Izhar, de
  Marah al-arwah, de Hidaya, de Qatr al-nada; "in de Ajurrumiyya", "van de Alfiyya". Al-Mabadi' houdt "al-" en heeft
  geen lidwoord ("in al-Mabadi'"). Een titel die een Engelse omschrijving is, wordt vertaald.
- **Typografie**: aanhalingstekens "…" (in de JSON: “…”), daarbinnen '…' (‘…’); gedachtestreepje – met spaties;
  rechte apostrof ' ook in "zo'n", "madrasa's". Data zoals in het Engels: "723/1323"; "d." wordt "gest.", "c." wordt
  "ca."; eeuwen als "de 8e/14e eeuw". Geen markdown in JSON-teksten.
- **Vormen die zonder tekens gelijk worden.** Waar twee vormen of letternamen zonder tekens hetzelfde zouden lezen en
  geen betekenis ernaast ze onderscheidt, staat een kort woord tussen haken: "[tweevoud]" (qama [tweevoud]
  al-Zaydani, lan yadriba [tweevoud]), "[meervoud]" (la yansuru [meervoud]), "[met alif]" (nasarna [met alif] = wij
  hielpen, fa'ala [met alif] = faa'ala, nusra [met alif] = fu'la), "[met lange i]", "[met lange u]", "[met waw]";
  in toetsopties ook "(met lange a)", "(met lange i)". Letters: ha' (de zware h) = ح, ha' (de lichte h) = ه, de
  zware ta' = ط naast de ta' = ت, za' (de zware z) = ظ, dad (de zware d), sad (de zware s) waar nodig.
- **Gereserveerde woorden** (een pop-up herkent het woord overal, dus niet in de gewone betekenis gebruiken):
  - "kalima" en "kalam" alleen als vaktermen; een gewoon woord is een "woord", een uitspraak een "uitspraak";
  - "khabar" alleen voor het gezegde van de mubtada', nooit voor nieuws ("nieuws", "bericht");
  - "hal" alleen voor de toestandsbepaling (een gewone toestand is een "toestand", "staat", "situatie");
  - "bab" alleen voor de vervoegingsklasse en een hoofdstuk dat het boek zelf Bab noemt; een gewoon hoofdstuk is een
    "hoofdstuk";
  - "patroon" alleen voor de wazn (een gewoon patroon is een "vast verloop", "regelmaat");
  - "regeerder" en "regeren" alleen voor de 'amil en zijn werking;
  - "gaaf" en "zwak" alleen voor sahih en mu'tall; voor gewone sterkte "krachtig", "stevig", "minder sterk".

## Woorden

### De twee wetenschappen en de uiting

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | de sarf (de wetenschap van de sarf) | vormleer: hoe een woord gevormd wordt |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | de nahw (de wetenschap van de nahw) | zinsleer: de zin en de uitgang van het woord |
| The word | الكَلِمَةُ | de kalima (mv. kalima's) | één woord met één betekenis |
| Speech (a complete statement) | الكَلَامُ | de kalam | een volledige uitspraak |
| Utterance | اللَّفْظُ | de uiting (lafz) | — |
| Compound | المُرَكَّبُ | samengesteld (uit meer dan één woord) | — |
| Conveying a complete meaning | المُفِيدُ | met een volledige betekenis (mufid) | — |
| By convention (of the Arabs) | بِالوَضْعِ | volgens afspraak (van de Arabieren) | — |
| Conjugation (deriving the forms) | التَّصْرِيفُ | de vervoeging (tasrif) | — |
| A conjugation table, paradigm | الأَمْثِلَةُ، التَّصْرِيفُ | de vervoegingstabel, het paradigma | — |
| Usage heard / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | gehoord (sama'i) / naar analogie (qiyasi) | — |

### De soorten woord

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The noun | الاِسْمُ | het naamwoord (ism) | — |
| The verb | الفِعْلُ | het werkwoord (fi'l) | — |
| The particle | الحَرْفُ | het partikel (harf; mv. partikels) | — |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | een partikel dat een betekenis brengt | — |
| Sign (mark) of a kind | العَلَامَةُ | het kenteken | — |
| Nunation | التَّنْوِينُ | de tanwin | de n-klank aan het eind (-un, -an, -in) |
| The article al- | الأَلِفُ وَاللَّامُ | het lidwoord al- (alif en lam) | — |
| The particles of khafḍ (prepositions) | حُرُوفُ الخَفْضِ، حُرُوفُ الجَرِّ | de partikels van de khafd (van de jarr) | voorzetsels |
| The particles of oath | حُرُوفُ القَسَمِ | de partikels van de eed | — |
| The quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | de vrouwelijke ta' met sukun | — |
| Definite (maʿrifa) | المَعْرِفَةُ | bepaald (ma'rifa) | — |
| Indefinite (nakira) | النَّكِرَةُ | onbepaald (nakira) | — |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | het voornaamwoord (damir) | — |
| The proper name | العَلَمُ | de eigennaam ('alam) | — |
| The demonstrative | اسْمُ الإِشَارَةِ | het aanwijzend naamwoord | — |
| The vague noun | الاسْمُ المُبْهَمُ | het vage naamwoord (mubham) | — |
| The relative noun | الاسْمُ المَوْصُولُ | het betrekkelijk naamwoord (mawsul) | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | mannelijk / vrouwelijk | — |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى / الجَمْعُ | enkelvoud / tweevoud / meervoud | — |
| The sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | het gave mannelijk meervoud | meervoud op -una / -ina |
| The sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | het gave vrouwelijk meervoud | meervoud op -at |
| The broken plural | جَمْعُ التَّكْسِيرِ | het gebroken meervoud | meervoud met een andere vorm |
| The five nouns | الأَسْمَاءُ الخَمْسَةُ | de vijf naamwoorden | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | de vijf werkwoorden | — |
| The diptote | مَا لَا يَنْصَرِفُ، غَيْرُ المُنْصَرِفِ | het naamwoord zonder tanwin (diptoot, ghayr al-munsarif) | — |

### Wortel en patroon

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The morphological scale (faʿala) | المِيزَانُ الصَّرْفِيُّ | de mizan (de weegschaal van de sarf) | het patroon op ف ع ل |
| The bare form | المُجَرَّدُ | de kale vorm (mujarrad) | alleen de stamletters |
| The augmented form | المَزِيدُ | de vermeerderde vorm (mazid) | stamletters met toegevoegde letters |
| Root letters / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | de stamletters / de toegevoegde letters | — |
| The fāʾ, ʿayn and lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | de fa', 'ayn en lam van het werkwoord (eerste, tweede, derde stamletter) | — |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | drieletterig / vierletterig | — |
| Conjugation class (bāb) | البَابُ | de bab (mv. babs) | vervoegingsklasse |
| Pattern (wazn) | الوَزْنُ | het patroon (wazn) | — |
| Form (ṣīgha) | الصِّيغَةُ | de vorm (sigha) | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | de klinker (haraka) / met klinker / zonder klinker (met sukun) | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … الشَّدَّةُ | de fatha, de damma, de kasra, de sukun, de shadda | — |
| The model verb (the weighed word) | المَوْزُونُ | het gewogen woord (mawzun) | — |
| Regular (forms of a table) | المُطَّرِدُ | regelmatig | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | de keelletters | — |
| Attached form / attachment | المُلْحَقُ / الإِلْحَاقُ | de aangehechte vorm (mulhaq) / de aanhechting (ilhaq) | — |
| The meanings of the bābs | التَّعْدِيَةُ … مُبَالَغَةُ اللَّازِمِ | overgankelijk maken, vermenigvuldigen, wederkerigheid, meegaandheid (mutawa'a), moeite, versterking van het onovergankelijke | — |
| The eight divisions | الأَقْسَامُ الثَّمَانِيَةُ | de acht indelingen | — |

### Het werkwoord en zijn tijden

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The past tense | الفِعْلُ المَاضِي | de madi (de verleden tijd) | — |
| The present–future tense | الفِعْلُ المُضَارِعُ | de mudari' (de tegenwoordige-toekomende tijd) | werkwoord van nu en straks |
| The imperative | فِعْلُ الأَمْرِ | de gebiedende wijs (amr) | — |
| The prohibition | النَّهْيُ | het verbod (nahy) | — |
| The negation / of the past (lam) | النَّفْيُ / الجَحْدُ | de ontkenning (nafy) / de ontkenning van het verleden (jahd) | — |
| The question | الاسْتِفْهَامُ | de vraag (istifham) | — |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | actief (ma'lum, ma'ruf) / passief (majhul) | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | onovergankelijk (lazim) / overgankelijk (muta'addi) | — |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | de derde persoon (gha'ib) / de tweede persoon (mukhatab, hadir) / de eerste persoon (mutakallim) | — |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ (أَنَيْتُ) | de voorvoegsels van de mudari' (anaytu) | — |
| The nūn of emphasis, heavy / light | نُونُ التَّوْكِيدِ الثَّقِيلَةُ / الخَفِيفَةُ | de nun van nadruk, zwaar / licht | — |
| Absolute denial (lam) | جَحْدٌ مُطْلَقٌ | de absolute ontkenning | — |
| Comprehensive denial (lammā) | جَحْدٌ مُسْتَغْرِقٌ | de alomvattende ontkenning | — |
| Negation of the present (mā) | نَفْيُ الحَالِ | de ontkenning van het heden | — |
| Negation of the future (lā) / emphatic (lan) | نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | de ontkenning van de toekomst / de nadrukkelijke ontkenning van de toekomst | — |
| Command / prohibition to the absent | أَمْرُ الغَائِبِ / نَهْيُ الغَائِبِ | gebod / verbod aan de afwezige (derde persoon) | — |
| Command / prohibition to the one present | أَمْرُ الحَاضِرِ / نَهْيُ الحَاضِرِ | gebod / verbod aan de aanwezige (tweede persoon) | — |
| The verb of wonder | فِعْلُ التَّعَجُّبِ | het werkwoord van verwondering ("hoe … !") | — |
| The ghābir | الغَابِرُ | de ghabir (oude naam van de mudari') | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | het volledige / het onvolledige werkwoord | — |

### Gaaf en zwak

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The sound verb | الصَّحِيحُ | gaaf (sahih) | zonder zwakke letter |
| The weak verb | المُعْتَلُّ | zwak (mu'tall) | met een zwakke letter (w, y, a) |
| Wholly sound | السَّالِمُ | volkomen gaaf (salim) | — |
| Doubled | المُضَاعَفُ | verdubbeld (muda'af) | — |
| With hamza | المَهْمُوزُ | met hamza (mahmuz) | — |
| Weak first letter (mithāl) | المِثَالُ | de mithal (zwakke eerste stamletter) | — |
| Weak middle letter (ajwaf) | الأَجْوَفُ | de ajwaf (holle werkwoord: zwakke middelste stamletter) | — |
| Weak last letter (nāqiṣ) | النَّاقِصُ | de naqis (zwakke laatste stamletter) | — |
| Doubly weak (lafīf) | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | de lafif, verbonden (maqrun) / gescheiden (mafruq) | — |
| The weak letters | حُرُوفُ العِلَّةِ | de zwakke letters (w, y, a) | — |
| Change of a weak letter (iʿlāl) | الإِعْلَالُ | de i'lal (verandering van een zwakke letter) | — |
| Assimilation (idghām) | الإِدْغَامُ | de idgham (samentrekking van twee letters) | — |
| Replacing a letter (ibdāl) | الإِبْدَالُ | de ibdal (vervanging van een letter) | — |
| The seven divisions | الأَقْسَامُ السَّبْعَةُ | de zeven indelingen | — |
| Hamza as first / second / third letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | met hamza als fa' / 'ayn / lam | — |
| Doubling (taḍʿīf) | التَّضْعِيفُ | de verdubbeling (tad'if) | — |
| Two like letters / assimilation necessary, permitted, impossible | المُتَجَانِسَانِ / إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | twee gelijke letters / idgham verplicht, toegestaan, onmogelijk | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | bijkomende / oorspronkelijke sukun | — |

### Afgeleide naamwoorden

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The verbal noun | المَصْدَرُ | de masdar (het verbaal naamwoord) | het naamwoord van de handeling |
| The active participle | اسْمُ الفَاعِلِ | het actief deelwoord (ism al-fa'il) | wie het doet |
| The passive participle | اسْمُ المَفْعُولِ | het passief deelwoord (ism al-maf'ul) | wie het ondergaat |
| The derived noun | المُشْتَقُّ | het afgeleide naamwoord | — |
| The maṣdar mīmī | المَصْدَرُ المِيمِيُّ | de masdar mimi (met m-) | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | de sifa mushabbaha (het bijvoeglijk naamwoord dat op het deelwoord lijkt) | — |
| The elative | اسْمُ التَّفْضِيلِ | de overtreffende vorm (ism al-tafdil: meer, meest) | — |
| The noun of time / of place | اسْمُ الزَّمَانِ / اسْمُ المَكَانِ | het naamwoord van tijd / van plaats | — |
| The noun of instrument | اسْمُ الآلَةِ | het naamwoord van het werktuig | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | de intensieve vorm | — |
| The noun of one act / of the manner | بِنَاءُ المَرَّةِ / بِنَاءُ النَّوْعِ | het naamwoord van één keer / van de wijze | — |
| The diminutive | اسْمُ التَّصْغِيرِ | het verkleinwoord (tasghir) | — |
| The relative adjective (nisba) | الاسْمُ المَنْسُوبُ | de nisba (het betrekkingswoord) | — |

### I'rab en bina'

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| Inflection of the ending (iʿrāb) | الإِعْرَابُ | de i'rab | de verandering van de uitgang |
| Fixed ending (bināʾ) | البِنَاءُ | de bina' | een vaste uitgang |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | de vier soorten i'rab | — |
| Inflected / with a fixed ending | المُعْرَبُ / المَبْنِيُّ | mu'rab (met veranderlijke uitgang) / mabni (met vaste uitgang) | — |
| The -u state (rafʿ) / in it | الرَّفْعُ / مَرْفُوعٌ | de raf' / marfu' (in raf') | de toestand op -u |
| The -a state (naṣb) / in it | النَّصْبُ / مَنْصُوبٌ | de nasb / mansub (in nasb) | de toestand op -a |
| The -i state (khafḍ, jarr) / in it | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | de khafd, de jarr / makhfud, majrur | de toestand op -i |
| The jazm / in it | الجَزْمُ / مَجْزُومٌ | de jazm / majzum (in jazm) | de toestand van het werkwoord met sukun |
| The governor / the governed word | العَامِلُ / المَعْمُولُ | de regeerder ('amil; mv. 'awamil) / het geregeerde woord (ma'mul) | wat de uitgang bepaalt |
| Expressed / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | de uitgesproken / de abstracte regeerder | — |
| Explicit noun / pronoun | الظَّاهِرُ / المُضْمَرُ | het expliciete naamwoord (zahir) / het voornaamwoord (mudmar) | — |
| Attached / separate pronoun | المُتَّصِلُ / المُنْفَصِلُ | het aangehechte / het losse voornaamwoord | — |
| Dropping | الحَذْفُ | het weglaten (hadhf) | — |
| Implied (understood) | التَّقْدِيرُ، مُقَدَّرٌ | verondersteld (muqaddar; de taqdir) | — |
| In the place of | فِي مَحَلِّ … | op de plaats van … (fi mahall) | — |
| The effect of governing | العَمَلُ | de werking ('amal) | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | hoorbare / veronderstelde / plaatselijke i'rab | — |
| Of complete / incomplete iʿrāb | تَامُّ الإِعْرَابِ / نَاقِصُ الإِعْرَابِ | met volledige / onvolledige i'rab | — |
| Governed in itself / by following; the followed | مَعْمُولٌ بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | uit zichzelf geregeerd / als volger geregeerd; het gevolgde woord (matbu') | — |
| The six nouns | الأَسْمَاءُ السِّتَّةُ | de zes naamwoorden | — |

### De zin

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The sentence | الجُمْلَةُ | de zin (jumla) | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | de naamwoordzin (jumla ismiyya) | zin die met een naamwoord begint |
| The subject (mubtadaʾ) | المُبْتَدَأُ | de mubtada' | het onderwerp waarmee de zin begint |
| The predicate (khabar) | الخَبَرُ | de khabar | het gezegde over de mubtada' |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | de werkwoordzin (jumla fi'liyya) | zin die met een werkwoord begint |
| The doer (fāʿil) | الفَاعِلُ | de fa'il | de doener: wie de handeling verricht |
| The direct object | المَفْعُولُ بِهِ | de maf'ul bihi (het lijdend voorwerp) | het lijdend voorwerp |
| The deputy of the doer | نَائِبُ الفَاعِلِ | de na'ib al-fa'il (de plaatsvervanger van de fa'il, het onderwerp van een passief werkwoord) | — |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ، جَوَابُ الشَّرْطِ | de voorwaarde (shart) / het antwoord op de voorwaarde (jawab al-shart, jaza') | — |
| The genitive construction: first / second term | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | de idafa: de mudaf / de mudaf ilayhi | twee naamwoorden verbonden als "het boek van …" |

### De regeerders ('awamil)

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | kana en haar zusters (de onvolledige werkwoorden) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | inna en haar zusters (de partikels die op het werkwoord lijken) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | zanna en haar zusters (de werkwoorden van het hart) | — |
| The noun / the predicate of kāna, of inna | اسْمُ كَانَ، خَبَرُ كَانَ … | het ism van kana, de khabar van kana; het ism van inna, de khabar van inna | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | de la die de hele soort ontkent | — |
| What puts the muḍāriʿ in naṣb / in jazm | النَّوَاصِبُ / الجَوَازِمُ | wat de mudari' in nasb / in jazm zet (de nawasib / de jawazim) | — |
| Mā and lā that resemble laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | ma en la die op laysa lijken | — |
| The complete vague noun | الاسْمُ المُبْهَمُ التَّامُّ | het volledige vage naamwoord (een getal voor zijn tamyiz) | — |
| The meaning of the verb | مَعْنَى الفِعْلِ | de betekenis van het werkwoord | — |

### De voorwerpen en andere mansub-naamwoorden

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The absolute object | المَفْعُولُ المُطْلَقُ | de maf'ul mutlaq (het absolute voorwerp: de masdar van het werkwoord) | — |
| The adverb of time / of place | ظَرْفُ الزَّمَانِ / ظَرْفُ المَكَانِ | de zarf van tijd / van plaats (het bijwoord; maf'ul fihi) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ (لَهُ) | de maf'ul li-ajlihi (het voorwerp van het doel) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | de maf'ul ma'ahu (het voorwerp van begeleiding) | — |
| The state (ḥāl) | الحَالُ | de hal | toestandsbepaling: hoe iemand of iets is |
| The specification (tamyīz) | التَّمْيِيزُ | de tamyiz | specificatie: wat bedoeld is |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | de uitzondering (istithna') / het uitgezonderde (mustathna) | — |
| The one called (munādā) | المُنَادَى | de munada (de aangesprokene) | — |
| Speech affirmative / negative; complete / incomplete | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | bevestigend / ontkennend; volledig / onvolledig | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | de onderbroken uitzondering | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ | de sahib al-hal (wiens toestand de hal beschrijft) | — |
| The kinds of munādā | المُفْرَدُ العَلَمُ … المُشَبَّهُ بِالمُضَافِ | de enkelvoudige eigennaam, de bedoelde / niet-bedoelde onbepaalde, de mudaf, wat op de mudaf lijkt | — |

### De volgers (tawabi')

| Engels | Arabisch | In de tekst | Pop-up |
| --- | --- | --- | --- |
| The followers | التَّوَابِعُ | de volgers (tawabi') | — |
| The adjective (naʿt) / the word it describes | النَّعْتُ (الصِّفَةُ) / المَنْعُوتُ | het bijvoeglijk naamwoord (na't, sifa) / het beschreven woord (man'ut) | — |
| The conjunction (ʿaṭf) / its particles | العَطْفُ / حُرُوفُ العَطْفِ | de nevenschikking ('atf) / de partikels van de 'atf | — |
| The emphasis (tawkīd) | التَّوْكِيدُ | de nadruk (tawkid) | — |
| The substitute (badal) | البَدَلُ | de badal (de vervanging) | — |
| The explicative apposition | عَطْفُ البَيَانِ | de 'atf al-bayan (de verklarende bijstelling) | — |
| The kinds of badal | بَدَلُ الكُلِّ … بَدَلُ الغَلَطِ | badal van het geheel, van het deel, van de insluiting, van de vergissing | — |

## Keuzes tussen termen

- **khafd en jarr**: beide blijven, zoals in het Engels (khafd in de Ajurrumiyya, jarr in de Alfiyya en latere boeken).
- **Onderwerp**: alleen als uitleg van de mubtada' ("het onderwerp waarmee de zin begint"). De fa'il is "de doener"
  (wie de handeling verricht), ook al zou een Nederlandse schoolgrammatica die het onderwerp noemen: zo blijven de twee
  gescheiden, zoals in het Engels "subject" alleen de mubtada' is.
- **Khabar**: "het gezegde" alleen als uitleg; in de lopende tekst "de khabar". Geen "predicaat" (dat is in de logica
  van The Mantiqi een ander begrip).
- **'amil**: "de regeerder" (Engels "governor"), "regeren" voor 'amila; waar het Engels "'amil" schrijft, "'amil".
  Het boek al-'Awamil heet "de 'Awamil" (de honderd regeerders).
- **Sound / weak**: "gaaf" en "zwak" (niet "sterk", dat in de Nederlandse grammatica iets anders betekent).
- **Root letters**: "stamletters" (niet "radicalen", niet "wortelletters").
- **ma'lum en ma'ruf**: "actief" voor beide; de term van het boek blijft waar het Engels hem noemt.
- **mukhatab en hadir**: "tweede persoon" voor beide.
- **Vermeerderde vormen** bij hun masdar (if'al, taf'il, mufa'ala, tafa''ul, tafa'ul, infi'al, ifti'al, if'ilal,
  istif'al), nooit met Romeinse cijfers tenzij het Engels die geeft ("vorm IV").
- **Term (interface)**: een begrip van al-Mabadi' heet "begrip" (mv. "begrippen"), zoals op The Mantiqi; "les",
  "niveau", "pad", "toets", "oefening" zoals daar.
- **Perzische verzen** in een Arabisch boek (het eind van de Bina'): in transliteratie met de betekenis, zoals in het
  Engels.
- **Basrans en Kufans**: "de Basrische grammatici" / "de Kufiërs" (bijvoeglijk "Basrisch", "Kufisch"); "de mensen van
  de Hijaz", "de Banu Tamim" zoals in het Engels.
- **Heard / analogical / abstract governor** (de 'Awamil-boeken): gehoorde regeerder (sama'i), regeerder naar analogie
  (qiyasi), abstracte regeerder (ma'nawi); "uitgesproken" voor lafzi. Dropping (hadhf) als kenteken: "het weglaten
  van de klinker / de laatste letter / de nun", mv. "weglatingen".
- **Musnad en musnad ilayhi** (Nahw-i Mir): blijven Arabisch, "de musnad", "de musnad ilayhi"; de mededelende zin
  (khabariyya) / de niet-mededelende zin (insha'iyya); de soorten insha': bevel, verbod, vraag, wens (tamanni), hoop
  (tarajji), contracten ('uqud), roepen (nida'), aanbod ('ard), eed, verwondering.
- **Voorwaarde en antwoord**: "de voorwaarde (shart)", "het antwoord (jawab)"; waar het Engels "requital (jaza')"
  naast "answer" zet (Qatr al-nada), "de vergelding (jaza')".
- **Verzoek (talab)**: een demand is een "verzoek", de lam / la "van het verzoek" (talabiyya); een verzoek aan God
  is een "gebed" (du'a').
- **Maf'ul lahu**: "het voorwerp van de reden" waar het Engels "object of reason" schrijft (Qatr); maf'ul ma'ahu "het
  voorwerp van de begeleiding"; maf'ul fihi "het voorwerp van tijd en plaats" (ook "zarf", mv. "zarfs").
- **Hamza**: hamzat al-wasl = "de verbindingshamza"; hamzat al-qat' = "de afsnijdende hamza".
- **Ishtighal / tanazu'** (Qatr): "de ishtighal (bezetting)", "de tanazu' (wedijver)"; de mughalaba van de Lamiyya
  ("contest") is "de overtreffing" (werkwoorden van overtreffing), niet "wedijver".
- **Het dove / overeenstemmende** (de 'Izzi): al-asamm "het dove", al-mutabiq "het overeenstemmende"; dhu al-thalatha
  "dat van drie", dhu al-arba'a "dat van vier"; de naqis "het gebrekkige werkwoord" alleen als uitleg.
- **The conjugation tool / the engine**: "de vervoegingsengine".
- **Haakjes bij vormen die zonder tekens samenvallen** (aanvulling): naast [tweevoud], [meervoud], [met alif],
  [met lange i], [met lange u] ook [met lange a] (yarda [met lange a] tegenover lam yarda; fa'ala [met lange a] voor de
  masdar fa'ala), [met korte i] / [met korte a] waar drie vormen samenvallen (fa'il [met lange a], fa'il [met lange i],
  fa'il [met korte i]; fa'ilun [met lange a] / [met korte a] in het metrum), [met 'ayn] waar 'ayn en hamza beide een
  apostrof worden (ra'a "zien" tegenover ra'a [met 'ayn] "grazen"), [met dad] voor ض tegenover د (yada'u [met dad]
  "hij legt" tegenover yada'u "hij laat"). Alleen waar beide vormen in dezelfde les staan en de betekenis ze niet
  onderscheidt; de eerste, gewone vorm blijft zonder haakjes.
- **Izhar al-asrar** (Birgivi): zarf mustaqarr "de gevestigde zarf", zarf laghw "de ledige zarf"; muta'allaq "waaraan
  het verbonden is"; ilgha' "opheffen", ta'liq "opschorten"; af'al al-muqaraba "de werkwoorden van nabijheid",
  "werkwoorden van het beginnen"; damir al-sha'n "het voornaamwoord van de zaak"; het voornaamwoord mustatir
  "verborgen" (noodzakelijk / mogelijk verborgen), bariz "uitgedrukt", tegenover het muzhar "zichtbare naamwoord";
  "volledig verbogen (munsarif)" en "de diptoot"; verbal / understood / of place i'rab = "uitgesproken (lafzi) /
  verondersteld (taqdiri) / van de plaats (mahalli)", "op zijn plaats" voor mahallan; mahki "weergegeven"; mabni
  al-asl / al-'arid "oorspronkelijk gebouwd / gebouwd door wat erop komt"; "a real feminine" = "echt vrouwelijk",
  "rational males" = "mannen met verstand"; qualified (mawsuf) = "beschreven", niet "bepaald"; the owner of the hal =
  "de bezitter van de hal (sahib)"; muttasil / munqati' bij de uitzondering = "verbonden / onderbroken"; kinayat
  "woorden van zinspeling"; nudba "de klaagroep", istighatha "de hulproep"; ghaya "woorden van de grens"; het
  aanwijzend naamwoord (niet "voornaamwoord"). Ook [tweevoud] bij werkwoordsvormen (daraba [tweevoud], lan yadriba
  [tweevoud]) en wa [met lange a] voor de wa van de klaagroep naast het voegwoord wa-.
- **Marah al-arwah** (2026-11-27, ronde 3): point of articulation (makhraj) = "de uitspraakplaats"; the pillars of
  the babs = "de pijlers van de babs"; letters of the throat = "keelletters"; mixed dialects = "vermengde dialecten";
  the morphologists = "de kenners van de sarf"; hamza between-between (bayna bayna) = "tussen-tussen"; seat of the
  hamza = "de drager"; whispered / voiced letters = "gefluisterd (mahmusa) / stemhebbend (majhura)"; raised /
  covered / lowered = "verheven / bedekt / verlaagd"; constant / accidental sukun = "bestendige / bijkomende sukun";
  the implied difference = "het veronderstelde verschil"; following (an earlier form) = "navolging", "in navolging
  van"; transposition (qalb) = "omzetting"; substitution (ibdal) = "vervanging", necessary and regular / optional and
  regular / allowed but not regular = "verplicht en regelmatig / facultatief en regelmatig / toegestaan maar niet
  regelmatig"; the jussive = "de majzum vorm"; a weak / poor dialect = "een minder goed / slecht dialect" en weak in
  the everyday sense = "minder sterk" ("zwak" blijft voor mu'tall en de zwakke letters); a strong letter (mim) =
  "krachtig". ط heet hier steeds "de zware ta'". Haakjes ook: [met korte u] (madrub [met korte u], maf'ul [met korte
  u] tegenover maf'ul), [met lange a] (mif'al [met lange a] = mifʿāl), [met korte alif] (fa'la [met korte alif] in de
  tabel van masdarpatronen), [met de zware h] (haraqtu [met de zware h] = ḥaraqtu, in een toetsoptie).
- **Hidayat al-nahw** (2026-11-28, boekvertaler hidaya): "told about / told with" (mukhbar 'anhu / bihi) = "er wordt
  iets over gezegd / er wordt iets mee gezegd"; predication (isnad) = "toeschrijving"; the vocative (nida') = "het
  roepen"; mutamakkin = "vast geplaatst"; munsarif = "volledig verbogen", "declined" = "verbogen"; de negen oorzaken
  van de diptoot: de 'adl, het bijvoeglijk naamwoord zijn, het vrouwelijke, de bepaaldheid ("het eigennaam zijn"), de
  vreemde herkomst, het meervoud ("het uiterste meervoud"), de samenstelling, de toegevoegde alif en nun, het patroon
  van het werkwoord; laid down (wad') = "vastgelegd"; made particular (takhsis) = "toegespitst" / "toespitsing";
  "adverb" = "zarf" (mv. zarfs); maqsur / manqus / mamdud blijven Arabisch; tarkhim = "de verkorting", mandub = "de
  beklaagde"; "the one addressed" = "iemand tot wie gesproken wordt" (de aangesprokene blijft de munada); affirmative
  speech = "bevestigende kalam"; jārr wa-majrūr = "jarr [met lange a] en majrur"; tabi' = "volger", bi-l-asala = "uit
  zichzelf"; 'atf al-nasaq = "de 'atf met partikels", 'atf al-bayan = "de verklarende 'atf"; tawkid lafzi / ma'nawi =
  "nadruk in de bewoording / in de betekenis"; shadhdh = "onregelmatig" (besluit 27 december 2026; in alle boeken); fasl = "de fasl (scheiding)"; harf al-khitab =
  "het partikel van de aanspreking"; hukman = "impliciet"; "in fact / in potential" = "in feite / in aanleg"; jam'
  qilla / kathra = "het meervoud van weinigheid / van veelheid"; huduth / thubut = "het gebeuren / het blijven";
  i'timad = "steunen op"; ism al-tafdil = "de overtreffende vorm" (gevormd, niet "gebouwd"); mumayyiz = "de mumayyiz
  (wat geteld wordt)"; ilgha' / ta'liq = "opheffen / opschorten"; jamid = "star"; kalim al-mujazat = "de woorden van
  de vergelding"; mujawaza / isti'la' = "het voorbijgaan / het boven zijn"; ilsaq = "het vastzitten"; ikhtisas = "het
  toebehoren"; ma al-kaffa = "de ma die tegenhoudt"; istidrak = "het rechtzetten van een verkeerde indruk"; al-lam
  al-fariqa = "de lam die onderscheidt"; tahdid = "het aansporen", tawaqqu' = "de verwachting", taqrib = "het
  naderbij brengen", rad' = "de terechtwijzing"; tanwin van tamakkun / tankir / 'iwad / muqabala / tarannum = "het vast
  geplaatst zijn / de onbepaaldheid / de vervanging / de tegenhanger / het zingen"; khafifa / thaqila = "licht /
  zwaar". "Weak" in het gewone zin = "minder goed" (een vorm), "geringheid" (tegenover kracht). Haakjes ook: la'anna
  [met 'ayn] naast la'anna, allati [met lange a] voor allātī, atika [met lange i] voor ātīka naast atika.
- **Encyclopedie: artikelen, begrippen, bibliotheek** (2026-12-01, encyclopedievertaler): ṭabaqa / ṭabaqāt = "tabaqa /
  tabaqat", een entry daarin = "lemma"; akhbār = "berichten" (nooit "khabar"); the Basrans / Kufans zoals hierboven, the
  Baghdadis = "de Bagdadi's"; the Companions = "de Metgezellen"; Ḥanafī = "Hanafitisch"; Ẓāhirī = "Zahiritisch"; the
  hijri calendar = "de hijri-jaartelling"; samāʿ = "het horen (sama')", qiyās = "de analogie (qiyas)", ijmāʿ al-nuḥāt =
  "de overeenstemming van de grammatici", al-jumhūr = "de meerderheid", khilāf = "het meningsverschil", ʿilla = "de
  oorzaak" (teaching / analogical / speculative cause = "onderwijsoorzaak / analogische / beschouwende oorzaak"), aṣl =
  "de oorspronkelijke vorm (asl)", ḍarūra = "de dichterlijke vrijheid", shāhid = "het bewijsvers" (mv. "bewijsplaatsen",
  shawahid), taʾwīl = "de herinterpretatie", taqdīr = "het veronderstellen" (muqaddar "verondersteld"); matn / sharḥ /
  ḥāshiya = "matn / sharh (commentaar) / hashiya (glosse)"; ḍaʿīf als oordeel over een opvatting = "minder sterk";
  muṭāwaʿa = "de meegaandheid", een compliant verb = "meegaande vorm"; the defective (nāqiṣ) = "gebrekkig (naqis)";
  mithāl als gemaakt voorbeeld tegenover shāhid = "voorbeeld". Boektitels in lopende tekst met "de" (de Insaf, de
  Mumti', de Tasrih); titels in de kop van een bibliotheekwerk houden "al-" (al-Idah en al-Takmila). Turkse namen
  zonder tekens: Molla Cami, Kemalpasazade, "shaykh al-islam" voor şeyhülislâm.
- **Encyclopedie: geleerden** (2026-12-01, encyclopedievertaler): client (mawla) = "cliënt"; transmitter (rawi) =
  "overleveraar"; the readings (qira'at) = "de leeswijzen", irregular readings = "de afwijkende leeswijzen"; a Basran
  als persoon = "Basriër" (de school blijft "de Basrische grammatici"); companions of X = "de gezellen van X"; boon
  companion = "tafelgenoot"; the governor (een bestuurder) = "de gouverneur" (nooit "regeerder"); theology (kalam) =
  "theologie" (kalam is gereserveerd); the weak-eyed (akhfash) = "de slechtziende"; by subject = "naar thema" (onderwerp
  is gereserveerd); dynastieën: Umayyaden, Abbasiden (Abbasidisch), Buyiden, Hamdaniden, Fatimiden, Seldjoeken
  (Seldjoeks), Mamelukken, Almohaden, Mariniden, Hafsiden, Ilkhaniden, Timuriden; fa-idha huwa hiya / iyyaha = "en zie,
  hij is zij / hij is haar". Boektitels na "zijn" zonder al- (zijn Addad, zijn Kitab al-Nawadir); plaatsnamen met een
  Nederlandse vorm in het Nederlands (Bagdad, Caïro, Mekka, Alexandrië, Sevilla, Marrakech, Buchara, Khorasan).
- **Interface van de tabaqat en de wetenschappen** (2026-12-01, interfacevertaler): in de interface heet een entry van
  de Nuzha of de Bughya "vermelding" (mv. "vermeldingen", "vermelding voor vermelding"; in de teksten van de
  encyclopedie blijft "lemma"); a section of the Bughya = "afdeling", a part (na de vermeldingen) = "deel", the print =
  "de druk" (de druk van {plaats} uit {jaar}), pages of the print = "bladzijden van de druk", no. / nos. = "nr. /
  nrs."; "with our English" = "met ons Engels"; "Taught on The Nahwi" = "Onderwezen op The Nahwi". De namen van de
  wetenschappen bij de Arabische labels: nahw (zinsleer), sarf (vormleer), lugha (lexicografie), balagha (retorica).
- **Drukplaatsen** (interface `places`, 2026-12-01): Caïro, Calcutta, Cambridge, Constantinopel, Kanpur, Lucknow; "de
  druk van {plaats}" werkt voor elke stad.
- **Niveau 0** (2026-12-06, interfacevertaler): al-Mabadi' staat als "niveau 0, de inleiding" voor de madrasapaden, die
  bij niveau 1 beginnen; de stage Introduction = "Inleiding" ("Niveau 0 · Inleiding"), "Before the madrasa" = "Voor de
  madrasa" (zonder accent: het Nederlands van de site houdt ó niet). De stage "Grondslagen" is vervallen.
- **Nuzhat al-alibba', lemma's 34–99** (2026-12-06, tabaqatvertaler nl-2): God Most High = "God de Verhevene"
  (exalted is He = "verheven is Hij"); Koranverwijzingen als "(Koran 4:176)" of "[Koran 34:19]", zoals het Engels
  haakjes zet; the lexicon, language (lugha) = "de taal", letters (adab) = "de letteren", a man of letters =
  "letterkundige", a philologist = "filoloog"; the Book of Sibawayh = "de Kitab van Sibawayh"; grammar = "de nahw",
  a grammarian = "grammaticus"; in de verhalen over de i'rab nominative / accusative / genitive = "de raf' / de nasb /
  de jarr", jussive / subjunctive = "de jazm / de nasb", governing words = "regeerders", a notion (ma'na) = "iets
  abstracts", inception (ibtida') = "de ibtida' (het beginnen)", the predicate of inna, kana = "de khabar van inna";
  misreading (tashif) = "verlezing"; proof-verse = "bewijsvers"; the Inquisition = "de inquisitie"; Mu'tazilis =
  "Mu'tazilieten"; theologians = "theologen"; Magians = "magiërs"; the City of Peace = "de Stad van de Vrede", the City
  of al-Mansur = "de Stad van al-Mansur"; the repeater (mustamli) = "de herhaler (mustamli)"; tutor = "leermeester";
  the author says = "De auteur zegt"; Oman, Samarkand, Tiberias, Damascus, Mosul, Merv, Herat. Een boektitel die het
  Engels als omschrijving geeft, wordt vertaald (De zeldzame woorden van de hadith; De vorming van de secretarissen
  (Adab al-kuttab)). Mensen spreken elkaar aan met "u" en "uw", ook een kalief of emir en ook tegen een groep (zie
  Keuzes, 2026-12-13); God in gebed en Koran met "U", "Uw". Directe rede tussen “…” waar het Engels aanhalingstekens
  zet, daarbinnen ‘…’. In de noten: as printed = "zoals gedrukt", the margin heading = "het kopje in de marge", died:
  not in the entry = "Sterfjaar: niet in het lemma", the English (onze vertaling) = "de vertaling", misprint =
  "drukfout", a reader's note = "een lezersnotitie".
- **Nuzhat al-alibba', inleiding en lemma's 3–33** (2026-12-06, tabaqatvertaler nl-1; verder als nl-2 hierboven):
  As for X = "Wat X betreft:"; it is related = "er wordt overgeleverd", it is reported = "er wordt bericht"; took
  from = "nam over van"; read the Qur'an with = "las de Koran bij"; learned in Arabic = "kundig in het Arabisch";
  client / patron (mawla) = "cliënt" / "beschermheer"; Qur'an reader / reading = "Koranlezer" / "de Koranlezing", a
  reading (qira'a) = "leeswijze"; weak (da'if) over een overleveraar = "onbetrouwbaar" en truthful = "waarachtig"
  (zoals nl-3 hieronder), sound (sahih) over een hadith, een verzameling of een overlevering = "deugdelijk" ("gaaf" en
  "zwak" blijven gereserveerd; weak van het lichaam = "broos", a weakness at the heart = "een flauwte", weakness =
  "onmacht"; talents = "talenten", niet "gaven"); Kharijites = "Kharidjieten" (een Kharidjiet), Azraqites = "Azraqieten"; divorced
  (talaq) = "verstoten", one divorce = "één verstoting"; ihram = "de staat van wijding (ihram)"; lexicography = "de
  lexicografie", prosody = "de metriek"; the battle-days of the Arabs = "de strijddagen van de Arabieren"; quire /
  leaf = "katern" / "blad"; jinn = "djinn", ghoul = "ghoel"; Marw (lemma 26) = "Merv"; Canaan = "Kanaan" (de site
  houdt ä niet). Waar s en sad zonder tekens samenvallen in een woordspel (lemma 26): "met de s" / "met de zware s",
  en [met sad] bij de vorm (masaha [met sad], sirat [met sad]).
- **Nuzhat al-alibba', lemma's 100–181** (2026-12-06, tabaqatvertaler nl-3): weak (da'if) als oordeel over een
  overleveraar = "onbetrouwbaar", declared him weak = "verklaarde hem onbetrouwbaar" ("zwak" blijft voor mu'tall),
  trustworthy (thiqa) = "betrouwbaar", truthful = "waarachtig"; sound (een afschrift, een aantekening van het horen) =
  "deugdelijk" (niet "gaaf"); a gift = "geschenk" (niet "gave", dat de pop-up van gaaf treft); other subjects = "andere
  zaken" (niet "onderwerpen"); hadith scholars = "hadithgeleerden"; the Qur'an reader / teacher = "Koranlezer" /
  "Koranleraar"; qadi waar het Engels qadi schrijft, judge = "rechter"; the Shi'a / Shi'ism / a Shi'i = "de sjiieten /
  het sjiisme / sjiiet"; a Hanbali, Hanafi, Maliki = "Hanbaliet, Hanafiet, Malikiet", the Shafi'i school = "de
  Shafi'itische school"; the marshal (naqib) = "het hoofd (naqib)", daarna "de naqib"; by licence (ijaza) = "bij wijze
  van ijaza"; morphology (tasrif) = "de sarf (tasrif)"; indeclinable = "mabni (met vaste uitgang)", declinable as a
  diptote = "als diptoot verbogen"; the origin of a word (asl) = "de oorspronkelijke vorm"; the past / the imperfect of a
  verb = "de madi / de mudari'"; miscopying = "verschrijving"; "As for X, he ..." = "Wat X betreft: hij ..."; Merv,
  Isfahan, Nishapur, Khwarazm, Rayy, Jurjan, Hamadhan, Jemen, Gaza, Balkh. In de noten: the print's index = "het
  register van de druk", a reader's hand = "een lezershand", the vocalisation is ours = "de vocalisatie is van ons",
  the English name = "de naam van het lemma", died: usually given as = "Sterfjaar: … gewoonlijk opgegeven als …",
  pp. = "p." (p. 490–491); de Arabische citaten tussen «…» zoals in het Engels. Geen "óf … óf" (de site houdt ó niet):
  "ofwel … ofwel".
- **Nuzhat al-alibba', de drie delen als één vertaling** (2026-12-06, harmonisatie nl; waar de drie bullets
  hierboven verschillen, geldt deze): As for X, he ... = "Wat X betreft: hij ..."; took from = "nam over van" ("X nam
  van hem over", "van hem namen X ... over"), learned from = "leerde van" ("van hem leerden X"), related / transmitted
  from = "leverde over van" ("van X wordt overgeleverd"), X related: = "X vertelde:", heard from = "hoorde van", read X
  with Y = "las X bij Y" (ook de Kitab), studied with = "studeerde bij"; it is related / reported = "er wordt
  overgeleverd / bericht". Formules: peace be upon him = "vrede zij met hem", God bless him and grant him peace =
  "zegen en vrede zij met hem", God be pleased with him = "moge God tevreden over hem zijn", God have mercy on him /
  God's mercy be upon him = "moge God hem genadig zijn", exalted is He = "verheven is Hij", God Most High = "God de
  Verhevene", mighty and majestic / glorious ('azza wa-jall) = "machtig en majesteitelijk is Hij", Lord of the worlds
  = "de Heer der werelden", God knows best = "God weet het best"; tussen komma's of tussen haakjes, zoals het Engels.
  Koran: "(Koran 4:176)" of "[Koran 34:19]" zoals het Engels haakjes zet, ook in de noten ("Koran 5:118"). Jaren zoals
  het Engels ze schrijft (in woorden of in cijfers). jurist (faqih) = "rechtsgeleerde", law = "het recht",
  asceticism = "ascese", the Sunna = "de Sunna"; the Book of Sibawayh = "de Kitab van Sibawayh". Namen zoals de
  personenpagina's ze schrijven (de transliteratie zonder tekens), na een dubbele punt die een uitspraak opent met
  hoofdletter (Al-Farra'). In de noten: Arabisch en vertaalde woorden tussen “…”, ook waar het Engels «…» of '…'
  schrijft; p. 17, p. 284–285 (ook voor pp.); marginal heading = "Kopje in de marge:" / "Het kopje in de marge luidt";
  the (print's) index = "de inhoudsopgave (van de druk)", niet "register" of "index"; as printed = "zoals gedrukt";
  transcribed = "overgenomen" ("zoals gedrukt overgenomen en vertaald"); read X = "gelezen als X"; vocalised X =
  "gevocaliseerd als X"; ours = "van ons"; the English = "de vertaling", the English name = "de naam van het lemma";
  the death year here = "het sterfjaar hier"; died: = "Sterfjaar:" als eigen zin ("Sterfjaar: 285/898 zoals het lemma
  het geeft", "Sterfjaar: niet in het lemma; gewoonlijk opgegeven als 177/793").
- **Aanspreken: "u", niet "je"; rechtsgeleerde, niet jurist** (2026-12-13, besluit van de eigenaar; waar een bullet
  hierboven iets anders zegt, geldt deze): in de tabaqat, op de pagina's van de geleerden, in de artikelen en in de
  verhalen spreken mensen elkaar aan met "u" en "uw": kaliefen, emirs, leraren, leerlingen, een vader zijn zoon, een
  dichter zijn geliefde, iedereen, en ook wat in een gedicht wordt aangesproken (een hart, een put, een wind). Ook
  tegen een groep "u", met het werkwoord in het enkelvoud ("u bent", "u liegt", "hebt u", "wilt u", "gaat u", "kent
  u"); "jullie" alleen waar een menigte bedoeld is en "u" onduidelijk zou zijn; "u beiden" waar twee bedoeld zijn.
  Wederkerend "zich" ("u vergist zich", "herinnert u zich"), in de gebiedende wijs "u" ("haast u", "wend u af",
  "verneder u"); "jezelf" wordt "uzelf"; "tot uw dienst", "wee u", "vrede zij met u". God blijft "U", "Uw" met
  hoofdletter. In de tabaqat krijgen ook de auteur die zijn lezer aanspreekt ("Weet, moge God u ... sterken") en de
  Koran die mensen aanspreekt ("Ben Ik niet uw Heer?") "u". Onpersoonlijk "je" ("dan zie je ...", "zoals je zegt") is
  geen aanspreken: "men" of een passief. Dit geldt niet voor hoe de site de lezer aanspreekt (de interface en de
  uitleg in de lessen houden "je", zie Stijl), en niet voor de vertaling van voorbeeldzinnen, paradigma's en
  bewijsplaatsen in de lessen en de begrippen ("jij helpt", "jullie (mannen) helpen", "je vader" voor abuka): die
  tonen persoon en getal van het Arabisch. Een faqih is "rechtsgeleerde" (mv. "rechtsgeleerden"), nooit "jurist"; fiqh
  als vak = "de rechtsgeleerdheid" (niet "jurisprudentie"); law = "het recht".
- **Encyclopedie: de 91 geleerden uit de Nuzha** (2026-12-13, encyclopedievertaler): naamvormen en termen zoals de
  Nuzha in het Nederlands; mensen die in een verhaal worden aangesproken met "u" ("U wilt snel aan de top staan!",
  "mogen uw handen stoffig worden"), God met "U"; de vertaling van een vorm ("jij (een vrouw) doet" voor taf'alina)
  blijft zoals in de lessen. 'Alid = "'Alidisch", the 'Alids = "de 'Aliden", the Talibids = "de Talibiden"; Zaydi =
  "Zaydiet"; Ghulam X = "de leerling van X"; chamberlain (hajib) = "kamerheer"; chief of police = "hoofd van de
  politie"; the secretary's art = "de kunst van de secretaris", letter-writing = "het brievenschrijven", chancery prose
  = "kanselarijproza"; glosses (hawashi) on = "glossen bij"; morphology = "de sarf"; the principles of jurisprudence =
  "de grondbeginselen van de rechtsgeleerdheid", of law = "van het recht"; abrogating and abrogated verses =
  "opheffende en opgeheven verzen"; the shortened and lengthened = "het verkorte en het verlengde"; the masculine and
  feminine = "het mannelijke en het vrouwelijke"; anthropomorphists = "antropomorfisten"; the prayer-niche = "de
  gebedsnis"; the Nizamiyya madrasa = "de Nizamiyya-madrasa"; the Flood / the Ark = "de zondvloed / de Ark";
  parasangs = "parasangen"; Bab Harb, Bab al-Taq blijven namen. Plaatsen: Sicilië, Samarkand, Thamanin (bij Mosul).
- **Bughyat al-wu'at, vermeldingen 501–624** (2026-12-13, tabaqatvertaler nl-5; verder als de Nuzha hierboven): de
  vaste formules van de Bughya: X said: he was ... = "X zei: hij was ..."; I say: = "Ik zeg:"; Of his verse: / Among
  his verse: = "Van zijn verzen:", And by him: / And of it: = "En van hem:" / "En daarvan:", He has these lines: = "Van
  hem zijn deze regels:"; His works: / Among his works: = "Zijn werken:" / "Van zijn werken:"; He died in Safar 718 =
  "Hij stierf in Safar 718", on the eve of Friday = "in de nacht voor vrijdag", at the age of forty = "op
  veertigjarige leeftijd", he was alive in 679 = "hij was in 679 in leven"; He is mentioned in Jam' al-jawami' =
  "Hij wordt genoemd in Jam' al-jawami'", the Greater Tabaqat = "de Grotere Tabaqat". kept close to (lazama) =
  "volgde trouw"; recited the Qur'an to = "las de Koran bij"; gave him licence = "gaf hem een ijaza"; a long reach in
  = "een groot bereik in"; a Qur'an reader of exact recitation = "Koranlezer met een nauwkeurige recitatie";
  traditionist = "hadithgeleerde", hadith master = "hadithmeester"; prosodist = "kenner van de metriek"; legal theory
  = "de grondbeginselen van het recht", the two principles (usul) = "de twee grondslagen" ("de twee usul" waar het
  Engels usul schrijft); Qur'anic exegesis = "de Koranexegese"; the Pilgrimage = "de bedevaart"; repetitor =
  "repetitor", repeater = "herhaler"; the Shaykh X = "de shaykh X"; the Shafi'i = "de Shafi'iet"; a class (tabaqa)
  of al-Zubaydi = "klasse"; the Inspector of the Army = "de Inspecteur van het Leger". In de noten: written as
  printed / written so = "zoals gedrukt geschreven" / "zo geschreven"; read X = "gelezen als X"; doubtful =
  "twijfelachtig"; vocalisation uncertain = "de vocalisatie is onzeker"; transcribed as printed = "zoals gedrukt
  overgenomen". Plaatsnamen zonder ó en á: Cordoba, Malaga, Moron; é blijft (Jaén, Vélez, Évora).
- **Bughyat al-wu'at, vermeldingen 239–351** (2026-12-13, tabaqatvertaler nl-b3; verder als de Nuzha hierboven): X
  said: = "X zei:", X said in his History of Y: = "X zei in zijn Geschiedenis van Y:", The History of Granada says: =
  "De Geschiedenis van Granada zegt:", the Greater Tabaqat = "de Grote Tabaqat"; Of his poetry: = "Uit zijn poëzie:",
  He has these verses / lines: = "Van hem zijn deze verzen / regels:"; I say: = "Ik zeg:"; End of quotation. = "Einde
  van het citaat."; We have given his hadith with its chain in ... = "Wij hebben zijn hadith met de keten gegeven in
  ..."; He died on Saturday, 24 Rabi' II 303 = "Hij stierf op zaterdag 24 Rabi' II 303", with twelve nights of X left
  = "toen er nog twaalf nachten van X over waren", on the eve of Friday = "op de vooravond van vrijdag", in mid-X =
  "half X", around / shortly after 530 = "rond / kort na 530". hadith master (hafiz) = "de hafiz" (mv. "hafizen"); the
  very learned ('allama) = "de zeer geleerde"; chief judge = "opperrechter"; Qur'an commentator / commentary =
  "Korancommentator / Korancommentaar", tafsir als vak = "de Koranuitleg"; legal theory / a legal theorist = "de
  grondslagen van het recht / kenner van de grondslagen van het recht" (grondslagen, zoals de Nuzha), the two
  principles = "de twee grondslagen"; disputed questions (khilaf) = "de meningsverschillen (in het recht)"; gave a
  licence = "gaf een ijaza"; gave legal opinions = "gaf juridische adviezen", waar het Engels fatwa schrijft
  "fatwa's"; kept close to = "bleef voortdurend bij"; attended (een leraar) = "wiens lessen hij volgde"; profited by =
  "had baat bij"; held a chair = "bekleedde een leerstoel"; deputised = "trad op als plaatsvervanger"; lived as a
  sojourner (mujawir) = "verbleef als vrome gast"; in the hand of X = "in het handschrift van X", a fine hand = "een
  fraaie hand"; manliness (muruwwa) = "mannelijke deugd"; inflection = "de i'rab"; a debater / dialectician = "debater
  / dialecticus"; a Shafi'i, a Shi'ite, a Mu'tazili = "Shafi'iet, sjiiet, Mu'taziliet"; Sufism / a Sufi = "het
  soefisme / soefi"; the endowments = "de vrome stichtingen"; the weak (mensen) = "de machtelozen" ("zwak" blijft
  gereserveerd); de gebeden: dageraadsgebed, namiddaggebed ('asr), zonsondergangsgebed, nachtgebed. In de noten:
  printed in figures and kept so = "in cijfers gedrukt en zo behouden"; the vowels of X are ours = "de vocalisatie van
  X is van ons"; written so = "zo geschreven"; evidently a misprint for X, which the English follows = "kennelijk een
  drukfout voor X, die de vertaling volgt"; the heading = "de kop"; the sense is = "de zin is"; two dotted zays / an
  undotted ra' = "twee gepunte zay's / een ongepunte ra'". Plaatsen: Merv al-Shahijan, Malaga, Almeria, Jaén, Murcia,
  Ceuta, Algeciras, Jerez, Arcos, Elvira, Meknes, Fez, Tlemcen, Sfax, Nefta, Tozeur, Sivas, Damietta, Valencia,
  Tripoli, de Rots van Gibraltar; Cham, Noach, Mozes, Abraham.
- **Bughyat al-wu'at, vermeldingen 1–130** (2026-12-13, tabaqatvertaler nl-1; verder als nl-5 hierboven, met
  hoofdletter na "zei:" zoals de Nuzha): took the chair to teach = "nam de leerstoel in om ... te onderwijzen", sat to
  teach = "ging zitten om te onderwijzen", profited from him = "had baat bij hem", was trained by him = "werd door hem
  gevormd"; the Qur'an readings = "de leeswijzen van de Koran"; the two sciences of principles = "de twee
  wetenschappen van de grondslagen", the principles of religion = "de grondslagen van de godsdienst"; the disputed
  questions = "de geschilpunten"; legal answers = "rechtsadviezen"; judge / chief judge = "rechter / opperrechter",
  the judgeship = "het rechterschap"; the court of complaints (mazalim) = "het hof van klachten"; creed =
  "geloofsleer"; scrupulous(ness) (wara') = "gewetensvol(heid)"; resident of (mujawir) = "verblijvend in / bij"; the
  Two Sanctuaries = "de Twee Heiligdommen"; Mecca the Ennobled = "Mekka de Geëerde"; the Companion = "de Metgezel", a
  companion (sahib) = "gezel"; the 'Ubaydid = "de 'Ubaydide"; the Qarmatis = "de Qarmaten"; the Tatars = "de
  Tataren". In de noten: the print's heading = "het kopje van de druk"; vowels of X are ours = "de vocalisatie van X
  is van ons"; in the scan = "in de scan".
- **Bughyat al-wu'at, vermeldingen 131–238** (2026-12-13, tabaqatvertaler nl-2; verder als de Nuzha en nl-1, met
  hoofdletter na "zei:"): Among his works: / His books include: = "Tot zijn werken / boeken behoren:" (zoals de Nuzha);
  Of his poetry: = "Van zijn poëzie:", He has: = "Hij heeft:"; composed / wrote = "schreef"; an abridgement of X = "een
  verkorting van X", an abridgement on X = "een beknopt werk over X"; een titel na "heet", "genaamd", "noemde" of "zijn
  boek" houdt al- (Zijn boek heet al-Faysal; al-Hidaya genaamd; in zijn boek al-Bulgha), elders "de" (de Faysal);
  the unique one of his age = "uniek in zijn tijd"; was pointed to for it = "men wees daarvoor naar hem"; source copies
  (usul) = "bronafschriften"; chancery writing = "de kanselarijschrijfkunst"; the copyist = "de kopiist"; the
  superintendent = "de opzichter"; the agent (wakil) = "de zaakwaarnemer"; chief chamberlain = "opperkamerheer"; X
  relates from Y (tegenwoordige tijd) = "X levert over van Y"; told us / informed us / recited to us = "vertelde ons /
  berichtte ons / droeg ons voor"; the Ottomans = "de Osmanen"; the Sunnis = "de soennieten"; the people of innovation
  (bid'a) = "de mensen van de nieuwlichterij"; the Master of the Zanj = "de Heer van de Zanj"; the short-ended / the
  long-ended words = "de maqsur-woorden / de mamdud-woorden"; the nominal sentence = "de naamwoordzin"; onpersoonlijk
  "you" in een vers = "men" ("zou men denken", "men ziet"). In de noten: Page 40 begins = "Bladzijde 40 begint";
  written as the nominative = "geschreven met de raf'". Plaatsen: een Isfahaniër, Azerbeidzjan, Jeruzalem, Baeza,
  Purchena, Evora, Jativa, Vélez-Malaga, Tanger, Zabid, Irbil, Ghazna, Isfarayin.
- **Bughyat al-wu'at, vermeldingen 1244–1421** (2026-12-13, tabaqatvertaler nl-10; verder als de Nuzha, nl-5 en nl-1
  hierboven): the Followers (tabi'un) = "de Opvolgers" (zoals "de Metgezellen"); the Sweeping Plague = "de Wegvagende
  Pest"; a notary witness = "notarieel getuige"; the Chancery = "de kanselarij"; inheritance shares (fara'id) = "de
  erfdelen"; confidential secretary = "vertrouwelijk secretaris"; the rational / ancient sciences = "de rationele / oude
  wetenschappen"; the Maghrib = "de Maghreb"; in een isnad X told us = "X vertelde ons:", X related to us = "X leverde
  ons over:"; ṭ tegenover t in een uitleg van de uitspraak = "de zware t (ta')" (zoals "de zware s"). In de noten:
  translated as printed = "vertaald zoals gedrukt"; kept as printed = "behouden zoals gedrukt"; X is meant = "bedoeld
  is X"; Verse 2 = "Vers 2".
- **Bughyat al-wu'at, vermeldingen 783–940** (2026-12-13, tabaqatvertaler nl-7; verder als de Nuzha, nl-5, nl-1 en
  nl-2 hierboven): 340-odd / 540 and some = "340 en zoveel" / "540 en zoveel"; in the decade of 330 = "in de jaren
  330"; the Commander of the Faithful = "de Leider der Gelovigen" (zoals de Nuzha); the Messenger of God = "de Gezant
  van God"; the next world = "het hiernamaals"; the Great Mosque = "de Grote Moskee", the congregational mosque = "de
  vrijdagmoskee", the Palace Mosque = "de Paleismoskee"; an Imami = "Imamiet", the Rafida = "de Rafida", the Ibadi
  Kharijites = "de Ibaditische Kharidjieten"; legal opinion (ra'y) = "de rechtsmening"; a woman prosodist = "kenster
  van de metriek"; freedwoman = "vrijgelatene"; litharge = "loodglit". In de noten: kept in the Arabic = "in het
  Arabisch behouden"; perhaps read X = "misschien te lezen als X"; the metre needs X = "het metrum vereist X"; the
  vocalisation is a guess = "de vocalisatie is een gissing".
- **Bughyat al-wu'at, lemma's 1081–1243** (2026-12-13, tabaqatvertaler nl-9; verder als de Nuzha-bullets hierboven):
  hadith memoriser = "iemand die de hadith uit het hoofd kende", hadith master / the hafiz = "hadithmeester" / "de
  hafiz" zoals het Engels; prosodist = "kenner van de metriek"; juristic opinions (ra'y) = "de meningen van de
  rechtsgeleerden"; the pilgrimage = "de bedevaart"; Sufi lodge = "soefiklooster" (het Sumaysati-klooster); a Rafidi,
  Mu'tazili, Ash'ari = "Rafidiet, Mu'taziliet, Ash'ariet"; the Umayyad Mosque = "de Umayyadenmoskee"; Maghribi =
  "Maghribijns"; He was alive in = "Hij leefde nog in"; Among his verse = "Van zijn verzen:"; weak (sight, old age) =
  "slechte ogen", "broos" ("zwak" blijft gereserveerd); sound character = "onberispelijk karakter" (niet "gaaf"); on
  the subject = "over dezelfde stof" (niet "onderwerp"). Spaanse plaatsen zonder tekens die het Nederlands niet
  heeft (Malaga, Moron, Almeria, Cordoba), met é waar de naam die heeft (Béja, Jaén, Écija, Uclés, Santarém); Menorca,
  Zaragoza, Tlemcen, Ceuta, Transoxanië, Tyrus.
- **Bughyat al-wu'at, vermeldingen 1594–1758** (2026-12-13, tabaqatvertaler nl-12; verder als de Nuzha en de
  Bughya-bullets hierboven): syndic (naqib) of the poets / of the descendants of 'Ali = "het Hoofd van de Dichters" /
  "het hoofd van de afstammelingen van 'Ali"; the Akhfashes = "de Akhfashs"; the Seven (de zeven leeswijzen) = "de
  Zeven"; paronomasia (tajnis) = "de paronomasie"; decipherer = "ontcijferaar"; the vocative / the exclamative /
  quotation (hikaya) als onderwerp = "het roepen / de verwondering / het citeren"; a Slav (slaaf) = "een Slavische
  slaaf"; syntactic analysis = "syntactische analyse", syntax = "de syntaxis"; Majorca = "Mallorca"; Salé, Vélez,
  Kairouan, Baza, Quesada. In de noten: Print's footnote: = "De voetnoot van de druk:"; The entry has only its heading
  = "Het lemma heeft alleen zijn kop"; a blank = "een witruimte".
- **Bughyat al-wu'at, vermeldingen 1422–1593** (2026-12-13, tabaqatvertaler nl-11; verder als de Nuzha en de
  Bughya-bullets hierboven, naar wat daar het meest gebruikt is: "Van zijn verzen:", "de Grote Tabaqat", "met zijn
  keten", "de Maghrib", "in de nacht voor"): renunciation (zuhd naast wara') = "onthechting"; the high police command
  = "het hoge politiecommando"; market inspector (muhtasib, hisba) = "marktopzichter"; the office of judgments =
  "het ambt van de rechtspraak"; the drafting of legal documents = "het opstellen van juridische akten"; the Akhfashes
  = "de Akhfashs"; the Domesticus = "de Domesticus"; the two Qarafas = "de twee Qarafa's"; the luzum style = "de
  luzum-stijl". In de noten: the corrector's footnote = "de voetnoot van de corrector"; the year of his death is
  missing = "het sterfjaar ontbreekt"; in the genitive = "in de genitief".
- **Bughyat al-wu'at, vermeldingen 2074–2205** (2026-12-13, tabaqatvertaler nl-15; verder als de Bughya-bullets
  hierboven): [7]20-odd = "[7]20 en zoveel"; or, it is said, = "of, naar men zegt,"; the Feast of Fast-Breaking = "het
  Feest van het Breken van het Vasten"; the eve of 'Arafa = "de nacht voor 'Arafa"; the Follower (tabi'i) = "de
  Opvolger"; gives his notice = "geeft zijn levensbericht"; Verbal Nouns (al-Masadir, als titel) = "De masdars"; the
  Kin (van de Profeet) = "de Verwanten"; renunciation (zuhd) = "de ascese"; Maghribis = "Maghribijnen"; Transoxania =
  "Transoxanië". In de noten: Print's footnote: = "De voetnoot van de druk:"; the original [manuscript] = "het origineel
  [handschrift]"; with sad (waar de letters zonder tekens samenvallen) = "[met sad]".
- **Bughyat al-wu'at, vermeldingen 1759–1911** (2026-12-13, tabaqatvertaler nl-13; verder als de Nuzha en de
  Bughya-bullets hierboven): the Feast of Breaking the Fast = "het Feest van het Breken van het Vasten"; the Seven
  Readers = "de Zeven Lezers"; So far X (einde van een citaat met naam) = "Tot zover X."; held the office of judge =
  "bekleedde het rechterschap"; Among his poems: = "Van zijn gedichten:", Among his riddles: = "Van zijn raadsels:",
  And among them: (na een eerste vers of raadsel) = "En daaronder:"; the circular cases (van het erfrecht) = "de
  kringgevallen"; the proportioned script = "het geproportioneerde schrift"; the Muhallabids = "de Muhallabiden"; the
  hornet (mas'ala zunburiyya) = "de hoornaar", zoals de pagina over Sibawayh. In de grammaticale raadsels de termen van
  de lessen: de khabar, de mubtada', de fa'il, de maf'ul, het tweevoud, de tanwin, de sukun, het antwoord op de
  voorwaarde.
- **Bughyat al-wu'at, vermeldingen 1912–2073** (2026-12-13, tabaqatvertaler nl-14; verder als de Nuzha en de
  Bughya-bullets hierboven): notary = "notaris", (took up the profession of) legal witness = "notarieel getuige (van
  beroep)"; a primer (on grammar) = "een beginnersboek"; the Night of Power = "de Nacht van de Macht"; the Franks = "de
  Franken"; the Byzantines = "de Byzantijnen"; feeble / weak verse = "slappe verzen" ("zwak" blijft gereserveerd); case-
  endings (in het voordragen van een vers) = "de uitgangen"; dinar(s) na een getal = "dinar" ("vijfhonderd dinar"); the
  Mu'tazila = "de Mu'tazila", the Ash'aris = "de Ash'arieten"; of Jewish origin / a Jew = "van joodse afkomst / een
  jood". De vertaling van een aangehaalde werkwoordsvorm in een verhaal (tu'uzzuhum azzan, ‘jij zet hen sterk aan’)
  houdt "jij", zoals in de lessen; wie in het verhaal wordt aangesproken krijgt "u". In de noten: (no year entered) =
  "(geen jaar ingevuld)", the year of death entered = "het ingevulde sterfjaar".
- **Bughyat al-wu'at, voorwoord, inleiding, slot, de zeven delen na de vermeldingen en de plaatsen** (2026-12-13,
  tabaqatvertaler nl-16; verder als de Nuzha en de bullets hierboven): volume = "band" (mv. "banden"), a slim part
  (juz') = "een dun deel", the draft = "de kladversie"; the generations (tabaqat) = "de generaties", the Greater Tabaqat
  = "de Grote Tabaqat"; the proof-verses = "de bewijsverzen"; gloss = "glosse". De lijsten: several men = "meerdere
  mannen", the best known is / are = "de bekendste is / de bekendsten zijn", of the earlier / later ones = "van de
  vroegeren / de lateren", they come below = "zij volgen hieronder", given above under ba' = "hierboven vermeld onder
  ba'", the author of / the commentator on al-X = "de auteur / de commentator van de X", in the diminutive = "in het
  verkleinwoord", with a doubled / single ra' = "met een verdubbelde / enkele ra'", dotted / undotted = "gepunt /
  ongepunt", vowelled with a = "met a gevocaliseerd", unvowelled = "klinkerloos", with a after the zay = "met a na de
  zay", is several men (in de lijst van gelijk geschreven namen) = "betreft meerdere mannen"; waar alleen een lange
  klinker twee namen scheidt: "al-Saghani [met lange a], ook al-Saghani genoemd". De hadiths: X told us / informed us
  = "X vertelde ons / berichtte ons", by hearing = "bij wijze van horen", by licence = "bij wijze van ijaza", by
  permission = "met toestemming", by reading = "bij wijze van voorlezen", as I read to him / as it was read to him
  (while I listened) = "terwijl ik hem voorlas / terwijl het hem werd voorgelezen (en ik luisterde)", by word of mouth
  = "mondeling", from his own mouth = "uit zijn eigen mond", in writing = "schriftelijk", dictating = "dicterend", by
  handing over the book = "bij wijze van overhandiging van het boek", under his general licence = "krachtens zijn
  algemene ijaza", being present as a child = "als kind aanwezig", (another chain:) / (change of chain) = "(een andere
  keten:) / (wisseling van keten)", by the same chain to X = "met dezelfde keten tot X", two degrees higher / a higher
  chain = "twee graden hoger / een hogere keten", handed down by grammarians at every link of its chain =
  "bij elke schakel van zijn keten door grammatici overgeleverd", counted them off in my hand = "telde ze af op mijn
  hand"; de woorden van de Profeet tussen «…» zoals het Engels; the Day of Resurrection = "de Dag der Opstanding", the
  Fire = "het Vuur", Paradise = "het Paradijs", ablution = "de (rituele) wassing", the call to prayer = "de
  gebedsoproep", may God honour his face = "moge God zijn gezicht eren", God (exalted is He) bless him and give him
  peace = "moge God, verheven is Hij, hem zegenen en vrede schenken"; Gabriël, Abraham, Mozes, Aaron, Jona. In de noten:
  a blank in the original = "een witte plek in het origineel", shown by an ellipsis = "weergegeven met een
  beletselteken", the key (van een lijstitem) = "het trefwoord", runs the two items together = "laat de twee items in
  elkaar overlopen". Plaatsen: Antiochië, Askelon, Tyrus, Mallorca, Menorca, Opper-Egypte, Syrië, Sevilla; Xàtiva en
  Játiva = "Jativa".
- **Bughyat al-wu'at, de zestien delen als één vertaling** (2026-12-13, harmonisatie nl; waar de Bughya-bullets
  hierboven verschillen, geldt deze; verder als de Nuzha): na een dubbele punt die een uitspraak of een overlevering
  opent een hoofdletter ("X zei: Hij was …", "Ik zeg: …", "X vertelde ons: Al-Asma'i …"), niet na "dat wil zeggen:",
  in een opsomming van werken of voor een aangehaald Arabisch woord (Sibawayh zei: laysa …); X said: = "X zei:"; took
  from = "nam over van"; related from = "leverde over van"; read with / recited the Qur'an to = "las (de Koran) bij";
  kept close to = "bleef dicht bij" (zoals de Nuzha; niet "volgde trouw" of "bleef voortdurend bij"); Of / Among his
  verse, poetry, poems: = "Van zijn verzen:" (niet "Uit / Van zijn poëzie", "Tot zijn verzen behoort"); Among his
  works: = "Tot zijn werken behoren:", His works: = "Zijn werken:"; I say: = "Ik zeg:"; End of the quotation. = "Einde
  van het citaat."; on the eve of = "in de nacht voor", the night of = "in de nacht van" (niet "op de vooravond van");
  or, it is said, = "of, naar men zegt,"; with its chain = "met zijn keten"; the Greater Tabaqat = "de Grote Tabaqat";
  legal theory = "de grondslagen van het recht", a legal theorist = "kenner van de grondslagen van het recht" (nooit
  "grondbeginselen" of "rechtstheorie"); disputed questions = "de geschilpunten"; hadith master = "hadithmeester",
  ḥāfiẓ = "hafiz", ook als titel ("de hafiz Ibn Hajar"); renunciation (zuhd) = "de ascese", zoals asceticism; the
  rational sciences = "de rationele wetenschappen"; the Feast of Breaking the Fast = "het Feest van het Breken van het
  Vasten"; the Pilgrimage = "de bedevaart"; mighty and majestic = "machtig en majesteitelijk is Hij"; Koran: "(Koran
  2:187)", met haakjes zoals het Engels; shaykh midden in de zin met kleine letter ("de shaykh Taj al-Din", "shaykh
  Sa'd al-Din"). Boektitels in de lopende tekst met "de" voor al- ("de auteur van de Durar", "zei in de Nudar", "een
  commentaar op de Tashil", "genoemd in de Jam' al-jawami'"); na "genaamd", "heet", "noemde", "zijn boek" en in een
  opsomming van werken staat de titel zoals het Engels hem noemt. Plaatsen: de Maghrib (Maghribijn, Maghribijns),
  Évora, Jativa, Sicilië, Kairouan, Merv (Merv al-Rudh). Het gedachtestreepje is overal – met spaties (niet —). Namen
  zoals het Engels en de personenpagina's ze schrijven, zonder tekens (Ibn Iyaz, Sa'd ibn Ahmad al-Bayyani, Abu 'Amr
  ibn al-Hajib). In de noten: the print has / reads X; read Y = "De druk heeft X; gelezen als Y" (perhaps read =
  "misschien te lezen als"); as printed = "zoals gedrukt"; written as printed = "zoals gedrukt geschreven"; kept in
  the Arabic = "in het Arabisch behouden", kept = "behouden" (niet "aangehouden"); the vowels (of X) are ours /
  doubtful / a guess = "de vocalisatie (van X) is van ons / twijfelachtig / een gissing"; Print's footnote: = "De
  voetnoot van de druk:"; a blank = "een witte plek"; no. 27 = "nr. 27"; the year is left open = "het jaar blijft
  open" ("geen jaar ingevuld" vervalt). De kopjes van de letters in de lijst van kunya's en bijnamen: "De alif", "De
  ba'" … "De ya'", met "De ha' (de zware h)", "De zware ta'" en "De ha' (de lichte h)". Aanspreken: "u", God "U";
  "jij" alleen in de vertaling van een aangehaalde werkwoordsvorm.
