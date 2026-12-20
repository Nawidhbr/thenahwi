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
