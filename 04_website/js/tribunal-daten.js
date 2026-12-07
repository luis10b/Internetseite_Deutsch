/* Tribunal: die drei Fälle als Daten. Jedes Zitat steht wörtlich im Drama (00_buch/maria-magdalena-drama.md),
   Seitenzahlen nach Reclam UB 3173. Prüfung: node tools/tribunal-pruefen.mjs */
window.TRIBUNAL = {
  faelle: [

/* ───────────── FALL I ───────────── */
{
  id: 'schwur', nr: 'I', titel: 'Der Schwur',
  vorwurf: 'Nötigung', angeklagt: 'Meister Anton',
  frage: 'Gilt ein Schwur, den man an der Leiche erzwingt?',
  schritte: [
    { typ: 'lesen', name: 'Anklage', kopf: 'Die Anklage',
      text: [
        'Klaras Mutter liegt tot im Zimmer. Der Bruder Karl ist als Dieb verhaftet worden, und Anton nennt ihn einen «Muttermörder». Gerade ist ein Brief von Leonhard gekommen, in dem er sich von Klara lossagt.',
        'Vor der Leiche verlangt Meister Anton von seiner Tochter einen Schwur. Die Anklage wirft ihm Nötigung vor. Ein Mädchen unter Schock, ein Vater, der mit seinem eigenen Tod droht, und ein Eid auf die Hand der Toten, das könne kein freier Wille sein.',
        'Die Verteidigung sagt, ein Vater in Panik habe nicht gedroht, sondern gebeten. Und Klara habe den Schwur selbst gewollt.'
      ] },
    { typ: 'beweis', name: 'Beweise', kopf: 'Beweisaufnahme', k: 3,
      hinweis: 'Das Gericht hat Zeit für drei von fünf Beweisstücken. Die anderen bleiben ungehört, bis das Urteil gesprochen ist.',
      items: [
        { id: 'a', titel: 'Die Drohung', s: '59 f.',
          z: 'der Karl ist doch nur ein Stümper, er hat die Mutter umgebracht, was will’s heißen? Der Vater blieb am Leben! Komm ihm zu Hilfe, du kannst nicht verlangen, dass er alles allein tun soll, gib du mir den Rest',
          wer: 'Meister Anton zu Klara',
          zeigt: 'Anton stellt sich als Opfer hin, dem Klara den Rest geben könnte. Der Schwur folgt auf diese Rede und nicht auf eine Bitte.' },
        { id: 'b', titel: 'Der Schwur', s: '60',
          z: 'Fass die Hand der Toten und schwöre mir, dass du bist, was du sein sollst! … Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!',
          wer: 'Anton und Klara · Regieanweisung: Klara «fast wahnsinnig», sie ruft «wie ein Kind»',
          zeigt: 'Die Regieanweisung beschreibt Klara als «fast wahnsinnig», und sie ruft «wie ein Kind». Das Stück selbst zeigt also, dass sie in diesem Moment nicht frei entscheidet.' },
        { id: 'c', titel: 'Der Abgang', s: '60',
          z: 'Gut! … Es ist schönes Wetter! Wir wollen Spießruten laufen, straßauf, straßab!',
          wer: 'Meister Anton, gleich nach dem Schwur',
          zeigt: 'Anton sagt kein Wort zu seiner Tochter und tröstet sie nicht. Ihn beschäftigt, wie sie vor den Nachbarn dastehen.' },
        { id: 'd', titel: 'Die abgebrochene Frage', s: '59',
          z: 'Kannst nicht? Kannst nicht? Was ist das? Bist du –',
          wer: 'Meister Anton, kurz vor dem Schwur',
          zeigt: 'Anton ahnt etwas und fragt nicht zu Ende. Er hätte Klara reden lassen können und nimmt stattdessen den Eid.' },
        { id: 'e', titel: 'Klara allein', s: '91',
          z: 'Bist du zu schwach dazu? So frag dich, ob du stark genug bist, deinen Vater mit abgeschnittener Kehle –',
          wer: 'Klara, Selbstgespräch, viel später',
          zeigt: 'Der Schwur wirkt weiter. Klara denkt an ihren Vater «mit abgeschnittener Kehle», und der Schwur hält sie fest wie ein Käfig.' }
      ] },
    { typ: 'wahl', name: 'Massstab', kopf: 'Welchen Massstab legt das Gericht an?',
      frage: 'Ohne Massstab kann man nicht urteilen. Wähle einen.',
      optionen: [
        { t: 'Wort ist Wort', folge: 'Ein Schwur gilt immer, auch unter Druck. Dann war Klaras Schweigen Pflicht, und Anton hat nichts Unrechtes verlangt. Klara denkt im Stück selbst so.' },
        { t: 'Nur freie Zusagen zählen', folge: 'Unter Schock und Drohung ist ein Schwur nichtig. Dann hätte Klara reden dürfen. Im Stück tut sie es nicht, weil sie dem Schwur glaubt, auch wenn er rechtlich nichts wert wäre.' },
        { t: 'Ungültig, aber wirksam', folge: 'Der Schwur bindet nicht, wirkt aber, weil Klara ihm glaubt. Dann zählt nicht, ob er gilt, sondern ob Anton wusste, was er auslöst.' }
      ] },
    { typ: 'twist', name: 'Neues Beweisstück', kopf: 'Neues Beweisstück: Klara fühlt sich schon vor dem Schwur schuldig',
      text: 'Zwei Stellen aus dem ersten Akt kommen dazu. Klara hat vor ihrer Mutter schon etwas verschwiegen, bevor sie den Eid leistet.',
      items: [
        { s: '43', z: 'zog sie mich zu sich nieder und küsste meinen entweihten Mund.', wer: 'Klara zu Leonhard, über die kranke Mutter' },
        { s: '43 f.', z: 'Er weiß nicht, warum wir Eile haben, er kann’s nicht wissen, und wir können’s ihm nicht sagen', wer: 'Klara zu Leonhard, über ihren Vater' }
      ],
      frage: 'Klara schwört, dem Vater «nie Schande» zu machen, und fühlt sich selbst schon entehrt. Was heisst das für dein Urteil?',
      optionen: [
        { t: 'Das macht den Schwur schlimmer', folge: 'Sie soll etwas schwören, das sie schon nicht mehr einhalten kann. Der Zwang ist doppelt, denn sie muss lügen oder den Eid gleich wieder brechen.' },
        { t: 'Das macht Klara mitverantwortlich', folge: 'Sie hätte widersprechen können. Aber wem? Ein Vater, der gerade mit seinem Tod droht, ist kein Gegenüber für ein Geständnis.' },
        { t: 'Das ändert nichts', folge: 'Dann bleibt es bei der Frage, was Anton wusste. Er ahnte es und fragte nur halb: «Bist du –».' }
      ] },
    { typ: 'verteilung', name: 'Verteilung', id: 'v1', kopf: 'Wer trägt wie viel?',
      frage: 'Verteile 100 Punkte. Es muss nicht aufgehen wie bei einem Prozess.',
      parteien: [
        { id: 'anton', name: 'Meister Anton', sub: 'der Druck' },
        { id: 'klara', name: 'Klara', sub: 'die Zusage' },
        { id: 'leonhard', name: 'Leonhard', sub: 'der Anlass' },
        { id: 'leute', name: 'Die Leute', sub: 'der Massstab, der Anton antreibt' }
      ] },
    { typ: 'spruch', name: 'Urteil', kopf: 'Das Urteil',
      optionen: [
        { t: 'Der Schwur ist nichtig. Anton wird verwarnt.', begr: 'Du nimmst die Regieanweisung ernst. Wer fast wahnsinnig ist, kann nichts freiwillig schwören.' },
        { t: 'Der Schwur gilt in Klara, nicht vor Gericht. Anton hat ihn missbraucht.', begr: 'Du trennst Recht und Wirkung. Das ist näher am Stück, als es klingt.' },
        { t: 'Kein Schuldspruch. Anton handelt nach den Regeln seiner Welt, und das ist das Problem.', begr: 'Du verurteilst nicht den Mann, sondern den Massstab. Das passt zu Hebbels Idee, dass das Tragische aus der Enge der Bürgerwelt kommt.' }
      ] }
  ],
  befund: [
    'Vor einem Gericht hätte der Schwur keine Wirkung, aber in Klara wirkt er stark. Er schliesst ihr den Mund (Beweisstück E) und bindet sie, obwohl sie ihn schon im Augenblick des Schwörens nicht mehr halten kann.',
    'Anton hätte die Frage «Bist du –» zu Ende stellen können. Er tut es nicht, weil die Antwort seine Ehre treffen würde. Der Schwur verhindert, dass Klara antworten muss.'
  ],
  these: 'Der Schwur an der Leiche ist keine Bitte, sondern ein Mittel, die Wahrheit nicht hören zu müssen.',
  /* Musterlösung: unsere begründete Lesart zum Vergleichen. Zitate stehen nur über die Beweisstücke (tragend), der Rest ist eigene Rede. */
  muster: {
    hinweis: 'Das ist unsere Lesart, wie wir den Fall gedacht haben. Eine begründete Lesart, keine einzige richtige Lösung. Was im Text steht, und was wir daraus deuten, trennen wir unten.',
    punkte: [
      { typ: 'wahl', schritt: 2, name: 'Massstab', richtig: 2, nah: [1], beleg: 'Deutung',
        gleich: 'Du trennst die Frage, ob der Schwur gilt, von der Frage, was er anrichtet. Genau das tun wir auch: Vor einem Gericht trüge er nichts, aber Klara glaubt ihm, und deshalb wirkt er wie ein Käfig (Beweisstück E).',
        etwas: 'Du hältst den Schwur ebenfalls für nicht tragfähig. Wir gehen einen Schritt weiter: Dass er trotzdem wirkt, ist der eigentliche Punkt, denn Klara hält sich bis zuletzt daran.',
        anders: 'Wir lesen den Schwur weder als reine Pflicht noch als blosse Leere. Er kann ungültig sein und Klara trotzdem binden. Wer nur eines von beiden sieht, übersieht, warum Anton ihn wählt.' },
      { typ: 'twist', schritt: 3, name: 'Neues Beweisstück', richtig: 0, nah: [1], beleg: 'Deutung',
        gleich: 'Der Zwang ist doppelt. Klara muss etwas schwören, das sie in ihren eigenen Augen schon nicht mehr halten kann (S. 43). Sie muss also lügen oder den Eid gleich wieder brechen.',
        etwas: 'Dass Klara mitverantwortlich ist, lässt sich im Text halten. Wir gewichten es schwächer, weil sie vor einem Vater steht, der mit seinem Tod droht. Wem sollte sie da etwas gestehen?',
        anders: 'Wir sehen im neuen Beweisstück weder eine Entlastung für Anton noch eine Nebensache. Es zeigt, dass der Schwur Klara in eine Lage bringt, aus der sie nur noch verlieren kann.' },
      { typ: 'verteilung', schritt: 4, id: 'v1', name: 'Punkteverteilung', beleg: 'Deutung',
        werte: { anton: 45, leute: 30, leonhard: 15, klara: 10 },
        gleich: 'Deine Verteilung liegt nah an unserer: die Hauptlast bei Anton, dahinter die Leute als Massstab, der ihn antreibt.',
        etwas: 'Die Richtung stimmt zu grossen Teilen. Wir legen viel auf die Leute (30), weil Antons Angst vor dem Gerede der Stadt den Schwur erst nötig macht. Davon spricht schon sein Satz über die Spiessruten (Beweisstück C).',
        anders: 'Wir verschieben das Gewicht deutlich zu Anton und zu den Leuten. Klara trägt wenig, weil sie unter Druck zusagt. Leonhard ist der Anlass, nicht der Urheber des Schwurs.' },
      { typ: 'spruch', schritt: 5, name: 'Urteil', richtig: 1, nah: [0, 2], beleg: 'Deutung',
        gleich: 'Du trennst Recht und Wirkung, wie wir es tun: Vor Gericht würde der Schwur nichts gelten, in Klara gilt er trotzdem, und Anton hat das ausgenutzt.',
        etwas: 'Dein Urteil liegt in der Nähe und fragt nach derselben Sache, Antons Verantwortung. Wir verurteilen aber sein Handeln und nicht nur den Eid, und wir stellen den Massstab der Leute nicht frei.',
        anders: 'Unser Urteil verbindet beides: Der Schwur ist rechtlich nichtig und wirkt trotzdem.' }
    ],
    warum: 'Wir halten Anton für den, der den Schwur macht, und die Leute für den Grund, warum er ihn braucht. Die Drohung (A) geht dem Eid voraus: Anton macht sich zum Opfer, Klara zur Täterin. Der Schwur selbst (B) fällt, als sie laut Regieanweisung fast wahnsinnig ist. Und die abgebrochene Frage «Bist du –» (D) zeigt, dass Anton die Antwort gar nicht hören will. Der Schwur ersetzt diese Antwort. Dahinter stehen die Leute, denn gleich nach dem Eid redet Anton von den Spiessruten (C).',
    tragend: ['a', 'b', 'd'],
    belegt: ['Die Drohung kommt vor dem Schwur (S. 59 f.).', 'Die Regieanweisung nennt Klara «fast wahnsinnig» (S. 60).', 'Anton bricht seine Frage «Bist du –» ab (S. 59).'],
    deutung: ['Dass der Schwur die Antwort ersetzen soll, ist unsere Lesart.', 'Wie viel die Leute tragen, ist eine Gewichtung. Im Text steht keine Zahl.', 'Dass der Schwur «in Klara gilt», deutet ihr Verhalten.']
  }
},

/* ───────────── FALL II ───────────── */
{
  id: 'kassierer', nr: 'II', titel: 'Der Kassierer',
  vorwurf: 'Täuschung', angeklagt: 'Leonhard',
  frage: 'Entschuldigt es, dass alle so rechnen?',
  schritte: [
    { typ: 'lesen', name: 'Anklage', kopf: 'Die Anklage',
      text: [
        'Leonhard wollte Kassierer werden und Klara heiraten. Er hat sich die Stelle durch eine Intrige gesichert, Klara in der Laube «auf die Probe gestellt» und sie dann per Brief fallen lassen, als die Rechnung nicht mehr aufging.',
        'Die Anklage wirft ihm Täuschung aus Berechnung vor. Die Verteidigung sagt, er habe nur getan, was jeder in seiner Welt tut, nämlich gerechnet.'
      ] },
    { typ: 'beweis', name: 'Kreuzverhör', kopf: 'Kreuzverhör', k: 3,
      hinweis: 'Du darfst Leonhard drei Fragen stellen. Seine Antworten sind Zitate aus dem Stück. Die anderen drei bleiben ungestellt.',
      items: [
        { id: 'a', titel: 'Warum sind Sie zwei Wochen weggeblieben?', s: '44',
          z: 'Den kleinen Zwist führte ich selbst listig herbei, damit ich wegbleiben könnte, ohne dass es zu sehr auffiele.',
          wer: 'Leonhard zu Klara',
          zeigt: 'Er hat den Streit mit Absicht herbeigeführt. Das zeigt, dass er seine Schritte plant.' },
        { id: 'b', titel: 'Wie kamen Sie an die Stelle?', s: '45',
          z: 'Mit drei Gläsern war’s getan. Ein paar Kameraden von mir mussten ihm auf den Leib rücken.',
          wer: 'Leonhard über seinen Mitbewerber, den jungen Herrmann',
          zeigt: 'Er hat den Mitbewerber betrunken machen lassen. Leonhard erzählt selbst, wie er Herrmann später «schwermütig» an der Brücke stehen sah.' },
        { id: 'c', titel: 'Warum die «Probe»?', s: '42',
          z: 'noch diesen Abend stell ich sie auf die Probe! Will sie mein Weib werden, so weiß sie, dass sie nichts wagt.',
          wer: 'Leonhard über den Abend in der Laube',
          zeigt: 'Aus Eifersucht stellt er Klara auf die Probe. Wenn sie ja sagt, ist sie an ihn gebunden.' },
        { id: 'd', titel: 'Was wollen Sie von der Familie?', s: '46',
          z: 'Hat dein Vater die tausend Taler noch immer in der Apotheke stehen?',
          wer: 'Leonhard zu Klara, im selben Atemzug mit der Versöhnung',
          zeigt: 'Mitten im Gespräch geht es plötzlich um Geld. Später verteidigt er das mit den Erzvätern (S. 51).' },
        { id: 'e', titel: 'Warum die Trennung?', s: '82',
          z: 'Eben weil ich ein Mann von Wort bin, muss ich dir antworten, wie ich dir geantwortet habe. … ich war frei in meinem Gefühl, wie vor dem Gesetz.',
          wer: 'Leonhard zu Klara, nachdem er ihr abgeschrieben hat',
          zeigt: 'Er nennt sich einen «Mann von Wort» und beruft sich auf das Gesetz, nachdem er ihr mit dem Brief abgeschrieben hat.' },
        { id: 'f', titel: 'Wer ist schuld?', s: '82',
          z: 'was deinen Vater betrifft, so kannst du ihm keck ins Gesicht sagen, dass er allein schuld ist!',
          wer: 'Leonhard zu Klara',
          zeigt: 'Er schiebt die Schuld dem Vater zu. Seinen Grund sagt er nur für sich: Wer die Aussteuer seiner Tochter wegschenke, dürfe sich nicht wundern. Er rechnet auch hier.' }
      ] },
    { typ: 'wahl', name: 'Massstab', kopf: 'Entschuldigt Üblichkeit?',
      frage: 'Leonhard sagt: «Sogar die heiligen Erzväter verschmähten nicht den Mahlschatz ihrer Weiber» (S. 51). Heirat war damals ein Geschäft. Zählt das als Entschuldigung?',
      optionen: [
        { t: 'Ja, er handelt wie alle', folge: 'Dann ist Leonhard ein Kind seiner Zeit. Das entlastet aber auch den, der am meisten davon profitiert.' },
        { t: 'Nein, üblich ist nicht anständig', folge: 'Wenn «alle machen es» nicht zählt, ist Leonhard voll verantwortlich. Dann musst du aber auch fragen, warum es in dieser Stadt niemand ändert.' },
        { t: 'Teilweise: die Mitgift ja, die Intrige nein', folge: 'Du trennst Brauch und Betrug. Die Mitgiftrechnung ist üblich, die Täuschung gegen Herrmann und Klara nicht.' }
      ] },
    { typ: 'verteilung', name: 'Verteilung', id: 'v1', kopf: 'Wer trägt wie viel?',
      frage: 'Verteile 100 Punkte, bevor das letzte Beweisstück kommt.',
      parteien: [
        { id: 'leonhard', name: 'Leonhard', sub: 'die Rechnung' },
        { id: 'anton', name: 'Meister Anton', sub: 'der Vater, der «wegschenkt»' },
        { id: 'klara', name: 'Klara', sub: 'ihr Vertrauen' },
        { id: 'markt', name: 'Der Markt der Ehen', sub: 'wer was bringt' }
      ] },
    { typ: 'twist', name: 'Neues Beweisstück', kopf: 'Neues Beweisstück: wohin die tausend Taler gegangen sind',
      text: 'Leonhard wirft Anton später vor, er habe Klaras Aussteuer «weggeschenkt». Im ersten Akt erzählt Anton ihm, wohin das Geld gegangen ist.',
      items: [
        { s: '54', z: 'Jetzt weiß Er, wo das Geld geblieben ist, … mein alter Meister ist begraben, … Die Verschreibung hab ich dem Toten, bevor sie den Sarg zunagelten, unter den Kopf geschoben', wer: 'Meister Anton zu Leonhard' },
        { s: '51 f.', z: 'Also doch weg! Nun, so brauch ich mir von dem alten Werwolf auch nichts gefallen zu lassen, wenn er mein Schwiegervater ist!', wer: 'Leonhard, beiseite' }
      ],
      frage: 'Anton hat die tausend Taler nicht verprasst, sondern seinem alten Meister gegeben und ihm die Schuldverschreibung mit in den Sarg gelegt. Leonhard sagt dazu nur beiseite: «Also doch weg!» Ändert das deine Verteilung?',
      optionen: [
        { t: 'Ja, Leonhard wird schwerer', folge: 'Leonhard sieht nur die Summe und nicht den Menschen. Das macht seine Rechnung kälter.' },
        { t: 'Ja, aber auch Anton verschiebt sich', folge: 'Der Mann, der heimlich eine Schuld begleicht, ist derselbe, der seine Tochter mit dem Tod bedroht. Bei Anton gehört beides zur Ehre, die Güte und der Zwang.' },
        { t: 'Nein', folge: 'Dann bleibt es bei der ersten Verteilung. Du hältst Leonhards Berechnung für unabhängig von Antons Geschichte.' }
      ] },
    { typ: 'verteilung', name: 'Überarbeitung', id: 'v2', basis: 'v1', kopf: 'Verteilung nach dem neuen Beweisstück',
      frage: 'Passe deine Punkte an. Was sich ändert, siehst du daneben.' },
    { typ: 'spruch', name: 'Urteil', kopf: 'Das Urteil',
      optionen: [
        { t: 'Schuldig der Täuschung. Die Rechnung mit der Mitgift bleibt straflos.', begr: 'Du trennst Brauch und Betrug.' },
        { t: 'Schuldig im Ganzen. Wer Menschen wie Posten in einer Rechnung behandelt, haftet für das Ergebnis.', begr: 'Du verurteilst die Haltung und nimmst Leonhards «Üblichkeit» nicht als Schutz.' },
        { t: 'Freispruch. Er hat nur den Preis bezahlt, den die Welt verlangt.', begr: 'Du stellst die Welt vor Gericht, nicht den Mann.' }
      ] }
  ],
  befund: [
    'Im Stück rechnet jeder. Leonhard denkt an Stelle und Mitgift, Anton an Ehre und Ruf, und die Leute daran, was sich gehört. Auffällig ist, dass Leonhard sich Klara gegenüber einen «Mann von Wort» nennt, obwohl er sie per Brief entlassen hat.',
    'Interessant ist der Vergleich der beiden Männer. Anton gibt Geld still weg (S. 54), Leonhard will es haben (S. 46, 51). Beide halten sich für ehrlich.'
  ],
  these: 'Leonhard rechnet kälter als alle anderen. Das Übliche schützt ihn nur zum Teil, denn die Intrige gegen Herrmann war kein Brauch.',
  /* Musterlösung: unsere begründete Lesart zum Vergleichen. */
  muster: {
    hinweis: 'Das ist unsere Lesart, wie wir den Fall gedacht haben. Eine begründete Lesart, keine einzige richtige Lösung. Was im Text steht, und was wir daraus deuten, trennen wir unten.',
    punkte: [
      { typ: 'wahl', schritt: 2, name: 'Massstab', richtig: 2, nah: [1], beleg: 'Deutung',
        gleich: 'Du trennst Brauch und Betrug. Die Mitgiftrechnung gehört zu dieser Zeit (Leonhard beruft sich auf die Erzväter, S. 51), die Intrige nicht.',
        etwas: 'Du verurteilst Leonhard hart und lässt «alle machen es» nicht gelten. Das ist begründbar, übersieht aber, dass in dieser Welt jeder die Mitgift rechnet, auch Anton. Wir ziehen die Linie enger.',
        anders: 'Wenn Üblichkeit alles entschuldigt, bleibt von Leonhards Schuld nichts übrig. Die Intrige gegen Herrmann hat aber kein Brauch gedeckt. Die hat er selbst gebaut.' },
      { typ: 'twist', schritt: 4, name: 'Neues Beweisstück', richtig: 1, nah: [0], beleg: 'Deutung',
        gleich: 'Leonhards Reaktion («Also doch weg!») zeigt, dass er nur die Summe sieht. Zugleich verschiebt sich Anton: Er zahlt heimlich eine Schuld und droht seiner Tochter mit dem Tod. Ehre heisst bei ihm Güte und Zwang.',
        etwas: 'Dass Leonhard schwerer wird, stimmt. Wir sehen zusätzlich, dass sich Antons Bild verändert, weil er auch der Mann ist, der still eine Schuld bezahlt hat (S. 54).',
        anders: 'Wir glauben nicht, dass das neue Beweisstück nichts ändert. Es zeigt, wie verschieden die beiden Männer mit Geld und Ehre umgehen, und das verschiebt die Gewichte.' },
      { typ: 'verteilung', schritt: 5, id: 'v2', name: 'Punkteverteilung nach dem Beweisstück', beleg: 'Deutung',
        werte: { leonhard: 45, markt: 30, anton: 20, klara: 5 },
        gleich: 'Deine Verteilung liegt nah an unserer: Leonhard trägt am meisten, der Markt der Ehen steht dahinter, Anton und Klara tragen wenig.',
        etwas: 'Die Richtung stimmt. Wir geben dem Markt der Ehen (30) viel Gewicht, weil dort alle so rechnen. Anton behält 20, weil er seine Tochter in diesen Markt schickt.',
        anders: 'Wir legen den Schwerpunkt klar auf Leonhard und auf den Markt, auf dem alle so rechnen. Klara trägt fast nichts, weil sie getäuscht wird.' },
      { typ: 'spruch', schritt: 6, name: 'Urteil', richtig: 0, nah: [1, 2], beleg: 'Deutung',
        gleich: 'Du verurteilst die Täuschung und lässt die Mitgift-Rechnung aus der Strafe heraus. Das ist unsere Linie.',
        etwas: 'Dein Urteil liegt in der Nähe. Wir halten es für genauer, nur die Täuschung zu verurteilen, weil sonst Brauch und Betrug ineinanderlaufen.',
        anders: 'Unser Urteil trennt: Die Täuschung ist Leonhards Tat, die Mitgift ist der Brauch der Stadt.' }
    ],
    warum: 'Leonhards Intrige gegen Herrmann (B), der künstlich erzeugte Streit (A) und die «Probe» (C) sind Handlungen, die er selbst plant. Dafür steht er persönlich ein. Die Mitgift dagegen ist in dieser Welt Brauch und nicht seine Erfindung. Der Vergleich mit Antons stiller Schuld (S. 54) zeigt, dass beide Männer Ehre rechnen, nur mit anderem Ergebnis: Der eine verschweigt seine Güte, der andere stellt seine Berechnung aus.',
    tragend: ['a', 'b', 'c', { titel: 'Antons stille Schuld', s: '54' }],
    belegt: ['Leonhard führt den Streit absichtlich herbei (S. 44).', 'Er bringt den Konkurrenten Herrmann mit Hilfe von Kameraden zu Fall (S. 45).', 'Anton hat die tausend Taler still einem Mann in Not gegeben (S. 54).'],
    deutung: ['Dass die Mitgift «nur» Brauch ist, ist eine Abwägung, kein Textbefund.', 'Die Gewichtung der Punkte ist unsere Entscheidung.', 'Dass beide Männer Ehre rechnen, ist eine Deutung.']
  }
},

/* ───────────── FALL III ───────────── */
{
  id: 'hand', nr: 'III', titel: 'Die Hand',
  vorwurf: 'Unterlassene Hilfe', angeklagt: 'Sekretär · Karl · Meister Anton',
  frage: 'Wer hätte Klara halten können?',
  schritte: [
    { typ: 'lesen', name: 'Anklage', kopf: 'Die Anklage',
      text: [
        'Klara geht am Abend zum Brunnen. Drei Männer, die ihr nahestehen, hätten das vielleicht verhindern können, jeder in einem anderen Moment.',
        'Die Anklage wirft ihnen unterlassene Hilfeleistung vor. Die Verteidigung sagt, keiner habe genug gewusst. Du beurteilst drei Szenen und entscheidest zuerst, was jeder wusste, und danach, wie schwer das wiegt.'
      ] },
    { typ: 'fenster', name: 'Drei Momente', kopf: 'Drei Momente',
      items: [
        { wer: 'Der Sekretär', s: '76', frage: 'Klara sagt, sie müsse zu Leonhard und ihn um Gnade bitten. Der Sekretär fragt, ob er sie richtig verstehe, und sie sagt Ja. Wusste er, was mit ihr los ist?',
          z: 'Darüber kann kein Mann weg! Vor dem Kerl, dem man ins Gesicht spucken möchte, die Augen niederschlagen müssen?',
          richtig: 'ja',
          befund: 'Er weiss es, denn Klara bestätigt auf seine Frage «versteh ich dich?» mit «Ja!». Er macht daraus aber eine Frage der Männerehre und nicht der Hilfe.' },
        { wer: 'Karl', s: '90', frage: 'Er sieht Klara kurz vor dem Gang. Was wusste er?',
          z: 'Die kommt mir ganz sonderbar vor!',
          richtig: 'ahnte',
          befund: 'Er ahnt es, doch es bleibt bei der Ahnung, und er singt weiter. Kurz davor hatte er noch zu ihr gesagt: «Bleibst du ihm nicht?» (S. 90).' },
        { wer: 'Meister Anton', s: '93 f.', frage: 'Der sterbende Sekretär bittet um seine Hand. Was wusste Anton?',
          z: 'Geb’ Er mir die Hand darauf, dass Er Seine Tochter nicht verstoßen will … Nein! … Aber ich werde ihr Platz machen, und sie weiß das, ich hab’s ihr gesagt!',
          richtig: 'ja',
          befund: 'Er versteht in diesem Moment: «Ha, mir gehen die Augen auf!» Er sagt, dass er ihr «Platz machen» werde, und gibt die Hand trotzdem nicht. Die Regieanweisung dazu lautet, er steckt beide Hände in die Tasche.' }
      ] },
    { typ: 'verteilung', name: 'Verteilung', id: 'v1', kopf: 'Wer trägt wie viel?',
      frage: 'Verteile 100 Punkte. Beachte, was jeder wusste und was er hätte tun können.',
      parteien: [
        { id: 'sekretaer', name: 'Der Sekretär', sub: 'wusste es, ging' },
        { id: 'karl', name: 'Karl', sub: 'ahnte es, sang' },
        { id: 'anton', name: 'Meister Anton', sub: 'wusste es, gab die Hand nicht' },
        { id: 'leute', name: 'Die Leute', sub: 'die Zungen, die Anton fürchtet' }
      ] },
    { typ: 'twist', name: 'Neues Beweisstück', kopf: 'Neues Beweisstück: zwei Hände',
      text: 'Zwei Szenen, die mehr als dreissig Seiten auseinanderliegen, haben dasselbe Bild.',
      items: [
        { s: '60', z: 'Fass die Hand der Toten und schwöre mir, dass du bist, was du sein sollst!', wer: 'Meister Anton zu Klara, am Sarg der Mutter' },
        { s: '93 f.', z: 'Geb’ Er mir die Hand darauf, dass Er Seine Tochter nicht verstoßen will', wer: 'Der Sekretär zu Meister Anton · Antons Antwort: «Nein!», beide Hände in der Tasche' }
      ],
      frage: 'Am Anfang verlangt Anton eine Hand, am Ende verweigert er eine. Ist das Zufall oder Absicht?',
      optionen: [
        { t: 'Zufall, das Wort liegt nahe', folge: 'Möglich. Es fällt aber auf, dass es zweimal an so wichtigen Stellen vorkommt.' },
        { t: 'Motiv: Hand als Bindung und Verweigerung', folge: 'Das ist unsere Lesart. Antons «Hand» fordert Gehorsam, gibt aber keinen Halt. Die Hand steht für seine Ehre und nicht für seine Liebe.' },
        { t: 'Das müsste man weiter prüfen', folge: 'Das ist vernünftig. Prüfe im Text, wo sonst noch «Hand» vorkommt, bevor du das Motiv behauptest.' }
      ] },
    { typ: 'spruch', name: 'Urteil', kopf: 'Das Urteil',
      optionen: [
        { t: 'Meister Anton ist schuldig der Verweigerung. Die anderen werden freigesprochen.', begr: 'Er wusste, was er sagte, und hätte die Hand geben können. Das ist die strengste Lesart.' },
        { t: 'Alle drei sind teilweise schuldig, keiner trägt es allein.', begr: 'Das passt dazu, dass im Stück die meisten nicht aus Bosheit handeln.' },
        { t: 'Freispruch für alle. Verurteilt wird die Sitte.', begr: 'Du urteilst über den Massstab. Das kann ein Gericht nicht, ein Drama schon.' }
      ] }
  ],
  befund: [
    'Der sterbende Sekretär bittet Anton um die Hand darauf, dass er seine Tochter nicht verstossen will. Anton antwortet mit Nein und steckt die Hände in die Tasche. Danach ruft er doch nach der Leiter, aber da ist es schon zu spät.',
    'Das Motiv der Hand verbindet das Ende des ersten Aktes mit dem Schluss des Stücks. Das kann man im Gespräch als These vertreten, wenn man die Belege zeigen kann.'
  ],
  these: 'Anton verlangt eine Hand, wo er Gehorsam will, und verweigert sie, wo sie Halt gäbe. Daran sieht man, was seine Ehre ihm bedeutet.',
  /* Musterlösung: unsere begründete Lesart zum Vergleichen. */
  muster: {
    hinweis: 'Das ist unsere Lesart, wie wir den Fall gedacht haben. Eine begründete Lesart, keine einzige richtige Lösung. Was im Text steht, und was wir daraus deuten, trennen wir unten.',
    punkte: [
      { typ: 'fenster', schritt: 1, name: 'Wusste er es?', beleg: 'Text',
        gleich: 'Alle drei Szenen liest du so, wie sie im Text stehen: Der Sekretär weiss es, Karl ahnt es, Anton weiss es.',
        etwas: 'Zwei von drei Szenen stimmen. Sieh dir die abweichende noch einmal an. Gerade bei Karl entscheidet ein Wort darüber, ob er etwas ahnt oder weiss.',
        anders: 'Hier weicht deine Lesart deutlich ab. Im Text wissen der Sekretär und Anton Bescheid, Karl ahnt nur. Daran hängt, wer wie viel trägt.' },
      { typ: 'twist', schritt: 3, name: 'Das Hand-Motiv', richtig: 1, nah: [2], beleg: 'Deutung',
        gleich: 'Das ist die Lesart der Gruppe: Antons Hand fordert Gehorsam (S. 60) und verweigert Halt (S. 93 f.). Bevor du das im Gespräch behauptest, suche im Text nach weiteren Stellen mit «Hand». Es ist ein Muster, aber noch kein Beweis.',
        etwas: 'Vorsicht ist richtig. Wir halten das Motiv trotzdem für tragfähig, weil beide Stellen eine Regieanweisung haben. Prüfen musst du es im Text.',
        anders: 'Wir lesen es nicht als Zufall: zwei Szenen mit Regieanweisung, mehr als dreissig Seiten auseinander, dasselbe Bild. Das ist unsere Deutung. Belegt ist nur, dass beide Szenen so im Text stehen.' },
      { typ: 'verteilung', schritt: 2, id: 'v1', name: 'Punkteverteilung', beleg: 'Deutung',
        werte: { anton: 40, leute: 30, sekretaer: 15, karl: 15 },
        gleich: 'Deine Verteilung liegt nah an unserer: Anton trägt am meisten, die Leute stehen als Massstab dahinter, Sekretär und Karl teilen den Rest.',
        etwas: 'Die Richtung stimmt. Wir legen viel auf die Leute (30), weil sie der Massstab sind, der alle drei lenkt. Anton bleibt vorn, weil er die Hand hatte.',
        anders: 'Wir legen den Schwerpunkt auf Anton und auf die Leute. Sekretär und Karl tragen weniger, weil der eine wusste und der andere nur ahnte, beide aber nicht so viel in der Hand hatten wie Anton.' },
      { typ: 'spruch', schritt: 4, name: 'Urteil', richtig: 1, nah: [0], beleg: 'Deutung',
        gleich: 'Alle drei tragen Schuld, keiner allein, mit Schwerpunkt bei Anton. So haben wir es gedacht.',
        etwas: 'Dein Urteil liegt in der Nähe: Du siehst Anton als den, der am meisten trägt. Wir lassen die anderen beiden aber nicht frei, weil auch sie wussten oder ahnten und nichts taten.',
        anders: 'Unser Urteil verteilt die Schuld auf alle drei. Ein Freispruch für alle verlegt sie auf die Sitte, und das kann ein Drama zeigen, ein Gericht nicht.' }
    ],
    warum: 'Anton wusste es und gab die Hand nicht (S. 93 f.). Der Sekretär wusste es und machte daraus eine Frage der Männerehre (S. 76). Karl ahnte es und sang weiter (S. 90). Keiner handelt allein, darum teilen wir die Schuld, und Antons Anteil ist am grössten, weil er die Hand hatte. Hinter allen dreien stehen die Leute als Massstab, der sie lenkt.',
    tragend: [{ titel: 'Antons verweigerte Hand', s: '93 f.' }, { titel: 'Der Sekretär und die Männerehre', s: '76' }, { titel: 'Karl ahnt und singt weiter', s: '90' }],
    belegt: ['Der Sekretär weiss es: Klara bestätigt es ihm (S. 76).', 'Karl ahnt es nur (S. 90).', 'Anton gibt die Hand nicht, obwohl er es weiss (S. 93 f.).'],
    deutung: ['Die Gewichtung der Punkte ist unsere Entscheidung.', 'Dass die Leute alle drei lenken, ist eine Deutung.', 'Das Hand-Motiv ist eine Lesart der Gruppe und im Text zu prüfen.']
  }
}

  ],

  schluss: {
    kopf: 'Das Urteil des Stücks',
    zitat: { s: '95', z: 'Ich verstehe die Welt nicht mehr!', wer: 'Meister Anton, letzter Satz des Stücks' },
    text: 'Anton hat das ganze Stück über Ehre und Schande beurteilt und bleibt am Ende ohne Urteil zurück. Das ist die Antwort des Stücks auf deine drei Verfahren.'
  }
};
