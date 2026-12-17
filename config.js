// ============================================================
//  Einstellungen für die Hochzeitsseite
//  Hier ändert ihr Texte und Daten, ohne index.html anzufassen.
// ============================================================
window.HOCHZEIT = {
  // Web-App-URL aus Google Apps Script (siehe ANLEITUNG.md).
  // Solange das leer ist, läuft die Seite im Demo-Modus und speichert nur im eigenen Browser.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyO-wXfRNIV8zZq4xuZa4Lv8AvNPQXdM0qfSS9iMH2wQxaIYwad9EVshUEp-zfA8JY/exec",

  // Öffentliche Adresse der Seite (für WhatsApp-Erinnerungen und Tisch-QR-Codes)
  seite: "https://gskmedia.github.io/hochzeit/",

  braut: "Alina",
  braeutigam: "Gino",
  datumISO: "2027-07-02T15:30:00+02:00",
  datumText: "Freitag, 2. Juli 2027",

  ort: {
    name: "Beverland Resort",
    strasse: "Beverlandplatz 1",
    plz: "48346 Ostbevern",
    karte: "https://www.google.com/maps/search/?api=1&query=Beverland+Resort+Beverlandplatz+1+48346+Ostbevern"
  },

  // Zimmer verbindlich bis (muss zu FRIST in apps-script.gs passen)
  frist: "2026-12-30T23:59:59+01:00",
  fristText: "30. Dezember 2026",
  // Alle weiteren Zu- und Absagen bis
  zusageFrist: "2027-04-01T23:59:59+02:00",
  zusageFristText: "1. April 2027",

  // Zimmer im Landhotel Beverland, Preis pro Zimmer und Nacht (muss zu ZIMMER in apps-script.gs passen)
  zimmerArten: [
    { id: "dz", name: "Doppelzimmer",  betten: 2, preis: 150 },
    { id: "z3", name: "3-Bett-Zimmer", betten: 3, preis: 170 },
    { id: "z4", name: "4-Bett-Zimmer", betten: 4, preis: 190 },
    { id: "z5", name: "5-Bett-Zimmer", betten: 5, preis: 210 },
    { id: "z6", name: "6-Bett-Zimmer", betten: 6, preis: 230 },
    { id: "z8", name: "8-Bett-Zimmer", betten: 8, preis: 260 }
  ],
  maxZimmer: 4,
  fruehstueckPreis: 11,

  // Tagesablauf. Weitere Punkte einfach ergänzen; "offen: true" setzt die Zeit kursiv.
  ablauf: [
    { zeit: "15:00", titel: "Ankommen", text: "Empfang im Beverland Resort. Ab jetzt könnt ihr eure Zimmer beziehen." },
    { zeit: "15:30", titel: "Freie Trauung", text: "Wir geben uns das Ja-Wort unter freiem Himmel. Spielt das Wetter nicht mit, ziehen wir ins Zelt um." },
    { zeit: "danach", titel: "Empfang & Glückwünsche", text: "Anstoßen, umarmen, Fotos. Dazu gibt es kleine Häppchen.", offen: true },
    { zeit: "abends", titel: "Dinner & Feier", text: "Essen, Reden, Tanzen bis in die Nacht.", offen: true },
    { zeit: "nachts", titel: "Mitternachtssnack", text: "Eine kleine Stärkung für alle, die noch tanzen.", offen: true }
  ],

  dresscode: "Sommerlich schick",
  dresscodeText: "Leichte Stoffe, helle Farben, gern elegant. Die Trauung findet draußen statt, ob auf dem Rasen oder auf der Poolinsel, steht noch nicht fest. Blockabsätze sind eine gute Wahl.",

  // Einwegkamera (muss zu apps-script.gs passen). Die Tisch-QR-Codes führen auf kamera.html.
  kamera: { ab: "2027-07-02T14:00:00+02:00", bis: "2027-07-03T12:00:00+02:00", fotos: 10, stempel: "02 07 '27" },

  // Trauzeugen. Telefonnummern international ohne Leerzeichen, z. B. "+4915112345678".
  trauzeugen: [
    { name: "Kathi Simon",        rolle: "Trauzeugin von Alina", telefon: "+4915785983618" },
    { name: "Stephan Hecht",     rolle: "Trauzeuge von Gino",   telefon: "+4915734395843" },
    { name: "Lennart Sagrowske", rolle: "Trauzeuge von Gino",   telefon: "+4915734226537" }
  ]
};
