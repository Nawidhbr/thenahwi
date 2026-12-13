# Turkish glossary (tr)

Use these renderings everywhere: in the translations of the books, the lessons, the terms, the tests and the
interface. The running text uses the technical words (column "in the text") as the medrese teaches sarf and nahiv
(Emsile, Bina, Maksud, İzzi, Merah, Avamil, İzhar, Kafiye). When the reader touches such a word, a pop-up gives the
plain word (column "pop-up"; a dash: no pop-up). The pop-ups are in `packages/content/glossary/tr.json`; keep that
file in step with this list. The layout follows the English source list, `packages/content/i18n/GLOSSARY.md`.

## Style

- Clear, plain modern Turkish for medrese students and interested adults, in the register of today's medrese şerhs
  (not Ottoman prose): short sentences, the author's order, no paraphrase and no commentary in a translation.
- Technical terms in the spelling of the medrese books, without the circumflex (see below) and with the
  Persian izafet (-i, -ı) where the term has it: fiil-i mazi, fiil-i muzari, masdar, ism-i fail, ism-i mef'ul, i'rab,
  merfu, mansub, mecrur, meczum, mübteda, haber, fail, mef'ulün bih. ʿAyn and hamza are written ' (i'rab, mef'ul).
- **Arabic examples** inside a passage: in the simplified Turkish transliteration of the medrese books, then the
  meaning in quotation marks: *kame Zeydün* “Zeyd kalktı”, *raeytü Zeyden* “Zeyd'i gördüm”, *merartü bi-Zeydin*
  “Zeyd'e uğradım”. Letters: ş for ش, c for ج, h for ح خ ه, k for ق ك, ğ for غ, s for ث ص س, z for ذ ز ظ, d for ض
  (as in the medrese reading), t for ط ت, v for و; ʿayn and hamza ' where they are heard in the middle; long vowels
  unmarked; the endings written (*Zeydün, Zeyden, Zeydin*), the article as pronounced (*el-kitabü*, *er-racülü*).
  Fatha is e, and a when its letter is ح خ ص ض ط ظ ع غ ق ر or the next letter is ح خ ص ض ط ظ غ ق (*darabe*, *nasara*,
  *yensuru*, *mensurun*); damma is ü after ب ت ث د ذ ز س ش ف ك ل م ن ه unless an emphatic or guttural follows
  (*nasartü*, *tunsaru*), otherwise u; kasra is ı after ص ض ط ظ غ ق خ (*nasırun*), otherwise i. After a vowel the
  article is joined (*fi'd-dari*, *kame'l-kavmü*), and so is Allah (*bismillahi*, *ilallahi*, *billahi*). The forms of
  the translations are made with this rule by script, so they stay the same in every book.
