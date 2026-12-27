# al-Alfiyya (Ibn Mālik): transcription notes

## Source

- **Print**: *Majmūʿ min muhimmāt al-mutūn al-mustaʿmala min ghālib khawāṣṣ al-funūn*, Cairo (Miṣr): al-Maṭbaʿa
  al-ʿIlmiyya, 1896 (University of Toronto copy), the same volume as `lamiyya`. «متن ألفية ابن مالك رحمه الله» begins
  at the foot of p. 130 (after the end of the Ājurrūmiyya) and runs to p. 175 (the table of contents: «١٣٠ متن
  الألفية»). Typeset, almost without vowels (a stray mark here and there), verse in one column, the two hemistichs
  divided by «*». Public domain.
- **Scan**: https://archive.org/details/hdhkitbmajmminmu00jazauoft. The scan binds the pages in reverse order:
  PDF page = 341 − print page (p. 130 = PDF 211, p. 131 = PDF 210, p. 132 = PDF 209, p. 133 = PDF 208). The table of
  contents is PDF 6.
- **Second witness**: Silvestre de Sacy, *Alfiyya, ou la quintessence de la grammaire arabe, ouvrage de Djémal-Eddin
  Mohammed, connu sous le nom d'Ebn-Malec, publié en original avec un commentaire* (London and Paris: Oriental
  Translation Fund, 1833; public domain), https://archive.org/details/alfiyyaoulaquint00muamuoft. The Arabic text is at
  the back of the volume and runs backwards through the PDF: Arabic p. 2 = PDF 409, p. 3 = 408 … p. 11 = PDF 400
  (vv. 1–71 of ours = de Sacy pp. 2–11). Typeset and **fully vowelled**, a hemistich to a line, verse numbers every five
  verses.

## How it was checked

- Read from the page images: the Cairo print at 300 dpi (doubtful places at 600 dpi), de Sacy at 150 dpi. No digital
  text was used, and the scan's OCR was used only to find the table of contents.
- **Vocalisation is ours**, after the metre (rajaz: mustafʿilun three times in each half, with its lightened feet), and
  compared at every verse with de Sacy's vowels. Every hemistich was scanned by hand. A script checks that every
  consonant has its vowel (`/tmp` builder; the rule is the one of `kafiya`).
- Conventions, as in `lamiyya`: hemistichs split by « * »; the basmala and the print's title are left out; a hamza
  dropped for the metre (naql) is written with a bare alif (v. 49 «وَاوٌ اوْ», v. 54 «غَيْبَةٍ اوْ»); a final vowel
  lengthened in reciting (-hū, the plural mīm) is not written; the long ending of the rhyme keeps the print's alif
  (عِشْرُونَا، تَفْضِيلَا). Words shortened by the metre are kept as the print has them (النِّدَا، جَا، الْيَا، لِلْبِنَا،
  الْأَسْمَا، يُبْتَدَا). A doubled letter at the rhyme keeps its shadda with the sukūn (عَمّْ، يُؤَمّْ، وَضَمّْ، كَيَشَمّْ،
  وَجُرّْ، يَسُرّْ، يُجَرّْ); de Sacy writes them without the shadda. Hamzat al-waṣl is written as a plain alif.
  Punctuation ours (there is none inside the verses).
- **Verse numbers** are counted in our print. They agree with de Sacy's up to v. 67; de Sacy (and many copies) then has
  a verse our print lacks, so from our v. 68 de Sacy's numbers are ours + 1 (our v. 69 is his 70). The print's headings
  are kept as the parts: «الكلام وما يتألف منه» (v. 8), «المعرب والمبني» (v. 15), «النكرة والمعرفة» (v. 52); the
  opening (vv. 1–7) has no heading.

## What is done (20 December 2026)

Pp. 130–133, vv. 1–71: the opening (1–7), speech and what it is made of (8–14), the inflected and the fixed (15–51),
the indefinite and the definite, that is the pronoun (52–71), up to the heading «العلم» on p. 133. 36 passages in 26
lessons. The rest of the poem (pp. 133–175, from the proper name to the taṣrīf and the close) is listed in `soon` of
`primers/alfiyya.json`, in twelve parts grouped by the poem's chapters; the grouping is ours and may be split again as
the stages are made.

## Readings to note

- **v. 25 «وارفع بضم»**: so the print, with a wāw (a stray mark over the alif at 600 dpi); de Sacy and most copies read
  «فَارْفَعْ». Kept as printed; the metre allows both.
- **v. 44 «رفعا وتدعين وتسألونا»**: so the print; de Sacy reads «كَتَدْعِينَ». Kept; the lesson names both.
- **v. 54 «فما لذي غيبة»**: the print reads «فالذي غيبة», dropping «ما» (clear at 600 dpi). The hemistich does not scan
  so, and «الذي» makes no sense here: we read «فَمَا لِذِي» with de Sacy.
- **v. 62 «وذو انتصاب وانفصال جعلا»**: so the print (parallel to v. 61 «وذو ارتفاع وانفصال»); de Sacy reads «في انفصال».
  Kept; both scan.
- **After v. 67** de Sacy has «مَعَ اخْتِلَافٍ مَا وَنَحْوُ ضَمِنَتْ * إِيَّاهُمُ الْأَرْضُ الضَّرُورَةُ اقْتَضَتْ», not in our
  print. It is not in `text`; lesson 24 quotes it (from de Sacy, vowels his) and explains it.
- v. 8 «حَرْفٌ الْكَلِمْ», v. 9 «كَلِمَةٌ … وَكِلْمَةٌ» (kilma in the second half, as de Sacy, for the metre); v. 12
  «كَيَشَمّْ» (yashamm, the muḍāriʿ of shamima, as Ibn ʿAqīl prefers); v. 27 «وَانْصِبَنَّ» (the metre needs the
  doubled nūn; de Sacy's sign is unclear); v. 49 «أَوْ وَاوٌ اوْ يَاءٌ» with naql (de Sacy writes «وَاوُ أَوْ»: the metre
  is the same); v. 53 «وَهِنْدَ» as a diptote (de Sacy; «وَهِنْدٍ» is also possible); v. 61 «أَنَا هُوْ … لَا تَشْتَبِهُ».

## For the teacher

Everything is a draft until reviewed. Points to check first:

1. The readings above, above all v. 54 (فما لذي against the print) and the vowels chosen where de Sacy and the usual
   Egyptian vowelling may differ (vv. 9, 27, 49, 53, 61).
2. Lesson 1: Ibn Muʿṭī's dates (d. 628/1231) and the title al-Durra al-alfiyya; al-Khulāṣa as the summary of
   al-Kāfiya al-shāfiya; the names of the lightened rajaz feet in the scansion table.
3. Lesson 3: the four kinds of tanwīn as the commentators count them, and isnād as the reading of «مسند».
4. Lesson 6: the names and examples of the four resemblances (darāki; ḍarban Zaydan; subḥāna).
5. Lesson 7: the reason given for the iʿrāb of the muḍāriʿ (the Basran likeness to the participle).
6. Lesson 8: amsi, fixed in the Ḥijāz and declined by Tamīm in some states; jayri and mundhu as particles on kasra and
   ḍamma.
