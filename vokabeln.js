const vokabeln = [
  // ===== VERBEN =====
  {
    id: 1,
    wort: "aufräumen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich räume auf, er räumt auf", perfekt: "hat aufgeräumt", praeteritum: "räumte auf" },
    erklaerung: "Ordnung schaffen, etwas sauber machen, den Platz in einen ordentlichen Zustand versetzen",
    b2Satz: "Nach der langen Party musste ich die ganze Wohnung aufräumen, was mir überhaupt keine Freude bereitete.",
    arabisch: "يرتب / ينظف"
  },
  {
    id: 2,
    wort: "ausziehen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich ziehe aus, er zieht aus", perfekt: "hat ausgezogen", praeteritum: "zog aus" },
    erklaerung: "1. Kleidung vom Körper entfernen; 2. von einer Wohnung in eine andere umziehen",
    b2Satz: "Er entschloss sich, aus dem Elternhaus auszuziehen, um endlich unabhängig zu sein.",
    arabisch: "يخلع (ملابسه) / ينتقل من منزل"
  },
  {
    id: 3,
    wort: "beginnen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich beginne, er beginnt", perfekt: "hat begonnen", praeteritum: "begann" },
    erklaerung: "mit etwas anfangen, den ersten Schritt machen, etwas in Gang setzen",
    b2Satz: "Der Kurs beginnt pünktlich um neun Uhr, daher solltest du rechtzeitig erscheinen.",
    arabisch: "يبدأ"
  },
  {
    id: 4,
    wort: "bezahlen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich bezahle, er bezahlt", perfekt: "hat bezahlt", praeteritum: "bezahlte" },
    erklaerung: "Geld für eine Ware oder Dienstleistung geben; eine Rechnung begleichen",
    b2Satz: "Kann ich die Rechnung mit meiner Kreditkarte bezahlen oder ist nur Barzahlung möglich?",
    arabisch: "يدفع (المال)"
  },
  {
    id: 5,
    wort: "einkaufen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich kaufe ein, er kauft ein", perfekt: "hat eingekauft", praeteritum: "kaufte ein" },
    erklaerung: "Waren des täglichen Bedarfs in einem Geschäft kaufen, Besorgungen machen",
    b2Satz: "Am Wochenende fahre ich immer auf dem Wochenmarkt ein, weil das Obst dort viel frischer ist.",
    arabisch: "يتسوق"
  },
  {
    id: 6,
    wort: "entscheiden",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich entscheide, er entscheidet", perfekt: "hat entschieden", praeteritum: "entschied" },
    erklaerung: "sich für eine von mehreren Möglichkeiten aussprechen; eine Wahl treffen",
    b2Satz: "Es fällt mir schwer, mich zwischen dem Studium und der Ausbildung zu entscheiden.",
    arabisch: "يقرر"
  },
  {
    id: 7,
    wort: "erzählen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich erzähle, er erzählt", perfekt: "hat erzählt", praeteritum: "erzählte" },
    erklaerung: "jemandem mündlich etwas mitteilen; eine Geschichte oder Begebenheit schildern",
    b2Satz: "Die Großmutter erzählte den Kindern eine spannende Geschichte aus ihrer Kindheit.",
    arabisch: "يحكي / يقص"
  },
  {
    id: 8,
    wort: "ansehen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich sehe an, er sieht an", perfekt: "hat angesehen", praeteritum: "sah an" },
    erklaerung: "den Blick auf etwas richten; etwas betrachten oder beobachten",
    b2Satz: "Ich kann mir diesen Film immer wieder ansehen, ohne dass er mir langweilig wird.",
    arabisch: "يشاهد / ينظر إلى"
  },
  {
    id: 9,
    wort: "feiern",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich feiere, er feiert", perfekt: "hat gefeiert", praeteritum: "feierte" },
    erklaerung: "ein Fest veranstalten oder an einem Fest teilnehmen; einen besonderen Anlass freudig begehen",
    b2Satz: "Wir haben seinen Geburtstag im kleinen Kreis gefeiert, weil er keine großen Partys mag.",
    arabisch: "يحتفل"
  },
  {
    id: 10,
    wort: "retten",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich rette, er rettet", perfekt: "hat gerettet", praeteritum: "rettete" },
    erklaerung: "jemanden oder etwas aus einer gefährlichen Situation befreien und in Sicherheit bringen",
    b2Satz: "Der Feuerwehrmann konnte das Kind aus dem brennenden Haus retten.",
    arabisch: "ينقذ"
  },
  {
    id: 11,
    wort: "überleben",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich überlebe, er überlebt", perfekt: "hat überlebt", praeteritum: "überlebte" },
    erklaerung: "eine lebensbedrohliche Situation oder Krise lebendig überstehen; weiterleben",
    b2Satz: "Trotz der schwierigen Bedingungen in der Wüste konnte er mehrere Tage ohne Wasser überleben.",
    arabisch: "ينجو / يعيش"
  },
  {
    id: 12,
    wort: "verwirklichen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich verwirkliche, er verwirklicht", perfekt: "hat verwirklicht", praeteritum: "verwirklichte" },
    erklaerung: "einen Plan, Traum oder ein Ziel in die Tat umsetzen; real werden lassen",
    b2Satz: "Nach jahrelanger harter Arbeit konnte er sich endlich seinen Traum vom eigenen Haus verwirklichen.",
    arabisch: "يحقق"
  },
  {
    id: 13,
    wort: "zusammenfassen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich fasse zusammen, er fasst zusammen", perfekt: "hat zusammengefasst", praeteritum: "fasste zusammen" },
    erklaerung: "die wichtigsten Punkte eines Textes oder Gesprächs kurz und klar darstellen",
    b2Satz: "Könnten Sie bitte am Ende der Präsentation die wichtigsten Ergebnisse noch einmal zusammenfassen?",
    arabisch: "يلخص"
  },
  {
    id: 14,
    wort: "überlegen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich überlege, er überlegt", perfekt: "hat überlegt", praeteritum: "überlegte" },
    erklaerung: "sich Gedanken über etwas machen; eine Entscheidung oder Lösung bedenken",
    b2Satz: "Ich muss mir genau überlegen, ob ich das Angebot annehme oder ablehne.",
    arabisch: "يفكر / يتأمل"
  },
  {
    id: 15,
    wort: "umgehen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich gehe um, er geht um", perfekt: "ist umgegangen", praeteritum: "ging um" },
    erklaerung: "mit einer Person oder Sache auf eine bestimmte Art und Weise behandeln; etwas handhaben",
    b2Satz: "Er lernt erst nach und nach, wie man mit schwierigen Kunden professionell umgeht.",
    arabisch: "يتعامل مع"
  },
  {
    id: 16,
    wort: "entstehen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich entstehe, er entsteht", perfekt: "ist entstanden", praeteritum: "entstand" },
    erklaerung: "sich entwickeln oder gebildet werden; seinen Anfang nehmen",
    b2Satz: "Durch den intensiven Austausch zwischen den Kulturen ist eine ganz neue Kunstform entstanden.",
    arabisch: "ينشأ / يتكون"
  },
  {
    id: 17,
    wort: "gestehen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich gestehe, er gesteht", perfekt: "hat gestanden", praeteritum: "gestand" },
    erklaerung: "etwas offen und ehrlich zugeben, oft etwas, das man zuvor verheimlicht hat",
    b2Satz: "Er musste sich eingestehen, dass er einen Fehler gemacht hatte, und bat um Entschuldigung.",
    arabisch: "يعترف"
  },
  {
    id: 18,
    wort: "schmeißen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich schmeiße, er schmeißt", perfekt: "hat geschmissen", praeteritum: "schmiss" },
    erklaerung: "etwas mit Schwung durch die Luft werfen; umgangssprachlich auch: etwas wegwerfen",
    b2Satz: "Er schmiss den alten Brief in den Papierkorb, ohne ihn noch einmal durchzulesen.",
    arabisch: "يرمي / يقذف"
  },
  {
    id: 19,
    wort: "wegwerfen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich werfe weg, er wirft weg", perfekt: "hat weggeworfen", praeteritum: "warf weg" },
    erklaerung: "etwas, das man nicht mehr braucht, in den Müll geben; entsorgen",
    b2Satz: "Man sollte alte Elektrogeräte nicht einfach wegwerfen, sondern sie fachgerecht recyceln lassen.",
    arabisch: "يرمي / يتخلص من"
  },
  {
    id: 20,
    wort: "entsorgen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich entsorge, er entsorgt", perfekt: "hat entsorgt", praeteritum: "entsorgte" },
    erklaerung: "Abfälle fachgerecht beseitigen oder deponieren",
    b2Satz: "In Deutschland muss man Glas, Papier und Plastik getrennt entsorgen.",
    arabisch: "يتخلص من (النفايات)"
  },
  {
    id: 21,
    wort: "betreten",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich betrete, er betritt", perfekt: "hat betreten", praeteritum: "betrat" },
    erklaerung: "in einen Raum oder ein Gebiet hineingehen; den Fuß auf etwas setzen",
    b2Satz: "Beim Betreten des Gebäudes muss man seine Tasche von dem Sicherheitspersonal kontrollieren lassen.",
    arabisch: "يدخل / يطأ"
  },
  {
    id: 22,
    wort: "bauen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich baue, er baut", perfekt: "hat gebaut", praeteritum: "baute" },
    erklaerung: "etwas konstruieren oder errichten; ein Gebäude, eine Anlage oder ein Objekt herstellen",
    b2Satz: "Die Stadt plant, ein neues Wohngebiet zu bauen, um den steigenden Bedarf an Wohnungen zu decken.",
    arabisch: "يبني"
  },
  {
    id: 23,
    wort: "umbauen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich baue um, er baut um", perfekt: "hat umgebaut", praeteritum: "baute um" },
    erklaerung: "die Struktur oder das Aussehen von etwas verändern; etwas neu gestalten",
    b2Satz: "Die Küche wurde komplett umgebaut, um Platz für eine moderne Einbauküche zu schaffen.",
    arabisch: "يعيد بناء / يعدل"
  },
  {
    id: 24,
    wort: "ausstatten",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich statte aus, er stattet aus", perfekt: "hat ausgestattet", praeteritum: "stattete aus" },
    erklaerung: "jemanden oder etwas mit den notwendigen Dingen versehen; etwas zur Verfügung stellen",
    b2Satz: "Die Firma stattet alle neuen Mitarbeiter mit einem modernen Laptop und einem Diensthandy aus.",
    arabisch: "يزود / يجهز"
  },
  {
    id: 25,
    wort: "tauchen / hinabtauchen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich tauche, er taucht", perfekt: "ist getaucht", praeteritum: "tauchte" },
    erklaerung: "sich unter die Wasseroberfläche begeben; im übertragenen Sinne: sich intensiv mit etwas beschäftigen",
    b2Satz: "Wenn ich ein gutes Buch lese, tauche ich in eine andere Welt hinab und vergesse die Zeit.",
    arabisch: "يغوص / يغوص في"
  },
  {
    id: 26,
    wort: "riechen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich rieche, er riecht", perfekt: "hat gerochen", praeteritum: "roch" },
    erklaerung: "einen Geruch mit der Nase wahrnehmen; einen bestimmten Duft oder Gestank haben",
    b2Satz: "Ich kann schon von Weitem riechen, dass heute frische Brötchen gebacken werden.",
    arabisch: "يشم / ي sniff"
  },
  {
    id: 27,
    wort: "übernachten",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich übernachte, er übernachtet", perfekt: "hat übernachtet", praeteritum: "übernachtete" },
    erklaerung: "die Nacht an einem anderen Ort als zu Hause verbringen, zum Beispiel in einem Hotel",
    b2Satz: "Auf der Durchreise haben wir in einer gemütlichen Pension am Stadtrand übernachtet.",
    arabisch: "يبيت / يقضي الليل"
  },

  // ===== GEFÜHLE, PROBLEME & SOZIALE THEMEN =====
  {
    id: 28,
    wort: "die Frustration",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein negatives Gefühl, das entsteht, wenn man seine Ziele nicht erreichen kann oder Hindernisse im Weg stehen",
    b2Satz: "Die Frustration über die ständigen Verzögerungen im Projekt war so groß, dass er kündigen wollte.",
    arabisch: "الإحباط"
  },
  {
    id: 29,
    wort: "die Armut",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Zustand, in dem man nicht genug Geld oder materielle Güter hat, um ein menschenwürdiges Leben zu führen",
    b2Satz: "Die Armut in vielen Entwicklungsländern zwingt Millionen von Menschen zur Migration.",
    arabisch: "الفقر"
  },
  {
    id: 30,
    wort: "der Alkohol",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Eine berauschende Substanz, die in Getränken wie Bier, Wein oder Schnaps enthalten ist",
    b2Satz: "Der übermäßige Konsum von Alkohol kann zu schwerwiegenden gesundheitlichen Problemen führen.",
    arabisch: "الكحول"
  },
  {
    id: 31,
    wort: "die Scheidung",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Die rechtliche Auflösung einer Ehe durch ein Gericht",
    b2Satz: "Nach der Scheidung musste sie sich ein neues Leben aufbauen und eine eigene Wohnung suchen.",
    arabisch: "الطلاق"
  },
  {
    id: 32,
    wort: "die Einsamkeit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Das Gefühl, allein zu sein und keinen sozialen Kontakt zu haben, oft verbunden mit Traurigkeit",
    b2Satz: "Die Einsamkeit im Alter ist ein wachsendes gesellschaftliches Problem, das man nicht unterschätzen sollte.",
    arabisch: "الوحدة / الانعزال"
  },
  {
    id: 33,
    wort: "die Schulden (Pl.)",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Geldbeträge, die man einer Person oder Bank zurückzahlen muss; finanzielle Verbindlichkeiten",
    b2Satz: "Aufgrund seiner hohen Schulden musste er einen Kredit aufnehmen, um die Rechnungen zu bezahlen.",
    arabisch: "الديون"
  },
  {
    id: 34,
    wort: "die Angst",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein starkes Gefühl der Besorgnis oder Furcht vor einer realen oder eingebildeten Gefahr",
    b2Satz: "Die Angst vor der Zukunftsprüfung war so groß, dass sie tagelang nicht schlafen konnte.",
    arabisch: "الخوف"
  },
  {
    id: 35,
    wort: "die Intoleranz",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Die Ablehnung oder Nichtakzeptanz von anderen Meinungen, Kulturen oder Lebensweisen",
    b2Satz: "Intoleranz gegenüber anderen Religionen führt oft zu Konflikten und Spannungen in der Gesellschaft.",
    arabisch: "عدم التسامح / التعصب"
  },
  {
    id: 36,
    wort: "die Isolation",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Der Zustand der Trennung von anderen Menschen; das Alleinsein oder Abgesondertsein",
    b2Satz: "Die soziale Isolation während der Pandemie hat bei vielen Menschen zu psychischen Problemen geführt.",
    arabisch: "العزلة"
  },
  {
    id: 37,
    wort: "die Hoffnung",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Die positive Erwartung, dass etwas Gewünschtes in der Zukunft eintreten wird",
    b2Satz: "Die Hoffnung auf eine bessere Zukunft gab ihr die Kraft, alle Schwierigkeiten zu überwinden.",
    arabisch: "الأمل"
  },
  {
    id: 38,
    wort: "die Erfolglosigkeit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Der Zustand, keine Erfolge zu erzielen; das Ausbleiben von positiven Ergebnissen",
    b2Satz: "Die ständige Erfolglosigkeit bei der Jobsuche machte ihn immer mutloser.",
    arabisch: "الفشل / عدم النجاح"
  },
  {
    id: 39,
    wort: "die Krankheit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Eine Störung der körperlichen oder geistigen Funktionen; Zustand des Nicht-Gesundseins",
    b2Satz: "Aufgrund seiner schweren Krankheit musste er seine berufliche Karriere frühzeitig beenden.",
    arabisch: "المرض"
  },
  {
    id: 40,
    wort: "die Arbeitslosigkeit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Der Zustand, keine bezahlte Arbeit zu haben, obwohl man arbeiten möchte",
    b2Satz: "Die Arbeitslosigkeit ist in dieser Region besonders hoch, da viele Fabriken geschlossen wurden.",
    arabisch: "البطالة"
  },
  {
    id: 41,
    wort: "die Randgruppe",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Eine Gruppe von Menschen, die am Rande der Gesellschaft steht und oft benachteiligt ist",
    b2Satz: "Soziale Randgruppen haben oft nur begrenzten Zugang zu Bildung und Gesundheitsversorgung.",
    arabisch: "الفئة المهمشة (في المجتمع)"
  },
  {
    id: 42,
    wort: "die Chancenlosigkeit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Der Zustand, keine Möglichkeit oder Aussicht auf Erfolg zu haben",
    b2Satz: "Die Chancenlosigkeit auf dem Arbeitsmarkt trieb viele junge Menschen zur Auswanderung.",
    arabisch: "انعدام الفرص"
  },

  // ===== UMFELD & INSTITUTIONEN =====
  {
    id: 43,
    wort: "das Wohnheim",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Ein Gebäude, in dem mehrere Menschen, oft Studenten oder Bedürftige, gemeinschaftlich wohnen",
    b2Satz: "Im Studentenwohnheim lernt man schnell neue Leute aus verschiedenen Ländern kennen.",
    arabisch: "سكن جماعي / دار إقامة"
  },
  {
    id: 44,
    wort: "die Familie",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine Gemeinschaft von Eltern und Kindern; die engsten Verwandten eines Menschen",
    b2Satz: "Die Familie spielt in der deutschen Gesellschaft eine wichtige Rolle, auch wenn sich die Familienmodelle verändert haben.",
    arabisch: "العائلة"
  },
  {
    id: 45,
    wort: "die Freunde (Pl.)",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Menschen, zu denen man eine enge, vertraute und nicht verwandtschaftliche Beziehung hat",
    b2Satz: "Wahre Freunde sind diejenigen, die in schwierigen Zeiten zu einem stehen.",
    arabisch: "الأصدقاء"
  },
  {
    id: 46,
    wort: "die Suppenküche",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine Einrichtung, die kostenlose Mahlzeiten an bedürftige Menschen ausgibt",
    b2Satz: "Die ehrenamtlichen Helfer der Suppenküche versorgen täglich über hundert obdachlose Menschen mit einer warmen Mahlzeit.",
    arabisch: "تكية / مطبخ خيري"
  },
  {
    id: 47,
    wort: "die Notunterkunft",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine vorübergehende Unterkunft für Menschen in akuten Notlagen, zum Beispiel Obdachlose oder Flüchtlinge",
    b2Satz: "Nach dem Brand stellte die Stadt den Betroffenen eine Notunterkunft zur Verfügung.",
    arabisch: "ملجأ الطوارئ / سكن اضطراري"
  },
  {
    id: 48,
    wort: "die Perspektive",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Die Aussicht auf etwas in der Zukunft; die Art und Weise, wie man eine Situation betrachtet",
    b2Satz: "Ohne eine berufliche Perspektive fällt es vielen Jugendlichen schwer, motiviert zu bleiben.",
    arabisch: "الأفق / المستقبل (المنظور)"
  },
  {
    id: 49,
    wort: "das Sozialamt",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine staatliche Behörde, die für soziale Leistungen wie Sozialhilfe oder Grundsicherung zuständig ist",
    b2Satz: "Er musste einen Antrag beim Sozialamt stellen, um finanzielle Unterstützung zu erhalten.",
    arabisch: "مكتب الشؤون الاجتماعية (الضمان الاجتماعي)"
  },

  // ===== SONSTIGE WÖRTER =====
  {
    id: 50,
    wort: "die Wüste",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine trockene, vegetationsarme Region der Erde, in der sehr wenig Regen fällt",
    b2Satz: "Die Wüste erstreckt sich über Tausende von Kilometern und ist tagsüber extrem heiß.",
    arabisch: "الصحراء"
  },
  {
    id: 51,
    wort: "der Wust",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine unordentliche, chaotische Ansammlung von Dingen; Durcheinander",
    b2Satz: "Nach dem Umzug herrschte in der Wohnung ein Wust von Kartons und Möbeln.",
    arabisch: "الفوضى / تراكم عشوائي"
  },
  {
    id: 52,
    wort: "das Abenteuer",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine aufregende, ungewöhnliche und oft riskante Unternehmung oder Erfahrung",
    b2Satz: "Die Reise nach Südamerika war ein großes Abenteuer, das er nie vergessen wird.",
    arabisch: "مغامرة"
  },
  {
    id: 53,
    wort: "berühmt",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Einer breiten Öffentlichkeit bekannt; von vielen Menschen gekannt und oft bewundert",
    b2Satz: "Der berühmte Schriftsteller wurde für sein literarisches Werk mit mehreren Preisen ausgezeichnet.",
    arabisch: "مشهور"
  },
  {
    id: 54,
    wort: "die Anfangseuphorie",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die anfängliche Begeisterung und positive Energie zu Beginn eines Projekts oder einer neuen Tätigkeit",
    b2Satz: "Nach der Anfangseuphorie stellte sich bald Ernüchterung ein, als die ersten Schwierigkeiten auftraten.",
    arabisch: "النشوة الأولية / الحماس في البداية"
  },
  {
    id: 55,
    wort: "das Stadion",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine große Sportanlage mit Sitzplätzen für Zuschauer, in der Sportveranstaltungen stattfinden",
    b2Satz: "Das Stadion war am Wochenende mit über 50.000 begeisterten Fußballfans restlos ausverkauft.",
    arabisch: "الملعب / الاستاد"
  },
  {
    id: 56,
    wort: "die Mannschaft",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Gruppe von Spielern, die gemeinsam eine Sportart ausüben; Team",
    b2Satz: "Die Mannschaft trainierte wochenlang für das wichtige Endspiel.",
    arabisch: "الفريق"
  },
  {
    id: 57,
    wort: "ehemalig",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Früher, nicht mehr aktuell; bezeichnet eine Person oder Sache, die eine bestimmte Position oder Funktion früher hatte",
    b2Satz: "Das ist das ehemalige Rathaus der Stadt, heute beherbergt es ein Museum.",
    arabisch: "سابق"
  },
  {
    id: 58,
    wort: "neugierig",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Begierig darauf, Neues zu erfahren oder zu entdecken; wissbegierig",
    b2Satz: "Kinder sind von Natur aus neugierig und stellen unzählige Fragen.",
    arabisch: "فضولي"
  },
  {
    id: 59,
    wort: "ekelig / ekelig",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Widerlich; ein starkes Gefühl des Abscheus oder der Abneigung hervorrufend",
    b2Satz: "Der Geruch aus der alten Mülltonne war so ekelig, dass ich mich übergeben musste.",
    arabisch: "مقرف"
  },
  {
    id: 60,
    wort: "verrückt",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Nicht bei klarem Verstand; sehr ungewöhnlich oder extrem; umgangssprachlich: toll, unglaublich",
    b2Satz: "Die Idee, mit dem Fahrrad um die ganze Welt zu fahren, klingt völlig verrückt.",
    arabisch: "مجنون"
  },
  {
    id: 61,
    wort: "allerdings",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein Wort, das einen Gegensatz oder eine Einschränkung ausdrückt; bedeutet 'aber' oder 'jedoch'",
    b2Satz: "Der Urlaub war wunderschön, allerdings hat es leider an drei Tagen geregnet.",
    arabisch: "لكن / مع ذلك"
  },
  {
    id: 62,
    wort: "die Leidenschaft",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine starke Begeisterung oder Hingabe für eine Sache oder Tätigkeit",
    b2Satz: "Er hat eine große Leidenschaft für Sport und Fitness und trainiert täglich im Fitnessstudio.",
    arabisch: "شغف"
  },
  {
    id: 63,
    wort: "leidenschaftlich",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Mit viel Leidenschaft und Hingabe; voller Begeisterung",
    b2Satz: "Er ist ein leidenschaftlicher Fußballspieler und trainiert jeden Tag nach der Schule.",
    arabisch: "شغوف / متحمس"
  },
  {
    id: 64,
    wort: "die Eigenschaft",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein charakteristisches Merkmal oder eine besondere Qualität einer Person oder Sache",
    b2Satz: "Ein guter Anführer sollte die Eigenschaft besitzen, gut zuhören zu können.",
    arabisch: "صفة / خاصية"
  },
  {
    id: 65,
    wort: "die Forschung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die systematische Untersuchung und wissenschaftliche Arbeit, um neue Erkenntnisse zu gewinnen",
    b2Satz: "Die Forschung auf dem Gebiet der künstlichen Intelligenz hat in den letzten Jahren enorme Fortschritte gemacht.",
    arabisch: "بحث علمي"
  },
  {
    id: 66,
    wort: "das Forschungslabor",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein speziell ausgestatteter Raum oder eine Einrichtung, in der wissenschaftliche Forschung betrieben wird",
    b2Satz: "Im neuen Forschungslabor arbeiten Wissenschaftler an der Entwicklung nachhaltiger Energien.",
    arabisch: "مختبر الأبحاث"
  },
  {
    id: 67,
    wort: "der Applaus",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Das Klatschen der Hände als Zeichen der Zustimmung oder Bewunderung, besonders nach einer Aufführung",
    b2Satz: "Der Musiker hat nach dem Konzert viel Applaus bekommen und sich mehrmals bei dem Publikum bedankt.",
    arabisch: "تصفيق"
  },
  {
    id: 68,
    wort: "der Skandal",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein öffentliches Ärgernis oder ein aufsehenerregendes Ereignis, das Empörung auslöst",
    b2Satz: "Der politische Skandal führte zum Rücktritt des Ministers.",
    arabisch: "فضيحة"
  },
  {
    id: 69,
    wort: "die Übernachtung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Das Verbringen der Nacht an einem Ort, der nicht die eigene Wohnung ist, meist gegen Bezahlung",
    b2Satz: "Die Übernachtung im Hotel inklusive Frühstück kostet 80 Euro pro Person.",
    arabisch: "المبيت / الإقامة ليلة"
  },
  {
    id: 70,
    wort: "die Umgebung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die nahegelegene Gegend um einen Ort herum; die nähere Umgebung",
    b2Satz: "Die Umgebung des Hotels war sehr ruhig und naturnah, ideal zum Entspannen.",
    arabisch: "المحيط / المنطقة المحيطة"
  },
  {
    id: 71,
    wort: "die Umwelt",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die natürliche Umgebung des Menschen, einschließlich Natur, Ökosystem und Klima",
    b2Satz: "Die Umwelt zu schützen ist eine der größten Herausforderungen unserer Zeit.",
    arabisch: "البيئة"
  },
  {
    id: 72,
    wort: "der Besitzer",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die Person, der etwas gehört; der Eigentümer einer Sache",
    b2Satz: "Der Besitzer des Restaurants begrüßt jeden Gast persönlich.",
    arabisch: "المالك / صاحب"
  },
  {
    id: 73,
    wort: "weich",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Nicht hart; angenehm nachgebend bei Berührung; bequem",
    b2Satz: "weich = bequem",
    arabisch: "ناعم / مريح"
  },
  {
    id: 74,
    wort: "der Dompteur",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Person, die wilde Tiere dressiert und in einer Zirkusvorführung präsentiert",
    b2Satz: "Der Dompteur betrat mutig den Käfig der Löwen.",
    arabisch: "مروض"
  },
  {
    id: 75,
    wort: "die Tonne / die Mülltonne",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein großer Behälter zur Aufbewahrung von Müll, der meist vor dem Haus steht",
    b2Satz: "Vergiss nicht, die Mülltonne morgen früh an die Straße zu stellen.",
    arabisch: "حاوية القمامة"
  },
  {
    id: 76,
    wort: "der Container",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein großer, oft metallener Behälter für den Transport von Waren oder für Müll",
    b2Satz: "Der Container wird morgen früh von dem Lkw abgeholt.",
    arabisch: "حاوية"
  },
  {
    id: 77,
    wort: "der Müll",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Abfall, unbrauchbare oder weggeworfene Dinge aus dem Haushalt",
    b2Satz: "In Deutschland wird der Müll streng getrennt: Papier, Glas, Plastik und Bioabfall.",
    arabisch: "قمامة / نفايات"
  },
  {
    id: 78,
    wort: "rumstehen",
    typ: "verb",
    kategorie: "Sonstiges",
    grammatik: { praesens: "ich stehe rum, er steht rum", perfekt: "hat rumgestanden", praeteritum: "stand rum" },
    erklaerung: "Umgangssprachlich: ohne Nutzen herumstehen; an einem Ort stehen und nicht benutzt werden",
    b2Satz: "Die alten Möbel stehen schon seit Jahren im Keller rum und werden nicht mehr gebraucht.",
    arabisch: "يقف مركونًا / غير مستعمل"
  },
  {
    id: 79,
    wort: "der Nesthocker",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein junger Mensch, der auch als Erwachsener noch bei den Eltern wohnt",
    b2Satz: "Viele junge Erwachsene werden heutzutage aufgrund der hohen Mietpreise zu Nesthockern.",
    arabisch: "من يعيش مع والديه رغم بلوغه"
  },
  {
    id: 80,
    wort: "ehrenamtlich",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Tätigkeit, die man freiwillig und ohne Bezahlung ausübt, um anderen zu helfen",
    b2Satz: "Sie arbeitet ehrenamtlich in einer Suppenküche und hilft bei der Essensausgabe.",
    arabisch: "تطوعي"
  },
  {
    id: 81,
    wort: "freiwillig",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Aus eigenem Willen, ohne Zwang oder Verpflichtung",
    b2Satz: "Er hat sich freiwillig gemeldet, um bei der Organisation des Festes zu helfen.",
    arabisch: "طوعي / اختياري"
  },
  {
    id: 82,
    wort: "die Freundschaft",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine enge, vertraute Beziehung zwischen zwei oder mehr Menschen, die auf Zuneigung und Vertrauen basiert",
    b2Satz: "In alle Freundschaft",
    arabisch: "صداقة"
  },
  {
    id: 83,
    wort: "der Mitmensch / die Mitmenschen",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die anderen Menschen in der Gesellschaft; Personen, mit denen man zusammenlebt",
    b2Satz: "Wir sollten mehr Rücksicht auf unsere Mitmenschen nehmen, besonders auf die Älteren.",
    arabisch: "الآخرون / الناس من حولنا"
  },
  {
    id: 84,
    wort: "das Ehrenamt",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine freiwillige, unbezahlte Tätigkeit, die man für das Gemeinwohl ausübt",
    b2Satz: "Ein Ehrenamt auszuüben, kann eine sehr bereichernde Erfahrung sein.",
    arabisch: "العمل التطوعي"
  },
  {
    id: 85,
    wort: "das Ergebnis",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Das, was am Ende eines Prozesses oder einer Handlung herauskommt; Resultat",
    b2Satz: "Die Ergebnisse der Studie werden in der nächsten Woche veröffentlicht.",
    arabisch: "نتيجة"
  },
  {
    id: 86,
    wort: "die Maßnahme",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine geplante Handlung oder Vorgehensweise, um ein bestimmtes Ziel zu erreichen",
    b2Satz: "Die Regierung ergreift neue Maßnahmen zur Bekämpfung der Arbeitslosigkeit.",
    arabisch: "إجراء / تدبير"
  },
  {
    id: 87,
    wort: "das Ereignis",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Ein wichtiges oder bemerkenswertes Geschehen oder Vorfall",
    b2Satz: "Das Ereignis wurde von vielen Menschen auf dem Marktplatz beobachtet.",
    arabisch: "حدث / واقعة"
  },
  {
    id: 88,
    wort: "wie man sich bettet",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Die eigene Lebenssituation hängt davon ab, wie man sich selbst darum bemüht; Eigenverantwortung",
    b2Satz: "Wie man sich bettet, so liegt man – also trage die Konsequenzen deiner Entscheidungen.",
    arabisch: "كما تفرش تنام"
  },
  {
    id: 89,
    wort: "was für ein...",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Eine Frage, die nach der Art oder Beschaffenheit einer Person oder Sache fragt",
    b2Satz: "Was für ein Auto fährst du eigentlich?",
    arabisch: "أي نوع من..."
  },
  {
    id: 90,
    wort: "Frisch auf den Tisch",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Lebensmittel, die direkt und unverarbeitet auf den Tisch kommen; besonders frisch",
    b2Satz: "Der Fisch kommt heute frisch auf den Tisch.",
    arabisch: "طازج على المائدة"
  },

  // ===== NEUE VERBEN =====
  {
    id: 91,
    wort: "vereinbaren",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich vereinbare, er vereinbart", perfekt: "hat vereinbart", praeteritum: "vereinbarte" },
    erklaerung: "sich mit jemandem auf etwas einigen; einen Termin oder eine Abmachung treffen",
    b2Satz: "Wir müssen einen Termin vereinbaren, um die Einzelheiten des Vertrages zu besprechen.",
    arabisch: "يتفق على / يحدد موعدًا"
  },
  {
    id: 92,
    wort: "vermeiden",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich vermeide, er vermeidet", perfekt: "hat vermieden", praeteritum: "vermied" },
    erklaerung: "etwas so steuern, dass es nicht passiert; einer Sache aus dem Weg gehen",
    b2Satz: "Um Missverständnisse zu vermeiden, sollte man klar und deutlich kommunizieren.",
    arabisch: "يتجنب"
  },
  {
    id: 93,
    wort: "bewerben (sich)",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich bewerbe mich, er bewirbt sich", perfekt: "hat beworben", praeteritum: "bewarb sich" },
    erklaerung: "sich um eine Stelle, einen Studienplatz oder eine Position bemühen; eine Bewerbung einreichen",
    b2Satz: "Sie hat sich bei mehreren Firmen um eine Ausbildung zur Industriekauffrau beworben.",
    arabisch: "يتقدم (لوظيفة)"
  },
  {
    id: 94,
    wort: "verhandeln",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich verhandle, er verhandelt", perfekt: "hat verhandelt", praeteritum: "verhandelte" },
    erklaerung: "mit jemandem über etwas diskutieren, um eine Einigung zu erzielen, oft über Preise oder Verträge",
    b2Satz: "Die Gewerkschaft verhandelt mit dem Arbeitgeber über höhere Löhne.",
    arabisch: "يتفاوض"
  },
  {
    id: 95,
    wort: "genießen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich genieße, er genießt", perfekt: "hat genossen", praeteritum: "genoss" },
    erklaerung: "etwas mit Freude und Zufriedenheit erleben oder wahrnehmen; etwas in vollen Zügen auskosten",
    b2Satz: "Nach der anstrengenden Arbeitswoche genoss sie den ruhigen Abend auf dem Balkon.",
    arabisch: "يستمتع بـ"
  },
  {
    id: 96,
    wort: "ablehnen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich lehne ab, er lehnt ab", perfekt: "hat abgelehnt", praeteritum: "lehnte ab" },
    erklaerung: "etwas nicht annehmen oder nicht zustimmen; ein Angebot oder eine Bitte zurückweisen",
    b2Satz: "Er hat das Jobangebot abgelehnt, weil das Gehalt nicht seinen Erwartungen entsprach.",
    arabisch: "يرفض"
  },
  {
    id: 97,
    wort: "akzeptieren",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich akzeptiere, er akzeptiert", perfekt: "hat akzeptiert", praeteritum: "akzeptierte" },
    erklaerung: "etwas so annehmen, wie es ist; einer Sache zustimmen oder sie gelten lassen",
    b2Satz: "Er musste akzeptieren, dass er den Test nicht bestanden hatte, und sich besser vorbereiten.",
    arabisch: "يقبل / يوافق على"
  },
  {
    id: 98,
    wort: "steigern (sich)",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich steigere mich, er steigert sich", perfekt: "hat gesteigert", praeteritum: "steigerte sich" },
    erklaerung: "besser werden; eine Leistung oder einen Wert erhöhen; Fortschritte machen",
    b2Satz: "Durch tägliches Training konnte er seine Ausdauer deutlich steigern.",
    arabisch: "يحسن / يزيد (الأداء)"
  },
  {
    id: 99,
    wort: "vorbereiten",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich bereite vor, er bereitet vor", perfekt: "hat vorbereitet", praeteritum: "bereitete vor" },
    erklaerung: "alles Notwendige für etwas Zukünftiges erledigen; sich auf etwas vorbereiten",
    b2Satz: "Ich muss mich gründlich auf die mündliche Prüfung vorbereiten, um gute Ergebnisse zu erzielen.",
    arabisch: "يحضر / يستعد"
  },
  {
    id: 100,
    wort: "unterschreiben",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich unterschreibe, er unterschreibt", perfekt: "hat unterschrieben", praeteritum: "unterschrieb" },
    erklaerung: "seinen Namen auf ein Dokument setzen, um es zu bestätigen oder rechtsgültig zu machen",
    b2Satz: "Bitte unterschreiben Sie den Mietvertrag noch heute und senden Sie ihn zurück.",
    arabisch: "يوقع"
  },
  {
    id: 101,
    wort: "erwähnen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich erwähne, er erwähnt", perfekt: "hat erwähnt", praeteritum: "erwähnte" },
    erklaerung: "nebenbei von etwas sprechen; etwas kurz ansprechen oder zur Sprache bringen",
    b2Satz: "Er erwähnte am Rande, dass er nächstes Jahr nach Österreich umziehen wird.",
    arabisch: "يذكر"
  },
  {
    id: 102,
    wort: "verpassen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich verpasse, er verpasst", perfekt: "hat verpasst", praeteritum: "verpasste" },
    erklaerung: "etwas nicht rechtzeitig erreichen oder nicht mitbekommen; eine Gelegenheit nicht nutzen",
    b2Satz: "Er verpasste den Zug, weil er im Stau gestanden hatte.",
    arabisch: "يفوته / لا يلحق بـ"
  },
  {
    id: 103,
    wort: "vermissen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich vermisse, er vermisst", perfekt: "hat vermisst", praeteritum: "vermisste" },
    erklaerung: "sich nach jemandem oder etwas sehnen, das nicht da ist; schmerzlich das Fehlen einer Person oder Sache empfinden",
    b2Satz: "Seit er ins Ausland gezogen ist, vermisst er seine Familie und seine Freunde sehr.",
    arabisch: "يشتاق / يفتقد"
  },
  {
    id: 104,
    wort: "schätzen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich schätze, er schätzt", perfekt: "hat geschätzt", praeteritum: "schätzte" },
    erklaerung: "1. den ungefähren Wert einer Sache angeben; 2. jemanden oder etwas wertschätzen und respektieren",
    b2Satz: "Ich schätze seine Ehrlichkeit und seine Zuverlässigkeit sehr.",
    arabisch: "يقدر / يحتسب"
  },
  {
    id: 105,
    wort: "bedienen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich bediene, er bedient", perfekt: "hat bedient", praeteritum: "bediente" },
    erklaerung: "1. einem Kunden in einem Geschäft oder Restaurant helfen; 2. ein Gerät oder eine Maschine benutzen",
    b2Satz: "Im Restaurant wurden wir freundlich bedient und das Essen war ausgezeichnet.",
    arabisch: "يخدم / يشغّل (جهازًا)"
  },
  {
    id: 106,
    wort: "einladen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich lade ein, er lädt ein", perfekt: "hat eingeladen", praeteritum: "lud ein" },
    erklaerung: "jemanden bitten, zu einem Ereignis oder an einen Ort zu kommen; die Kosten für jemanden übernehmen",
    b2Satz: "Sie hat mich zu ihrem Geburtstag eingeladen, und ich freue mich schon sehr darauf.",
    arabisch: "يدعو"
  },
  {
    id: 107,
    wort: "empfehlen",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich empfehle, er empfiehlt", perfekt: "hat empfohlen", praeteritum: "empfahl" },
    erklaerung: "jemandem etwas als gut und geeignet vorschlagen; eine positive Meinung über etwas äußern",
    b2Satz: "Kannst du mir ein gutes Restaurant in der Innenstadt empfehlen?",
    arabisch: "يوصي بـ"
  },
  {
    id: 108,
    wort: "verbessern",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich verbessere, er verbessert", perfekt: "hat verbessert", praeteritum: "verbesserte" },
    erklaerung: "etwas besser machen; die Qualität oder Leistung von etwas erhöhen",
    b2Satz: "Durch regelmäßiges Üben kannst du deine Sprachkenntnisse deutlich verbessern.",
    arabisch: "يحسن"
  },
  {
    id: 109,
    wort: "verschlechtern (sich)",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich verschlechtere mich, er verschlechtert sich", perfekt: "hat verschlechtert", praeteritum: "verschlechterte sich" },
    erklaerung: "schlechter werden; einen negativen Verlauf nehmen; sich in eine ungünstigere Richtung entwickeln",
    b2Satz: "Sein Gesundheitszustand hat sich in den letzten Monaten leider stark verschlechtert.",
    arabisch: "يتدهور / يسوء"
  },
  {
    id: 110,
    wort: "ausgeben",
    typ: "verb",
    kategorie: "Verben",
    grammatik: { praesens: "ich gebe aus, er gibt aus", perfekt: "hat ausgegeben", praeteritum: "gab aus" },
    erklaerung: "Geld für etwas bezahlen; etwas für einen bestimmten Zweck verwenden",
    b2Satz: "Er gibt zu viel Geld für unnötige Dinge aus, anstatt zu sparen.",
    arabisch: "ينفق / يدفع (مالًا)"
  },

  // ===== NEUE GEFÜHLE, PROBLEME & SOZIALE THEMEN =====
  {
    id: 111,
    wort: "die Trauer",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein tiefes Gefühl der Niedergeschlagenheit und des Schmerzes, besonders nach einem Verlust",
    b2Satz: "Die Trauer um ihren verstorbenen Vater hielt über Monate an.",
    arabisch: "الحزن"
  },
  {
    id: 112,
    wort: "die Wut",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein sehr starkes Gefühl des Ärgers und der Empörung, das oft zu aggressivem Verhalten führen kann",
    b2Satz: "Die Wut über die unfaire Behandlung war so groß, dass er das Zimmer verließ.",
    arabisch: "الغضب"
  },
  {
    id: 113,
    wort: "der Neid",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Das Gefühl des Missvergnügens, wenn man sieht, dass jemand anderes etwas hat, was man selbst gerne hätte",
    b2Satz: "Sein Neid auf den Erfolg seines Kollegen machte ihm das Arbeiten schwer.",
    arabisch: "الحسد"
  },
  {
    id: 114,
    wort: "die Eifersucht",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Eine emotionale Reaktion aus Angst, die Zuneigung einer Person an jemand anderen zu verlieren",
    b2Satz: "Die Eifersucht in ihrer Beziehung führte zu immer häufigeren Streitigkeiten.",
    arabisch: "الغيرة"
  },
  {
    id: 115,
    wort: "die Scham",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein unangenehmes Gefühl der Bloßstellung oder des Unwohlseins wegen des eigenen Verhaltens",
    b2Satz: "Aus Scham über seinen Fehler entschuldigte er sich bei allen Anwesenden.",
    arabisch: "الخجل / العار"
  },
  {
    id: 116,
    wort: "die Enttäuschung",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Das Gefühl, wenn eine Erwartung oder Hoffnung nicht erfüllt wurde; das Enttäuschtsein",
    b2Satz: "Die Enttäuschung war groß, als das Konzert kurzfristig abgesagt wurde.",
    arabisch: "خيبة الأمل"
  },
  {
    id: 117,
    wort: "der Stress",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Ein Zustand der Anspannung und Belastung durch zu viele Anforderungen oder Probleme",
    b2Satz: "Der ständige Stress bei der Arbeit führte zu gesundheitlichen Problemen.",
    arabisch: "التوتر / الضغط النفسي"
  },
  {
    id: 118,
    wort: "der Konflikt",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Eine Auseinandersetzung oder Meinungsverschiedenheit zwischen zwei oder mehreren Personen oder Gruppen",
    b2Satz: "Der Konflikt zwischen den beiden Nachbarn eskalierte und musste gerichtlich gelöst werden.",
    arabisch: "صراع / نزاع"
  },
  {
    id: 119,
    wort: "die Entschuldigung",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "1. Die Bitte um Vergebung für einen Fehler oder ein Vergehen; 2. Eine Begründung für ein Verhalten",
    b2Satz: "Er hat sich aufrichtig entschuldigt und versprochen, so etwas nie wieder zu tun.",
    arabisch: "اعتذار"
  },
  {
    id: 120,
    wort: "die Zufriedenheit",
    typ: "noun",
    kategorie: "Gefühle, Probleme & Soziale Themen",
    grammatik: null,
    erklaerung: "Das Gefühl, mit einer Situation oder dem Leben insgesamt zufrieden zu sein; innerer Frieden",
    b2Satz: "Zufriedenheit im Beruf ist wichtiger als ein hohes Gehalt.",
    arabisch: "الرضا / القناعة"
  },

  // ===== NEUE UMFELD & INSTITUTIONEN =====
  {
    id: 121,
    wort: "das Bürgeramt",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine kommunale Behörde, die für Angelegenheiten der Bürger zuständig ist, wie Anmeldungen und Ausweise",
    b2Satz: "Beim Bürgeramt muss man einen Termin buchen, um den Personalausweis zu beantragen.",
    arabisch: "مكتب المواطنين / السجل المدني"
  },
  {
    id: 122,
    wort: "das Jobcenter",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine staatliche Einrichtung, die Arbeitslose betreut und ihnen bei der Jobsuche hilft",
    b2Satz: "Er meldete sich beim Jobcenter arbeitslos und beantragte Arbeitslosengeld.",
    arabisch: "مركز التوظيف"
  },
  {
    id: 123,
    wort: "die Ausländerbehörde",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Die Behörde, die für Angelegenheiten von Ausländern zuständig ist, wie Aufenthaltstitel und Visa",
    b2Satz: "Er musste zur Ausländerbehörde, um seine Aufenthaltserlaubnis zu verlängern.",
    arabisch: "مكتب شؤون الأجانب"
  },
  {
    id: 124,
    wort: "das Finanzamt",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Die staatliche Behörde, die Steuern einzieht und Steuererklärungen bearbeitet",
    b2Satz: "Am Jahresende muss man eine Steuererklärung beim Finanzamt einreichen.",
    arabisch: "مكتب الضرائب"
  },
  {
    id: 125,
    wort: "der Kindergarten",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine Einrichtung zur Betreuung und Förderung von Kindern vor dem Schuleintritt",
    b2Satz: "Sie bringt ihren Sohn jeden Morgen um acht Uhr in den Kindergarten.",
    arabisch: "روضة أطفال"
  },
  {
    id: 126,
    wort: "die Krankenkasse",
    typ: "noun",
    kategorie: "Umfeld & Institutionen",
    grammatik: null,
    erklaerung: "Eine Versicherung, die die Kosten für medizinische Behandlungen übernimmt",
    b2Satz: "In Deutschland ist jeder verpflichtet, eine Krankenkasse zu haben.",
    arabisch: "شركة التأمين الصحي"
  },

  // ===== NEUE SONSTIGE WÖRTER =====
  {
    id: 127,
    wort: "der Einfluss",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die Wirkung, die eine Person oder Sache auf eine andere ausübt; die Macht, etwas zu bewirken",
    b2Satz: "Die Medien haben einen großen Einfluss auf die öffentliche Meinung.",
    arabisch: "تأثير"
  },
  {
    id: 128,
    wort: "die Entwicklung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Der Prozess der Veränderung und des Fortschritts; das Wachsen und Reifen von etwas",
    b2Satz: "Die technologische Entwicklung hat in den letzten Jahrzehnten rasant zugenommen.",
    arabisch: "تطور / تطوير"
  },
  {
    id: 129,
    wort: "die Verantwortung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die Pflicht, für etwas oder jemanden zu sorgen und die Konsequenzen des eigenen Handelns zu tragen",
    b2Satz: "Jeder Arbeitnehmer trägt Verantwortung für die Sicherheit am Arbeitsplatz.",
    arabisch: "مسؤولية"
  },
  {
    id: 130,
    wort: "die Erfahrung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Das Wissen und die Fähigkeiten, die man durch praktisches Erleben und Tun gewinnt",
    b2Satz: "Sie hat viel Erfahrung im Bereich Marketing und kennt sich sehr gut aus.",
    arabisch: "خبرة"
  },
  {
    id: 131,
    wort: "die Entscheidung",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Die Wahl zwischen verschiedenen Möglichkeiten; der Beschluss, etwas Bestimmtes zu tun",
    b2Satz: "Die Entscheidung, ins Ausland zu gehen, fiel ihm nicht leicht.",
    arabisch: "قرار"
  },
  {
    id: 132,
    wort: "die Möglichkeit",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Chance oder Option, etwas zu tun; etwas, das potenziell passieren kann",
    b2Satz: "Es gibt viele Möglichkeiten, Deutsch zu lernen, zum Beispiel durch Kurse oder Sprachreisen.",
    arabisch: "إمكانية / فرصة"
  },
  {
    id: 133,
    wort: "die Schwierigkeit",
    typ: "noun",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Herausforderung oder ein Hindernis; etwas, das nicht leicht zu bewältigen ist",
    b2Satz: "Die größte Schwierigkeit beim Erlernen einer neuen Sprache ist die Überwindung der Angst.",
    arabisch: "صعوبة"
  },
  {
    id: 134,
    wort: "aufmerksam",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Mit voller Konzentration bei der Sache; genau hinhörend oder hinschauend",
    b2Satz: "Die Schüler waren heute sehr aufmerksam und haben gut mitgearbeitet.",
    arabisch: "منتبه"
  },
  {
    id: 135,
    wort: "gründlich",
    typ: "adjective",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Sehr genau, sorgfältig und mit großer Aufmerksamkeit; nichts auslassend",
    b2Satz: "Er hat die Wohnung gründlich geputzt, bevor die Gäste kamen.",
    arabisch: "دقيق / شامل"
  },
  {
    id: 136,
    wort: "allmählich",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Langsam und stetig; nach und nach; sich über einen längeren Zeitraum entwickelnd",
    b2Satz: "Allmählich gewöhnte er sich an das Leben in der neuen Stadt.",
    arabisch: "تدريجيًا"
  },
  {
    id: 137,
    wort: "vermutlich",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Wahrscheinlich; mit großer Sicherheit anzunehmen, aber nicht sicher",
    b2Satz: "Er kommt vermutlich zu spät, weil er im Stau steckt.",
    arabisch: "على الأرجح"
  },
  {
    id: 138,
    wort: "jedenfalls",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Auf jeden Fall; in jedem Fall; zumindest",
    b2Satz: "Das Wetter ist schlecht, aber jedenfalls haben wir heute keine Prüfung.",
    arabisch: "على أي حال"
  },
  {
    id: 139,
    wort: "obwohl",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Eine Konjunktion, die einen Gegensatz ausdrückt; trotz der Tatsache, dass",
    b2Satz: "Obwohl es geregnet hat, sind wir spazieren gegangen.",
    arabisch: "على الرغم من أن"
  },
  {
    id: 140,
    wort: "trotzdem",
    typ: "other",
    kategorie: "Sonstiges",
    grammatik: null,
    erklaerung: "Dennoch; ungeachtet einer bestimmten Situation; dennoch",
    b2Satz: "Er war müde, trotzdem machte er seine Hausaufgaben fertig.",
    arabisch: "مع ذلك / رغم ذلك"
  },

  // ===== NEUE SPRICHWÖRTER & REDEWENDUNGEN =====
  {
    id: 141,
    wort: "Wer rastet, der rostet",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Wer untätig bleibt und sich nicht bewegt, verliert seine Fähigkeiten und Fitness",
    b2Satz: "Wer rastet, der rostet – also bleib aktiv und lerne jeden Tag etwas Neues!",
    arabisch: "من يتوقف يصدأ / الحركة بركة"
  },
  {
    id: 142,
    wort: "Die Axt im Haus ersetzt den Zimmermann",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Mit den richtigen Werkzeugen kann man vieles selbst erledigen, ohne einen Fachmann zu brauchen",
    b2Satz: "Die Axt im Haus ersetzt den Zimmermann – also kauf dir einfach das Werkzeug und mach es selbst!",
    arabisch: "الفأس في المنزل يغني عن النجار"
  },
  {
    id: 143,
    wort: "Ohne Fleiß kein Preis",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Ohne Anstrengung und harte Arbeit kann man nichts erreichen",
    b2Satz: "Ohne Fleiß kein Preis – wenn du dein Deutsch verbessern willst, musst du täglich üben.",
    arabisch: "لا كدح لا نجاح / من جد وجد"
  },
  {
    id: 144,
    wort: "Den Nagel auf den Kopf treffen",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Das Wesentliche genau erkennen und richtig benennen; etwas genau richtig sagen",
    b2Satz: "Mit deiner Bemerkung hast du den Nagel auf den Kopf getroffen.",
    arabisch: "يصيب عين الحقيقة / يصيب كبد الحقيقة"
  },
  {
    id: 145,
    wort: "Alle Wege führen nach Rom",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Es gibt viele verschiedene Möglichkeiten, ein Ziel zu erreichen",
    b2Satz: "Alle Wege führen nach Rom – du kannst Deutsch durch Kurse, Bücher oder Filme lernen.",
    arabisch: "كل الطرق تؤدي إلى روما"
  },
  {
    id: 146,
    wort: "Lügen haben kurze Beine",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Die Wahrheit kommt irgendwann heraus; Lügen nützen auf Dauer nichts",
    b2Satz: "Lügen haben kurze Beine – also sei immer ehrlich zu deinen Freunden!",
    arabisch: "للكذب أرجل قصيرة / الكذب يبان"
  },
  {
    id: 147,
    wort: "Viel hilft viel",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Je mehr man von etwas einsetzt, desto besser ist das Ergebnis",
    b2Satz: "Viel hilft viel – also lerne jeden Tag mindestens zehn neue Wörter!",
    arabisch: "الكثير يفيد"
  },
  {
    id: 148,
    wort: "Hoffnung stirbt zuletzt",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Man sollte niemals die Hoffnung verlieren, egal wie schwierig eine Situation ist",
    b2Satz: "Hoffnung stirbt zuletzt – auch wenn die Prüfung schwer war, gib nicht auf!",
    arabisch: "الأمل يموت آخراً"
  },
  {
    id: 149,
    wort: "ich drücke dir die Daumen",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Ich wünsche dir viel Glück für etwas; eine freundschaftliche Geste der Unterstützung",
    b2Satz: "Ich drücke dir die Daumen für deine Führerscheinprüfung!",
    arabisch: "أتمنى لك التوفيق / بحلق لك أصابعي"
  },
  {
    id: 150,
    wort: "das ist mir egal",
    typ: "phrase",
    kategorie: "Sprichwörter & Redewendungen",
    grammatik: null,
    erklaerung: "Eine umgangssprachliche Äußerung, dass einem etwas gleichgültig ist oder keine Rolle spielt",
    b2Satz: "Das ist mir egal, hauptsache wir treffen uns heute Abend.",
    arabisch: "هذا لا يهمني"
  }
];