- No marks on Latin letters that Turkish does not have (the owner's rule, 2026-11-27): no â, î, û, neither in terms
  (kelam, müfid, tenvin, ma'na, fiil-i mazi) nor in examples (ila, fi, kale Zeydün). The Turkish letters ç ş ğ ı ö ü İ
  and the apostrophe for ʿayn and hamza stay. Where two forms would then look alike in one place, a short word in
  brackets tells them apart instead of a mark: a dual in a list without its meaning (nusıra nusıra [tesniye] nusıru),
  a form with an alif beside one without (if'alle [elifle], nussarun [elifle] ve nussarun), a ye (fi'alen ve fi'alen
  [ye ile]), a plural (nasıratün [cem']), a vav that drops (aslı vav ile li-yakul'dur). A Turkish word that would
  become another word (hâlâ, bâba) is rephrased.
- Where the English gives an English word with its transliteration ("the doer (fāʿil)"), the Turkish term is the
  Arabic word itself, so it is written once (“fail”); at the first mention in a definition a short Turkish
  explanation may stand in brackets (“fail (işi yapan)”). No Western grammar words: do not use özne, yüklem, nesne,
  sıfat (in its Turkish-grammar sense), zarf (in its Turkish-grammar sense), yalın hal, belirtme hali, çekim (say
  tasrif), edat (say harf), isim tamlaması (say izafet), etken / edilgen (say ma'lum / meçhul).
- Proper names and book titles in their established Turkish form: Zeyd, Amr, Sibeveyh, İbn Malik, İbn Acurrum, İbn
  Hişam, Abdülkahir el-Cürcani, Seyyid Şerif el-Cürcani, Birgivi (İmam Birgivi), Elfiyye, Acurrumiyye, Katrü'n-neda.
- Dates as in the English: “723/1323”; “d.” becomes “ö.” (“(ö. 723/1323)”).
- Quotation marks: “…”; inside: ‘…’. A heading of the book is translated: “Kelam Babı”, “İ'rab Babı”, “Fasıl”.
- **Reserved words**, which must not be used in their everyday sense, or the reader gets a wrong pop-up:
  - “kelime” only for the word (kelime: isim, fiil, harf); a word in the everyday sense is “söz” or “sözcük”;
  - “kelam” only for speech in the sense of the grammarians (and the science of kelam where a text names it);
  - “harf” for a particle and for a letter of the alphabet, as the medrese says; where they must be kept apart, a
    particle is “harf (ma'na harfi)” and a letter “harf (hece harfi)”;
  - “bab” only for a chapter of the book and for a conjugation class (nasara babı); “haber” only for the predicate
    (news is “havadis”, “bilgi”); “hal” only for the ḥāl (a state in general is “durum”);
  - “sıfat” only for the adjective of the grammarians (na't); a quality in general is “özellik”.

## Words

### The two sciences and speech

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Morphology (ṣarf) | عِلْمُ الصَّرْفِ | sarf ilmi (ilm-i sarf) | kelimenin yapı ilmi |
| Syntax (naḥw) | عِلْمُ النَّحْوِ | nahiv ilmi (ilm-i nahiv) | cümle ve son hareke ilmi |
| The word | الكَلِمَةُ | kelime | anlamı olan tek söz |
| Speech | الكَلَامُ | kelam | tam bir anlam veren söz |
| Utterance | اللَّفْظُ | lafız | harflerden oluşan ses |
| Compound | المُرَكَّبُ | mürekkeb | birden çok kelimeden oluşan |
| Conveying a complete meaning | المُفِيدُ | müfid | tam bir anlam veren |
| By convention | بِالوَضْعِ | vaz' ile (Arapların koyduğu şekilde) | — |
| Conjugation | التَّصْرِيفُ | tasrif; verb: tasrif etmek, çekmek | bir kelimeden başka sigalar türetmek |
| A conjugation table | الأَمْثِلَةُ | emsile; tasrif-i istılahi (siga siga) / tasrif-i lugavi (şahıs şahıs) | — |
| Heard / by analogy | سَمَاعِيٌّ / قِيَاسِيٌّ | semai / kıyasi | Araplardan duyulan / kurala göre |

### The kinds of word

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The noun | الاسْمُ | isim | ad |
| The verb | الفِعْلُ | fiil | iş, oluş bildiren kelime |
| The particle | الحَرْفُ | harf | tek başına anlam vermeyen kelime |
| A particle that brings a meaning | حَرْفٌ جَاءَ لِمَعْنًى | bir ma'na için gelen harf | — |
| Sign | العَلَامَةُ | alamet | — |
| Nunation | التَّنْوِينُ | tenvin | ismin sonundaki -n sesi |
| The article al- | الأَلِفُ وَاللَّامُ | elif-lam (harf-i ta'rif) | — |
| The particles of khafḍ | حُرُوفُ الخَفْضِ | hafz harfleri (cer harfleri, huruf-ı cerr) | — |
| The particles of oath | حُرُوفُ القَسَمِ | kasem harfleri | — |
| The quiescent tāʾ of the feminine | تَاءُ التَّأْنِيثِ السَّاكِنَةُ | sakin te'nis tası | — |
| Definite | المَعْرِفَةُ | ma'rife | belirli |
| Indefinite | النَّكِرَةُ | nekre | belirsiz |
| The pronoun | الضَّمِيرُ، المُضْمَرُ | zamir, muzmer | — |
| The proper name | العَلَمُ | alem (özel isim) | — |
| The demonstrative | اسْمُ الإِشَارَةِ | ism-i işaret | — |
| The vague noun | الاسْمُ المُبْهَمُ | ism-i mübhem | — |
| The relative noun | الاسْمُ المَوْصُولُ | ism-i mevsul | — |
| Masculine / feminine | المُذَكَّرُ / المُؤَنَّثُ | müzekker / müennes | eril / dişil |
| Singular / dual / plural | المُفْرَدُ / المُثَنَّى (التَّثْنِيَةُ) / الجَمْعُ | müfred / tesniye (müsenna) / cem' | bir / iki / çok |
| The sound masculine plural | جَمْعُ المُذَكَّرِ السَّالِمُ | cem'-i müzekker-i salim | — |
| The sound feminine plural | جَمْعُ المُؤَنَّثِ السَّالِمُ | cem'-i müennes-i salim | — |
| The broken plural | جَمْعُ التَّكْسِيرِ | cem'-i mükesser (cem'-i teksir) | — |
| The five nouns | الأَسْمَاءُ الخَمْسَةُ | esma-i hamse | — |
| The five verbs | الأَفْعَالُ الخَمْسَةُ | ef'al-i hamse | — |
| The diptote | غَيْرُ المُنْصَرِفِ | gayr-i munsarif | tenvin almayan isim |

### Root and pattern

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The morphological scale | المِيزَانُ الصَّرْفِيُّ | mizan-ı sarfi (vezin) | kelimeyi ف ع ل ile tartmak |
| The bare form | المُجَرَّدُ | mücerred | yalnız asli harfler |
| The augmented form | المَزِيدُ | mezid (mezidün fih) | zaid harfli |
| Root letters / added letters | الحُرُوفُ الأَصْلِيَّةُ / حُرُوفُ الزِّيَادَةِ | asli harfler / zaid harfler (huruf-ı zevaid) | — |
| The fāʾ, ʿayn, lām of the verb | فَاءُ الفِعْلِ، عَيْنُهُ، لَامُهُ | faü'l-fiil, aynü'l-fiil, lamü'l-fiil | 1., 2., 3. asli harf |
| Triliteral / quadriliteral | الثُّلَاثِيُّ / الرُّبَاعِيُّ | sülasi / rubai | üç / dört asli harfli |
| Conjugation class | البَابُ | bab | — |
| Pattern | الوَزْنُ | vezin | — |
| Form | الصِّيغَةُ | siga | — |
| Vowel / vowelled / unvowelled | الحَرَكَةُ / مُتَحَرِّكٌ / سَاكِنٌ | hareke / harekeli (müteharrik) / sakin | — |
| Fatḥa, ḍamma, kasra, sukūn, shadda | الفَتْحَةُ … | fetha (üstün), zamme (ötre), kesre (esre), sükun (cezm), şedde | — |
| The model verb of a pattern (the weighed word) | المَوْزُونُ | mevzun | — |
| Regular (forms of a table) | المُطَّرِدُ | muttarid | — |
| The letters of the throat | حُرُوفُ الحَلْقِ | huruf-ı halk | — |
| Attached form (mulḥaq) / attachment (ilḥāq) | المُلْحَقُ / الإِلْحَاقُ | mülhak / ilhak | — |
| The meanings of the bābs: transitivity, multiplying, sharing, compliance, effort, intensifying the intransitive | التَّعْدِيَةُ، التَّكْثِيرُ، المُشَارَكَةُ، المُطَاوَعَةُ، التَّكَلُّفُ، مُبَالَغَةُ اللَّازِمِ | ta'diye, teksir, müşareket, mutavaat, tekellüf, lazımın mübalağası | — |
| The eight divisions (bare / augmented, triliteral / quadriliteral, sound / not sound) | الأَقْسَامُ الثَّمَانِيَةُ | aksam-ı semaniye | — |

### The verb and its tenses

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The past tense | الفِعْلُ المَاضِي | fiil-i mazi | geçmiş zaman fiili |
| The present–future tense | الفِعْلُ المُضَارِعُ | fiil-i muzari | şimdiki ve gelecek zaman fiili |
| The imperative | فِعْلُ الأَمْرِ | emr (emr-i hazır, emr-i gaib) | — |
| The prohibition | النَّهْيُ | nehy (nehy-i hazır, nehy-i gaib) | yasak |
| The negation / of the past | النَّفْيُ / الجَحْدُ | nefy / cahd | olumsuz / geçmişin olumsuzu (lem ile) |
| The question | الاسْتِفْهَامُ | istifham | soru |
| Active / passive | المَعْلُومُ (المَعْرُوفُ) / المَجْهُولُ | ma'lum (ma'ruf) / meçhul | — |
| Intransitive / transitive | اللَّازِمُ / المُتَعَدِّي | lazım / müteaddi | mef'ul almayan / alan |
| Third / second / first person | الغَائِبُ / المُخَاطَبُ (الحَاضِرُ) / المُتَكَلِّمُ | gaib / muhatab (hazır) / mütekellim | 3. / 2. / 1. şahıs |
| The prefixes of the muḍāriʿ | حُرُوفُ المُضَارَعَةِ | muzaraat harfleri (eneytü) | — |
| The nūn of emphasis | نُونُ التَّوْكِيدِ | nun-ı te'kid-i sakile / hafife | — |
| Negation of the past with lam (absolute denial) | جَحْدٌ مُطْلَقٌ | cahd-ı mutlak | — |
| Negation with lammā (comprehensive denial) | جَحْدٌ مُسْتَغْرِقٌ | cahd-ı müstağrak | — |
| Negation of the present (with mā) | نَفْيُ الحَالِ | nefy-i hal | — |
| Negation of the future (with lā) / its emphatic form (with lan) | نَفْيُ الاسْتِقْبَالِ / تَأْكِيدُ نَفْيِ الاسْتِقْبَالِ | nefy-i istikbal / te'kid-i nefy-i istikbal | — |
| Command / prohibition to the absent (third person) | أَمْرُ الغَائِبِ / نَهْيُ الغَائِبِ | emr-i gaib / nehy-i gaib | — |
| Command / prohibition to the one present (second person) | أَمْرُ الحَاضِرِ / نَهْيُ الحَاضِرِ | emr-i hazır / nehy-i hazır | — |
| The verb of wonder (how … !) | فِعْلُ التَّعَجُّبِ | fiil-i taaccüb | — |
| The ghābir (an old name of the muḍāriʿ) | الغَابِرُ | gabir | — |
| Complete / incomplete verb | الفِعْلُ التَّامُّ / النَّاقِصُ | fiil-i tam / fiil-i nakıs | — |

### Sound and weak

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The sound verb | الصَّحِيحُ | sahih | illet harfi olmayan |
| The weak verb | المُعْتَلُّ | mu'tel | illet harfi olan |
| Wholly sound | السَّالِمُ | salim | — |
| Doubled | المُضَاعَفُ | muzaaf | — |
| With hamza | المَهْمُوزُ | mehmuz | — |
| Weak first letter | المِثَالُ | misal | — |
| Weak middle letter | الأَجْوَفُ | ecvef | — |
| Weak last letter | النَّاقِصُ | nakıs | — |
| Doubly weak | اللَّفِيفُ المَقْرُونُ / المَفْرُوقُ | lefif-i makrun / lefif-i mefruk | — |
| The weak letters | حُرُوفُ العِلَّةِ | illet harfleri (vav, ya, elif) | — |
| Change of a weak letter | الإِعْلَالُ | i'lal | — |
| Assimilation | الإِدْغَامُ | idğam | — |
| Replacing a letter | الإِبْدَالُ | ibdal | — |
| The seven divisions (ṣaḥīḥ, mithāl, ajwaf, nāqiṣ, lafīf, muḍāʿaf, mahmūz) | الأَقْسَامُ السَّبْعَةُ | aksam-ı seb'a | — |
| Hamza as first / second / third root letter | مَهْمُوزُ الفَاءِ / العَيْنِ / اللَّامِ | mehmuzü'l-fa / ayn / lam | — |
| Doubling (of the last two root letters) | التَّضْعِيفُ | tad'if | — |
| Two like letters / assimilation necessary, permitted, impossible | المُتَجَانِسَانِ / إِدْغَامٌ وَاجِبٌ، جَائِزٌ، مُمْتَنِعٌ | iki mütecanis / idğam vacip, caiz, mümteni' | — |
| Accidental / original sukūn | سُكُونٌ عَارِضٌ / أَصْلِيٌّ | arızi / asli sükun | — |

### Derived nouns

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The verbal noun | المَصْدَرُ | masdar | — |
| The active participle | اسْمُ الفَاعِلِ | ism-i fail | işi yapan |
| The passive participle | اسْمُ المَفْعُولِ | ism-i mef'ul | işe uğrayan |
| The derived noun | المُشْتَقُّ | müştak | — |
| The maṣdar mīmī | المَصْدَرُ المِيمِيُّ | masdar-ı mimi | — |
| The adjective like the participle | الصِّفَةُ المُشَبَّهَةُ | sıfat-ı müşebbehe | — |
| The elative | اسْمُ التَّفْضِيلِ | ism-i tafdil | daha …, en … |
| The noun of time / of place | اسْمُ الزَّمَانِ / المَكَانِ | ism-i zaman / ism-i mekan | — |
| The noun of instrument | اسْمُ الآلَةِ | ism-i alet | — |
| The intensive form | صِيغَةُ المُبَالَغَةِ | mübalağa sigası (siga-i mübalağa) | — |
| The noun of one act / of the manner | بِنَاءُ المَرَّةِ / بِنَاءُ النَّوْعِ | bina-i merre / bina-i nev' | — |
| The diminutive | اسْمُ التَّصْغِيرِ | ism-i tasgir | — |
| The relative adjective (nisba) | الاسْمُ المَنْسُوبُ | ism-i mensub | — |

### Iʿrāb and bināʾ

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Inflection of the ending | الإِعْرَابُ | i'rab | kelimenin sonunun değişmesi |
| Fixed ending | البِنَاءُ | bina | sonu değişmemek |
| The four states of iʿrāb | أَنْوَاعُ الإِعْرَابِ | i'rabın çeşitleri | — |
| Inflected / fixed | المُعْرَبُ / المَبْنِيُّ | mu'reb / mebni | — |
| Rafʿ / marfūʿ | الرَّفْعُ / مَرْفُوعٌ | ref' / merfu | -u hali |
| Naṣb / manṣūb | النَّصْبُ / مَنْصُوبٌ | nasb / mansub | -a hali |
| Khafḍ, jarr | الخَفْضُ، الجَرُّ / مَخْفُوضٌ، مَجْرُورٌ | hafz (cerr) / mahfuz (mecrur) | -i hali |
| Jazm / majzūm | الجَزْمُ / مَجْزُومٌ | cezm / meczum | sükun hali (fiilde) |
| The governor / the governed | العَامِلُ / المَعْمُولُ | amil / ma'mul | i'rabı yapan / i'rabı alan |
| Verbal / abstract governor | العَامِلُ اللَّفْظِيُّ / المَعْنَوِيُّ | amil-i lafzi / amil-i ma'nevi | — |
| Dropping | الحَذْفُ | hazf | — |
| Implied | التَّقْدِيرُ، مُقَدَّرٌ | takdir, mukadder (takdiri) | — |
| In the place of | فِي مَحَلِّ … | mahallen merfu / mansub … (… mahallinde) | — |
| The effect of governing | العَمَلُ | amel | — |
| Iʿrāb audible / implied / by place | إِعْرَابٌ لَفْظِيٌّ / تَقْدِيرِيٌّ / مَحَلِّيٌّ | lafzi / takdiri / mahalli i'rab | — |
| Of complete / incomplete iʿrāb | تَامُّ الإِعْرَابِ / نَاقِصُ الإِعْرَابِ | tammü'l-i'rab / nakısü'l-i'rab | — |
| Governed in itself / by following; the word followed | مَعْمُولٌ بِالأَصَالَةِ / بِالتَّبَعِيَّةِ؛ المَتْبُوعُ | asaleten / tebeiyyetle ma'mul; metbu' | — |
| The six nouns (the five nouns with hanū) | الأَسْمَاءُ السِّتَّةُ | esma-i sitte | — |

### The sentence

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The sentence | الجُمْلَةُ | cümle | — |
| The nominal sentence | الجُمْلَةُ الاسْمِيَّةُ | cümle-i ismiyye | isimle başlayan cümle |
| The subject (mubtadaʾ) | المُبْتَدَأُ | mübteda | — |
| The predicate (khabar) | الخَبَرُ | haber | — |
| The verbal sentence | الجُمْلَةُ الفِعْلِيَّةُ | cümle-i fi'liyye | fiille başlayan cümle |
| The doer (fāʿil) | الفَاعِلُ | fail | işi yapan |
| The direct object | المَفْعُولُ بِهِ | mef'ulün bih | işin üzerine düştüğü |
| The deputy of the doer | نَائِبُ الفَاعِلِ | naib-i fail (mef'ul-i ma lem yüsemme failüh) | failin yerine geçen |
| The condition / its answer | الشَّرْطُ / الجَزَاءُ | şart / ceza (cevab-ı şart) | — |
| Muḍāf / muḍāf ilayhi | الإِضَافَةُ: المُضَافُ / المُضَافُ إِلَيْهِ | izafet: muzaf / muzafun ileyh | — |

### The governors (ʿawāmil)

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| Kāna and its sisters | كَانَ وَأَخَوَاتُهَا | kane ve kardeşleri (ef'al-i nakısa) | — |
| Inna and its sisters | إِنَّ وَأَخَوَاتُهَا | inne ve kardeşleri (huruf-ı müşebbehe bi'l-fiil) | — |
| Ẓanna and its sisters | ظَنَنْتُ وَأَخَوَاتُهَا | zanentü ve kardeşleri (ef'al-i kulub) | — |
| The noun / predicate of kāna, inna | اسْمُ كَانَ، خَبَرُ كَانَ … | kane'nin ismi, kane'nin haberi; inne'nin ismi, inne'nin haberi | — |
| The lā that denies the whole kind | لَا النَّافِيَةُ لِلْجِنْسِ | la-yı nefy-i cins | — |
| Nawāṣib / jawāzim | النَّوَاصِبُ / الجَوَازِمُ | nevasıb / cevazim | — |
| Mā and lā that resemble laysa | مَا وَلَا المُشَبَّهَتَانِ بِلَيْسَ | leyse'ye benzeyen ma ve la | — |
| The complete vague noun (a number before its tamyīz) | الاسْمُ المُبْهَمُ التَّامُّ | tam mübhem isim | — |
| The meaning of the verb (a word that governs by it) | مَعْنَى الفِعْلِ | fiil ma'nası | — |

### The objects and other manṣūb nouns

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The absolute object | المَفْعُولُ المُطْلَقُ | mef'ul-i mutlak | — |
| The adverb of time / of place | ظَرْفُ الزَّمَانِ / المَكَانِ | zarf-ı zaman / zarf-ı mekan (mef'ulün fih) | — |
| The object of purpose | المَفْعُولُ مِنْ أَجْلِهِ | mef'ulün leh (mef'ulün min eclih) | — |
| The object of accompaniment | المَفْعُولُ مَعَهُ | mef'ulün maah | — |
| The state | الحَالُ | hal | — |
| The specification | التَّمْيِيزُ | temyiz | — |
| The exception / the excepted | الاسْتِثْنَاءُ / المُسْتَثْنَى | istisna / müstesna | — |
| The vocative | المُنَادَى | münada | seslenilen |
| Speech affirmative / negative; complete / incomplete (in the exception) | مُوجَبٌ / مَنْفِيٌّ؛ تَامٌّ / نَاقِصٌ | muceb / menfi; tam / nakıs | — |
| The disconnected exception | الاسْتِثْنَاءُ المُنْقَطِعُ | istisna-i munkatı' | — |
| The one the ḥāl belongs to | صَاحِبُ الحَالِ (ذُو الحَالِ) | halin sahibi (zü'l-hal) | — |
| The kinds of munādā: single proper name, intended / unintended indefinite, muḍāf, like the muḍāf | المُفْرَدُ العَلَمُ، النَّكِرَةُ المَقْصُودَةُ وَغَيْرُ المَقْصُودَةِ، المُضَافُ، المُشَبَّهُ بِالمُضَافِ | müfred alem, nekre-i maksude / gayr-i maksude, muzaf, şebih bi'l-muzaf | — |

### The followers (tawābiʿ)

| English | Arabic | in the text | pop-up |
|---|---|---|---|
| The followers | التَّوَابِعُ | tevabi' (tabi') | i'rabda öncekine uyanlar |
| The adjective / the described | النَّعْتُ / المَنْعُوتُ | na't (sıfat) / men'ut (mevsuf) | — |
| The conjunction / its particles | العَطْفُ / حُرُوفُ العَطْفِ | atf / atf harfleri; ma'tuf, ma'tufun aleyh | — |
| The emphasis | التَّوْكِيدُ | te'kid | — |
| The substitute | البَدَلُ | bedel | — |
| The explicative apposition | عَطْفُ البَيَانِ | atf-ı beyan | — |
| The kinds of badal: of the whole, of the part, of inclusion, of mistake | بَدَلُ الكُلِّ، بَدَلُ البَعْضِ، بَدَلُ الاشْتِمَالِ، بَدَلُ الغَلَطِ | bedel-i küll, bedel-i ba'z, bedel-i iştimal, bedel-i galat | — |

## Choices between competing terms

- khafḍ and jarr: the translation of a book keeps the word of the book (hafz, mahfuz in the Acurrumiyye; cerr,
  mecrur in the Avamil and İzhar); in explanations “hafz (cerr)”.
- mübteda is never “özne”, fail never “özne” either: the two terms stay.
- ma'lum and ma'ruf: the word of the book (the Emsile and the Bina say ma'lum; some primers ma'ruf).
- muhatab and hazır: the word of the book (the Emsile: emr-i hazır; the Arabic books: muhatab).
- The augmented forms by their masdar (if'al babı, tef'il babı, mufaale babı …), as in the Emsile; the bare babs by
  their example (nasara babı, daraba babı …).
- “fiil-i muzari” (not muzari), “fail” (not fail), “mef'ul” (not meful).
- Turkish suffixes after a transliterated form follow the last vowel (dahrace'ye, ihrenceme'ye).

## Choices added in round 4 (izhar, lamiyya, marah 56–62)

- İzhar: müteallak (what a particle of jarr is attached to); zarf-ı müstakar / zarf-ı lağv; hazf ve isal; huruf-ı
  müşebbehe bi'l-fiil in running text “fiile benzeyen harfler”; muhaffefe in / en; şe'n zamiri; ef'al-i mukarebe,
  şuru' fiilleri; ilga / ta'lik; esma-i ef'al (ism-i fiil); muzmer / muzhar, müstetir / bariz, vücuben / cevazen
  müstetir; muttasıl / munfasıl zamir; hakiki / lafzi müennes; müstesna minh, muceb kelam; rabıt; cümle-i haberiyye /
  inşaiyye; ahd lamı / cins lamı; ivaz tenvini; gaye kelimeleri; mahki (hikaye edilen) i'rab; temekkün tenvini;
  aslen / arızi mebni.
- Lamiyye and Merah 56–62: ism-i menkus; ibdal: “vacip ve muttarid”, “caiz ve muttarid”, “caiz ama muttarid değil”;
  hems / cehr, mahreç, hafa; mugalebe; mutavaat te'si; ivaz te'si; teslis; mef'ale (bolluk yeri); ism-i alet; basit
  bahri, tef'ile; in a definition, a metre is “aruz bahri” (vezin stays the pattern). Pattern names that meet without
  marks take a bracket: fe'il [ya ile], fe'al [elifle], fu'ul [vav ile], mif'al [elifle].

## Choices added in the parallel round (qatr)

- Katrü'n-neda: emsile-i hamse for al-amthila al-khamsa (the book's word; ef'al-i hamse said once); ne'eytü harfleri
  (eneytü said once); cerr where the English says jarr, hafz / mahfuz where it says khafḍ; kadınların nunu, cem' vavı,
  tesniye elifi, muhataba ya'sı, mütekellim ya'sı; maksur / menkus / memdud; cuhud lamı, ta'lil lamı, talep lamı /
  la'sı, sebebiyye fa'sı, maiyyet vavı, müfacat izası, ibtida lamı, zamir-i fasl, nefy in'i, kaffe ma; ma-yı
  Hicaziyye; la-yı nefy-i cins, şebih bi'l-muzaf; iştigal, tenazu'; rütbe; terhim, istigase (müstegis, müstegas),
  nüdbe (nadib), sekt he'si; fadla; nekre-i maksude / gayr-i maksude; muhavvel temyiz, nisbet temyizi; “büyük bir
  sayıyı bildiren kem” (kem-i haberiyye) and soru kem'i; müferrağ istisna; ucmet, adl, alemiyyet, vasfiyyet,
  müntehe'l-cumu' sigası; i'timad; “geçmiş bir durumun hikayesi” for ḥikāyat al-ḥāl (no “hal” there); sürme meselesi;
  “şimdiki zaman” for the present (never “hal”); atf-ı nesak (“harfle atf”); bedel-i idrab / galat / nisyan.

## Choices added in the parallel round (hidaya)

- Hidayetü'n-nahv (short Hidaye): “told about / told with” (al-ikhbār ʿanhu / bihi) is “hakkında (bir şey)
  söylenmek (ihbar anh)” / “kendisi söylenmek (ihbar bih)”, never “haber” (kept for the predicate); a statement in
  the sense of khabar is “haberiyye söz”. Mef'ul-i ma lem yüsemme failüh (the Kafiye's name), naib-i fail said once;
  ism-i zahir; lebs; karine; tenazu', zikirden önce izmar; iştigal (“tefsir şartıyla”), istigase (g, as in gayr-i
  munsarif); ilga / ta'lik (ef'al-i kulub); terhim, mendub, nüdbe; müfacee iza'sı; sürme meselesi (the elative's
  explicit fāʿil); the judgements of the ṣifa mushabbaha: ahsen, hasen, kabih, mümteni, ihtilaflı; i'timad; hudus /
  sübut; ukud; cem'-i kıllet / kesret; ism-i cem'; ef'al-i mukarebe: reca, husul, şuru'; camid fiil; taaccüb (ma
  ef'alehü, ef'il bihi); el-mahsusu bi'l-medh; the kinds of harf: icab, tahdid, tevakku', rad', tefsir, masdar, zaid
  harfler; ibtida-i gaye / intiha-i gaye, tebyin, teb'iz, ilsak, istiane, musahabe, mukabele, ta'diye, ihtisas,
  mücavezet, isti'la; ma-yı kaffe; el-lamü'l-farika; istidrak, temenni, terecci; idrab; ta'yin (the answer to the
  muttasıl em); the five tenvins: temekkün, tenkir, ivaz, mukabele, terennüm; nun-ı te'kid hafife / sakile. The
  particle ي is written “ya harfi” wherever “ya” could be read as “or”. Long-vowel forms beside short ones take a
  bracket: yermi [ya ile], yağzu [vav ile], yes'a [elifle] (lem yermi, lem yağzu, lem yes'a bare), fe'alil [ya ile].

## Choices added in the encyclopedia round (articles, concepts, library, people)

- Centuries as in TDV: “II./VIII. yüzyıl” (hijri/miladi), a Western century alone “XIX. yüzyıl”. Quran references
  “Maide 5/117”. The schools: Basralılar / Kufeliler, Basra ekolü / Kufe ekolü, “Basra nahivcileri” (as the
  interface), the Baghdadis Bağdatlılar. Reports (akhbār) are “rivayetler (ahbar)”, never “haber”; an entry of a
  ṭabaqāt book is “madde”, a generation “tabaka” or “nesil”, the biographers “tabakat yazarları”; a scholar “alim”,
  a lexicographer “lügatçi”, a commentator “şarih”, a glossator “muhaşşi”, a gloss “haşiye”, a primer “risale”.
- Paths: Osmanlı yolu, Hint yolu, Kuzey Afrika yolu. Concepts are named by their Turkish term (Mübteda, Fiil-i mazi,
  İnne ve kardeşleri, Zarf (mef'ulün fih)), with a short gloss in brackets where useful (Ecvef (orta harfi illetli
  fiil)); the transliteration stays the English one.
- Library titles in the medrese spelling: el-Kitab, Şerhu'l-Kafiye, Evdahu'l-mesalik, Mugni'l-lebib, Şerhu İbn Akil,
  el-Fevaidü'z-Ziyaiyye, el-Avamilü'l-cedide, Şeze'l-arf, Emsile (el-Emsiletü'l-muhtelife), Ahbarü'n-nahviyyini
  'l-Basriyyin, Tabakatü'n-nahviyyin ve'l-lugaviyyin, Nüzhetü'l-elibba, Buğyetü'l-vuat, el-Muktedab, el-Usul fi'n-
  nahv, el-Cümel, el-İzah ve't-Tekmile, el-Hasais, el-Munsif, el-Lüma', el-Mufassal, el-İnsaf, el-Mümti', et-Teshil,
  Hem'u'l-hevami', et-Tasrih, Haşiyetü's-Sabban, Haşiye-i İsam.
- Names (TDV forms, no circumflex): Ebu'l-Esved ed-Düeli, Halil b. Ahmed, Kisai, Ferra, Ruasi, Müberred, Sa'leb,
  Zeccac, Zeccaci, Ahfeş, Ebu Ali el-Farisi, İbn Cinni, Mazini, İbnü'l-Enbari, Zübeydi, Sirafi, Kıfti, Yakut,
  İbn Usfur, İbn Mada', Rummani, Ukberi, Ayni, Dünküz, Kemalpaşazade, Teftazani, Çarperdi, Üşmuni, Sabban,
  Abdülgafur-i Lari, İsamüddin el-İsferayini, Zeynizade Hüseyin Efendi, Halid el-Ezheri, Hamlavi.

## Choices added in the interface round (redesign, 1 December 2026)

- The sciences by their Turkish names with the glossary's gloss: nahiv (cümle ve son hareke ilmi), sarf (kelimenin
  yapı ilmi), lügat (sözlük ilmi), belagat (söz sanatı ilmi); a column of them is “İlim”. A scholar's place of origin
  is “Aslen”; a year AH is “H. {y}”; an entry number “no.”.
- The cities of the prints (interface `places`, 1 December 2026), in the nominative before “baskısı”: Kahire, Kalküta,
  Cambridge, İstanbul (for the Ottoman prints of Constantinople, as TDV cites them), Kanpur, Leknev (TDV).
- Level 0 (6 December 2026, interface translator): the stage Introduction “Giriş” (“0. seviye · Giriş”), in prose
  “giriş olan Mebadi (0. seviye)”; “Before the madrasa” “Medreseden önce”.

## Choices added in the ṭabaqāt round (Nuzhat al-alibbāʾ, entries 34–99)

- An entry opens “X'e gelince, …” (“As for X”); “The author says” is “Müellif der ki:”; reported speech “şöyle dedi:”
  or “Dedi ki: … / Dedim ki: …”; the formulas “sallallahu aleyhi ve sellem”, “aleyhisselam”, “Allah Teala”, “aziz ve
  celil olan Allah”. Names in the text as on the people pages: “b.” for ibn inside a chain, “Ebu'l-”, the article
  after a kunya or name (Ebu Osman el-Mazini) but not before a nisba used alone (Mazini, Asmai, Kisai).
- ʿarabiyya “Arabiyye”; lexicon/language “lügat” / “dil”; letters (adab) “edebiyat”, a man of letters “edip”;
  trustworthy “güvenilir”; a client (mawlā) “mevla”; a circle “halka”; a session “meclis”; a stipend “maaş”; the
  rare words (gharīb) “garip sözcükler” (never “kelime” in that sense), rarities (nawādir) “nadir sözler”; reports
  “rivayetler (ahbar)”; a statement (khabar, in a reading) “haberiyye söz”; news “havadis”, “bildirildi”, never
  “haber”; a state or situation “durum”, never “hal”/“halde”; deposed “tahttan indirildi”.
- Months and places as in TDV: Cemaziyelevvel, Cemaziyelahir, Rebiülevvel, Rebiülahir, Zilkade, Zilhicce, Şevval,
  Safer, Recep, Şaban; Bağdat, Kufe, Basra, Dımaşk, Musul, Semerkant, Dinever, Enbar, Sürre men Re'a,
  Medinetü's-Selam, Medinetü'l-Mansur. Caliphs without article: Me'mun, Mu'tasım(-Billah), Vasık, Mütevekkil(-Alellah),
  Muntasır, Mu'tez(-Billah), Mu'temid, Mu'tazıd(-Billah), Müktefi, Muktedir(-Billah), Kahir-Billah, Razi-Billah.
- Titles the English translates are translated (Kur'an'ın Anlamları, Hadisin Garip Sözcükleri); those it leaves in
  Arabic stay in the medrese spelling (Kitabü'n-Nevadir, Islahu'l-mantık, el-Muktedab); “Words Ending in Short and
  Long Alif” is “Maksur ve Memdud”, “The Masculine and the Feminine” “Müzekker ve Müennes”.
- Letters named in a reading: “noktasız ha” / “noktalı hı”, “ya harfi”, “be”, “he”, “tı”, “zel”, “zı”; where ح and خ
  give the same Latin form, a bracket tells them apart (hallen [ha ile], hallen [hı ile]).

## Choices added in the ṭabaqāt round (Nuzhat al-alibbāʾ, entries 100–181)

- Later caliphs and titles, hyphenated as in TDV: Muti'-Lillah, Tai'-Lillah, Kadir-Billah, Kaim-Biemrillah,
  Muktedi-Biemrillah, Müstazhir-Billah, Müsterşid-Billah, Muktefi-Liemrillah, Razi (al-Rāḍī); Seyfüddevle,
  Muizzüddevle, Adudüddevle, Rüknüddevle, Fahrüddevle; Reisü'r-rüesa; Büveyh (Būya), İhşidiler.
- Places: Rey, Hemedan, Nişabur, Harezm, Zemahşer, İsfahan, Cürcan, Ahvaz, Hıms, Halep, Vasıt, Merv, Belh, Gazze,
  Şiraz, Kerh, Harim, Bab-ı Harb, Bab-ı Ebrez, Babü't-Tak, Nizamiye medresesi, Kuba Mescidi.
- A grammarian's nisba in his own name stays “en-Nahvi” (“… en-Nahvi'ye gelince”); elsewhere “nahivci”. A reader of
  the Qurʾān “kurra”; the variant readings “kıraat vecihleri”; inheritance shares “feraiz”; miscopying “tashif”;
  a fair copy “temize çekmek”; metres “tavil bahri”, “meczuü'l-kamil bahri”, feet “tef'ile”, “kabz”; diptote /
  indeclinable “gayr-i munsarif” / “mebni”, declinable “mu'reb”; the causes of diptosis “ta'rif, te'nis, adl”.