7. Lesson 10: the dialects of ab, akh, ḥam and han (naqṣ, qaṣr, itmām) and the half-verse «إن أباها وأبا أباها».
8. Lesson 12: the reasons each mulḥaq word is joined (ahlūna, ʿālamūna, ʿilliyyūna) and the sinīn declined as ḥīn.
9. Lesson 13: the two verse quotations (wa-qad jāwaztu ḥadda l-arbaʿīni; ʿalā aḥwadhiyyayna), named without poets.
10. Lesson 14: the three ways of declining Adhriʿāt as a name.
11. Lesson 20: illāki in verse; the Kufan term kināya.
12. Lesson 23: Sībawayh as the «غيري» of v. 65, and the ḥadīth «إن يكنه فلن تسلط عليه» as Ibn Mālik's proof.
13. Lesson 24: the example saʾaltuhumāhu for two different absent pronouns (the commentators' usual verb is aʿṭā; we use
    saʾala, the verse's own, so the forms come from the conjugation engine).
14. Lesson 26: Nāfiʿ's reading ladunī in al-Kahf 18:76, and the half-verse «قدني من نصر الخبيبين قدي».
15. The grids of nouns and particles (lessons 10–15, 17, 20–26) are typed examples, as in `kafiya`. Verb forms shown
    in Arabic come from the conjugation engine (`packages/engine`: ḍaraba, kataba, darasa, faʿala, saʾala, akrama,
    ʿallama), from the verses themselves, or from the Qurʾān where the engine has no form (the nūn of emphasis:
    la-yusjananna, Yūsuf 12:32; the weak verbs of lesson 18: al-Kahf 18:14, al-Tawba 9:18). The sentences of the
    usual grammar examples (qāma Zaydun) are written as in the other primers.

## Second reading of lessons 1–26 (27 December 2026)

By a reader who did not write them. The Cairo print pp. 130–133 at 400 dpi, letter by letter (doubtful places at 900 dpi),
beside de Sacy pp. 2–11 at 250 dpi. All 71 verses stand once, in order, on the page the lesson names; nothing is missing. Every
hemistich scans as rajaz (script, two by hand: v. 42, where the wāw of أُولَاتُ is only written, and v. 61, أَنَا with a short second
syllable). Every quotation of the Qurʾān compared with the text (letters, vowels, sura and verse). **No change to the Arabic of
the verses.**

### Slips of the print not noted before

The text has the right reading already, de Sacy's in each case; each would break the metre, the grammar or the sense:

- v. 6 «جائز» (a dot under the first letter) for «حَائِزٌ»; v. 9 «والقوم عم» for «وَالْقَوْلُ»; v. 11 «وأنت» for «وَأَتَتْ»; v. 27
  «الاسماء» for «الْأَسْمَا» (the hamza breaks the metre); v. 45 «كلم تكون» for «تَكُونِي» (the yāʾ is dropped); v. 49 «أو واوا» for
  «أَوْ وَاوٌ»; v. 64 «الخف لا انتمى» (the lām set after the word) for «الْخُلْفُ انْتَمَى».
- Spelling only: v. 37 «أولوا» for أُولُو; v. 40 «فانتبة» and v. 45 «مظلمة», with dots, for the hāʾ of the rhyme.
- De Sacy's vowels where ours differ on purpose: v. 2 الشُّرَفَا (ours الشَّرَفَا; both are read, "the noble" or "honour"); v. 11
  فَعَلْتُ; v. 18 سُلِمَا and وَسَمَا; v. 21 يُسْكَنَا and v. 27 وَانْصِبَنْ (neither scans); v. 40 وَالْمُلْحَقُ; v. 50 وَالْأَلِفُ. In v. 7
  he reads بِدَرَجَاتِ, in v. 53 وَابْنِ.

### Corrected in the lessons (English, and in all eight translations unless named)

- 1: task 4, the end of the word is cut off (not "a long final syllable is shortened"; ar kept); quiz 6, the verse has wa-hwa, not
  wa-huwa (Latin and Cyrillic only).
- 2: qawl is any utterance that has a meaning, complete or not (it had "meaningful", the word used for kalām; body, term, task 3;
  English only: the translations kept the two apart).
- 3: task 1, it is anā that takes none of the other signs, not every pronoun (some stand in the place of jarr, as task 2 says).
- 5, 7, 11, 16, 19, 21: references to a lesson by number are now to the verses.
- 7: the past is fixed on sukūn with a *vowelled* pronoun of the doer (ḍarabā and ḍarabū have one too).
- 10: task 1, sallamtu (was salamtu; en, nl, fr, ru).
- 11: task 2 asked how the two are told apart without vowels and answered "by the vowel": question and answer reworded.
- 12: ʿishrūna has no singular because ʿishr is not said; it is ʿashara that would give "thirty at least" (body, task 2). In
  Urdu also "lack one of the conditions" (it read as "no condition is found in them").
- 15: the verse says radif, a verb, of the word after al (it does not call it radīf; ar had it right); quiz 5 asked for the
  meaning of "al-ṣarf" with "conjugation" among the wrong answers: now ṣarf in lā yanṣarif (fa had it right).
- 16: v. 45, the dropping is the mark for jazm and naṣb (was "its mark"; en, fr, id).
- 21: a pronoun is in naṣb after inna and its sisters too, not only after a verb.
- 23: quiz 1 had a second right answer ("after inna", where the detached is not used either): now "after innamā"; quiz 6 called
  khiltanīhi, a whole sentence, an object: it now asks about the hāʾ, with two other options and the explanation to match.

### For the teacher

- The list above ("For the teacher", points 1–15) stands. Kept from common knowledge, not in the print: the ḥadīth «إن يكنه فلن
  تسلط عليه» (23), and the half-lines in 10 (inna abāhā), 13 (two), 20 (illāki), 24 (ḍaminat iyyāhum, in the verse of the other
  copies) and 26 (qadniya), without poets' names.
- v. 2: الشَّرَفَا or الشُّرَفَا; v. 11: the tāʾ of فَعَلْتَ or فَعَلْتُ.
- 23: Sībawayh as the «غيري» of v. 65, for kāna and for ẓanna alike.

## Part `alam`, lessons 27–38 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 27 of the book.

### Pages and verses

Pp. 133–135, vv. 72–112 (41 verses), 14 passages in 12 lessons. First words: «اسم يعين المسمى مطلقا» (heading «العلم», p. 133); last
words: «وفي غيرهما قد تنحذف» (p. 135), before the heading «الابتداء». Headings of the print inside the stretch: «العلم» (v. 72), «اسم الاشارة»
(v. 82), «الموصول» (v. 88), «المعرف باداة التعريف» (v. 106).

| Print page | PDF | Verses |
| --- | --- | --- |
| 133 (foot) | 208 | 72–75 |
| 134 | 207 | 76–97 |
| 135 | 206 | 98–112 (113–120 belong to `ibtida`) |

**Count against de Sacy** (Arabic pp. 11–17, PDF 400–394): his numbers are ours + 1 through the whole stretch. Checked at every number he
prints: his 75 = our 74, 80 = 79, 85 = 84, 90 = 89, 95 = 94, 100 = 99, 105 = 104, 110 = 109. No verse is missing or added on
either side.

### How it was checked

- Read from the page images: the Cairo print at 300 dpi, doubtful lines at 430 dpi; de Sacy at 165 dpi, doubtful lines at 330 dpi.
  No digital text of the poem was used.
- The vowels are ours, compared at every verse with de Sacy. A script scanned every hemistich as rajaz (feet --u-, u-u-, -uu-, uuu-,
  and at the end also --- and u--); the few it did not take were scanned by hand and turn only on the lengthened -hū/-hī, which is
  not written. A second script checked that every Arabic letter in the file has its vowel.
- The Qurʾān quotations were compared, letters and vowels, with a digital Qurʾān text (alquran.cloud, quran-simple). Sound verb
  forms outside the poem were found in the conjugation engine.

### Readings to note

- **v. 76 «وأدد»**: the print has «كسعاد أدد», with a gap where the wāw fell out. The metre needs it: «وَأُدَدْ», as de Sacy.
- **v. 79, 88, 109 naql**: «لِبَعْضِ الَاجْنَاسِ», «مَوْصُولُ الَاسْمَاءِ», «وَبَعْضُ الَاعْلَامِ» do not scan with the hamza; its vowel
  moves to the lām. De Sacy prints the hamza. So too «بِفِعْلٍ اوْ» (v. 103) and «مُضَافٌ اوْ» (v. 111).
- **v. 84 «وَلَدَى الْبُعْدِ»**: so the print; de Sacy «وَلِذِي الْبُعْدِ». Kept; both scan. The wāw of «أُولَى» is only written.
- **v. 88 «لَا تُثْبِتِ»**: form IV, a command to the reader, with «الْيَا» as object (de Sacy).
- **v. 91 «جمع الذي الألى الذين»**: the print has only «جمع الاولى الذين مطلقا», dropping «الذي» (clear at 430 dpi). The half-verse
  does not scan so; we read «جَمْعُ الَّذِي الْأُلَى الَّذِينَ» with de Sacy.
- **v. 95**: the print writes «ماذا» as one; we write «مَا ذَا», since the sense is “like mā is dhā”.
- **v. 102 «كثير»**: so the print; de Sacy «فَشِيٌّ». Kept; both scan.
- **v. 103 «أو وصف»**: the print has «أو وضع», a misprint (v. 104 goes on with «ما بوصف خفضا»); «وَصْفٍ» with de Sacy.
- **v. 104 «أَمْرٍ مِنْ قَضَى»**: “after a command from qaḍā”, that is «فاقض ما أنت قاض»; de Sacy vowels «مَنْ». The sense is ours.
- **v. 110 «والحرث»**: the old spelling of «الْحَارِثِ»; written in full, as de Sacy, for the metre.
- **v. 112**: «وَحَذْفَ» in naṣb, the object of «أَوْجِبْ» (de Sacy prints «وَحَذْفُ»); the print's «تنادي» is the jussive «تُنَادِ»;
  «تَنْحَذِفْ» as the print, de Sacy «يَنْحَذِفْ».
- v. 72 «كجعفر»: the jīm is blotted. v. 82: the alif of «بذا» stands by the next word («بذ المفرد»), a slip of spacing.

### For the teacher

1. The readings above, above all vv. 91, 103, 104 and 112.
2. Lesson 1: who and what the eight names of vv. 72–73 are, as the commentators give them; the order of kunya and laqab against
   the verse's «سواه».
3. Lesson 3: the half-line of al-Nābigha on barra and fajāri, given in English only.
4. Lesson 6: alladhūna as the speech of Hudhayl or ʿUqayl, and the half-verse «نحن الذون صبحوا الصباحا»; the reading fa-dhānnika.
5. Lesson 7: the half-verse «وبئري ذو حفرت وذو طويت»; al-ʿafwu as the reading of Abū ʿAmr.
6. Lesson 8: «ما أنت بالحكم الترضى حكومته», ascribed to al-Farazdaq.
7. Lessons 9 and 10: the readings called “outside the well-known ones” (ayyahum ashaddu; alladhī aḥsanu).
8. Lesson 11: the views reported of al-Khalīl and Sībawayh on the article; the three senses of al, which are not in the poem.
9. The lines of verse quoted as proofs are the commentators' usual ones, vowelled by us and not checked against a print.

### Second reading

By another reader, 27 December 2026. Every verse read again letter by letter beside the Cairo print (300 dpi; vv. 76, 91 and 103 at
500 dpi) and beside de Sacy (PDF 400–394); every hemistich scanned again as rajaz with a script of its own. No change was needed in
`text`. The places where the print was corrected (vv. 76, 91, 103) are as described above and the corrections stand; v. 104
«مِنْ قَضَى» is right (“a command from qaḍā”: «فاقض»), and de Sacy's «مَنْ» gives no sense. Every Qurʾān quotation, in Arabic and in
transliteration, was compared with `/tmp/quran/package/dist/quran.json`: letters, vowels, sura and verse agree.

Corrected in the lessons:

- Lesson 1: the verses name eight examples, not seven.
- Lesson 3: “that is why it is learnt from use” did not follow from what stood before; now “and it is learnt …”.
- Lesson 6: left out “which is how the Qurʾān has them” (al-lātī, al-lāʾī with yāʾ): the readers differ over al-lāʾī.
- Lesson 9: ayy is the only one of the *shared* relatives that is declined (the dual alladhāni also changes its end).
- Lesson 10: the adjective that puts the pronoun in jarr has the sense of a present *or a future*.
- Lesson 11: the caption of the tree also names v. 93, for the relative al.
- Lesson 12: al-ʿAqaba “for one such path”, not “for one town”: see below.
- Lessons 2 and 12: a question each that leaned on the one before it, while the site asks five at random, now stands by itself.

For the teacher, besides the list above:

- v. 111 al-ʿAqaba: the commentators explain it of the pass of Ayla or of the one at Minā; the lesson leaves it open.
- The lines of verse quoted as proofs were judged again: all are among the best-known proofs of the commentaries and their wording is
  sound: «نحن الذون صبحوا الصباحا», «وبئري ذو حفرت وذو طويت», «ما أنت بالحكم الترضى حكومته» (al-Farazdaq), the half-line of
  al-Nābigha in English, and «وطبت النفس يا قيس», which is in the poem itself. None was taken out; none was checked against a print.

## Part `ibtida`, lessons 39–68 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 39 of the book.

### Pages and verses

Pp. 135–140, vv. 113–224 (112 verses), 34 passages in 30 lessons. First words: «مبتدأ زيد وعاذر خبر» (heading «الابتداء», p. 135); last
words: «حدث أنبأ كذاك خبرا» (p. 140), before the heading «الفاعل».

| Print page | PDF | Verses | Headings |
| --- | --- | --- | --- |
| 135 (foot) | 206 | 113–120 | «الابتداء» (113) |
| 136 | 205 | 121–143 | «كان وأخواتها» (143) |
| 137 | 204 | 144–165 | «فصل في ما ولا ولات وان المشبهات بليس» (158), «أفعال المقاربة» (164) |
| 138 | 203 | 166–188 | «ان وأخواتها» (174) |
| 139 | 202 | 189–210 | «لا التي لنفي الجنس» (197), «ظن وأخواتها» (206) |
| 140 | 201 | 211–224 | «أعلم وأرى» (220) |

The next part (`fail`) begins with v. 225 «الفاعل الذي كمرفوعي أتى», p. 140.

**Count against de Sacy** (Arabic pp. 17–32, PDF 394–379): his numbers are ours + 1 through the whole stretch, checked at each number he
prints: his 115 = our 114, 120 = 119, 125 = 124, 130 = 129, 135 = 134, 140 = 139, 145 = 144, 150 = 149, 155 = 154, 160 = 159,
165 = 164, 170 = 169, 175 = 174, 180 = 179, 185 = 184, 190 = 189, 195 = 194, 200 = 199, 205 = 204, 210 = 209, 215 = 214, 220 = 219,
225 = 224. No verse is missing or added on either side.

### How it was checked

As in `alam.notes.md`: page images of both prints (doubtful lines enlarged), every hemistich scanned as rajaz, every letter vowelled, Qurʾān
quotations compared with a digital Qurʾān text, sound verb forms with the conjugation engine. Doubled, weak and hamzated forms in
Arabic are those of the poem, the Qurʾān (ظَنَنْتُ, al-Ḥāqqa 69:20) or the usual grammar examples (قَائِمٌ، آكِلٌ); others, as
ʿasayā and ʿasaw, are given in transliteration only.

### Readings to note

- **v. 114 «فَأَوَّلٌ»**: so the print; de Sacy «وَأَوَّلٌ». «فَاعِلٌ اغْنَى»: the print has no hamza, and the metre needs the naql.
- **v. 117 «بِالِابْتِدَا»**: the print writes «بالابتداء» with hamza; the rhyme with «بالمبتدا» needs it without (de Sacy).
- **v. 119 «سِيقَتْ»**: the print shows one dot below («سبقت»); the sense and de Sacy have «سيقت».
- **v. 126 «فَمَا خِلٌّ»**: so the print; de Sacy «وَمَا». Kept.
- **v. 132 «وَنَحْوُ»**: the print has «نحو» without the wāw; the metre needs it (de Sacy).
- **v. 139 «عَيَّنَتْ»**: the print's letters; de Sacy prints «عُنِّيَتْ».
- **v. 140 «لَا يَكُونُ»**: so the print; de Sacy «لَا تَكُونُ».
- **v. 142 «سَرَاةٌ»**: with fatḥa, the usual form; de Sacy «سُرَاةٌ».
- **v. 153, 211 «الشَّانِ»**: the print writes it without hamza; de Sacy «الشَّأْنِ». The metre is the same.
- **v. 155 «كَثِيرًا ذَا اشْتَهَرْ»**: so the print (its spacing «كثيراذا»); de Sacy leaves «ذا» out.
- **v. 171 «أَوْشَكْ قَدْ»**: the kāf must lose its vowel for the metre; de Sacy assimilates it («أَوْشَك قَّدْ»).
- **v. 175 «كَإِنَّ زَيْدًا»**: de Sacy vowels «كَأَنَّ», “as though Zayd knew”. We take it as ka- before the example «إن زيدا عالم …», as
  the commentators do; the print, unvowelled, writes «كان», as it does for ka-inna in v. 185.
- **v. 178 «فَاكْسِرْ»**: the print has «فاكثر», a misprint; de Sacy «فاكسر».
- **v. 179 «وَإِنِّي ذُو أَمَلْ»**: the print has «وانه», which does not scan; de Sacy «وَإِنِّي».
- **v. 182 «إِنِّي أَحْمَدُ»**: both forms are the verse's point; de Sacy prints «أَنِّي». «تِلْوِ» with kasra, de Sacy «تَلْوِ».
- **v. 187 «يُبَقَّى»**: passive of form II, as de Sacy; «يَبْقَى» does not scan.
- **v. 197 «فِي نَكِرَهْ»**: so the print; de Sacy «فِي النَّكِرَهْ».
- **v. 205 «إِذَا الْمُرَادُ»**: so the print; de Sacy «إِذِ».
- **v. 209 «وَخُصَّ»**: a command (de Sacy «وَخَصَّ»); «قَدْ أُلْزِمَا», where de Sacy writes «قَدِ الْزِمَا» with naql. Both scan.
- **v. 212 «وَالْتُزِمَ التَّعْلِيقُ»**: passive, as de Sacy; many read the command «وَالْتَزِمِ التَّعْلِيقَ».
- Naql with a bare alif: v. 123 «بِظَرْفٍ اوْ», v. 159 «جَرٍّ اوْ», v. 195 «نَفْيٍ اوْ تَنْفِيسٍ اوْ لَوْ» (the print too leaves the
  hamza out in vv. 159 and 195), v. 198 «مُضَافًا اوْ», v. 200 «مَرْفُوعًا اوْ مَنْصُوبًا اوْ».

### For the teacher

1. The readings above, above all vv. 119, 175, 179 and 212.
2. Lesson 1: Maryam 19:46 as open to both analyses (some prefer the first, since «أنت» would part the adjective from its jārr).
3. Lesson 2: the three views on what governs subject and predicate, and huwa in al-Ikhlāṣ 112:1 as the pronoun of the matter.
4. Lesson 13: the conditions of mā in the Ḥijāz (the poet's; the commentators count more), and the lines of al-Shanfarā.
5. Lesson 14: in as a worker, and the reading ḥīnu manāṣin.
6. Lesson 21: laytamā and the scope of «وقد يبقى العمل»; the rafʿ of al-Tawba 9:3.
7. Lessons 22 and 23: the readings of Hūd 11:111 (Nāfiʿ, Ibn Kathīr) and al-Nūr 24:9 (Nāfiʿ).
8. Lesson 27: whether working or cancelling is better in the middle (we say about equal).
9. Lesson 29: the conditions for saying used as thinking, and the lines of Hudba and al-Kumayt.
10. Lesson 30: holding off with the two-object arā (al-Baqara 2:260).
11. The lines of verse quoted as proofs are the commentators' usual ones, vowelled by us and not checked against a print. The ḥadīths are
    quoted without a reference: «أقرب ما يكون العبد من ربه وهو ساجد», «التمس ولو خاتما من حديد», «لولا قومك حديث عهدهم بكفر».

### Second reading

#### Second reading of lessons 16–30 (vv. 170–224)

Read against the print (PDF 201–203 at 300 dpi) and de Sacy (his pp. 25–32), every hemistich scanned again, every Qurʾān quotation
(Arabic and transliteration) compared with the digital text. **The original needed no correction**: no word missing, extra or
misplaced, every page number right. Changes in the lessons:

- L16: the question «And its doer is…» leaned on the one before it, while the site asks five at random: now names its sentence.
  The same in L20 (two questions), L21, L22, L23 (three), L24 and L29 (two).
- L21: "most Basrans keep it to layta": now "Sībawayh keeps it to layta", which is certain.
- L23, diagram: the row "without conjugation" now also names the verb of prayer, which needs no separation either.
- L27: holding off was said to happen "to no other verbs" but those of the heart; L30 itself has it with «أرني كيف تحيي الموتى». Mended.
- L27: al-Baqara 2:102 (la-mani shtarāhu) stood behind "the lām of an oath"; it is the lām of beginning, and now stands there.
- L29: the four conditions were said to lie "all in one word of the verse"; only two do (muḍāriʿ, second person). Mended.
- L29, term: «المضارع المخاطب» → «الْمُضَارِعُ لِلْمُخَاطَبِ»; diagram: the condition of not being parted put clearly.
- L30: "the next chapter of the poem" → "chapters" (the doer; the deputy of the doer).

Readings judged: v. 175 «كَإِنَّ زَيْدًا» kept (an example of the working of inna, as v. 185 «كَإِنَّ ذَا»; “as though” would leave the poet's
example without inna); v. 178 «فَاكْسِرْ» and v. 179 «وَإِنِّي» kept against the print's «فاكثر» and «وانه» (the sense, after
v. 177; the metre); v. 212 «وَالْتُزِمَ» kept, as de Sacy; v. 209 «وَخُصَّ» is written alike as a command and as a passive, and the translation takes the
command. Two of de Sacy's vowels not noted before: v. 202 «اقْصُدْ», which breaks the rhyme with «المفرد» and is not the verb's vowel (ours
«اقْصِدِ»), and v. 208 «مُبْتَدَا» without tanwīn (ours «مُبْتَدًا»; the metre is the same).

**For the teacher**, lines of verse not in the print that stay in lessons 16–30, all of them the commentators' usual proofs, wording and
vowels gone over: L21 al-Nābigha «ألا ليتما هذا الحمام لنا» (naṣb and rafʿ); L22 al-Ṭirimmāḥ «وإن مالك كانت كرام المعادن», and «إن قتلت لمسلما»
(transliteration only); L23 «كأن ظبية تعطو إلى وارق السلم»; L25 «فلا أب وابنا مثل مروان وابنه» and «ألا ارعواء لمن ولت شبيبته»; L27 «أني وجدت ملاك
الشيمة الأدب»; L28 ʿAntara «فلا تظني غيره»; L29 «متى تقول القلص الرواسما» and al-Kumayt «أجهالا تقول بني لؤي»; L30 al-Nābigha «نبئت زرعة
والسفاهة كاسمها». There is no ḥadīth in these lessons. Variant readings named: Nāfiʿ in Muḥammad 47:22 (ʿasītum) and al-Nūr 24:9 (an ghaḍiba llāhu),
Nāfiʿ and Ibn Kathīr in Hūd 11:111; without a name: al-Anʿām 6:54, al-Baqara 2:254, al-Takwīr 81:24.

### Second reading: lessons 1–15 (vv. 113–169)

By another reader, 27 December 2026. Every verse read again letter by letter beside the Cairo print (300 dpi; vv. 119 and 132 at 500
dpi) and beside de Sacy (PDF 394–387); every hemistich scanned again as rajaz with a script of its own. No change was needed in `text`.
v. 119: the print does have one dot («سبقت»); «سِيقَتْ» stands. v. 132: the print has no wāw and does not scan; «وَنَحْوُ» stands. Every
Qurʾān quotation, in Arabic and in transliteration, was compared with `/tmp/quran/package/dist/quran.json`: all agree.

Corrected in the lessons:

- Lesson 4, body and translation of v. 125: “unless it gives a sense, as ʿinda Zaydin namirah”; before, the example seemed to be one
  that gives no sense.
- Lesson 7: the ḥadīth now has the wording of al-Bukhārī (126), «لولا قومك حديث عهدهم بكفر»; «حديثو عهد بكفر» is the form of the grammar
  books. The point is the same: the predicate is spoken.
- Lesson 8: ḍarbiya l-ʿabda and tabyīniya l-ḥaqqa in transliteration, as in the Arabic and as the metre of v. 141 needs.
- Lesson 14, title: «وَإِنِ الْمُشَبَّهَاتُ», kasra before the hamzat al-waṣl.
- Lesson 15: «آئِبًا» for «آيِبًا».
- Questions that leaned on the one before them, while the site asks five at random, now stand by themselves: L1 (3), L2 (2, 3), L3 (4),
  L7 (4, 7), L8 (2, 3), L11 (2, 3, 5), L15 (1, 6, 7).

For the teacher (lessons 1–15), besides the list above:

- Lines of verse that stay, all among the best-known proofs and sound in wording, not checked against a print: «بما كان إياهم عطية عودا»
  (al-Farazdaq), «ما إن أنتم ذهب», «لم أكن بأعجلهم» (al-Shanfarā), «تعز فلا شيء على الأرض باقيا», «إن هو مستوليا على أحد», «فأبت إلى فهم وما
  كدت آئبا» (Taʾabbaṭa sharran). Some print «آيبا».
- Ḥadīths that stay: «أقرب ما يكون العبد من ربه وهو ساجد», «التمس ولو خاتما من حديد», «لولا قومك حديث عهدهم بكفر» (the transmitter's words
  «قال ابن الزبير» in the middle are left out).

## Part `fail`, lessons 69–83 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 69 of the book.

**Covered**: from the heading «الفاعل» (p. 140, after «أعلم وأرى») to the last verse before «المفعول المطلق» (p. 143).
First words «الفاعل الذي كمرفوعي أتى», last words «زيدا وعمرا أخوين في الرخا». Print pp. 140–143 (PDF 201–198), 61
verses in 26 passages and 15 lessons.

| Heading of the print | Verses (ours) | Number | de Sacy | Lessons (in this file) |
| --- | --- | --- | --- | --- |
| الفاعل | 225–241 | 17 | 226–242 | 1–4 |
| النائب عن الفاعل | 242–254 | 13 | 243–255 | 5–7 |
| اشتغال العامل عن المعمول | 255–266 | 12 | 256–267 | 8–10 |
| تعدي الفعل ولزومه | 267–277 | 11 | 268–278 | 11–13 |
| التنازع في العمل | 278–285 | 8 | 279–286 | 14–15 |

By page: p. 140 = 225–232, p. 141 = 233–254, p. 142 = 255–277, p. 143 = 278–285.

**Numbering**: the verses of the print were counted line by line from v. 52 (p. 133) to v. 224 (p. 140), so our 225 is the
count of our print; de Sacy's number is ours + 1 all through (the one verse he has more is the one after v. 67). His verse
numbers in the margin (230, 235, 240 … 285) agree with this.

### How it was checked

- The Cairo print at 300 dpi, doubtful places at 450 and 600 dpi; de Sacy's Arabic pp. 32–40 (PDF 379–371) at 150 dpi,
  every verse, word by word and for the vowels. No digital text.
- Every hemistich was scanned as rajaz by a script (it turns the vowelled text into long and short syllables and compares
  them with the feet mustafʿilun, mutafʿilun, mustaʿilun, mutaʿilun, and mafʿūlun or faʿūlun at the end): all 122 scan.
- Every consonant has its vowel in text, terms, examples, tasks and diagrams (script). The sound verbs of the examples
  were compared with the forms of the conjugation engine. Weak and doubled verbs in Arabic letters are those of the print,
  the Qurʾān or a quoted verse; besides them only marartu, already used in this primer.

### Readings to note

- **v. 225** «نعم الفتى»: so the print; de Sacy «وَنِعْمَ». Both scan. Kept.
- **v. 256** «لما قد أظهرا»: so the print; de Sacy «قَدْ ظَهِرَا». Kept.
- **v. 258** «ما بالابتداء»: the print writes the hamza; metre and rhyme (abadā) need «بِالِابْتِدَا», as de Sacy. Written so.
- **v. 259** «ما قبل معمولا لما بعد وجد»: so the print; de Sacy «مَا قَبْلَهُ مَعْمُولَ مَا بَعْدُ وُجِدْ». Kept.
- **v. 263** «والرفع في غير الذي مر رجح»: so the print, and the sense needs it; de Sacy has «وَالْعَطْفُ».
- **v. 279** «والثاني أولى»: the print has the yāʾ; the metre needs it short, «وَالثَّانِ أَوْلَى», as de Sacy. Written so.
- **v. 282** «أوهلا»: so the print (ūhila); de Sacy «أُهِّلَا». Kept.
- **v. 284** «لغير ما يطابق»: so the print; de Sacy «بِغَيْرِ». Kept.
- Vowels with naql, written with a bare alif: v. 247 «أَوَ اشْمِمْ» (the print too), v. 250 «ظَرْفٍ اوْ», v. 284 «وَأَظْهِرِ انْ». v. 272
  «وَإِنْ حُذِفْ» with sukūn for the metre. v. 250 «حَرِي» (the print's yāʾ; de Sacy «حَرِ»). v. 276 «يَضِرْ», from ḍāra yaḍīru,
  as the rhyme with ḥuṣir needs. v. 233 «الْعَلَا» with fatḥa (de Sacy «الْعُلَا»): Ibn al-ʿAlāʾ as a name.
  v. 267, 268 «نَحْوُ» in rafʿ (de Sacy «نَحْوَ»; both are good).

### For the teacher

1. Lesson 1: the ḥadīth yataʿāqabūna as Ibn Mālik's proof, and the other analysis (badal).
2. Lesson 2: that most grammarians keep the tāʾ after illā for verse, against the wording «فُضِّلَا».
3. Lesson 3: the Basran and the Kufan view on the sound feminine plural.
4. Lesson 4: al-Kisāʾī's view and that of most Basrans on the restricted word put first.
5. Lesson 6: ishmām in the readings of Hūd 11:44; that Ibn Mālik's «يُجْتَنَبْ» is not held by all. The passives bīʿa, ikhtīra,
   unqūda, simtu, buʿtu stand in transliteration only.
6. Lesson 7: Abū Jaʿfar's reading of al-Jāthiya 45:14; the Kufan reserve on «باتفاق»; the example uʿlima Zaydan farasuka
   musrajan.
7. Lesson 8: «بنصب لفظه أو المحل» explained of the pronoun (ḍarabtuhu, marartu bihi); others explain it of the noun gone
   before (Zaydan, hādhā).
8. Lesson 12: the place of the clause after the dropped particle: only “Sībawayh is reported to allow both”, since the books
   attribute the views differently.
9. Lesson 15: the analysis of vv. 284–285 (akhan shown).
10. Quotations that are not in the print, kept because their wording is well known: the ḥadīth «يتعاقبون فيكم ملائكة» and
    the phrase «أكلوني البراغيث» (lesson 1), the half-verse «ولا أرض أبقل إبقالها» (lesson 3, no poet named), and
    «تمرون الديار» from a line of Jarīr (lesson 12; some transmit it as «مررتم بالديار», which would take the proof away).
11. Lesson 3: whether niʿmati l-fatātu is better than niʿma l-fatātu, or only as good; the lesson now ranks neither.
12. Views the print does not name, kept as common knowledge of the science: al-Kisāʾī (lessons 4 and 14) and his ishmām
    (lesson 6), Sībawayh's reports (lessons 3, 9, 12), the Kufans (lessons 1, 3, 7, 8, 15).

### Second reading

27 December 2026, by a reader who did not write the part.

**The original.** All 61 verses read letter by letter at 300 and 500 dpi (v. 262 at 1200) against pp. 140–143, and written
out a second time from the image before comparing: no wrong, missing or extra word; each verse is there once, in the
print's order, on the right page. Vowels compared with de Sacy pp. 32–40 at every verse. All 122 hemistichs scan as rajaz
(a second script, not the writer's; what it could not decide, naql and tanwīn before a waṣl, by hand). No change in
`text`.

**The places where the print and de Sacy differ**, judged one by one; the text stays as it was:

- v. 225 «نعم الفتى»: the print; de Sacy's «ونعم» scans too but is no better.
- v. 256 «أظهرا»: the print. De Sacy's «ظَهِرَا» with kasra is no form of ẓahara.
- v. 258 «بالابتدا»: the metre and the rhyme with «أبدا» rule out the print's hamza.
- v. 259 «ما قبل معمولا لما بعد وجد»: the print; it scans and says the same as de Sacy.
- v. 263 «والرفع»: the print; «والعطف» cannot be right, since the verse gives the ruling of rafʿ in all that is left.
- v. 279 «والثان»: the metre; the print itself writes «الثان» in v. 252.
- v. 282 «أوهلا»: the print; de Sacy's «أُهِّلَا» has the same sense and length.
- v. 284 «لغير»: the print; the pronoun is the predicate *of* something that does not agree, so the lām is needed.

Not yet noted before:

- **v. 262 «مخيرا»**: the print has one dot, «مخبرا», at the end of both halves (clear at 1200 dpi). A misprint in the
  second: the sense (the choice is free) and de Sacy need «مُخَيَّرَا». Written so.
- v. 225: the tāʾ of «الفتى» has one dot in the print («الفنى»), a slip of the type.
- v. 285 «نَحْوُ» in rafʿ, de Sacy «نَحْوَ», as in vv. 267 and 268.

**Changes in the lessons** (8 places):

- Lesson 3, body: the half-verse on arḍ translated more clearly; “as good as niʿmati” became “beside niʿmati”, since many
  hold the tāʾ better there.
- Lesson 3, example qālati l-aʿrābu: “a broken plural” became “a plural that is not a sound one” (al-aʿrāb is disputed).
- Lesson 5, body: why the third letter has ḍamma: it keeps the passive apart from the command in connected speech
  (fa-stukhrija, fa-stakhrij); before, it was called the only sign left, but the kasra before the last is one too.
- Lesson 6, body: the middle letter drops before a pronoun such as the tāʾ of “I”, not before every pronoun of the doer
  (bāʿā keeps it).
- Lesson 6, body: the passive of sāma with “I” may have ishmām as well as kasra.
- Lesson 6, body: **ikhtīra and inqīda** with kasra, ukhtūra and unqūda with ḍamma; it had “ukhtīra”, against its own next
  sentence.
- Lesson 10, body: in Zaydan **mararta** bihi akramaka, as in the example beside it (it had marartu).

**Compared**: every Qurʾān quotation with `quran.json` (letters, vowels, sura and verse): all right. The forms of the
sound verbs with the conjugation engine: all right. Every quiz question has one right answer and `answer` points to it.

## Part `mafail`, lessons 84–103 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 84 of the book.

**Covered**: from the heading «المفعول المطلق» (p. 143) to the last verse before «حروف الجر» (p. 146). First words «المصدر
اسم ما سوى الزمان», last words «والفعل ذو التصريف نزرا سبقا». Print pp. 143–146 (PDF 198–195), 78 verses in 33 passages
and 20 lessons.

| Heading of the print | Verses (ours) | Number | de Sacy | Lessons (in this file) |
| --- | --- | --- | --- | --- |
| المفعول المطلق | 286–297 | 12 | 287–298 | 1–4 |
| المفعول له | 298–302 | 5 | 299–303 | 5 |
| المفعول فيه وهو المسمى ظرفا | 303–310 | 8 | 304–311 | 6–7 |
| المفعول معه | 311–315 | 5 | 312–316 | 8 |
| الاستثناء | 316–331 | 16 | 317–332 | 9–12 |
| الحال (in the margin) | 332–355 | 24 | 333–356 | 13–18 |
| التمييز (in the margin) | 356–363 | 8 | 357–364 | 19–20 |

By page: p. 143 = 286–298, p. 144 = 299–319, p. 145 = 320–343, p. 146 = 344–363. De Sacy's number is ours + 1 all through;
«حروف الجر» begins at our v. 364 (his 365).

### How it was checked

As in `fail.notes.md`: the Cairo print at 300 dpi (doubtful places 450 and 600), de Sacy's Arabic pp. 40–51 (PDF 371–360),
every verse; all 156 hemistichs scan by the script; every consonant vowelled; the sound verbs of the examples compared with
the conjugation engine.

### Readings to note

- **v. 289** «كَجِدَّ»: the command of jadda with fatḥa; de Sacy «كَجِدِّ». Both are said.
- **v. 297** «كلي بكى بكاء»: the print writes the first word with yāʾ, as the noun bukan (بُكًى); de Sacy «بُكًا». The yāʾ is kept.
- **v. 302** «لا أقعد الجبن على الهيجاء»: so the print (clear at 450 dpi). The line is everywhere quoted with «عن», and qaʿada
  ʿalā “sit on” gives no sense: read «عَنِ» with de Sacy. **Departs from the print.**
- **v. 316–317** «انتخب إتباع»: taken as passive with its deputy, «انْتُخِبْ * إِتْبَاعُ»; de Sacy has the command, «انْتَخِبْ * إِتْبَاعَ».
- **v. 321** «وإن تكرر لا لتوكيد»: so the print; de Sacy «دُونَ تَوْكِيدٍ». Kept.
- **v. 326** «مُعْرَبَا» (declined); de Sacy «مُعْرِبَا».
- **v. 331** «ولا تصحب»: taken as active, «تَصْحَبُ»; de Sacy «تُصْحَبُ».
- **v. 336** «لفظا فاعتقد»: the print has «واعتقد» (1000 dpi: a wāw with its tail, no dot, then a worn alif); the condition
  «إن عرف» needs its answer, so «فَاعْتَقِدْ» with de Sacy. **Departs from the print.**
- **v. 340** «وَسَبْقَ حَالٍ مَا»: with tanwīn, mā being the object of sabq; de Sacy «حَالِ».
- **v. 349** «لا تعث»: «تَعْثَ» from ʿathiya, as in the Qurʾān's lā taʿthaw; de Sacy «تَعْثُ».
- **v. 351** «تجيء جمله»: so the print, with tāʾ; de Sacy «يَجِيءُ». Kept.
- **v. 355** «حظل»: so the print; de Sacy «حُضِلْ». Kept.
- **v. 358** «وشبهها»: so the print; de Sacy «وَنَحْوِهَا». Kept.
- Naql, written with a bare alif: v. 287 «فِعْلٍ اوْ», v. 288 «تَوْكِيدًا اوْ», v. 313 «اسْتِفْهَامٍ اوْ», v. 316 «اسْتَثْنَتِ الَّا», v. 319 «لَوِ الَّا»,
  v. 349 and 359 «الَارْضِ», v. 354 «بِوَاوٍ اوْ», v. 357 «شِبْرٍ ارْضًا». v. 332 «مُفْهِمُ فِي حَالِ»: mufhimu without tanwīn for the metre (muḍāf to
  the phrase); ḥāli without it as the verse is usually explained (de Sacy «حَالٍ»; both scan).

### For the teacher

1. Lesson 2: the dual and plural of the maṣdar of kind, and what is drawn from Sībawayh's words.
2. Lesson 3: the objection of Badr al-Dīn Ibn Mālik (the son) and the answer given to it.
3. Lesson 4: ʿuḍla explained as affliction (others: a woman kept from marriage).
4. Lesson 6: dakhaltu l-bayta, not a ẓarf for Ibn Mālik.
5. Lesson 8: the view that the wāw governs is left without a name (it is attributed to al-Jurjānī); Yūnus 10:71.
6. Lesson 9: illā as the governor of the naṣb, by the wording of v. 316.
7. Lesson 11: siwā as a ẓarf (Sībawayh) or as ghayr (Ibn Mālik), and the ḥadīth quoted for it (min siwā anfusihim).
8. Lesson 14: the ḥadīth wa-ṣallā warāʾahu qawmun qiyāman. Lesson 15: Sabaʾ 34:28.
9. Lesson 18: that a past verb “often has qad”, and that the other places without wāw are only mentioned.
10. Lesson 20: Ibn Mālik on the tamyīz before a conjugated verb («نَزْرًا سُبِقَا»); elsewhere he is reported to allow it by analogy.

### Second reading

27 December 2026, by a reader who did not write the part. Pp. 143–146 were rendered again (400 dpi; vv. 302 and 336 at 1000), transcribed
anew from the images and compared with `text` by script: 78 verses, 760 words, every verse once, in the print's order and on the right
page. The only differences in letters are vv. 302 and 336. De Sacy's pp. 40–51 read beside it for the vowels: no change. A
second, independent script scanned all 156 hemistichs: all are rajaz (tried first on two spoilt lines, which it caught).
All 50 places of the Qurʾān named in the part were compared with `quran.json`: words, vowels, sura and verse numbers are right.

**The places where the writer left or kept the print**, all upheld:

- v. 302 «عَنِ الْهَيْجَاءِ» against the print's «على»: right to depart. The metre allows both, but “sit upon the battle” is no sense, and the
  line is a well-known shāhid with «عن»; de Sacy has it too.
- v. 336 «فَاعْتَقِدْ»: right to depart. It is a real misprint, not only worn type; the entry above now says so.
- v. 321 «لَا لِتَوْكِيدٍ», v. 351 «تَجِيءُ», v. 355 «حُظِلْ», v. 358 «وَشِبْهِهَا»: right to keep. Each scans and gives good sense; in v. 351 the tāʾ agrees with
  «جمله», and in v. 355 de Sacy's «حُضِلْ» is the weaker reading.
- At the merge `textEdition.note` should name vv. 302 and 336 beside v. 54, as places where the reading is de Sacy's.

Changed in `mafail.json` (lessons by their number in this file):

- **Tasks: the Arabic line gave the answer away** (it stands under the question, above “Show the answer”). Moved to `answerArabic` in 2.3, 4.3,
  5.1, 6.3, 7.2, 8.1, 9.1, 10.1, 11.1, 12.1, 16.1, 19.1, 20.1, 20.2, and in part in 13.3. Sentences missing in the Arabic added in 5.1, 6.1, 10.1, 12.1.
- 12: “Four more words” → five (laysa, lā yakūnu, khalā, ʿadā, ḥāshā). The ḥadīth now reads fa-kulūhu, as in al-Bukhārī 2488 (was fa-kulū).
- 11: the ḥadīth mā antum fī siwākum … is the wording of the grammar books; I found it in no ḥadīth collection
  (they have fī l-nās and the like). In its place wa-an lā
  yusalliṭa ʿalayhim ʿaduwwan min siwā anfusihim (Muslim 2889), which proves the same: siwā in jarr.
- 14: the ḥadīth wa-ṣallā warāʾahu rijālun qiyāman → qawmun qiyāman, the wording agreed on by al-Bukhārī and Muslim (from
  ʿĀʾisha); the proof is the same.
- 6: sāʿatan “an hour” stood among the definite times; it is one of the vague. The second sort is now called bounded, with yawmayni.
- 5: li-dulūki l-shamsi: “at the setting” → “at the declining of the sun” (most explain it of the sun leaving its height).
- 20: the verse … taṭību: “it was not one to be glad” → “she” (the verb is feminine: Laylā, named in the first half).
- 2: kulla l-mayli stood in the grid without a source; now in paragraph 1 with al-Nisāʾ 4:129.
- 15: the diagram had joined two words of al-Ḥijr 15:47 that are not together; now an uncut stretch.
- 16: the diagram, which includes the elative, stands after the paragraph on it. 1: the caption names v. 288 only.
- 7, 8, 18: wording made clear (“This is the word” → the word mutaṣarrif; “is read by some as” → taken, since no qirāʾa is meant; riḥlatan).

#### For the teacher (added)

- Quotations from common knowledge that stay: the ḥadīths of lessons 11, 12 and 14 (above); lines and half-lines without a poet's name: fa-nadlan
  Zurayqu l-māla (3), a-tawāniyan wa-qad ʿalāka l-mashību (3), ʿalaftuhā tibnan (8), wa-lam yabqa siwā l-ʿudwāni (11), wa-mā kāna nafsan
  bi-l-firāqi taṭību (20), arsalahā l-ʿirāka (14); and Labīd's line, with his name (12).
- Views given to a grammarian whom the poem does not name: Badr al-Dīn (3), Sībawayh (2, 11, 12, 14, 20), al-Mubarrad (14, 20), al-Fārisī, Ibn
  Kaysān and Ibn Barhān (15), al-Akhfash (16), al-Kisāʾī and al-Māzinī (20). They agree with what the commentaries commonly report.
- Lesson 12: that Sībawayh does not record the jarr after ʿadā; some commentaries say so of khalā as well.

## Part `jarr`, lessons 104–120 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 104 of the book.

### What is done (27 December 2026)

- From the heading «حروف الجر» (p. 146) up to the heading «إعمال المصدر» (p. 149): the particles of jarr, «الإضافة»,
  «المضاف إلى ياء المتكلم». PDF pages 195–192 of the Cairo scan (341 − print page). **60 verses**, 33 passages, 17 lessons.
- First words: «هاك حروف الجر وهي من إلى»; last words: «هذيل انقلابها ياء حسن».

### Verse numbers

Counted line by line in our print from v. 72 (p. 133) to here (verses per page: 133 to v. 75, 134 to 97, 135 to 120,
136 to 143, 137 to 165, 138 to 188, 139 to 210, 140 to 232, 141 to 254, 142 to 277, 143 to 298, 144 to 319, 145 to 343,
146 to 366). So «هاك حروف الجر» is **our v. 364 = de Sacy's 365**; the difference of one that begins at v. 68 is still
one, so no other verse has been lost or added between. This part is vv. 364–423 (de Sacy 365–424):

| lesson | our verses | page |
| --- | --- | --- |
| 1 | 364–368 | 146–147 |
| 2 | 369–371 | 147 |
| 3 | 372–374 | 147 |
| 4 | 375–377 | 147 |
| 5 | 378–380 | 147 |
| 6 | 381–384 | 147 |
| 7 (al-iḍāfa) | 385–387 | 147 |
| 8 | 388–393 | 147–148 |
| 9 | 394–395 | 148 |
| 10 | 396–398 | 148 |
| 11 | 399–403 | 148 |
| 12 | 404–407 | 148 |
| 13 | 408–409 | 148 |
| 14 | 410–412 | 148 |
| 15 | 413–417 | 148–149 |
| 16 | 418–419 | 149 |
| 17 (yāʾ al-mutakallim) | 420–423 | 149 |

De Sacy's printed numbers seen at 365, 370, 375, 380, 385, 390, 395, 400, 405, 410, 415, 420 and each compared.
The page breaks of the print: p. 146 ends with v. 366, p. 147 with v. 389, p. 148 with v. 413.

### How it was checked

- The Cairo print read from the page images at 350 dpi, doubtful places at 600–700 dpi; de Sacy (Arabic pp. 51–59 = PDF
  360–352) read at 230 dpi, verse by verse. No digital text of the poem was used.
- Every hemistich was scanned by a small script (rajaz: mustafʿilun and its lightened feet), after the vowels were set;
  all scan. Where a hamza is dropped (naql) it is written with a bare alif, as in the first parts: vv. 393 «مُثَنًّى اوْ»,
  394 «تَأْنِيثًا انْ», 396 «الَاسْمَاءِ», 401 «أَوَ اعْرِبْ», 403 «الَافْعَالِ», 406 «الَاجْزَا», 410 «غَيْرًا انْ», 413 «الِاعْرَابِ», 418
  «مَفْعُولًا اوْ», 386 «يَصْلُحِ الَّا». De Sacy writes the hamza and leaves the naql to the reader.
- The Qurʾān quotations were compared with a digital text of the Qurʾān (simple script, Ḥafṣ). Three are readings of
  others and are said to be so: 6:137 as Ibn ʿĀmir reads it, 14:47 (separation) and 5:119 yawma (Nāfiʿ).

### Readings to note

- **v. 377 «وزائدا لتوكيد»**: the print has «وزائد التوكيد», the same letters divided otherwise; read with de Sacy.
- **v. 406 «موصولة»**: the lām is worn in the print and looks like a tooth («موصوئة»); no doubt about the word.
- **v. 371 «ولام وإلى»**: so the print; de Sacy «وَاللَّامُ وَإِلَى». Kept; both scan.
- **v. 372 «للملك»**: vowelled لِلْمِلْكِ, ownership, as the commentators explain it; de Sacy لِلْمُلْكِ.
- **v. 376 «وقد تجي»**: so the print, with two dots above; de Sacy «يَجِي». Kept.
- **v. 381 «فلم تعق» and v. 382 «تليهما»**: both with tāʾ in the print and in de Sacy; many copies have the yāʾ.
- **v. 383 «فجرت»**: so the print; de Sacy «وَجَرَّتْ». Kept.
- **v. 388 «لا يعزل»**: so the print; de Sacy «لَا يُعْدَلُ». Kept: "is not removed from".
- **v. 400 «نحو حين جا نبذ»**: vowelled نَحْوُ (khabar of a dropped mubtadaʾ), as in the first parts; de Sacy نَحْوَ.
- **v. 408 «ونصب غدوة»**: so the print; de Sacy «فَنَصْبُ». Kept.
- **v. 416 «فيبقى الأول»**: so the print; de Sacy «وَيَبْقَى». Kept.
- **v. 420 «ما أضيف لليا»**: so the print; de Sacy «مَا يُضَافُ». Kept. «وقذا» with an alif in both.

### For the teacher

1. The readings above, above all vv. 377 and 388, and نَحْوُ in v. 400.
2. Lesson 1: laʿalla with jarr as ʿUqayl's, matā as Hudhayl's, with their examples.
3. Lesson 5: mudh with rafʿ parsed as a mubtadaʾ first, the reverse only named; rafʿ commoner after mudh, jarr after
   mundhu, in the past.
4. Lesson 9: al-Aʿrāf 7:56 as a masculine taken from the muḍāf ilayhi, given as one explanation among others.
5. Lesson 12: ayyu Zaydin aḥsanu with parts meant.
6. Lesson 14: the reason given for the ḍamma of qablu; laysa ghayru.
7. Lesson 16: the separations allowed in prose, stated as Ibn Mālik's and the Kufans' view, the Basran named.
8. Verse quotations named without poet where the attribution is disputed: rubbamā ḍarbatin (lesson 6), ladun ghudwatan
   (13), fa-sāgha liya l-sharābu (14), ka-mā khuṭṭa l-kitābu, the lines with a naʿt and a call (16).
9. The last sentences of the primer's lesson 26 and `textEdition.note` say that the rest is in preparation; the
   coordinator adjusts them at the merge.

### Second reading

27 December 2026. Pages 146–149 rendered again at 400 dpi (doubtful places at 700 dpi) and de Sacy pp. 51–59 at 260 dpi.

- **The text**: all 60 verses compared letter by letter with the print: 3 lines on p. 146, 23 on p. 147, 24 on p. 148, 10 on
  p. 149; none missing, none twice, every page number right. No letter or vowel of `text[].original` had to be changed.
  Every hemistich scanned again with a new script, the ones it could not settle by hand (the -hū/-hī of vv. 388, 412, 416;
  tanwīn before a waṣl in vv. 392, 397, 423; naql in vv. 393, 394, 410, 413, 418): all are rajaz.
- **v. 374 «استعن»**: not in the list above: the print has «استغن», with a clear dot over the ʿayn (700 dpi). A misprint: the
  verse lists the meanings of the bāʾ, istiʿāna among them. We read «اسْتَعِنْ» with de Sacy. Kept.
- **The places the first writer named**: v. 372 لِلْمِلْكِ right (ownership, milk, is the sense the
  verse needs beside «وشبهه»; de Sacy's mulk is "kingship"); v. 377 the print's letters are exactly those of «وزائدا لتوكيد», and «وزائد التوكيد» gives no sense
  here: right; v. 383 «فجرت» and v. 388 «لا يعزل» clear in the print, good sense, and scan: right to keep; v. 400 نَحْوُ and
  نَحْوَ are both sound and scan alike: kept as in the first parts.
- v. 369: de Sacy has «وَابْتَدِ», without the hamza; the print has it («وابتدئ»), and it scans. Kept.
- **Qurʾān**: every quotation, those without a sura number too, compared with the digital text: letters, vowels and numbers
  right (without a number: 2:30, 7:86, 27:38; 34:33 and 23:20 as said). Three readings of others, said to be so: 6:137, 14:47,
  5:119.

Corrected in the lessons:

- Lesson 1, body 4: the time after mudh and mundhu is "fixed, not vague", not "a definite moment" (mudh yawmayni is
  indefinite); "never future" added.
- Lesson 4, body 1 and task 3: raḍiyat ʿalayya stood as a sentence of its own, "she was pleased with me"; now with its
  source, the line idhā raḍiyat ʿalayya Banū Qushayrin.
- Lesson 9, translation of v. 394: "if the first is fit to be dropped" ("that" could be taken as the second noun).
- Lesson 9, quiz 7: al-Aʿrāf 7:56 is asked as "one explanation the commentators give", as the body says.
- Lesson 12, body 4: ayyumā l-ajalayni → ayyamā (al-Qaṣaṣ 28:28).
- Lesson 14, example 3: «أقب من تحت عريض من عل» taken out: as far as we know Abū l-Najm's poem rhymes in kasra, so
  "min ʿalu" there is doubtful (not looked up in his dīwān). In its place two plain sentences with ʿalu and taḥtu (nazala, jalasa from the engine).
- Lesson 15, body 2: kulla imriʾin → a-kulla mriʾin, as in the example.

For the teacher, beside the list above: the lines of verse and the ḥadīths that stay are those the commentators usually
quote (lessons 1, 3–6, 10, 11, 13–17); the ḥadīths are "a woman entered the Fire because of a cat" (3) and hal antum
tārikū lī ṣāḥibī (16).

## Part `amal`, lessons 121–141 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 121 of the book.

### What is done (27 December 2026)

- From the heading «إعمال المصدر» (p. 149) up to the heading «النعت» (p. 153): «إعمال المصدر», «إعمال اسم الفاعل»,
  «أبنية المصادر», «أبنية أسماء الفاعلين والمفعولين والصفات المشبهات بها», «الصفة المشبهة باسم الفاعل», «التعجب», «نعم
  وبئس وما جرى مجراهما», «أفعل التفضيل». PDF pages 192–188 of the Cairo scan. **82 verses**, 39 passages, 21 lessons.
- First words: «بفعله المصدر ألحق في العمل»; last words: «أولى به الفضل من الصديق».

### Verse numbers

Our vv. 424–505 = de Sacy's 425–506 (see `jarr.notes.md` for the count up to v. 364; the difference is still one).

| lesson | our verses | page |
| --- | --- | --- |
| 1 (the maṣdar) | 424–427 | 149 |
| 2 (the active participle) | 428–431 | 149 |
| 3 | 432–434 | 149 |
| 4 | 435–439 | 150 |
| 5 (patterns of maṣdars) | 440–443 | 150 |
| 6 | 444–447 | 150 |
| 7 | 448–452 | 150 |
| 8 | 453–456 | 150 |
| 9 (patterns of participles) | 457–461 | 151 |
| 10 | 462–466 | 151 |
| 11 (ṣifa mushabbaha) | 467–470 | 151 |
| 12 | 471–473 | 151 |
| 13 (wonder) | 474–477 | 151 |
| 14 | 478–482 | 151–152 |
| 15 | 483–484 | 152 |
| 16 (niʿma, biʾsa) | 485–488 | 152 |
| 17 | 489–491 | 152 |
| 18 | 492–495 | 152 |
| 19 (the elative) | 496–498 | 152 |
| 20 | 499–501 | 152–153 |
| 21 | 502–505 | 153 |

De Sacy's printed numbers seen at every five verses from 425 to 505 and each compared. The page breaks of the print:
p. 149 ends with v. 434, p. 150 with v. 456, p. 151 with v. 478, p. 152 with v. 500. The number at the head of p. 152 looks
like «١٥٣» in the print; it stands between 151 and 153 and is p. 152.

### How it was checked

As `jarr`: the Cairo print at 350 dpi (doubtful places at 600–700), de Sacy (Arabic pp. 59–70 = PDF 352–341) at 230 dpi,
verse by verse (places at 400); every hemistich scanned by a script. Naql with a bare alif: vv. 424 «مُضَافًا اوْ», 427 «الِاتْبَاعِ»,
429 «اسْتِفْهَامًا اوْ», «نَفْيًا اوْ», 432 «فَعَّالٌ اوْ مِفْعَالٌ اوْ», 453 «فِعْلَالٌ اوْ», 460 «وَفَعْلٌ اوْلَى», 480 «وَأَشْدِدَ اوْ», 484
«بِظَرْفٍ اوْ», 498 «تَقْدِيرًا اوْ». In v. 488 «عَنْهُمُ» the mīm is lengthened in reciting (not written). Conjugated forms of
sound verbs were compared with the engine; maṣdars of the bare verb, which the engine does not give, are the print's or
the usual ones of the science. The Qurʾān quotations were compared with a digital text of the Qurʾān.

### Readings to note

- **v. 505 (two misprints)**: the print has «كان ترى في الناس من رفيق * أولى به الفضل من التصديق» (clear at 700 dpi). The
  example needs a negation and a person: we read «كَلَنْ تَرَى» and «مِنَ الصِّدِّيقِ» with de Sacy. Both scan either way.
- **v. 475 «خليلينا»**: the print has «خليلنا», one tooth short. «بهما» after it asks for the dual; read with de Sacy.
- **v. 489 «وقيل فاعل»**: the print has «وقبل», one dot; read with de Sacy.
- **v. 444 «والثان»**: the print writes «والثاني»; the metre wants the short vowel; written as v. 48 «وَالثَّانِ», with de Sacy.
- **v. 435 «مقتضي»**: so the print, with the yāʾ; de Sacy «مُقْتَضِ». The same in reciting.
- **v. 437 «ما قرر»**: so the print; de Sacy «قُدِّرَ». Kept.
- **v. 438 «كالمعطى»**: so the print; de Sacy «كَمُعْطًى», which does not scan (maʿnāhu ka-muʿṭan). Kept.
- **v. 447 «كسخط ورضا»**: vowelled سُخْطٍ (the maṣdar the commentators mean); de Sacy سَخْطٍ. The print's alif in «رضا» kept.
- **v. 469 «اسم فاعل المعدى»**: so the print; de Sacy «اسْمِ الْفَاعِلِ الْمُعَدَّى». Kept; both scan.
- **v. 470 «ما تعمل فيه»**: so the print; de Sacy «يَعْمَلُ». Kept.
- **v. 475 «وتلو أفعل انصبنه»**: تِلْوَ and the doubled nūn انْصِبَنَّهُ, which the metre needs; de Sacy تِلْوُ and انْصِبَنْهُ.
- **v. 490 «أو خبر اسم»**: خَبَرَ, joined to the ḥāl مُبْتَدَا; de Sacy خَبَرُ.
- **v. 491 «المقتنى والمقتفى»**: so the print; de Sacy without the wāw. Kept.
- **v. 503 «نزرا وردا»**: so the print; de Sacy «وُجِدَا». Kept.

### For the teacher

1. The readings above, above all v. 505, and the vowels of vv. 447, 475 and 490.
2. Lesson 2: the call as something to lean on, with the commentators' remark that it is really a dropped noun described.
3. Lesson 5: what qiyās means for the maṣdars of the three-letter verb (Sībawayh, al-Akhfash).
4. Lesson 9: akhṭab from khaṭuba as the example of afʿal from faʿula (others give akhḍab from khaḍuba).
5. Lesson 12: the count of thirty-six forms and the four forbidden; the grading of the rest is only touched on.
6. Lesson 13: mā of wonder as an indefinite noun with a complete sense (Sībawayh); al-Akhfash and the Kufans named.
7. Lesson 15: who forbade and who allowed the separation.
8. Lesson 16: the al- of the doer as that of the kind.
9. Lesson 20: the example of the two caliphs, al-Nāqiṣ (Yazīd ibn al-Walīd) and al-Ashajj (ʿUmar ibn ʿAbd al-ʿAzīz).
10. Lesson 21: the conditions of masʾalat al-kuḥl as put in one sentence.
11. Four-letter and weak forms outside the print and the Qurʾān are named in transliteration (daḥraja, yāmana).

### Second reading

By a second reader, 27 December 2026. Pp. 149–153 were read anew from the page images (350 dpi, then every line once more at 520–560), and
all 82 verses set beside them letter by letter; de Sacy's vowels (his Arabic pp. 59–70) verse by verse at 300 dpi. Nothing missing, nothing
twice, the verse numbers, page breaks and page fields right. **No change in any verse.** A scansion script of the second reader's own
(tested on lines that do not scan, which it refused) finds rajaz in all 164 hemistichs.

**The places the writer decided are kept:**

- v. 447 سُخْطٍ: right, it is the maṣdar that goes against faʿal; de Sacy's sakhṭ is no usual maṣdar of sakhiṭa.
- v. 475: right three times. The print's «خليلنا» (one tooth short) cannot stand before «بهما»; the line does scan with it, so it is the sense
  that decides, with de Sacy. «انْصِبَنَّهُ» is needed by the metre: with de Sacy's light nūn the last foot is a syllable
  short. «تِلْوَ» fits the verb that follows; «تِلْوُ» (de Sacy) is possible too.
- v. 489 «وقيل»: right; the print's «وقبل» gives no sense.
- v. 490 «خَبَرَ»: right, joined to the ḥāl «مُبْتَدَا».
- v. 503 «وردا»: the print's word, kept; the sense is the same as de Sacy's «وُجِدَا».
- v. 505 «كَلَنْ … الصِّدِّيقِ»: right. The print's «كان ترى» and «التصديق» scan, but the example must have a negation, and a being in whom
  excellence is preferred to itself; de Sacy has both words as we print them.

**More to note about the print and de Sacy** (not in the list above; the text is right in all of them):

- Dots misprinted, clear at 560–900 dpi: v. 442 «ناطراد» for «باطراد», v. 447 «قبابه» for «فبابه», v. 491 «المفتنى» for «المقتنى».
- v. 437 «يعطى اسم مفعول»: vowelled اسْمُ, the deputy of the doer; de Sacy اسْمَ, as the second object. Both can be parsed.
- v. 443 «فعالا»: vowelled فِعَالَا, as v. 444 asks (abā, ibāʾ); de Sacy فَعَالَا.
- v. 458 فَعُلْتُ; de Sacy فَعُلْتَ. No difference in sense.
- v. 459 and v. 461 «وَأَفْعَلٌ» with tanwīn, which the metre needs; de Sacy without.
- v. 478 «تَمَّ»: so the print, and the sense (a complete verb); de Sacy «ثَمَّ».

**The Qurʾān**: all 27 quotations (in the bodies, examples and tasks, with and without a number) were compared with `quran.json`: words, vowels, sura and verse
numbers are right. Two stood without a number and now have it. The two readings other than Ḥafṣ's are beyond doubt: 65:3 «بَالِغٌ أَمْرَهُ» and
39:38 «كَاشِفَاتٌ ضُرَّهُ»; the lesson names no reader. The forms of twelve sound derived verbs were compared with the engine: right.

Changed in `amal.json`:

- Lesson 1, diagram: «إِطْعَامٌ … يَتِيمًا», with the dots that show the words left out of 90:14–15.
- Lesson 3, body: “in one reading, with the tanwīn (al-Zumar 39:38)”; the place was not named.
- Lesson 6, body: “the fourth form of the verb is faʿula” could be taken for form IV (afʿala); now “one form of the bare three-letter verb is left”.
- Lesson 10, body: muwāṣil “one who keeps up a tie with another” (it said “keeps up with”, that is, keeps pace).
- Lesson 13, body: the name of ʿAlī taken away from the verse mā aʿaffa wa-akramā: the attribution is not certain.
- Lesson 16, task: “fa-biʾsa mathwā”, «فَبِئْسَ», as 39:72 has it.
- Lesson 17, body: the place of biʾsamā shtaraw named (al-Baqara 2:90); example 3: “he is named before” was said of knowledge, now “the one
  singled out comes first”.
- Lesson 20, task: “which of the three states” (there are four): asked anew.

#### For the teacher (second reading)

12. Quotations that are not in the print and stay, as well known: the verses ḍaʿīfu l-nikāyati aʿdāʾahu; wa-baʿda ʿaṭāʾika l-miʾata l-ritāʿā
    (al-Quṭāmī); ḍarūbun bi-naṣli l-sayf (Abū Ṭālib); ḥadhirun umūran (some hold this line to be made up); mā aʿaffa wa-akramā; niʿma l-fatātu
    fatātan Hindu; a-lā ḥabbadhā ahlu l-malā; ḥubba bihā maqtūlatan (al-Akhṭal); bal mā zawwadat minhu aṭyabu; and the sayings ammā
    l-ʿasala fa-anā sharrābun, innahu la-minḥārun bawāʾikahā, inna llāha samīʿun duʿāʾa man daʿāhu, mā aḥsana fī l-hayjāʾi liqāʾahā (ʿAmr ibn
    Maʿdīkarib), wa-llāhi mā hiya bi-niʿma l-waladu, al-nāqiṣu wa-l-ashajju. There is no ḥadīth in this part.
13. Lesson 13: “the Kufans” held afʿala of wonder to be a noun: al-Kisāʾī is usually named as the exception (lesson 16 says so for niʿma).
14. Lesson 15: a call between the verb of wonder and its object is called wrong, as in the usual books; some allow it, from a saying of ʿAlī's.
15. v. 437: اسْمُ or اسْمَ.

## Part `tawabi`, lessons 142–158 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 142 of the book.

### What is covered

- Print: Cairo 1896, from the heading «النعت» on p. 153 (PDF 188) to the last verse before «النداء» on p. 156 (PDF 185).
  Headings of the print in this stretch: «النعت», «التوكيد» (p. 153), «العطف», «عطف النسق» (p. 154), «البدل» (p. 155, set
  in the line of its first verse).
- First words «يتبع في الإعراب الأسماء الأول», last words «يصل إلينا يستعن بنا يعن».
- **67 verses, vv. 506–572** of our print, in 17 lessons and 18 passages (one lesson runs over a page break).
- Verse numbers: the verses of pp. 133–153 were counted on the page images from v. 71 on: p. 133 ends with v. 75, 134
  with 97, 135 with 120, 136 with 143, 137 with 165, 138 with 188, 139 with 210, 140 with 232, 141 with 254, 142 with
  277, 143 with 298, 144 with 319, 145 with 343, 146 with 366, 147 with 389, 148 with 413, 149 with 434, 150 with 456,
  151 with 478, 152 with 500; p. 153 has five more (505) before «النعت». So ours = de Sacy − 1 here, as from v. 68.

| Section | Verses | Ours | de Sacy | Print p. |
| --- | --- | --- | --- | --- |
| naʿt | 14 | 506–519 | 507–520 | 153 |
| tawkīd | 14 | 520–533 | 521–534 | 153–154 |
| ʿaṭf (of explanation) | 6 | 534–539 | 535–540 | 154 |
| ʿaṭf al-nasaq | 25 | 540–564 | 541–565 | 154–155 |
| badal | 8 | 565–572 | 566–573 | 155–156 |

De Sacy: Arabic pp. 71–80 = PDF 340–331 (PDF page = 411 − Arabic page). His five-verse numbers (510, 515, 520, 525, 530,
535, 540, 545, 550, 555, 560, 565, 570) fall on the verses above. The two prints have the same verses in the same order.

### How it was checked

- Cairo print read at 330 dpi, doubtful lines again at 600 dpi; de Sacy at 220 dpi, doubtful words at 500 dpi. No
  digital text was used.
- Every hemistich was scanned by a script (rajaz, with its lightened feet) that builds the syllables from our vowels: all
  134 scan, and the two halves of each verse have the same kind of ending. A second script checks that every consonant in
  every Arabic string has its vowel.
- Conventions as in `primers/notes/alfiyya.md`. Naql is written with a bare alif, also after the article: v. 506
  «الَاسْمَاءَ», v. 517 «أَوَ اتْبِعْ» (for أَوْ أَتْبِعْ), v. 541 «أَمَ اوْ», v. 554 «نَفْيًا اوْ … نِدَاءً اوْ», v. 566 «بَعْضًا اوْ»,
  v. 567 «لِلِاضْرَابِ».

### Readings to note

- **v. 507 «فالنعت»**: so the print; de Sacy «وَالنَّعْتُ». Kept.
- **v. 516 «لذكرهن»**: both prints the same.
- **v. 523 «من عم»**: the ʿayn is worn and looks like a hāʾ (هم) at 600 dpi; the sense («fāʿila from ʿamma») and de Sacy
  give «عَمَّ».
- v. 532 «غَيْرُ مَا تَحَصَّلَا»: rafʿ after de Sacy; «غَيْرَ» (exception) is also read.
- v. 533 «وَمُضْمَرُ الرَّفْعِ»: rafʿ after de Sacy; naṣb is also possible (ishtighāl).
- **v. 535 «فذو البيان»**: so the print; de Sacy «وَذُو». Kept.
- **v. 543 «واعطف بواو سابقا أو لاحقا»**: so the print; de Sacy «فَاعْطِفْ بِوَاوٍ لَاحِقًا أَوْ سَابِقَا». Kept; both scan.
- **v. 546 «بفاء … أنه الصله»**: so the print; de Sacy «بِفَا … أَنَّهُ صِلَهْ». Kept; both scan.
- **v. 548 «اعطف إثر همز»**: so the print; de Sacy «بَعْدَ هَمْزِ». Kept.
- **v. 549 «أسقطت الهمزة»**: so the print; de Sacy «حُذِفَتِ». Kept. «خَفَا» is vowelled with fatḥa (khafāʾ shortened); de
  Sacy has a kasra.
- **v. 551 «واضرب بها»**: the print has «واشكك واضرب», which neither scans nor makes a noun for «نمي». We read
  «وَإِضْرَابٌ بِهَا» with de Sacy (an alif dropped in the print).
- **v. 554 «وإثباتا»**: so the print; de Sacy «أَوْ إِثْبَاتًا». Kept; both scan.
- v. 561 «والواو»: the letters are set as «والووا» in the print, a slip of the type.
- **v. 571 «همزا»**: so the print, object of «يلي»; de Sacy «هَمْزٌ». Kept.

### For the teacher

1. The naʿt as khabar-like clause, the three explanations of rajulun ʿadlun, and the tawkīd of the indefinite (Kufans,
   Ibn Mālik) against the Basrans.
2. The sense of «مثل النافلة» (v. 523): both explanations are given.
3. ʿAṭf al-bayān between indefinites (v. 537) and the two places where it is no badal, with al-Farrāʾ's view (v. 539).
4. The senses of aw, and that immā is not itself a particle of ʿaṭf (v. 553).
5. The examples from verse, named without a source beyond the poet where he is well known: the wolf line (v. 512), «يا
   ليت عدة حول كله رجب», al-Marrār's «التارك البكري بشر» (unnamed in the lesson), ʿUmar ibn Abī Rabīʿa, Jarīr,
   «علفتها تبنا», «أوعدني بالسجن».
6. The readings quoted: Ḥamza in al-Nisāʾ 4:1, Ibn Muḥayṣin in al-Baqara 2:6, ʿĀṣim in al-Masad 111:4.
7. Verb forms in Arabic outside the verses and quotations are the usual example sentences (jāʾa, marartu, raʾaytu) or
   sound verbs checked with the engine (dhahaba, inṭalaqa, kallama, ḥaddatha, ikhtaṣama, ḍaraba, akrama, kataba, darasa,
   ḍaḥika).

### Second reading

By a second reader, 27 December 2026. Pp. 153–156 were read anew from the page images (330 dpi, doubtful lines at 600), and all 67
verses set beside them letter by letter; de Sacy's vowels (his Arabic pp. 71–80) verse by verse at 220 dpi, two words at 500.
Nothing missing, nothing twice; page breaks, `page` fields and verse numbers right (the part before ends at v. 505, the part after
begins at v. 573). **No change in any verse.** A scansion script of the second reader's own finds rajaz in all 134 hemistichs (four
of them scanned by hand, where the script does not see a long ā that is not written), with like endings in each verse.

**The places the writer decided are kept:**

- v. 523 «عَمَّ»: right. The print has a closed ring, «هم», at 600 dpi: worn or a wrong letter; fāʿila of hamma would be no tawkīd.
- v. 551 «وَإِضْرَابٌ»: right. «واشكك واضرب بها» does not scan, whether read wa-ḍrib or wa-aḍrib, and «نُمِي» needs a noun.
- vv. 507, 535, 543, 546, 548, 549, 554, 571: the print's words are kept, rightly: each scans and gives good sense. v. 549 «خَفَا»
  with fatḥa is right (khafāʾ “being hidden”; khifāʾ is a cover).
- v. 541 «حَتَّى أَمَ اوْ»: the naql is needed by the metre (de Sacy writes both hamzas, which does not scan).

**More to note about the print and de Sacy** (not in the list above; the text is right in all of them):

- v. 534: the print sets «اما ذاو بيان», with an alif too many (clear at 600 dpi); «ذُو» is needed, with de Sacy.
- v. 510 «وَذَرِبْ»: so the print, with its dot; de Sacy «وَدَرِبْ» (dāl), “practised”. Kept.
- v. 566 «يُلْفَى»: so the print, with one dot; de Sacy «يُلْقَى» (qāf). Kept: “is found”.
- v. 532: de Sacy writes «تَحَصَّلَ» without the alif of the rhyme.

**The Qurʾān**: every place named (46 verses) was looked up in `quran.json`: sura and verse numbers are right, and so are the words
and vowels of the 36 quotations in Arabic (compared by a script) and of those in transliteration. The only difference is the one that
is meant: al-arḥāmi in 4:1. The three readings are beyond doubt and their readers rightly named: Ḥamza (4:1), ʿĀṣim (111:4), Ibn
Muḥayṣin with one hamza (2:6; Ibn ʿAqīl and al-Ashmūnī name him).

**Verses and views**: compared with Ibn ʿAqīl, al-Ashmūnī and Ibn Hishām (Awḍaḥ) on line where found; nothing had to go. The sound verb
forms were compared with the engine: right.

Changed in `tawabi.json`:

- Lesson 6, quiz 3: the explanation was hard to follow; now “the pronoun stands with kull, and ajmaʿūna has none”.
- Lesson 10, body: māta l-nāsu is past, “people have died, even the prophets” (it said “people die”).
- Lesson 12, task: the explanation “rather, they were more” of 37:147 is given to al-Farrāʾ, as in the body, not to “the Kufans”: some of
  them take aw there as a wāw.
- Lesson 14, body: the English of marartu bi-rajulin sawāʾin wa-l-ʿadamu (“a man who and nothing are the same”) was not a sentence.
- Lesson 16, translation of v. 568: the four examples had no English.

#### For the teacher (second reading)

8. Quotations that are not in the print and stay, as well known: jāʾū bi-madhqin hal raʾayta l-dhiʾba qaṭṭ; yā layta ʿiddata ḥawlin kullihi
   rajabu; aqsama bi-llāhi Abū Ḥafṣin ʿUmar; ana bnu l-tāriki l-Bakriyyi Bishrin; bi-sabʿin ramayna l-jamra am bi-thamāni and qultu idh
   aqbalat wa-zuhrun tahādā (both ʿUmar ibn Abī Rabīʿa); jāʾa l-khilāfata aw kānat lahu qadaran (Jarīr; his dīwān has
   «نال الخلافة إذ كانت», with no aw: the grammarians' wording is given); fa-dhhab fa-mā bika wa-l-ayyāmi min ʿajabi; ʿalaftuhā tibnan wa-māʾan bāridan; awʿadanī
   bi-l-sijni wa-l-adāhimi / rijlī; and the sayings marartu bi-rajulin sawāʾin wa-l-ʿadamu (Sībawayh), innahā la-ibilun am shāʾun,
   jālisi l-Ḥasana awi bna Sīrīna. There is no ḥadīth in this part.
9. Lesson 7: dakkan dakkan (89:21) as tawkīd of wording, as Ibn ʿAqīl has it; others take the second as a further crushing, not a
   repetition.
10. Lesson 15: mukhriju l-mayyiti (6:95) joined to yukhriju is Ibn Mālik's own view; others join it to fāliqu l-ḥabbi before it.
11. Lesson 14: the reading al-arḥāmi as proof from “sound prose”: the Basrans explain it otherwise (an oath, or a bāʾ understood).

## Part `nida`, lessons 159–179 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 159 of the book.

### What is covered

- Print: Cairo 1896, from the heading «النداء» on p. 156 (PDF 185) to the last verse before «ما لا ينصرف» on p. 159
  (PDF 182). Headings of the print: «النداء», «فصل» (p. 156), «المنادى المضاف إلى ياء المتكلم», «أسماء لازمت النداء»,
  «الاستغاثة», «الندبة», «الترخيم» (p. 157), «الاختصاص», «التحذير والإغراء», «أسماء الأفعال والأصوات» (p. 158), «نونا
  التوكيد» (p. 159).
- First words «وللمنادى الناء أو كالناء يا», last words «وقفا كما تقول في قفن قفا».
- **76 verses, vv. 573–648** of our print, in 21 lessons and 24 passages (three lessons run over a page break).

| Section | Verses | Ours | de Sacy | Print p. |
| --- | --- | --- | --- | --- |
| nidāʾ | 12 | 573–584 | 574–585 | 156 |
| faṣl (the followers) | 7 | 585–591 | 586–592 | 156–157 |
| joined to the yāʾ | 3 | 592–594 | 593–595 | 157 |
| nouns of the call only | 3 | 595–597 | 596–598 | 157 |
| istighātha | 3 | 598–600 | 599–601 | 157 |
| nudba | 7 | 601–607 | 602–608 | 157 |
| tarkhīm | 12 | 608–619 | 609–620 | 157–158 |
| ikhtiṣāṣ | 2 | 620–621 | 621–622 | 158 |
| taḥdhīr and ighrāʾ | 5 | 622–626 | 623–627 | 158 |
| nouns of the verb and of sounds | 8 | 627–634 | 628–635 | 158–159 |
| the two nūns | 14 | 635–648 | 636–649 | 159 |

De Sacy: Arabic pp. 80–91 = PDF 331–320 (PDF page = 411 − Arabic page). «ما لا ينصرف» begins at his v. 650, our v. 649.
His five-verse numbers fall on the verses above; same verses, same order. For the count of our print before v. 506 see
`tawabi.notes.md`.

### How it was checked

As `tawabi`: the print at 330 and 600 dpi, de Sacy at 220 and 500 dpi; all 152 hemistichs scanned by the script; every
consonant vowelled. Naql with a bare alif: v. 591 «سَعْدَ الَاوْسِ», «وَافْتَحَ اوَّلًا»; v. 593 «وَفَتْحٌ اوْ»; v. 596
«سَبِّ الُانْثَى»; v. 612 «وَمَعَ الَاخِرِ»; v. 636 «شَرْطٍ امَّا».

### Readings to note

The print is less careful in this stretch. Where it does not scan or makes no sense we read with de Sacy:

- **v. 592 «أن يضف»**: the print has the hamza above the alif; the jazm of «يُضَفْ» needs «إِنْ», and so de Sacy.
- **v. 593 «وافتح او كسر»**: so the print, an imperative beside a noun; de Sacy «وَالْفَتْحُ وَالْكَسْرُ». We drop the
  first alif and keep the print's «او»: «وَفَتْحٌ اوْ كَسْرٌ», as most copies have. It scans.
- **v. 594 «ومن اليا والتا عوض»**: the print has a wāw too many (it does not scan); «وَمِنَ الْيَا التَّا عِوَضْ» with de Sacy.
- **v. 606 «ووافقا»**: so the print, with one dot; «وَوَاقِفًا» with de Sacy (the verse is on the pause).
- **v. 623 «دون عطف»**: the print drops the wāw (it does not scan); «وَدُونَ» with de Sacy.
- **v. 635 «كنون اذهبن»**: the print has no yāʾ (it does not scan); «كَنُونَيِ» with de Sacy.
- **v. 648 «وأبدلها»**: the print drops the nūn (it does not scan); «وَأَبْدِلَنْهَا» with de Sacy.

Where the print scans and makes sense it is kept against de Sacy:

- **v. 580** «أزيد بن سعيد» (de Sacy writes ابن): alif left out, ḍamma as de Sacy vowels it.
- **v. 584 «في قريض»** (de Sacy «فِي الْقَرِيضِ»).
- **v. 598 «إذا استغيث اسم منادى»** (de Sacy «إِذَا اسْتَغَثْتَ اسْمُ الْمُنَادَى»).
- **v. 601 «لمندوب»** (de Sacy «لِلْمَنْدُوبِ»); «نُكِّرَ» with shadda (de Sacy «نُكِرَ»; both scan).
- **v. 604 «وغيرها»** (de Sacy «أَوْ غَيْرِهَا»).
- **v. 616 «لم ينو محذوف»** (de Sacy «لَمْ تَنْوِ مَحْذُوفًا»).
- **v. 632 «تنوّن»**, with its shadda in the print: «تُنَوِّنُ» (de Sacy «يُنَوَّنُ»).
- **v. 634 «أجدى»** (de Sacy «أَجْرَى»).
- **v. 636 «أو شرط اما تاليا»**: no alif after «شرط», so «شَرْطٍ», joined to «طَلَبٍ» (de Sacy «شَرْطًا إِمَّا»). Both scan; the
  sense is the same.
- **v. 643 «مسويا»** (de Sacy «مُسْتَوِيَا»).
- **v. 645 «وألفا»**: the print sets «والفا» without the hamza.

Vowels: v. 588 «مَصْحُوبُ أَلْ» after de Sacy (naṣb is also read); v. 596 «خَبَاثِ» with fatḥa (de Sacy has a ḍamma, against
the pattern faʿāli); v. 602 «كَبِئْرِ زَمْزَمٍ» after de Sacy; v. 606 «فَالْمَدُّ» after de Sacy (naṣb also possible); v. 611
«فَوْقُ» after de Sacy; v. 623 «سَتْرُ» with fatḥa, the maṣdar (de Sacy «سِتْرُ»); v. 626 «كَمُحَذَّرٍ», the one warned of,
matching «مُغْرًى بِهِ» (de Sacy has a kasra); v. 637 «مُسْتَقْبَلَا» (de Sacy with kasra).

### For the teacher

1. The readings above, above all vv. 593 and 636 and the seven places mended with de Sacy.
2. Leaving yā out before a common noun or a demonstrative (v. 576), with al-Baqara 2:85 as the Kufans explain it.
3. The order of preference between ḍamma and naṣb with tanwīn (v. 582) and in «يا زيد والغلام» (v. 587); the reading of
   «والطيرُ» outside the Seven.
4. The two explanations of «يا سعد سعد الأوس» (v. 591), Sībawayh's and al-Mubarrad's.
5. Which ways of «يا عبدي» lead to «وا عبديا» and which to «وا عبدا» (v. 607).
6. The forms shortened by us from names (yā Marwa, yā ʿImā, yā Baʿla, yā Hiraq) and the two ways of each.
7. Sībawayh on the tarkhīm of a sentence used as a name (v. 614).
8. The nūn of emphasis: the engine has no such forms. Arabic is given only for forms in the verses (اذهبنّ، اقصدنهما،
   ابرزا، اسعينّ، اخشين، اخشون، قفن، قفا), in the Qurʾān and in the verse quotations; all others (idhhabun, idhhabin,
   iḍribnānni, taḍribinna) stand in transliteration only.
9. In v. 636 «آتيا ذا طلب»: the count of the places where the nūn is required, much used and little.

### Second reading

27 December 2026, by another worker. All four pages read again at 400 dpi (doubtful places at 700–1200 dpi) beside de Sacy pp. 80–91;
the 76 verses stand once each, in order, on the right pages. All 152 hemistichs are rajaz: 150 scanned by a new script, vv. 583a and 614b by hand;
the same script rejects the print's own wording in vv. 593, 594, 623, 635 and 648, so those
places had to be mended.

**No change in the verses.** The writer's choices are right:

- vv. 592, 593, 594, 606, 623, 635, 648 (mended): agreed. Ibn ʿAqīl's text of the verses has the same as ours in 593, 594,
  606, 623, 635 and 648.
- v. 636 «شرط»: the print has no alif, and «شَرْطٍ امَّا» scans and makes sense; kept. De Sacy and Ibn ʿAqīl have «شَرْطًا».

Three slips of the print that the writer had mended without a note (the text was already right):

- **v. 582 «أو نصب»**: the alif of «انْصِبْ» has not printed.
- **v. 613 «فصاعد والخلف»**: the alif of «فَصَاعِدًا» is missing; it scans either way, but the word is a ḥāl.
- **v. 638 «وغير أما»**: the hamza stands above the alif; «إِمَّا» by the sense.

Vowels that differ from de Sacy, not yet noted: v. 595 «يُخَصُّ» (de Sacy «يَخُصُّ»); v. 619 «نَحْوُ» (de Sacy «نَحْوَ»).

Quotations: the 28 places of the Qurʾān compared with the text (all right in words, vowels, sura and verse). The verse
quotations, sayings and views compared with Ibn Mālik's own Sharḥ al-Kāfiya and Sharḥ al-Tashīl, Ibn ʿAqīl, Ibn Hishām's
Awḍaḥ al-masālik, al-Makkūdī and al-Ashmūnī (digital texts, used only for this). Two were changed (lessons 3 and 15).

Changes in the lessons (numbers of this file):

- 2, quiz 1: the explanation says «yā Zaydāni»; al-Zaydāni has al and could not be called.
- 3: ibna is now called the feminine of ibn (it could be read as ibn in naṣb); itbāʿ defined as the vowel of a letter near it, not
  only of the one after it.
- 3: «يا عديا لقد وقتك الأواقي» no longer given to Muhalhil: Ibn Mālik gives it to ʿAdī ibn Rabīʿa mourning
  his brother Muhalhil, others to Muhalhil himself.
- 5, task 3: the other explanation of «والطيرَ» added (joined to «فضلا» in the same verse), as Ibn Hishām and al-Ashmūnī
  explain the reading of the Seven.
- 13, task 1 and quiz 2: the alif of Marwān and of ʿUthmān is the fourth letter, not the fifth.
- 15: «تلو أل» is “coming after al”, not “followed by al” (body and translation).
- 15: the ḥadīth now reads «إنا معاشر الأنبياء لا نورث». The grammarians' wording with «نحن» was denied by some of the
  ḥadīth scholars; Ibn Ḥajar gives «إنا» from al-Nasāʾī.
- 16: al-muḥadhdhar is the thing one is warned of (al-muḥadhdhar minhu): term and translation of v. 626.
- 19, task 1: the example is now «wa-llāhi la-yanṣuru Zaydan»; the old one had the pronoun -nī, which the answer left out.

#### For the teacher (added)

1. Quotations from outside the print that stay: «أصبح ليل»; «ثوبي حجر» (ḥadīth, quoted so by Ibn Mālik); «يا إياك قد كفيتك»;
   al-Aḥwaṣ «سلام الله يا مطر عليها»; «يا عديا»; «فيا الغلامان اللذان فرا»; «إني إذا ما حدث ألما»; Abū l-Najm «أمسك فلانا
   عن فل»; ʿUmar «يا لله للمسلمين» and «إياي وأن يحذف أحدكم الأرنب»; «يا لقومي ويا لأمثال قومي»; «يا للكهول وللشبان
   للعجب»; Imruʾ al-Qays «أفاطم مهلا» and «طريف بن مال»; «اللهم اغفر لنا أيتها العصابة»; «إنا معاشر الأنبياء»; «إذا بلغ الرجل
   الستين»; «أخاك أخاك»; Ibn Mufarrigh «عدس ما لعباد»; «بعين ما أرينك»; «يحسبه الجاهل ما لم يعلما»; al-Aḍbaṭ «لا تهين
   الفقير»; «هيهات العقيق».
2. v. 636: «شَرْطٍ» with the print, or «شَرْطًا» with the other copies.
3. v. 580 «أَزَيْدُ بْنَ سَعِيدٍ»: ḍamma with de Sacy; fatḥa is as good, for the verse allows both.

## Part `fil`, lessons 180–200 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 180 of the book.

### Pages and count

- **Cairo print**: from the heading «ما لا ينصرف» near the foot of p. 159 (PDF 182) to the last verse before the heading
  «الإخبار بالذي والألف واللام» on p. 162 (PDF 179). First words «الصرف تنوين أتى مبينا», last «علق أو بظاهر مؤخر». The
  head of p. 162 is misprinted «١٦٣» (p. 163 has the same number).
- **68 verses, vv. 649–716 of our print**, 21 lessons, 41 passages (`text` entries). The parts of the stretch: ما لا
  ينصرف 649–675 (27), إعراب الفعل 676–694 (19), عوامل الجزم 695–708 (14), فصل لو 709–711 (3), أما ولولا ولوما 712–716 (5).
- **How the number 649 was reached**: the print has 24 lines on every page; its centred headings were counted page by
  page from p. 133 (v. 71 is the 20th line there; v. 75 ends the page). Verses to the end of each page: 134: 97, 135: 120,
  136: 143, 137: 165, 138: 188, 139: 210, 140: 232, 141: 254, 142: 277, 143: 298, 144: 319, 145: 343, 146: 366, 147: 389,
  148: 413, 149: 434, 150: 456, 151: 478, 152: 500, 153: 522, 154: 544, 155: 568, 156: 590, 157: 609, 158: 630, 159: 652,
  160: 675, 161: 698, 162: 719. The headings العلم, الابتداء, الحال, التمييز and البدل stand in the margin beside a verse
  and take no line.
- **Against de Sacy**: his v. 650 is our 649 and his 717 our 716: still ours + 1, as at v. 71 (his extra verse after our
  v. 67), so print and de Sacy have the same number of verses from there to here. Verse for verse the same order.
- **de Sacy**: Arabic pp. 91–100 (Arabic page N = PDF 411 − N, so PDF 320–311).

### How it was checked

- Read from the page images at 300 dpi, doubtful words at 500–900 dpi, de Sacy at 170 dpi. No digital text.
- A second reading, line by line: the image of every printed line was set above our text without its vowels.
- Every hemistich was scanned by a script (rajaz: mustafʿilun with its lightened feet, mafʿūlun and faʿūlun at the end)
  from our vowels. All scan; the script could not judge v. 710 (على «في الِاخ…») and v. 661 («فَالِان…»), which were
  scanned by hand.
- Conventions as in `primers/notes/alfiyya.md`: naql with a bare alif, no long final vowels written, the doubled rhyme letter
  with shadda and sukūn (يَحِقّْ، أَحَقّْ، ظَنّْ، وَيَقِلّْ).
- Verb forms shown in Arabic: from the conjugation engine (checked by script), the verses, or the Qurʾān. Lines of verse
  quoted: Imruʾ al-Qays (ʿUnayza), Maysūn, Ṭarafa, Zuhayr, al-Aʿshā, al-Aḥwaṣ, and two without a poet.
- The Qurʾān verses shown as examples in both parts (110, with their references) and in the grid of the fāʾ were compared by
  script with a digital Qurʾān text (alquran.cloud, `quran-simple`): all agree; 76:4 is given in the reading of Nāfiʿ on
  purpose. **Not checked against a source**: who reads what among the readers, and the lines of verse and ḥadīth.

### Readings to note

- **v. 650 «كيفما وقع»**: so the print, and the metre needs it; de Sacy has «كَيْفَ وَقَعْ», one syllable short.
- **v. 652 «وَوَصْفٌ اصْلِيٌّ»**: naql, as the print's bare alif shows. **v. 653 «الْإِسْمِيَّهْ»**: the hamza of ism must be spoken
  here for the metre; de Sacy writes it so.
- **v. 676 «أو جازم كتسعد»**: print; de Sacy «وَجَازِمٍ كَتُسْعَدُ». We read tasʿadu, active, as is usual.
- **v. 680 «بإذن»**: print; de Sacy «بِإِذًا». **«المستقبلا»** here and in v. 686: we read fatḥa on the bāʾ (mustaqbal, rhyming with
  mūṣalā and muʾawwalā); de Sacy has kasra.
- **v. 683 «فَأَنَ اعْمِلْ»** and **v. 684 «أَوِ الَّا»**: naql, needed by the metre; the print writes «فان أعمل», «أوالا».
- **v. 687 «وستره حتم وجب»**: so the print, clear at 500 dpi; de Sacy and most copies «وَسَِتْرُهَا حَتْمٌ نَصَبْ» (“an, its hiding
  being binding, gives naṣb”). Kept: it scans and makes sense with أن as a delayed subject. The teacher should decide.
- **v. 689 «تسقط الفا»**: we read tasquṭi, with the fāʾ as doer; de Sacy tusqiṭi.
- **v. 693 «تنصبه ان»**: print, without a hamza on ان; de Sacy «نَصَبَهُ أَنْ». Read تَنْصِبُهُ أَنْ.
- **v. 698 «شرطا قدما»**: print; de Sacy «شَرْطٌ قُدِّمَا». Kept, as in apposition to fiʿlayni.
- **v. 701 «واقرن»**: we read ḍamma on the rāʾ; de Sacy kasra (both are used).
- **v. 704 «لفعل»**: print; de Sacy «بِفِعْلٍ». «وَجَزْمٌ اوْ» and «وَاوٍ انْ» with naql, as printed.
- v. 662 «نَحْوُ» as de Sacy; v. 666 «كَهِنْدَ» as a diptote, as de Sacy; v. 668 «كَأَحْمَدٍ» declined for the metre.

### For the teacher

1. The readings of vv. 687, 698 and 693 above.
2. Lesson on the adjective: ajdal, akhyal and afʿā and the sense felt behind them.
3. Lesson on ʿadl: ukhar turned from al-ukhar (the majority) or from ākhar; the turned numbers above four.
4. Lesson on names: faʿāli in the Ḥijāz and with Tamīm, and that most of Tamīm fix those ending in rāʾ.
5. Lesson on constraint: the reading salāsilan (Nāfiʿ, al-Kisāʾī and others) and who allows barring a declined noun.
6. The cause of the rafʿ of the muḍāriʿ, given as Ibn Mālik has it (tajarrud).
7. The readings quoted: 5:71 (takūna/takūnu), 2:214 (yaqūla/yaqūlu, Nāfiʿ), 2:284 (three), 19:6 (yarithnī: Abū ʿAmr,
   al-Kisāʾī), 40:37 (fa-aṭṭaliʿa: Ḥafṣ), 80:4 (ʿĀṣim), 2:233 (yutimmu, outside the ten).
8. al-Aʿshā's line as preference of the condition after an oath, and the Basran explanations.

### Second reading

By a reader who did not write the part, 27 December 2026.

**The text.** Pp. 159–162 (PDF 182–179) rendered anew at 300 and 450 dpi and read letter by letter beside every line: all 68 verses are there
once, in the order of the print, on the right page, with nothing skipped between two lessons; no letter had to be changed. The lines counted
again (p. 160: 23 verses and a heading, p. 161: 23 and a heading, p. 162: 18 up to the third heading) agree with vv. 649–716, and de Sacy's
numbers (650, 655 … 715) with ours + 1. A new scansion script (not the writer's) read the 136 hemistichs from our vowels: all scan as rajaz,
vv. 661 and 710 among them.

**The places judged.** The writer's choices stand:

- v. 687 «وستره حتم وجب»: the wāw and jīm of «وجب» are plain in the print; it scans and can be construed (the fronted baʿda fā … is the predicate
  of an, “and its hiding is binding, a duty”). Kept. The loss is one of sense: the word that says naṣb is gone, and it is only understood.
- v. 693 «تنصبه ان»: kept; tanṣibuhu in rafʿ is right by v. 700 (the condition ʿuṭif is a past verb).
- v. 698 «شرطا قدما»: kept; a badal of fiʿlayni, as the notes have it. De Sacy's sharṭun begins a new sentence.
- vv. 650, 652, 653, 676, 680, 683, 684, 689, 701, 704: kept.

Two differences from de Sacy that were not noted: **v. 682** he has «وَإِنْ عَدِمْ», active; ours is «عُدِمْ», the usual reading, and it rhymes with
«الْتُزِمْ». **v. 683** he has «نَفْيٍ كَانَ» with tanwīn; ours, «نَفْيِ كَانَ», is what the rule needs (the denial of kāna). Both scan both ways.

**The Qurʾān.** Every place named, in the examples, the grids and the text, compared with `quran.json`: words, vowels, sura and verse are right,
but for the spelling of 15:7 (below).

Changed in `fil.json`:

- **Tasks: the Arabic line gave the answer away** in nineteen tasks. The answer now stands in `answerArabic`, and `arabic` has the Arabic of the
  question (words in pause, a gap with the verb in brackets, or the sentence to be changed), or is left out: “Ṣarf, the alif of the
  feminine …” 1 and 3, “The adjective on the weight of afʿal” 1, “ʿAdl with the adjective” 3, “The ultimate plural …” 1, “The proper name:
  compound …” 1, “The proper name: foreign …” 1, “The diptote ending in yāʾ …” 1, “Idhan” 1 and 2, “Naṣb after fāʾ and wāw” 1 and 2, “Jazm when the fāʾ is
  dropped …” 1, “An after a pure noun …” 1, “The two verbs of the condition …” 1 and 2, “A verb joined to the condition …” 1 and 2, “Ammā” 1. In
  “Idhan” 1 the Arabic also lacked the first of the two sentences, in “The two verbs …” 1 the first and the fourth.
- “The muḍāriʿ in rafʿ …”, paragraph 3: lam and lan stood among the words after which the verb “stays marfūʿ”; now they stand apart, as
  they govern the verb themselves.
- “Idhan”, paragraph 3: “in both places where this occurs” was wrong: al-Aḥzāb 33:16 (wa-idhan lā tumattaʿūna) is a third. Now “where this
  occurs, as in …”.
- “Idhan”, paragraph 2: “If something leans on it from before” → “If what follows it leans on something before it”.
- “Idhan”, paragraph 4: “with nūn by most grammarians” was too much: that most write it with alif is reported as well. Now both ways, without
  a count.
- “Idhan”, task 2: the question asked for “a verb of supposing him truthful”, the answer has taṣduqu. The question now names taṣduq.
- “Naṣb after fāʾ and wāw”, paragraph 1: the examples show three kinds (denial, question, wish), not “most of them”.
- “Condition and oath together”, paragraph 4: the view was given to “the Kufans”; it is al-Farrāʾ's, whom Ibn Mālik follows.
- “Lawlā and lawmā …”: al-Ḥijr 15:7 written «لَوْمَا», in one word, as in the muṣḥaf (and lawmā in the text).
- Quiz: in “Ṣarf …” 6 the question “A noun that needs two causes resembles …” → “A noun in which two of the causes meet …”; in “The adjective on
  the weight of afʿal” 1 the wrong option “is not used” was right too (an adjective on afʿal without a feminine is barred as well) → “is itself
  declined”.

#### For the teacher

Points 1–8 above stay. Added or made more exact:

9. vv. 687, 693, 698: the print is kept; may the lesson on the fāʾ name the common reading «وَسَتْرُهَا حَتْمٌ نَصَبْ» beside it?
10. **Lines of verse from common knowledge**, all left in, since wording and poet (where one is named) are well known: “idhā qālat Ḥadhāmi” (no
    poet named), ʿUnayza (Imruʾ al-Qays), “wa-lubsu ʿabāʾatin” (Maysūn), “aḥḍura l-waghā” (Ṭarafa), “wa-in atāhu khalīlun” (Zuhayr), “wa-man
    yaqtarib minnā” (no poet named), “fa-ṭalliqhā” (al-Aḥwaṣ), “la-in munīta binā” (al-Aʿshā). Also the proverb of al-Muʿaydī.
11. **Ḥadīth**: ṣalātu l-layli mathnā mathnā; man yaqum laylata l-qadr … ghufira lahu; ammā baʿdu, mā bālu rijālin; hallā bikran. Shortened, and
    without a source named.
12. **Readers**: read again and left as they are; none was checked in a book of the qirāʾāt: 76:4 (Nāfiʿ, al-Kisāʾī: salāsilan), 2:214 (Nāfiʿ), 2:284
    (rafʿ ʿĀṣim and Ibn ʿĀmir, jazm the rest of the seven, naṣb handed down from Ibn ʿAbbās), 19:6 (Abū ʿAmr, al-Kisāʾī), 40:37 (Ḥafṣ), 80:4 (ʿĀṣim), 5:71
    and 2:233 (no reader named).
13. **Views given to a grammarian whom the print does not name**: al-Farrāʾ and the Kufans (tajarrud); al-Akhfash and Abū ʿAlī al-Fārisī (barring a
    declined noun in verse); al-Kisāʾī (jazm after a prohibition); al-Farrāʾ (the condition preferred after an oath); Sībawayh (idhmā a particle; law; anna
    after law a subject).

### Quiz questions stand alone (27 December 2026)

21 prompts reworded so that each is clear by itself (options, their order and the answers unchanged):

- 1-7: Which bars alone, besides the alif of the feminine? → Which cause bars a noun from ṣarf alone, besides the alif of the feminine?
- 3-3: According to the verse these weights run… → According to the verse the turned numbers of the kind of mathnā and thulāth run…
- 3-6: The turned numbers are used… → Turned numbers such as mathnā are used…
- 11-4: Aw has this effect when it means… → Aw has the muḍāriʿ in naṣb after it when it means…
- 12-2: Which of these is not among the requests? → Which of these is not among the requests that a fāʾ with naṣb may answer?
- 13-2: After which is there no such jazm? → After which of these is the verb not majzūm when the fāʾ is dropped?
- 14-2: A “pure” noun here is one that… → A “pure” noun, to which a verb with an is joined, is one that…
- 14-5: Naṣb by a dropped an outside these places is… → Naṣb by a dropped an, outside the places that Ibn Mālik lists, is…
- 15-3: The first of the two verbs is called… → After a conditional word stand two verbs; the first is called…
- 16-3: An answer needs the fāʾ when… → The answer of a condition needs the fāʾ when…
- 16-4: Which answer needs no fāʾ? → Which answer of a condition needs no fāʾ?
- 16-5: What may stand in place of the fāʾ? → What may stand in place of the fāʾ before the answer of a condition?
- 16-6: That idhā stands before… → The idhā of surprise, in the answer of a condition, stands before…
- 17-2: Between condition and answer the joined verb has… → A verb joined between the condition and the answer has…
- 17-3: Rafʿ is impossible between the two because… → A verb joined between the condition and the answer cannot have rafʿ, because…
- 18-3: If a subject stands before both, one prefers… → If a subject stands before both an oath and a condition, one prefers the answer of…
- 18-4: Why may the oath be passed over there? → When a subject stands before an oath and a condition, why may the oath be passed over?
- 20-2: The fāʾ stands on… → The fāʾ of ammā stands on…
- 20-4: The fāʾ is commonly left out with… → After ammā the fāʾ is commonly left out with…
- 20-5: In Āl ʿImrān 3:106 one understands… → In Āl ʿImrān 3:106, after ammā, one understands…
- 21-2: The noun after this lawlā is… → When a noun follows lawlā, that noun is…

## Part `adad`, lessons 201–227 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 201 of the book.

### Pages and count

- **Cairo print**: from the heading «الإخبار بالذي والألف واللام» on p. 162 (PDF 179) to the last line of p. 167 (PDF 174);
  the next page opens with the heading «التصغير» (p. 168, PDF 173), where this part stops. First words «ما قيل أخبر عنه
  بالذي خبر», last «وكل ما ضاهاه كالعلندى».
- **116 verses, vv. 717–832 of our print**, 27 lessons, 55 passages. By heading: الإخبار بالذي 717–725 (9), العدد 726–745
  (20), كم وكأي وكذا 746–749 (4), الحكاية 750–757 (8), التأنيث 758–770 (13), المقصور والممدود 771–777 (7), كيفية تثنية المقصور
  والممدود وجمعهما تصحيحا 778–790 (13), جمع التكسير 791–832 (42). The next part begins with v. 833.
- Verses to the end of each page: 162: 719, 163: 742, 164: 763, 165: 785, 166: 808, 167: 832 (the count from the start of
  the book is in `fil.notes.md`).
- **Against de Sacy**: his v. 718 is our 717, his 833 our 832: ours + 1 throughout, same verses, same order.
- **de Sacy**: Arabic pp. 100–116 (PDF 311–295; Arabic page N = PDF 411 − N).

### How it was checked

As for `fil`: page images at 300 dpi, doubtful words at 500–900 dpi; a second reading with every printed line above our
unvowelled text; every hemistich scanned by script. The script could not judge v. 746 («فِي الِاسْتِفْهَامِ») and v. 796
(«أَغْنَاهُمُ», the mīm lengthened in reciting), scanned by hand. Verb forms in Arabic come from the engine, the verses or the
Qurʾān; the plurals, duals and numbers are nouns, typed. The Qurʾān quotations were compared with a digital text; the readings of the
seven named in the lessons (18:25, 2:168) were not checked against a source (see `fil.notes.md`).

### Readings to note

The print is wrong, and we read with de Sacy:

- **v. 727 «في لضد»**: an alif has dropped out; «فِي الضِّدِّ».
- **v. 731 «فعلت فاعل قصدا»**: one fāʾ has dropped out (no second fāʾ at 900 dpi; the lām is broken too); «فَافْعَلْ» (found at
  the second reading).
- **v. 743 «بما تنوي يقي»**: clearly two dots at 900 dpi; the rhyme (أَضِفِ) and the sense need «يَفِي».
- **v. 764 «في مباني الأول»**: the last yāʾ is missing; «الْأُولَى» (the first, short alif), as the rhyme with الطولى needs.
- **v. 803 «ذو اضطرار فعله»**: “by constraint”, against the fact, since quḍāt and rumāt are regular; «ذُو اطِّرَادٍ».
- **v. 831 «كحيزبون»**: the second letter is blotted and could be read as a hāʾ; the word is ḥayzabūn.

The print differs from de Sacy, and is kept:

- v. 725 «يكن» (يَكُ); v. 738 «فما فوق» (وَمَا); v. 747 «تجره» (يَجُرَّهُ); v. 749 and heading «كأي» (كَأَيِّنْ; the metre is the same);
  v. 756 «في لفظ عرف» (فِي نَظْمٍ); v. 758 «أو ألف» (وَأَلِفْ); v. 774 «قبل آخر» (قَبْلَ الْآخِرِ); v. 777 «مجمع» (يُجْمَعُ); v. 788 «فكلا»
  (وَكُلًّا); v. 807 «المعل» (الْمُعْتَلِّ); v. 812 «أو أنثييه» (وَأُنْثَيَيْهِ).
- **v. 752 «كابنين»**: print and de Sacy; many copies have «بِابْنَيْنِ».
- **v. 785 «وتاء ذي التاء الزمن»**: with the full «التاء» the verse scans only with a joining hamza, ilzamanna, and so de Sacy
  vowels it. Other copies: «ذِي التَّا أَلْزِمَنَّ».

Vowels of ours that differ from de Sacy's:

- v. 730 «عَشْرَهْ» (quiet shīn, for the metre); v. 770 «وَمُطْلَقَ الْعَيْنِ … مُطْلَقَ فَاءٍ فَعَلَاءُ» (ḥāl; de Sacy muṭlaqu, and faʿilāʾ, which does
  not fit janafāʾ, ʿusharāʾ, siyarāʾ); v. 787 «مُخْتَتَمًا» (mukhtatiman); v. 802 «وَنَحْوِ كُبْرَى» (joined to li-fuʿlatin; de Sacy naḥwu);
  v. 804 «وَهَالِكٍ» (hālikun); v. 805 «فِي فَعْلٍ وَفِعْلٍ» and v. 810 «وَفِعْلٌ مَعَ فُعْلٍ» (de Sacy the other way round: the sense is the same);
  v. 814 «يُخَصُّ» (yakhuṣṣu).
- Naql, written with a bare alif: v. 722 «بِأَجْنَبِيٍّ اوْ», v. 747 «وَأَجِزَ انْ», v. 782 «بِوَاوٍ اوْ», v. 793 «اسْمًا ايْضًا», v. 797 «ثَالِثٍ افْعِلَةُ»,
  v. 798 «فَعَالٍ اوْ … تَضْعِيفٍ اوْ», v. 800 «لَامٍ اعْلَالًا», v. 822 «ذَا تَاءٍ اوْ», v. 826 «الَاخِرَ», v. 831 «احْذِفِ انْ».

### For the teacher

1. The six corrected readings above, first of all v. 803.
2. Informing by alladhī and by al: the four conditions, and the showing of the pronoun (al-ḍāribuhu anā Zaydun).
3. Number: khamsata ʿasharuka as a poor usage; ithnatay ʿashrata asbāṭan (7:160); the ways of saying “one of twelve”.
4. Kadhā and min (v. 749): the verse seems to allow it for both words; the lesson says the commentators find it only with
   kaʾayyin.
5. The grids of the weights of the two alifs: the example words not in the verses (ʿaqrabāʾ, qiṣāṣāʾ, qurfuṣāʾ, qāṣiʿāʾ, mashyūkhāʾ,
   barāsāʾ, qarīthāʾ, ḥarūrāʾ, janafāʾ, ʿusharāʾ, siyarāʾ) are the ones usual in the science, and their senses.
6. The dual of riḍā given as riḍawāni; of samāʾ both ways.
7. Broken plurals: which are called regular, frequent and heard, above all fuʿūl for faʿal, fiʿlān, and fawāʿil for fāris.
8. The last lesson: alādd and yalādd; sarānid and sarādin; ḥazābīn.

### Second reading

By another worker, 27 December 2026: pp. 162–167 at 300 dpi (doubtful words at 600–900), de Sacy pp. 100–116 at 250 dpi, every verse
letter by letter; vv. 717–832 stand in the lessons once each, in order; every hemistich scans as rajaz (script; v. 796 by hand).

**The places judged.** Corrected readings, all right: v. 727 «في لضد» (the alif is missing in the print), v. 743 «يَفِي» (print يقي;
the rhyme with أَضِفِ), v. 764 «الْأُولَى» (rhyme with الطولى), v. 803 «اطِّرَادٍ» (print clearly اضطرار; de Sacy اطراد; the next half,
«وشاع نحو كامل», sets a second regular plural beside it, and quḍāt, rumāt are the rule), v. 831 «كحيزبون» (blotted, no other word). Kept, all
right: v. 749 «كأي» (the same word and metre as kaʾayyin), v. 785 «ذي التاء الزمن», ilzamanna, which scans and is de Sacy's reading.
**New: v. 731**, print «فاعل» for «فافعل»: our text already had the right word, but the note was missing.

**Differences from de Sacy that were not noted** (our text kept): v. 789 «وَزُبْيَةٍ» as the print (de Sacy zunya); v. 793 «لِفَعْلٍ» (de Sacy
li-fiʿlin, against the rule: aflus, abḥur); v. 801 «جَمْعًا لِفُعْلَةٍ» as the print (de Sacy «لفعلة جمعا»).

**Corrections in the file** (no change in any `original`):

- v. 771, translation: “(that is sound)” taken out: the noun of the verse is the sound one, its match the weak one.
- v. 810, translation: “nor is it doubled” for “or it is not doubled”, which said the opposite.
- Akwāb (56:18): kūb is on fuʿl, so afʿāl is its rule; “its middle letter being weak” is the reason for faʿl only.
- The grid of the echo: the caption said “in pause” of the forms of ayy, which are given with their full iʿrāb.
- The plural with alif and tāʾ: “the alif is not dropped but turned” for “nothing is dropped” (the tāʾ is, two lines on).
- A task: rukkāʿ taken out as a plural of rākiʿ (not certain in usage; its Arabic had only rukkaʿ).
- Tasks: in 38 the Arabic of the answer moved to `answerArabic`; 28 of these now have the Arabic of the question in `arabic`. In 8
  the Arabic is that of the question and stays.

**Quotations.** All the Qurʾān quotations compared with the digital text, vowels, sura and verse: right. Variant readings: 18:25 «ثلاث مائة
سنين» without tanwīn, Ḥamza and al-Kisāʾī, is beyond doubt and stays; 2:168 with quiet ṭāʾ names no reader. There is no ḥadīth in this
part.

**For the teacher, besides the list above:**

1. The one line of verse from general knowledge: «أتوا ناري فقلت منون أنتم * فقالوا الجن قلت عموا ظلاما» (the lesson on man), the grammarians'
   well-known proof, given without a poet; it is also told with ṣabāḥā.
2. Views named without the print: Sībawayh on khamsata ʿasharuka (a poor usage); the Kufans on khamsatu ʿasharika and on lengthening the
   maqṣūr; Hudhayl's jawazāt; the Ḥijāz and Tamīm on man Zaydan.
3. ʿAqrabāʾ is explained as a place; some commentators give “female scorpion”.

### Quiz questions stand alone (27 December 2026)

56 prompts reworded so that each is clear by itself (options, their order and the answers unchanged):

- 1-1: In the answer the word one was asked about becomes… → When one informs by alladhī, the word one was asked about becomes…
- 1-2: What takes the place the word has left? → When one informs about a word by alladhī, what takes the place the word has left?
- 1-3: Alladhī in the answer is… → In the answer that informs by alladhī, alladhī itself is…
- 1-5: For Hind, one uses… → To inform about Hind, one uses…
- 1-6: The pronoun in the ṣila has the iʿrāb of… → When one informs by alladhī, the pronoun in the ṣila has the iʿrāb of…
- 2-1: The word informed about must be able to be… → A word informed about by alladhī must be able to be…
- 2-2: The tamyīz is shut out because it… → One cannot inform about a tamyīz by alladhī, because it…
- 3-2: The gender is judged by… → With the numbers three to ten the gender is judged by…
- 3-4: It is for the most part a plural of… → The plural after three to ten is for the most part a plural of…
- 4-5: Both parts are fixed on… → The two parts of the numbers thirteen to nineteen are fixed on…
- 5-6: Which number is not made muḍāf in this way? → Which of the compounded numbers is not made muḍāf?
- 6-4: In that sense the iḍāfa is… → In thālithu thalāthatin the iḍāfa is…
- 7-6: “In its two states” means… → “In its two states”, said of the numeral on fāʿil, means…
- 8-4: Its specifier may be… → The specifier of the kam that informs may be…
- 9-1: Ḥikāya in this chapter is… → Ḥikāya, the echo with ayy and man, is…
- 9-5: To “a girl came” one answers… → To “a girl came” one answers, with man in pause…
- 9-6: In the dual of the feminine the nūn before the tāʾ is… → In the echo of a feminine dual with man, the nūn before the tāʾ is…
- 9-7: For a plural of women one says… → To echo a plural of women with man, in pause, one says…
- 10-2: In connection, man… → As an echo in connection, man…
- 11-3: It is known, among other things, by… → That a word like katif is feminine is known, among other things, by…
- 12-4: Which word of the verse is on fiʿlā? → Which of these words is on fiʿlā?
- 12-6: Other weights than the twelve are, for the poet… → Weights of the short alif of the feminine other than the twelve are, for the poet…
- 14-2: The noun is maqṣūr by rule when its sound match has before the end… → A noun is maqṣūr by rule when its sound match has before the end…
- 14-5: Al-ḥijā and al-ḥidhāʾ are known by… → That al-ḥijā is maqṣūr and al-ḥidhāʾ mamdūd is known by…
- 15-1: In a maqṣūr of more than three letters the alif becomes… → In the dual, the alif of a maqṣūr of more than three letters becomes…
- 15-3: ʿAṣā gives… → In the dual ʿaṣā gives…
- 15-4: Ṣaḥrāʾ gives… → In the dual ṣaḥrāʾ gives…
- 15-6: In qurrāʾ the hamza stays because it is… → In the dual of qurrāʾ the hamza stays because it is…
- 16-2: What is kept as a sign of the alif? → In the sound masculine plural of a maqṣūr, what is kept as a sign of its alif?
- 16-4: In the plural with alif and tāʾ the alif is… → In the plural with alif and tāʾ the alif of a maqṣūr is…
- 17-1: Jafna gives… → In the plural with alif and tāʾ jafna gives…
- 17-2: Ghurfa may give… → In the plural with alif and tāʾ ghurfa may give…
- 17-3: The following is barred in dhirwa because of… → In the plural of dhirwa the middle letter may not follow the vowel of the first, because of…
- 20-6: Ḥijja “year” has… → The plural of ḥijja “year” is…
- 21-2: Kāmil, of a sound end, has… → Kāmil, of a sound end, has the plural…
- 22-3: Raqaba, faʿal with tāʾ, has… → Raqaba, faʿal with tāʾ, has the plural…
- 22-7: The noun rumḥ “spear” gives… → In the plural the noun rumḥ “spear” gives…
- 23-1: Faʿil, as kabid, mostly has… → Faʿil, as kabid, mostly has the plural…
- 23-2: “Whatever the vowel of its fāʾ” takes in… → Fuʿūl is regular in a faʿl “whatever the vowel of its fāʾ”; this takes in…
- 23-3: Ghulām, a fuʿāl, has… → Ghulām, a fuʿāl, has the plural…
- 23-5: Dhakar gives, on the weights of this lesson,… → On the weights fuʿūl, fiʿlān and fuʿlān, dhakar gives…
- 23-6: Qaḍīb on this lesson's weight gives… → On one of the weights fiʿlān and fuʿlān, qaḍīb gives…
- 24-3: Afʿilāʾ takes over when the end is… → Afʿilāʾ takes over from fuʿalāʾ when the end is…
- 25-5: Ṣaḥrāʾ may give… → In the plural ṣaḥrāʾ may give…
- 26-2: From a word of five root letters one drops… → In the plural of a word of five root letters one drops…
- 26-3: Safarjal gives… → In the plural safarjal gives…
- 26-4: In khadarnaq the nūn may go because it is… → In the plural of khadarnaq the nūn may go because it is…
- 26-5: An added letter is kept when it is… → In the plural of a word of four root letters an added letter is kept when it is…
- 26-6: ʿUṣfūr gives… → In the plural ʿuṣfūr gives…
- 27-2: The mīm is kept because it… → In the plural of mustadʿin the mīm is kept because it…
- 27-3: Hamza and yāʾ have the mīm's right when they… → When additions are dropped for the plural, hamza and yāʾ have the mīm's right to stay when they…
- 27-4: Ḥayzabūn gives… → In the plural ḥayzabūn gives…
- 27-5: In sarandā one may drop… → In the plural of sarandā one may drop…
- 27-6: The choice there comes from the fact that the two additions are… → In the plural of sarandā one may choose what to drop, because the two additions are…
- 4-1: In eleven to nineteen the ten… → In the numbers eleven to nineteen, what does the ten do with the gender of the noun counted?
- 4-2: The unit of thirteen to nineteen… → In the numbers thirteen to nineteen, what does the unit do with the gender of the noun counted?

## Part `tasghir`, lessons 228–245 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 228 of the book.

### What is done

Pp. 168–171 of the Cairo print, from the heading «التصغير» (p. 168) to the last verse before «التصريف» (p. 171):
**vv. 833–914** (82 verses), 18 lessons, 20 passages. First words «فعيلا اجعل الثلاثي», last words «وقف إذا ما كان
غير ألف».

| Chapter (heading in the print) | Page | Our verses | de Sacy | Count |
| --- | --- | --- | --- | --- |
| التصغير | 168 | 833–854 | 834–855 | 22 |
| النسب (heading at the foot of 168) | 169–170 | 855–880 | 856–881 | 26 |
| الوقف | 170 | 881–899 | 882–900 | 19 |
| الإمالة | 170–171 | 900–914 | 901–915 | 15 |

**The count**: every verse of the print from v. 72 to p. 167 was counted line by line on the page images (each page's
lines boxed and numbered, headings set apart): p. 133 ends at v. 75, p. 138 at v. 188, p. 167 at v. 832, so the
diminutive begins at our v. 833. De Sacy numbers it 834. Our number is therefore still de Sacy's − 1 here, and stays so
to the end of the poem: between v. 68 and the end the two have the same number of verses. (Per page, verses: 133: 24,
134: 22, 135: 23, 136: 23, 137: 22, 138: 23, 139: 22, 140: 22, 141: 22, 142: 23, 143: 21, 144: 21, 145: 24, 146: 23,
147: 23, 148: 24, 149: 21, 150: 22, 151: 22, 152: 22, 153: 22, 154: 22, 155: 24, 156: 22, 157: 19, 158: 21, 159: 22,
160: 23, 161: 23, 162: 21, 163: 23, 164: 21, 165: 22, 166: 23, 167: 24, 168: 22, 169: 24, 170: 22 with v. 900,
171: 23.)

### How it was checked

- The Cairo pages read at 400 dpi in strips, doubtful words at 600 dpi; de Sacy (Arabic pp. 116–127 = PDF 295–284) at
  200 dpi, compared verse by verse. No digital text used.
- Vowels ours, after the metre and de Sacy. A script scanned every hemistich of the 170 verses of `tasghir` and `tasrif`
  as rajaz (feet – – ∪ –, ∪ – ∪ –, – ∪ ∪ –, ∪ ∪ ∪ –; last foot also – – –, ∪ – –): all scan. A second script checked that
  every consonant in every Arabic field of the lessons has its vowel.
- Conventions as in `primers/notes/alfiyya.md`: a hamza dropped for the metre is a bare alif (تَأْنِيثٍ اوْ، تَنْوِينًا اثْرَ).
- Verb forms in Arabic come from the conjugation engine (ḍaraba, ḥaḍara, sallama, ʿallama), the verses, or the Qurʾān;
  nouns (diminutives, nisbas, plurals) are typed examples, as in the lessons on the noun; other weak verbs are in
  transliteration only.

### Readings to note

- **v. 833 «في قذى»**: so the print (written قذا); de Sacy «مِنْ قَذَى». Kept; the word spelt قَذَى.
- **v. 842 «فعلانا … كزعفرانا»**: so the print; de Sacy «فَعْلَانِ … كَزَعْفَرَانِ». Kept.
- v. 846 «لِينًا»: de Sacy's vowel; many copies read «لَيْنًا». v. 850 «يُصَغِّرُ» (de Sacy jussive).
- **v. 855 «تليه»**: the print; de Sacy «يَلِيهِ». Kept. So too v. 914 «تليه» (de Sacy «يَلِيهِ»).
- **v. 857 «فقلبها»**: the print; de Sacy «وَقَلْبُهَا». v. 860 «في اليا»: de Sacy «بِالْيَا». v. 871 «أو ما له»: de Sacy
  «وَمَا لَهُ». Kept as printed.
- v. 861: the three patterns are vowelled with de Sacy «وَفُعِلْ وَفَعِلٌ … وَفِعِلْ»; most copies recite «وَفَعِلْ وَفُعِلٌ». The
  unvowelled print allows both and the rule is the same.
- v. 869 «يَنَالُ» (de Sacy); «يُنَالُ» in other copies. v. 876: the print dots the end of «ثانيه» as ة; read ثَانِيهِ.
- **v. 881 «وقفا وتلو»**: the print drops the wāw («وقفا تلو»), clear at 600 dpi. The hemistich does not scan without it:
  «وَتِلْوَ» with de Sacy.
- **v. 884 «ثبات»**: the print; de Sacy «ثُبُوتٍ». Kept.
- v. 887 «مُضْعِفَا»: the metre needs it (not mudaʿʿifā); so de Sacy.
- **v. 892 «وقلّ ذا»**: the print has «وقيل ذا» with two dots. It scans, but «وغير ذين بالعكس انتمى» (“the others the
  reverse”) needs «قَلَّ»; read with de Sacy.
- v. 896 «مَ اقْتَضَى»: the print writes «ما اقتضى»; the verse is about the dropping of that alif (de Sacy «مَ»).
- **v. 907 «ما يكفّ»**: the print has «تكف»; «متصل … فصل» are masculine, so «يَكُفُّ» with de Sacy. «بَعْدُ» ours, de Sacy
  «بَعْدَ».
- v. 909: the print splits «كغار ما لا أجفو»; read «كَغَارِمًا لَا أَجْفُو».
- v. 911 «كعمادا وتلا»: the print; de Sacy «كَعِمَادَ أَوْ تَلَا». Kept.

### For the teacher

1. The readings above, above all vv. 881, 892 and 907 (against the print).
2. “The Arabs …”, the irregular forms given from the common stock of the science (mughayribān, ruwayḥa, imriʾī, duhrī),
   and mā as a name: muwayy (v. 849).
3. The lesson on the tāʾ: that only tā, not tī, was made small (v. 854).
4. Restoring lost letters: Sībawayh and al-Akhfash on shiya, Sībawayh and Yūnus on bint and ukht.
5. The pause: the readers named for hādī (Ibn Kathīr), the open tāʾ of شجرت, and the hāʾ of iqtadih and yatasannah.
6. The imāla: the examples of what stops it, and the rule that a cause in another word does nothing while a stopper may
   act from outside (v. 910; commentators differ on the examples).

### Second reading

27 December 2026. Pages 168–171 rendered again at 400 dpi (vv. 861, 881, 892, 907, 909, 913 at 700 dpi), de Sacy pp. 116–127
at 200 dpi.

- **The text**: all 82 verses compared letter by letter with the print: 22 on p. 168, 24 on p. 169, 22 on p. 170, 14 on
  p. 171; none missing, none twice, every page number right. No letter or vowel of `text[].original` had to be changed.
  Every hemistich scanned with a new script (tried first on broken lines, such as v. 881 without its wāw, which it
  refuses): all 164 are rajaz.
- **The places the first writer named**: v. 861 both orders of the vowels scan and give the same rule, de Sacy's kept;
  v. 881 «وَتِلْوَ» right, the print's line does not scan; v. 892 «وَقَلَّ» right, though «وقيل» scans: the second half («بالعكس»)
  needs “rare” to be the reverse of something; v. 907 «يَكُفُّ» right: «تكف» would also scan and can be defended (the letter
  taken as feminine), but «متصل» and «فصل» are masculine, and «تكف» stands at the end of the line before, from where it was
  probably repeated.
- **Vowels where we leave de Sacy**, not in the list above, all right: v. 853 لَحَاقُ (his لِحَاقُ), v. 856 وَمِثْلَهُ (his
  وَمِثْلُهُ: it is the object of احذف), v. 888 يُحْظَلَا (his يَحْظَلَا: the sense is passive), v. 901 عَدِمَا (his عُدِمَا: the
  word that lacks the hāʾ).
- v. 874: the print dots the end of «التثنية»; read التَّثْنِيَهْ for the rhyme with «توفيه», as de Sacy.
- **Qurʾān**: all 15 quotations (6:90, 13:7, 41:46, 44:43, 55:46, 69:19, 77:32, 78:1, 91:2, 101:10, 2:7, 2:259, 40:39, and without a
  number 91:3–4) compared with the digital text: words, vowels and numbers right. Readers named: Ibn Kathīr's hādī in the
  pause and al-Kisāʾī's imāla before the feminine hāʾ are both well known: kept. No ḥadīth and no line of verse is quoted
  from outside the print.

Corrected in the lessons:

- Lesson 1, example 4: the order of the two forms is “without and with” the yāʾ of compensation.
- Lesson 2, body 3: what is joined to sakrān was called “faʿlān”, but the example is ʿUthmān (fuʿlān): now “a noun of three
  root letters with an added alif and nūn”.
- Lesson 3, body 3: the diminutive of qarqarā: quraqir → qurayqir (wrong form).
- Lesson 4, task 2: أُحَيْمِدٌ → أُحَيْمِدُ (still a diptote: it keeps the look of a verb).
- Lesson 5, body 3 and quiz 5: qudaydima → qudaydīma (quddām has a long vowel before its last letter). Term: “ism al-jamʿ, as
  qawm” replaced by ism al-jins al-jamʿī, which is what shajar and baqar are.
- Lesson 6, task 1: ʿīsā → ʿĪsā. Lesson 8, body 2: “a few names” → “a few words” (salīqī is not from a name).
- Lesson 15, body 4 and task 3: said that most readers, not all, keep the hāʾ of yatasannah in going on, and that some take
  it for a root letter.
- Lesson 16, diagram: “a yāʾ is behind it” → “a yāʾ behind it or before it” (bayān stands under it).
- Lesson 17, translation of v. 909: “as ghāriman, and I do not turn away” → “as in ghāriman lā ajfū, ‘a debtor I do not shun’”.
- **Tasks**: 19 of the 22 with Arabic showed the answer above the button (lessons 1–15); the answer moved to
  `answerArabic`, and `arabic` now holds the words of the question. Lessons 16–18 were right.

For the teacher, beside the list above: Uḥaymid as a diptote (lesson 4); quraysh- and salīqī-like exceptions (lesson 8);
sumawī beside simawī for ism (lesson 10); the two views of yatasannah (lesson 15).

## Part `tasrif`, lessons 246–267 (27 December 2026)

Lesson numbers in this section count within the part: lesson 1 here is lesson 246 of the book.

### What is done

Pp. 171–175 of the Cairo print, from the heading «التصريف» (p. 171) to the end of the poem (p. 175, before «متن البناء
في الصرف»): **vv. 915–1002** (88 verses), 22 lessons, 25 passages. First words «حرف وشبهه من الصرف بري», last words
«وصحبه المنتخبين الخيره».

| Heading in the print | Page | Our verses | de Sacy | Count |
| --- | --- | --- | --- | --- |
| التصريف | 171–172 | 915–937 | 916–938 | 23 |
| فصل في زيادة همزة الوصل | 172 | 938–942 | 939–943 | 5 |
| الإبدال | 172–173 | 943–963 | 944–964 | 21 |
| فصل (لام فعلى) | 173 | 964–965 | 965–966 | 2 |
| فصل (إن يسكن السابق) | 173–174 | 966–975 | 967–976 | 10 |
| فصل (لساكن صح) | 174 | 976–985 | 977–986 | 10 |
| فصل (ذو اللين) | 174 | 986–987 | 987–988 | 2 |
| فصل (فا أمر) | 174–175 | 988–990 | 989–991 | 3 |
| الإدغام | 175 | 991–998 | 992–999 | 8 |
| the close (no heading) | 175 | 999–1002 | 1000–1003 | 4 |

The poem has **1,002 verses** in our print, 1,003 in de Sacy (who has the extra verse after our v. 67). How the count was
made: see `tasghir.notes.md`. De Sacy's own marginal number at our v. 924 is misprinted ٩٦٥ for ٩٢٥.

### How it was checked

As in `tasghir.notes.md` (Cairo at 400 and 600 dpi, de Sacy Arabic pp. 127–139 = PDF 284–272 at 200 dpi; every hemistich
scanned by script; every consonant vowelled). Verb forms in Arabic are the engine's (ḍaraba, ʿalima, karuma, akrama,
ʿallama, taʿallama, istakhraja, inṣarafa, ijtamaʿa, qātala, izdajara, iṣṭabara), the verses' own, or the Qurʾān's (cited by
sūra and verse); all other weak, doubled, hamzated and four-letter verbs stand in transliteration only. Nouns are typed
examples.

### Readings to note

- **v. 923 «وإن علا»**: the print; de Sacy «فَإِنْ». Kept.
- v. 928 «أصلي»: the print writes the yāʾ («أَصْلِي»); de Sacy «أَصْلِ». Kept.
- v. 929 «كلملم»: the first mīm is a small knot in the print; read كَلَمْلِمِ (de Sacy), ka + lamlim.
- **v. 934 «أصالةً كُفي»**: the print has «قفى». The nūn of ghaḍanfar is an added letter, so the sense must be “it is spared
  being a root”: «كُفِي» with de Sacy; «قُفِي» would say the opposite.
- **v. 937 «كحظلت»**: the print puts the dot over the ḥāʾ («كخطلت»); a misplaced dot of the ẓāʾ. «تُبَيَّنْ» after de Sacy.
- **v. 938 «همز سابق»**: the print; de Sacy «زَائِدٌ». Kept. «كَاسْتَثْبِتُوا» as an imperative, as the commentators take it; de
  Sacy vowels it as a past («اسْتَثْبَتُوا»).
- **v. 942 «وايمن همز أل»**: the print, without a wāw before «همز»; de Sacy «وَهَمْزُ». Kept: it scans, the other does not
  easily.
- v. 943 «هَدَأْتُ»: de Sacy's ḍamma; often recited «هَدَأْتَ».
- **v. 949 «وأتمن»**: so the print, with the hamza on the alif: the imperative iʾtamin after wa-, «وَأْتَمِنْ» (de Sacy
  «وَائْتَمِنْ»). Others read the passive «وَائْتُمِنْ».
- v. 950 «واوا وياء»: the print has a stray hamza on the alif («واوأ و ياء»).
- v. 958 «يَرْضَيَانِ»: active, as de Sacy; many copies «يُرْضَيَانِ».
- v. 963 «عنهم»: the print; de Sacy «مِنْهُمْ». v. 968 «من ياء أو واو»: de Sacy «مِنْ وَاوٍ أَوْ يَاءٍ». v. 973 «لحرفين … وعكس»: de
  Sacy «بِحَرْفَيْنِ … وَالْعَكْسُ». v. 980 «لذا الإعلال»: de Sacy «لَدَى». v. 984 «ذا وجهين»: de Sacy «ذَا الْوَجْهَيْنِ». v. 989
  «استمر»: de Sacy «اسْتَقَرَّ». All kept as printed.
- v. 975 «انْبِذَا» with kasra (nabadha, yanbidhu); de Sacy ḍamma.
- v. 976 «آتٍ» is recited with the hamza dropped (līnin-ātin); written with its madda, as the print has it.
- v. 986 «ائتكلا»: the print; de Sacy «اتَّكَلَا». Kept.
- v. 990 «ظَلْتُ وَظِلْتُ»: the order of the vowels is de Sacy's; many copies have the kasra first. v. 997 «حَلَلْتُهُ»: de Sacy;
  often recited «حَلَلْتَهُ».
- **v. 1000 «بلا خصاصه»**: the print repeats «خلاصه» at the end of the second half, a slip; «خَصَاصَهْ» with de Sacy.

### For the teacher

1. The readings above, above all vv. 934 and 1000 (against the print), 938, 949.
2. The passive as a fourth pattern (v. 920) and fuʿlal as a sixth of four letters (v. 922): the attribution to the Kufans
   and al-Akhfash.
3. lamlim (v. 929): the three views and whose they are.
4. The steps from qaḍāyiyu to qaḍāyā (v. 947), given as the Basrans give them.
5. The second hamza (vv. 949–952): ayimma by the rule beside aʾimma in the readings.
6. taqwā and dunyā (vv. 964–965): Ibn Mālik's view; others reverse noun and adjective for fuʿlā.
7. Which letter is dropped in iqāma and mabīʿ (Sībawayh; al-Akhfash).
8. tatajallā merged as ittajallā (v. 994): Ibn Mālik's statement; others allow it only when joined to a word before.
9. The number of verses of al-Kāfiya al-shāfiya (“more than 2,700”) and the readers named for wa-qarna.

### Second reading

27 December 2026. Pages 171–175 rendered again at 400 dpi (doubtful places at 600 dpi) and de Sacy pp. 127–139 at 220 and
300 dpi.

- **The text**: all 88 verses compared letter by letter with the print (9 on p. 171, 22 on p. 172, 22 on p. 173, 21 on
  p. 174, 14 on p. 175): none missing, none twice, in the print's order, every page number right. No letter or vowel of
  `text[].original` had to be changed. All 176 hemistichs were scanned again with a new script; the nine it could not settle were
  scanned by hand (the long -hū/-hī of vv. 928, 929, 938, 952, 974, 981, 993, 996; naql in v. 976): all are rajaz.
- **The places the first writer named**, all right to keep:
  - v. 934: the print has two dots («قفى», clear at 600 dpi); the nūn of ghaḍanfar is added, so only «كُفِي» gives the rule.
  - v. 937: the dot stands over the ḥāʾ; «كَحَظِلَتْ» is the word the verse needs (the proof for ḥanẓal). «تُبَيَّنْ» with de Sacy;
    «تَبَيَّنْ» would scan and mean the same.
  - v. 938: «سابق» clear in the print; the imperative and the past of istathbata both show the joining hamza.
  - v. 943 «هَدَأْتُ», v. 990 (order of ẓaltu and ẓiltu), v. 997 «حَلَلْتُهُ»: the other vowel scans too and the rule is the same.
  - v. 1000: the print repeats «خلاصه»; «خَصَاصَهْ» is what “richness without” asks for.
- **Not in the list above**: v. 981 «وما لإفعال»: the print sets the hamza above the alif («لأفعال»); the maṣdar ifʿāl is meant, so
  de Sacy. Vowels of de Sacy that we do not follow: v. 925 «مِثْلَ», v. 926 «فَعْلٍ», v. 957 «فَعِلَةً» (wrong: the plural fiʿala, kiwaza, is
  meant), v. 965 «قَصْوَى» (wrong: quṣwā), vv. 976 and 986 «لَيْنٍ، اللَّيْنِ», v. 987 «وَادَّكَرْ» (the past; ours is the imperative, beside
  izdad), v. 989 «وَبُنْيَتَيْ».
- **Qurʾān**: all 38 quotations of the examples and every reference in the bodies and tasks compared with the digital text:
  letters, vowels, sūra and verse numbers right.
- **Readers**: only Nāfiʿ and ʿĀṣim are named (wa-qarna, 33:33): right among the seven; the lesson now says “among the seven”,
  since Abū Jaʿfar, of the ten, reads so too.
- Verb forms compared with the engine (also iṭṭalaʿa, istatara, ṣabara).

Corrected in the lessons:

- The Arabic of eight tasks was the model answer: moved to `answerArabic`, with the Arabic of the question in its place where it
  is certain (1.1, 4.1, 7.3, 9.1, 11.1, 14.3, 17.1, 18.2).
- 2, body 2: “ten remain, all common” → ten in use, fiʿil (ibil) with very few nouns.
- 8, body 1: hadaʾtu mūṭiyā is “making smooth” (awṭaʾa), not “treading softly”.
- 9, body 4: wūfiya l-ashudd is a phrase, not a wish.
- 12, title: «قلب الواو ياء رابعة» read as “a fourth yāʾ”; now «قَلْبُ الْوَاوِ الرَّابِعَةِ يَاءً».
- 19, body 4 and quiz 7: “among the seven readers”.
- 21, body 3: “by agreement” taken out (al-Kisāʾī is reported to allow merging in afʿil); task 2: the two Qurʾān places named, since
  lā yartadda itself is not there.
- 22: v. 999 ʿunītu is “I took care”, not “I was charged”; v. 1000 iqtaḍā is a past, and is translated as in the poem's opening
  (“wins”); the opening is quoted in the words of our own translation; the lesson now says plainly that the Alfiyya is finished.

For the teacher, beside the list above: the translation of mūṭiyā (v. 943) and of “kamā qtaḍā ghinan” (v. 1000); and the usages from
common knowledge that are not in the print: the dual damayān, “heard in verse” (lesson 1), shamalat al-rīḥ (6), Tamīm's al-quṣyā
(13), alila l-siqāʾu (20). No ḥadīth and no line of verse is quoted in this part.

### Quiz questions stand alone (27 December 2026)

30 prompts reworded so that each is clear by itself (options, their order and the answers unchanged):

- 2-2: Which pattern was left unused? → Which pattern of the three-lettered noun was left unused?
- 3-3: Which of them do most Basrans not count as one of its own? → Which of the patterns of four letters do most Basrans not count as one of its own?
- 3-6: A word that fits none of them… → A word that fits none of the patterns of the bare noun…
- 7-3: The imperative ikhsha has it because… → The imperative ikhsha has a joining hamza because…
- 7-5: The only particle with it is… → The only particle with a joining hamza is…
- 9-2: This is done in a plural whose word is… → The change that gives qaḍāyā is made in a plural whose word is…
- 9-7: In wūfiya the change is not required because the second wāw is… → In wūfiya the first of the two wāws need not change, because the second is…
- 10-1: A silent second hamza becomes… → Of two hamzas in one word, a silent second one becomes…
- 10-3: With fatḥa, after ḍamma or fatḥa, it becomes… → The second of two hamzas in one word, with fatḥa after ḍamma or fatḥa, becomes…
- 10-5: With kasra it becomes… → The second of two hamzas in one word, if it has kasra, becomes…
- 10-6: With ḍamma it becomes a wāw unless it is… → The second of two hamzas in one word, if it has ḍamma, becomes a wāw unless it is…
- 11-7: On fiʿal, in the plural… → Does a wāw after the kasra in a plural on fiʿal become a yāʾ?
- 13-6: The rule needs that the first of the two letters be… → For a wāw that meets a yāʾ to be changed and merged, the first of the two letters must be…
- 14-3: The vowel of the letter must be… → For a wāw or yāʾ to become an alif, its own vowel must be…
- 14-5: The last root letter is saved from the change by… → A wāw or yāʾ that is the last root letter is saved from becoming an alif by…
- 15-2: In that case a yāʾ in place of the wāw would… → In a verb of the kind of ijtawarū, a yāʾ in place of the wāw would…
- 15-3: When two letters both deserve the change, usually… → When two letters of one word both deserve to become an alif, usually…
- 15-7: The readers call this change… → The change of a silent nūn before a bāʾ is called by the readers…
- 16-2: The letter that receives the vowel must be… → When the vowel of a wāw or yāʾ is moved back, the letter that receives it must be…
- 16-4: Ahwā is left because… → In ahwā the vowel is not moved back because…
- 16-6: Miqwal is left because it is felt as… → In miqwal the vowel is not moved back because it is felt as…
- 17-4: From ʿadā, the better participle is… → From ʿadā, the better passive participle is…
- 17-5: From raḍiya, the better is… → From raḍiya, the better passive participle is…
- 18-2: With a hamza as first root letter, a change into tāʾ is… → In iftaʿala, a change of the first root letter into tāʾ, when it is a hamza, is…
- 18-5: After zāy the tāʾ becomes… → After zāy the tāʾ of iftaʿala becomes…
- 19-2: It was dropped because it stood between a yāʾ and… → The first root letter of yaʿidu was dropped because it stood between a yāʾ and…
- 20-2: The merging is required when both letters have a vowel and stand in… → The merging of two like letters is required when both have a vowel and stand in…
- 21-2: The pronoun that brings this is… → Which pronoun requires unmerging?
- 21-3: In jazm one may… → In jazm, when the verb ends in two like letters, one may…
- 22-7: Which commentary do students usually read first? → Which commentary on the Alfiyya do students usually read first?