- Notes on the print: “Kenar başlığı”, “baskıdaki gibidir”, “… diye okundu”, “hareke bizimdir”; “the English”
  is “çevirimiz”; “died:” is “Vefat:”.

## Choices added in the ṭabaqāt round (Nuzhat al-alibbāʾ, entries 1–33, preface, introduction, places)

- Formulas: “radıyallahu anh”, set off by dashes after a name (“Ali b. Ebu Talib'den –radıyallahu anh– aldı”); the
  Commander of the Faithful “Emirü'l-mü'minin” (“ey Emirü'l-mü'minin”); “We belong to God, and to Him we return”
  “Biz Allah'a aitiz ve O'na döneceğiz”; “God have mercy on him” “Allah ona rahmet etsin”.
- Banū X “X-oğulları” (Kuşeyroğulları, Temimoğulları, Esedoğulları, Ümeyyeoğulları), a long name “Haris b. Ka'b
  oğulları”. Ibn Abī X “b. Ebu X” / “b. Ebu'l-X”, as the people pages write Ali b. Ebu Talib (İbn Ebu'l-Atahiye, Said
  b. Ebu'l-Aruba). Hasan-ı Basri, İmruülkays, Ka'bü'l-Ahbar, Ziyad b. Ebih, Şarki b. el-Kutami.
- The Seven Long Poems “Yedi Uzun Kaside”; the Jāhiliyya “Cahiliye”; the red-faced people (al-ḥamrāʾ) “kızıl
  yüzlüler”; the Testamentary Heir “Vasi”; a tutor (muʾaddib) “mürebbi”; tithe-collectors “öşür memurları”; the chief
  judge “kadılkudat”; brother-in-law (silf) “bacanak”; Palm Sunday “Palmiye Pazarı”; the City of Peace
  “Medinetü's-Selam”.
- The book's places (`places`): İskenderiye, Mısır, Horasan, İsfahan, Cürcan, Harezm, Merv (for Marw and Merv), Nişabur,
  Rey, Semerkant, Dinever, Enbar, Bağdat, Kufe; in the text also Medine, Şam (al-Shām), Dımaşk, Rusafa, Rakka, Ahvaz,
  Save, Şiraz, Fergana, Meysan, Necid, Hicaz, Tihame.
- Quoted Arabic in brackets in translit2's form (qtr_tl.py), in pause and without a word-initial ʿayn (ur'ura,
  azzezna, irkatehüm); where s and ṣ give one Latin form, a bracket tells them apart (sakar ve sakar [sin ile], Ebu
  Salih [sin ile]). Prosody: vafir bahri, asb, me'sub, müfa'aletün, mefa'ilün, fe'ulün; to scan “takti' etmek”.
- Plain-Latin traps rephrased: kâr “kazanç”; âlâ “ne güzel”; hâlâ “yine de”; “o halde” “öyleyse”; to send word
  “birini gönderip çağırtmak”, “bildirmek”.
- Notes on the print: “as printed” “baskıdaki gibidir”, the index “fihrist”, handwritten marginal glosses “el yazısı
  kenar notları”, “p.” “s.”, the people file “alimin sayfası”.

## Choices added when the three Nuzha parts were merged (6 December 2026)

- One hand for the whole Nuzha (where the three rounds above differ, this decides): an entry opens “X'e gelince, …” (a
  comma, never a colon); “took from” “X'ten ilim aldı”, “related from” “rivayet etti”, “reported” “nakletti”; a
  scholar's death “vefat etti” (“… vefat ettiği de söylenir”; “öldü” only in stories and verse); the formulas in
  brackets after the name and its suffix: “Resulullah'ın (sallallahu aleyhi ve sellem)”, “Ömer (radıyallahu anh)”,
  “Ali'nin (aleyhisselam)”; a prayer in Turkish words between attached dashes, “–Allah ona rahmet etsin–”; “God,
  exalted is He” “Allah Teala”, “God, mighty and majestic” “aziz ve celil olan Allah”; the Commander of the Faithful
  “Emirü'l-mü'minin” (-'in, -'e, -'den), never “Müminlerin Emiri”; Banū X in one word, “Haşimoğulları”,
  “Kelboğulları”, a long name “Mazin b. Sinan oğulları”, never “Beni X”; ʿarabiyya, the discipline, “Arabiyye”
  (Arabiyye'yi, Arabiyye'de; “Arabiyye ilmi”), the language “Arapça” (“Arapçamda hata”); Sibawayh's book “Sibeveyh'in
  Kitab'ı”, alone “el-Kitab”; titles “Kitabü …”, “Meani'l-Kur'an”, “Mekatilü'l-fürsan”; names as the people pages and
  TDV: Yahya b. Ma'in, Meymun el-Akren, Atıyye, ed-Dımaşki, İbn Ebu Duad, Gulamü Sa'leb, Hayzüran, er-Rebei, Fazl b.
  er-Rebi' (er-Rebi'in), el-Begavi; a Qurʾān reference “Meryem 19/28” in round brackets, in square brackets inside
  reported speech, as the English has it. In the notes: quotation marks “…” (inside ‘…’), around the Arabic too, a
  suffix straight after the closing mark (“أيقتلني”dir); the margin heading “Kenar başlığı:” with the Arabic in
  quotation marks; “Vefat: maddede yok”, “Vefat: maddenin verdiği gibi Zilhicce 328/940”, “madde önce 250/864'ü
  verir”, “maddenin tercih ettiği gibi …”; “Yer: …”; a page “s. 333–334”, a year “325/937”, “(ö. 325)”; an entry
  “madde 96” (not “96. madde”), the index's number “no. 100”; our own readings in the simple past (“… diye okundu”,
  “yazıldı”, “aktarıldı”, “çevrildi”, “korundu”, “bırakıldı”), what the print does in -mıştır (“basılmıştır”,
  “harekelenmiştir”); “baskıdaki gibidir”, “fihrist”, “el yazısı kenar notları”; “the English” “çevirimiz”, “the
  English name” “maddenin adı”, “his page in the encyclopedia” “ansiklopedideki sayfası”; no working remarks (files,
  fields, plans, renumbering) in a note.

## Choices added for the 91 Nuzha scholars' pages (people, 13 December 2026)

- The two ṭabaqāt books in short on the people pages: “Nüzhe” and “Buğye” (as the interface's “Nüzhe {n}”): Nüzhe'de,
  Nüzhe'nin baskısı, Nüzhe'nin kenar başlığı / kenar notu, Buğye'nin başlığı; the full titles stay Nüzhetü'l-elibba
  and Buğyetü'l-vuat. “this site's reading” “bu sitenin” (“harekeleri bu sitenindir”, “bu sitenin çevirisi … diye
  okur”).
- Ibn Barhān “İbn Berhan” on the people pages (the English follows the Bughya's Barhān); the Nuzha's translation
  keeps its Bürhan. Others as TDV: Süyuti, Safedi, Tenuhi, Hatib el-Bağdadi, Hatib et-Tebrizi, Cevaliki, Sem'ani /
  İbnü's-Sem'ani, Silefi, İbnü'n-Neccar, Merzübani, Darekutni, Ebiverdi, Sealibi, Tevhidi, İbn Hallikan,
  İbnü'l-Cevzi, Cahiz, İbn Makula, Sıbtu'l-Hayyat, Gulamü Sa'leb, Cahcah, Niftaveyh; caliphs Mansur, Mehdi, Reşid.
- ʿAlid “Alevi” (“Zeyd b. Ali'nin soyundan gelen Alevi”), the Ṭālibids “Talibiler”, ʿAbbāsid “Abbasi”; the House of
  Books “Darü'l-kütüb (Kitaplar Evi)”; a boon companion “nedim”; a chamberlain “hacib”; a secretary “katip”; the
  chief of police “emniyet amiri (sahibü'ş-şurta)”; a freedwoman “azatlı”; free will (qadar) “hür irade (kader)
  görüşü”; the anthropomorphists “müşebbihe”; the Muʿtazila's justice “adl”; mājin khalīʿ “macin hali'”; ṣāḥib samar
  “sahibü's-semer”; a hidden pronoun “müstetir zamir”; the dual “tesniye”; “in alphabetical order” “alfabe sırasına
  göre”; a leaf “varak”; a parasang “fersah”; the booksellers' market “sahaflar çarşısı”.
- Dates in `died`/`born`: “yaklaşık 170/786”, “428/1036–37'den sonra”, “226/841 veya 276/889”; a weekday after the
  date (“7 Muharrem 405/1014 salı günü”), “the eve of Sunday” “pazar gecesi”, “with one night of the month left”
  “… bitmesine bir gece kala”.
- Places (`places`): Sicilya, Gazne, Hindistan, Herat, Belh, Gazze, Esterabad, Havaf, Burucird, Gundecan, Ukbera,
  Nehrevan, Taberiye, “Semanin (Musul yakınında)”, “İsferayin (Horasan)”; in the text also Garcistan, Mervürrud,
  Rusafa, Babü't-Tak, Muharrim, Şunizi mezarlığı, Saray Camii.
- Letters spelled out: “ze ile”, “re ile”, “noktasız re”, “(noktasız ha ile)”, “cim, hı, cim, hı”.

## Choices added in the ṭabaqāt round (Buğye, entries 131–238)

- The Bughya's formulas: an entry opens with the name as the print gives it (“Muhammed b. el-Hasen b. Dinar, Ebu'l-Abbas
  el-Ahvel.”), “the grammarian” after it “en-Nahvi”; “X said:” “X şöyle dedi:”, a book “… şöyle der:” (“Gırnata Tarihi
  şöyle der:”); Suyuti's “I say:” “Derim ki:”; “End of quotation.” “Nakil burada biter.”; “Among his verse:”
  “Şiirlerinden:”, “He has:” “Şu onundur:”; “Among his works / His books include” “Eserleri / Kitapları arasında şunlar
  vardır: …”; “learned in Arabic” “Arabiyye alimiydi”; “read with X” “X'e okudu”; “by recitation” “arz yoluyla”;
  “licensed him” “ona icazet verdi”; “held a chair” “kürsü sahibiydi”; “told us / informed us / recited to us” “bize
  anlattı / bize bildirdi / bize okudu”; “the very learned” “allame”; “the chief judge” “kadılkudat”.
- Dates: “3 Şaban 725'te vefat etti”, “Zilhicce 771'de”, “332 yılında vefat etti”, “2 Zilhicce 669 pazar gecesi”,
  “Ramazan'ın bitmesine dört gece kala”; “some say 353” “(353 de denir)”.
- Places in the text: Kurtuba, İşbiliye, Gırnata, Malaga, Meriye, Ceyyan, Mürsiye, Şatıbe, Daniye, Belensiye, Vadiaş,
  Tuleytula, Beyyase, Leble, Mevrur, İsticce, Sebte, Fas, Tilimsan, Tunus, Trablus, Kayrevan, Mehdiye, Tanca, Sicilya,
  Asvan, Kus, Mahalle, Zebid, Kazerun, Meyyafarikin, Hama, Bursa, Hindistan Kapısı (Belh), Bileş (Velez), Kal'atü
  Rebah (Calatrava), Purchena (Burşane), Yabure (Evora), Matahşariş.

## Choices added in the ṭabaqāt round (Buğye, entries 1–130)

- With the formulas above: “studied law with X” “X'ten fıkıh okudu” (tafaqquh; “read with X” stays “X'e okudu”);
  “heard (hadith) from X” “X'ten (hadis) dinledi”; “took the chair to teach X” “X okutmak için kürsüye oturdu”;
  “profited from him” “ondan faydalandı”; “kept close to him” “ona mülazım oldu”; “was trained by him” “onun elinde
  yetişti”; “the last to transmit from him” “ondan rivayet edenlerin sonuncusu”; a repetitor “muid”; “resident of
  Mecca” “Mekke'de mukim”; “known as X” “X diye bilinir”, a nisba without its article (“Tarsuni diye bilinir”), a
  laqab with it (“el-Masnu' diye bilinir”); “called / nicknamed” “diye anılır / diye lakaplanır”; “the news of his death
  reached us” “vefatı bize bildirildi”; “his market rose” “itibarı yükseldi”.
- Offices: deputy judge “naib kadı”; judge of the army “kadıaskerlik”; the court of complaints “mezalim”; the chancery
  “inşa divanı”; the confidential secretary “sır katibi”; the Commander of the Armies “Emirü'l-cüyuş”; the Great Mosque
  of Damascus “Ulu Cami”; a booklet “cüz”.
- Notes on the print: “(sic)” “(aynen)”; “the scan” “tarama” (“taramada belirsizdir / bulanıktır / kesiktir”); “vowels
  of X are ours” “X'in harekeleri bizimdir”; “read X” “X okundu”; “a misprint for X” “X yerine bir baskı hatası”.
- khāl (خال) in a pun “hal [hı ile]” at its first mention, then “hal”; ḥāl, the grammar term, stays “hal”.
- Places in the text: Şilb (Silves), Bace (Beja), Sur (Tyre), Runde (Ronda), Besta (Baza), İlbire (Elvira), Kaycata
  (Quesada), Sarakusta (Zaragoza), Şeriş (Jerez), Tüdmir, Bune (Bône), Merakeş, Zu Ya'mur, Kelberca (Gulbarga), Yenbu',
  İsna, Malatya, Bisat.

## Choices added in the ṭabaqāt round (Buğyetü'l-vuat, entries 941–1080)

- Recurring Bughya formulas: “Zübeydi onu Endülüs nahivcilerinin altıncı tabakasında zikreder/zikretti” (tense as the
  English); a year with a month “348 yılı Safer ayında”, a full date “13 Cemaziyelevvel 847 çarşamba gecesi”; “End of
  quotation” “Alıntı burada sona erer.”; “I say:” “Ben derim ki:”; “the Greater Ṭabaqāt” “Büyük Tabakat”; Jamʿ
  al-jawāmiʿ “Cem'u'l-cevami'”; the Feast of Fast-Breaking “Ramazan Bayramı”; a Qurʾān teacher (muqriʾ) “Kur'an
  muallimi”, a Qurʾān reader “kurra”; the blind (al-makfūf, al-ḍarīr) “a'ma”; maʿānī and bayān “mean ve beyan”;
  the Great Mosque of a city “Ulu Cami”; a hospice (ribāṭ) “ribat”; a licence “icazet”.
- In notes: “The print has X, kept (in the Arabic); read Y.” “Baskıda “X” vardır, (Arapçada) korundu; “Y” diye
  okundu.”; “unvocalised; Z is our reading” “Baskı “X”i harekelemez; Z bizim okuyuşumuzdur.”

## Choices added in the ṭabaqāt round (Buğye, entries 239–351)

- “We have given his hadith with its chain in the Greater Ṭabaqāt.” “Onun hadisini senediyle Büyük Tabakat'ta
  verdik.”; “by hearing / by licence” “sema yoluyla / icazet yoluyla”; “the hadith master” “hafız”; a sojourner at
  the Sanctuaries “mücavir”; a laqab the English shortens is written whole: al-Taqī al-Subkī “Takıyyüddin es-Sübki”,
  al-Tāj al-Kindī “Tacüddin el-Kindi”, al-Ṣalāḥ al-Ṣafadī “Salahaddin es-Safedi”, al-ʿIzz ibn Jamāʿa “İzzeddin İbn
  Cemaa”, al-Quṭb al-Yūnīnī “Kutbüddin el-Yunini”.
- Sources: Gırnata Tarihi ([İbnü'l-Hatib]), ed-Dürer (İbn Hacer), el-Bedrü's-safir (Üdfüvi), en-Nudar (Ebu Hayyan),
  el-Mukaffa (Makrizi); İbnü'z-Zübeyr, İbnü'l-Faradi, İbn Mektum.
- Notes on the print: “printed in figures, ٧٩٩, and kept so” “rakamla, ٧٩٩, basılmıştır ve öyle korundu”; “the
  sense is يُقرئ, taught (grammar)” “anlam يُقرئ, (nahiv) okuttu, şeklindedir”; “the break is moved to the word
  boundary” “bölme kelime sınırına taşındı”.
- Places in the text: Miknas (Meknes), Ceziretülhadra (Algeciras; el-Cezire), Kutunde (Cutanda), Erkuş (Arcos),
  Sefakus (Sfax), Nefta, Tüzer (Tozeur), Taiz, Cebelitarık, Ariş, Merv-i Şahican, Pencdih, Diyarbekir,
  el-Hilletü'l-Mezyediyye.

## Choices added in the ṭabaqāt round (Buğye, entries 352–500)

- Terms: the dictation-taker / repeater (mustamlī) “müstemli”; a repetitor (muʿīd) “muid”; the proportioned script
  “mensub hat”; a collection of a scholar's masters (mashyakha) “meşyaha”; a Sufi convent (khānqāh) “hankah”; the
  hospital “bimaristan”; the police magistracy “şurta hakimliği”; a notice (tarjama) “biyografi”; the Greater Ṭabaqāt
  “Büyük Tabakat”; our conjectural vowels in the notes “… tahminle harekelendi”; an Arabic word discussed in the text
  (not a name or title) between single marks, ‘mert’, where its Latin form is also a Turkish word.
- Places in the text: Feyyum, Şeriş, Şezune, Guadalajara (Vadilhicare), İstabbune (Estepona), Lleida (Larida),
  Algeciras (el-Ceziretü'l-Hadra), Bicaye, Cezayir, Sarakusta, Bace, Batalyevs, Lizbon, Tarif, Ubene, Fergalit,
  Merakeş, Trablusşam, Remle, Menbic, Kerek, Kayseriyye, Halhal, Baalbek.

## Choices added in the Bughya round (Buğyetü'l-vuat, entries 501–624, part 5)

- The Bughya's English opens with the name, not “As for”: the Turkish follows it as a heading in apposition
  (“Muhammed b. Yahya, Ebu'l-Hasen ez-Za'ferani, nahivci, Basralı; …”), no “X'e gelince”. Formulas: “X said:” “X
  şöyle dedi:”; “I say:” (Suyuti) “Derim ki:”; “He died in 343.” “343'te vefat etti.”, with a date “12 Zilhicce
  778'de”, a weekday after it (“… salı günü”, “… cuma gecesi”); “studied with” “X'ten ders aldı”, “learned from”
  “ilim aldı”, “read with / recited to” “X'e okudu”, “kept close to” “X'in yanından ayrılmadı”, “heard (hadith)
  from” “X'ten (hadis) dinledi”, “gave him licence” “icazet verdi”; “the very learned” “allame”, “had a long reach in”
  “… geniş bir maharete sahipti”, “a Qurʾān reader of exact recitation” “kıraati zabtlı bir kurra”, “repetitor”
  “muid”, “drafting legal documents” “resmi belge düzenleme”; “Of his verse:” “Şiirinden:”, “He has these lines:”
  “Şu beyitler onundur:”, “And by him:” “Şunlar da onundur:”; “He is mentioned (repeatedly) in Jamʿ al-jawāmiʿ”
  “Cem'u'l-cevami'de (defalarca) zikredilir”; “the Greater Ṭabaqāt” “Büyük Tabakat”; “the author of the history of
  Granada” “Gırnata tarihinin müellifi”. A short laqab before a name drops the article (Taki es-Sübki, Celal
  el-Kazvini, Necm el-Barizi, Baha İbnü'n-Nahhas).
- Notes: “The print has X; written as printed / written so; read Y” “Baskıda X vardır; baskıdaki gibi yazıldı /
  böyle yazıldı; Y diye okundu”; “vocalisation uncertain” “harekesi belirsizdir”; the print's «…» become “…”.
- Andalusian and other places: Gırnata, Malaka, Kurtuba, İşbiliye, Belensiye, Ceyyan, Kaycata (Quesada), Serakusta,
  Mayorka, İlbire (Elvira), Luşe (Loja), Belliş (Velez), Yabura (Evora), Karmune, Mevrur, Vadiaş (Guadix), Şukr,
  Merakeş, Fas, Zebid, Taiz, Kazerun, Rum (Anatolia), Tüster, Ebreşehr.

## Choices added in the ṭabaqāt round (Buğye, entries 1081–1243, part 9)

- Vowel spellings in medrese terms: “(ayn ötreli)”, “(tı üstün, nun sakin)”, “(noktalı hı üstün, noktasız ayn üstün,
  ze sakin)”, “şeddeli nun / kef / re”, “üstü iki noktalı te”, “üç noktalı se”. “He was alive in 720.” “720 yılında
  hayattaydı.”; “I have found no biography of him.” “Biyografisine rastlamadım.”; “So says Yāqūt.” “Bunu Yakut
  söyler.”; in notes “the English reads X” “çevirimiz X diye okur”, “The vowels of X are ours.” ““X” kelimesinin
  harekeleri bizimdir.”, the corrector's footnote “musahhihin dipnotu”, “thus in the original” “aslında böyledir”,
  “doubtful” “(şüpheli)”; a cross-reference entry “(gönderme)”; the blind (al-ḍarīr), where a Turkish word is needed,
  “gözleri görmeyen” (plain-Latin “ama” reads as “but”).
- Words: accusative / nominative in a reading “mansub / merfu”; the causes of grammar “illetler”; a quire “kurrase”;
  the headship of a college (mashyakha) “şeyhlik”; the Prophet Abraham as al-Khalīl “Halil [İbrahim]”; al-Ḥusayn the
  Prophet's grandson “Hüseyin” (the scholars named Ḥusayn “el-Hüseyn”); Ṣāʿid and Saʿīd both “Said”.
- Places in the text: Tahert, Kal'atü Yahsub, Ukliş (Uclés), Turtuşa (Tortosa), Veşka (Huesca), Şenterin (Santarém),
  Reyye (Rayya), Bağe (Priego), Tabire (Tavira), Minorka (Menurka), Ubbeze (Úbeda), İsticce (Écija), Besta (Baza),
  Tur (by Harran), Düneysir, Tumasa, Beyt Lahya, el-Hilletü's-Seyfiyye, Şibliyye, Şeyhuniyye, Menşiyye.

## Choices added in the Bughya round (Buğyetü'l-vuat, entries 625–782, part 6)

- Names as the people pages write them, where the other parts differ: “Takiyyüddin” (Şümünni's page), “en-Nehhas” /
  “İbnü'n-Nehhas” (Nehhas's page), “İbn Vellad”, “İbn Faris, Ebu'l-Hüseyn”; “Ahfeş el-Asgar” for al-Akhfash the
  Younger, “Ahfeş” alone for the others called so; “Ebu Ca'fer” with the apostrophe.
- Terms: the inspectorate of markets (ḥisba) “çarşıların denetimi”; the supervision of the poll tax “cizye nezareti”;
  the headship of a college or tomb “meşihat”; the Hall of Justice “Darü'l-adl”; the Nilometer “Mikyas”; “the
  Shāfiʿī tomb” “Şafii türbesi”; to scan verse “takti' etmek”; a quire “cüz”; in the letters of a spelled name “noktalı
  hı / noktalı şın”, “harekesiz re”, “a ile fe”.
- Places in the text: Atfih, Kus, Asvan, Kamula, İhmim, Asyut, Dimyat, Hama (Dehşe Camii), Kırım, Gucdüvan (near
  Buhara), Tilimsan, Uşune, Urcube (Orgiva), Enducer (Andujar), Minorka, Erkuş (Arcos), Runde (Ronda), Şatıbe (Játiva).

## Choices added in the ṭabaqāt round (Buğye, entries 783–940, part 7)

- Tūzūn (no. 809) “Tuzun” as the Bughya's English reads it; the people page keeps the Nuzha's “Tizun” (as with İbn
  Berhan / Bürhan). A quire (kurrāsa) “kurrase”; a notary witness “resmi şahit”; a collection of masters “meşyaha”;
  the six repeaters (mustamlī) “müstemli”; litharge “mürdesenk”; brocade “diba”; the general plague “genel veba
  salgını”; “the life (of X) has been given above” “biyografisi yukarıda verildi”.
- An isnād of transmission “Seleme b. Asım'dan, o Ebu'l-Haris'ten, o Kisai'den, o da Ferra'dan rivayet etti”; “by
  recitation” “arz yoluyla”; “recited the Qurʾān / the seven readings with X” “X'e okudu”.
- “The print has X (for Y), kept in the Arabic” “Baskıda (“Y” yerine) “X” vardır, Arapça metinde korundu”; “its
  vocalisation is a guess” “harekelemesi bir tahmindir”; “as in no. 920” “no. 920'deki gibi”.
- Places in the text: Veşka (Huesca), Leble (Niebla), Cezire-i Şukr, Cezire-i Tarif, Reyye (Rayya), Ubeda, Fidak,
  İlbire Kapısı (Gırnata), el-Halil (Hebron), Kalikala, Damgan, Farab, Nesef, Esyut, İhmim, Kus, Feyyum, Bicaye.

## Choices added in the ṭabaqāt round (Buğye, entries 1244–1421, part 10)

- “Al-Bulgha says:” “el-Bulga şöyle der:”; “So X mentions him” “X onu böyle zikreder”; “a leading authority (imām) in
  X” “X'te imamdı”; “God, blessed and exalted is He” “Allah (tebareke ve teala)”; “God Most High” “Allah Teala”; the
  Maker (al-ṣāniʿ) “Sani' (Yapan)”; works of piety (raqāʾiq) “rekaik”; the confidential secretaryship “sır
  katipliği”; Tīmūr Lang “Timurlenk”; ʿĀlī and ʿAlī both “Ali” (as Ṣāʿid and Saʿīd).
- Places in the text: Unde (Onda), Kına, Kıft, Demenhur, Siryakus, Semhud, Sinc (near Merv), Alus, Bire, Kasr-ı
  Haccac, Balis, Laride (Lleida; “Laridalı”), Uşune (“Uşuneli”), İsticce (“İsticceli”), Besta (“Besta ehlinden”).

## Choices added in the ṭabaqāt round (Buğye, entries 1422–1593, part 11)

- “So X names him, and he said:” “X onu böyle adlandırır ve şöyle dedi:”; “So I found it in the hand of Ibn Maktūm.”
  “Bunu İbn Mektum'un hattında böyle buldum.”; “or it is said X” after a death year “… vefat etti; X yılında vefat
  ettiği de söylenir”; a long prayer for a living scholar between attached dashes (“–Allah Teala onu korusun …–”);
  the chief transmitter of the world (musnid al-dunyā) “dünyanın müsnidi”; cataract couching “gözlerinin perdesi
  indirildi”; antithesis and paronomasia “tıbak, cinas”; the Domesticus (Byzantine general) “Domestikos”.
- Places in the text: Lurka (Lorca; “el-Luraki”), Şekure (Segura), Dükkale, Bemban, Büzaa, Askerimükrem, Tine
  (Ifrīqiya), Bilbis, Mardin, Zafar, Alcira (Cezire-i Şukr).

## Choices added in the ṭabaqāt round (Buğye, entries 1912–2073, part 14)

- “al-Ṭabaqāt al-kubrā” (Suyuti's own book, as the English sometimes writes the Greater Ṭabaqāt) also “Büyük Tabakat”;
  “a sojourn/office” words: judge of the army “kadıasker”, deputy judge “naib kadı”, notary witness “şahitlik”;
  “in n volumes” “n ciltlik” (not “cilt halinde”, which carries the reserved “hal”); a messenger's word in verse
  “mesaj” (not “haber”); “the sage” (al-ḥakīm, a laqab) “bilge”; colocynth “ebucehilkarpuzu”.
- Places in the text: Ayıntab (nisba el-Ayıntabi), Hoy (el-Hoyi), Tutile (Tudela; et-Tuteyli), Amid, Erbil, Kerh,
  Karafe, Mukattam, Cezire-i İbn Ömer, Sabir dağı, Kasr Abdülkerim, Reyye (er-Reyyi).

## Choices added in the ṭabaqāt round (Buğye, preface, closing, appendix, places, part 16)

- Isnāds (the hadith chapter): “told us” “bize anlattı”, “informed us” “bize bildirdi” (never “haber verdi”); the
  modes: “from his own mouth” “kendi ağzından”, “by word of mouth” “müşafehe yoluyla”, “as I read to him” “ben ona
  okurken”, “as it was read to him (while I listened)” “ona okunurken (ben dinlerken)”, “by reading” “kıraat yoluyla”,
  “in writing” “yazı yoluyla”, “by permission” “izin yoluyla”, “dictating” “imla ederek”, “by handing over the book
  and by licence” “münavele ve icazet yoluyla”, “under his general licence” “genel icazetiyle”, “being present as a
  child” “çocukken hazır bulunarak”; “(another chain:)” “(Başka bir senet:)”, “(change of chain)” “(tahvil)”; “two
  degrees higher” “iki derece daha yüksek bir senetle”; “handed down by X at every link of its chain” “senedinin her
  halkasında X tarafından aktarılmıştır”; the Musalsalāt “Müselselat”; “counted them off in my hand” “onları elimde
  saydı”; a chain “X'ten, o Y'den, o da Z'den”.
- Formulas: “(radıyallahu anhüma)”, “(radıyallahu teala anh / anha / anhüm)”, “(aleyhissalatu vesselam)”,
  “(kerremallahu vecheh)”, “(sallallahu teala aleyhi ve sellem)” where the English adds “exalted is He”; the Fire
  “ateş”; a hadith's words in “…”, speech inside them in ‘…’, a Qurʾān quotation inside that in ﴿…﴾, as the English.
- The lists after the entries: letter headings Elif, Be, Te, Se, Cim, Ha, Hı, Dal, Zel, Re, Ze, Sin, Şın, Sad, Dad,
  Tı, Zı, Ayn, Gayn, Fe, Kaf, Kef, Lam, Mim, Nun, He, Vav, Ye; the head of an item without its article (Übbezi, Ahmer,
  İbnü'l-Enbari); “several men; the best known is” “birkaç kişi; en meşhuru”; “they come below” “aşağıda
  gelecekler”; “the author of X” “X'in yazarı”; “in the diminutive” “tasgir ile”; an item of a list, in the notes,
  “kayıt” (“iki kaydı birleştirir”); Mawlānā Zādah “Mevlana Zade”; al-Akhfash the Middle / the Younger “el-Evsat /
  el-Asgar”.
- Places (`places`): Bace (Endülüs) for Beja, Bace (İfrikıye) for Béja; Yukarı Mısır (Said) for Upper Egypt;
  Kasrülkebir (Ksar el-Kebir); Bendenicin; Larende (Laranda); Sela (Salé); Sa'de (Saada); Antakya, Askalan, Nusaybin,
  Samerra, Tikrit, Sincar, Kazvin, Kum, Hoy, Serahs, Büst, Beyhak, Nesa, Dareyya, Maarretünnüman.

## Choices added when the sixteen Buğye parts were merged (13 December 2026)

- One hand for the whole Buğyetü'l-vuat (where the Bughya rounds above differ, this decides; it follows the English
  wording, so one English formula has one Turkish one). Formulas: “X said:” “X şöyle dedi:” (“says:” “şöyle der:”), with
  a capital after the colon; Suyuti's “I say:” “Derim ki:”; “End of quotation.” “Nakil burada biter.”; “Among his verse
  / Of his verse / Of his poetry:” “Şiirinden:” (“One of his poems, …” stays “Şiirlerinden biri”); “He has these lines:”
  “Şu beyitler onundur:”; “And of his / And by him:” “Şunlar da onundur:”; “And he has:” “Şu da onundur:”; “took from”
  “X'ten ilim aldı”; “related from” “rivayet etti”; “read with / recited with X” always the dative “X'e okudu” (also
  “nahvi X'e, lügati Y'ye okudu”, “ona okudu”; “studied law with X” stays “X'ten fıkıh okudu”); “kept close to X” “X'in
  yanından ayrılmadı”; “with his chain” “senediyle”; “on the eve of” “… gecesi”; “or, it is said, X” “ya da söylendiğine
  göre X”, “or, some say, X” “ya da bazılarına göre X”, “some say X” “(X de denir)”; blessings in brackets after the
  name and its suffix, “(radıyallahu teala anh)” where the English adds “exalted is He”, “(aleyhissalatu vesselam)” for
  “blessing and peace”, a prayer in Turkish between attached dashes; a Qurʾān reference “(Bakara 2/23)”; the Arabic
  article stays lowercase at the start of a sentence (“el-Hasen b. …”). Dates in the short form only: “Recep 799'da”, “3
  Zilkade 453 pazartesi günü”, “Cemaziyelahir 556'nın sonunda” (not “556 yılı Cemaziyelahir ayında”). Book titles keep
  their Arabic article, also after a possessor and before a noun (el-Mufassal, el-Cümel, et-Teshil, el-Keşşaf,
  Cevheri'nin es-Sıhah'ı, el-Hamase, İbnü's-Serrac'ın el-Usul'ü, Sa'leb'in el-Fasih'i, el-Minhac, et-Telhis, el-Hidaye
  şerhi); without it only the medrese names Elfiyye, Kafiye, Şafiye, Cüzuliyye, Makamat, Sahih and titles in construct
  (Mugni'l-lebib, Islahu'l-mantık); Sibawayh's book “Sibeveyh'in Kitab'ı”, alone “el-Kitab”; the Greater Ṭabaqāt “Büyük
  Tabakat” (Sübki's own book “et-Tabakatü'l-kübra”). Terms: legal theory “fıkıh usulü” (also where the English says it
  and the part had “usul” or “usul-i fıkıh”), the principles of religion “din usulü”, the two sciences of principles
  “iki usul”; disputed questions “hilafiyat”; hadith master and ḥāfiẓ “hafız” (“hafız İbn Hacer”); renunciation “zühd”
  (zühdde, zühd ile), an ascetic “zahid” (zahitti, zahitler), as in the Nuzha; the rational sciences “akli ilimler”; the
  Feasts “Ramazan Bayramı”, “Kurban Bayramı”; the grammarian after a name “nahivci” (“…, Ebu Abdullah, nahivci.”),
  “en-Nahvi” only where the English keeps al-Naḥwī (the entry names); the blind “gözleri görmeyen” (“gözleri görmeyen
  nahivci”, “ed-Darir (gözleri görmeyen)”; the pair “Kör ile Gören” and names such as el-A'ma stay); notary witness
  “resmi şahit”; market inspector (ḥisba) “muhtesiplik (hisbe)”, the inspectorate of the markets “çarşıların denetimi”.
  Laqabs: where the English shortens a laqab, the short form without the article (Taki es-Sübki, Tac el-Kindi, Kemal
  ed-Darir, Şihab el-Mansuri); in full, each laqab in its one form of the people pages and TDV, not by a vowel rule:
  Takiyyüddin, Radiyyüddin, Şihabüddin, Tacüddin, Mecdüddin, Zeynüddin, Kutbüddin, Nasırüddin, Muhyiddin, but Şemseddin,
  Cemaleddin, Bedreddin, Şerefeddin, İzzeddin, Rükneddin, Sa'deddin, Salahaddin (es-Safedi; the Ayyubid sultan stays
  Selahaddin). Names as the people pages: Nehhas and İbnü'n-Nehhas, Şelevbin, Cüzuli, Mevsıli, Endelüsi, Abdülmecid,
  Abdüsseyyid, Mugire, Behlul, Veşşa; where the English of an entry differs from a people page, the English form (Tuzun
  809, Berzeveyh 793, Hibban b. Hilal 1020, Selman 1258, Kırmisi 1812, İbn Berhan; İbn Busays or İbn Busaybis as each
  entry's English has it); Ibn Abī Rukab “İbn Ebu Rükeb”. Places in one form, as the book's `places`: Malaga (Malagalı),
  Yabure (Yabureli), Bağe (Priego), Laride (Larideli), Bileş (el-Bileşi), Sarakusta (es-Sarakusti), Meriye, İfrikıye,
  Mağrib (el-Mağribi), Baalbek, Dareyya, Kal'atü Rebah, Sicilya, Şatıbe (Játiva); a Western name in brackets without
  marks (Evora, Velez, Lleida). Spelling glosses in the medrese style: “(ayn ötreli)”, “(tı üstün, nun sakin)”, “(cim ve
  be esreli)”, “şeddeli nun”, never “(noktalı hı'nın zammesiyle)”. The khāl pun “hal [hı ile]” and ḥāl “hal” are
  intended. Notes: “Baskıda “X” vardır; “Y” diye okundu.” (always “diye okundu”; a suggestion “belki … okunmalıdır”),
  “baskıdaki gibidir” (as printed), “baskıdaki gibi yazıldı” (written as printed), “Arapça metinde korundu” (kept in the
  Arabic), “X'in harekeleri bizimdir” (vowels ours), “şüphelidir” (doubtful), “belirsizdir” (uncertain), “baskının
  dipnotu” (the print's footnote), “musahhihin dipnotu” (the corrector's), a book number “no. 678”.
