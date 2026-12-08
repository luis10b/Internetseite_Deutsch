/* Tinder-Profile: Daten. Die Figuren hätten heute Dating-Profile; die App heisst «Tinder» und ist frei erfunden.
   Zitate (Felder z / s / wer) stehen wörtlich im Drama (00_buch/maria-magdalena-drama.md), Seiten nach Reclam UB 3173.
   Alles andere (Bio, «Sucht», Flaggen, Interessen, Kommentare) ist zugespitzte Interpretation und wird so gekennzeichnet.
   Prüfung: node tools/profile-pruefen.mjs */
window.PROFILE = {
  app: { name: 'Tinder', claim: 'Wisch dich durchs Stück' },
  personen: [
    {
      id: 'leonhard', name: 'Leonhard', alter: 'jung', beruf: 'Schreiber, will Kassierer werden', ort: '0,4 km entfernt (und er bleibt weg)',
      kurz: 'Strebsam, verbindlich, verfügbar bis zur nächsten Beförderung.',
      chips: ['Aufstieg', 'Briefe'],
      bio: 'Ich arbeite hart an meiner Karriere und suche jemanden, der mich dabei nicht aufhält. Ruf ist mir wichtig, deiner auch. Gespräche über Gefühle bitte schriftlich und mit einer Woche Vorlauf.',
      sucht: 'Eine Partie, die zum Aufstieg passt. Keine Altlasten, keine Gerüchte, keine Rückfragen.',
      prompts: [
        { f: 'Mein Selbstbild', a: 'Verlässlich. Sagt er sogar selbst:', z: { z: 'Eben weil ich ein Mann von Wort bin, muss ich dir antworten, wie ich dir geantwortet habe.', s: '82', wer: 'Leonhard, Akt III' } },
        { f: 'So löse ich Konflikte', a: 'Gar nicht. Ich lasse sie wachsen und nutze sie.', z: { z: 'Den kleinen Zwist führte ich selbst listig herbei, damit ich wegbleiben könnte, ohne dass es zu sehr auffiele.', s: '44', wer: 'Leonhard, Akt I' } },
        { f: 'Wenn jemand Druck macht', a: 'Ich bin flexibel.', z: { z: 'Sie sehen einen Menschen vor sich, der zu allem bereit ist, was Sie vorschreiben!', s: '86', wer: 'Leonhard zum Sekretär, Akt III' } }
      ],
      flaggen: ['Hat sich innerlich getrennt, bevor er es dir sagt', 'Antwortet auf Gefühle mit einem Brief', 'Hält sein Wort, solange es ihm nützt, und nennt das Charakter', 'Kuscht vor jedem, der lauter ist'],
      interessen: ['Karriere', 'Ansehen', 'Briefe', 'Kasse', 'Ausreden'],
      aus: { z: 'Ein Mensch, von dem du dies alles erwartest, überrascht dich doch nicht, wenn er Nein sagt?', s: '80', wer: 'Leonhard zu Klara, Akt III', u: 'Letzte Nachricht an Klara' },
      deutung: 'Leonhard steht für den Aufstieg um jeden Preis. Seine Kälte ist keine Stärke, sondern Angst vor Ansehensverlust. Sein Profil ist ehrlicher als er, vieles davon sagt er im Stück selbst.',
      ja: { match: true, titel: 'Match', text: 'Er antwortet sofort, per Brief. Schon der erste Satz handelt von Fristen. Das Gespräch endet, bevor es angefangen hat.', z: { z: 'Dir schrieb ich vor acht Tagen ab, du kannst es nicht leugnen, der Brief liegt da.', s: '82', wer: 'Leonhard, Akt III' } },
      nein: 'Weggewischt. Klara hatte diese Wahl nicht, sie hatte ihm schon vertraut.'
    },
    {
      id: 'sekretaer', name: 'Friedrich', alter: 'jung', beruf: 'Sekretär, Beamter', ort: 'Im Haus, immer einen Schritt zu spät',
      kurz: 'Treu seit der Kindheit. Löst Probleme gern mit einem Duell.',
      chips: ['Jugendliebe', 'Ehre'],
      bio: 'Beamter, gebildet, ohne grosses Vermögen. Ich kenne dich seit Kindertagen und habe das nie vergessen. Wenn dir jemand Unrecht tut, kläre ich das. Notfalls mit Waffen.',
      sucht: 'Jemanden, der mich auch dann noch ansieht, wenn die Stadt wegschaut.',
      prompts: [
        { f: 'Mein erster Satz an dich', a: 'Ich beginne leise.', z: { z: 'Ich kam zu dir, um dir noch einmal auf die alte Weise ins Auge zu sehen.', s: '74', wer: 'Der Sekretär zu Klara, Akt II' } },
        { f: 'Was ich dir schulde', a: 'Mehr, als ich sagen kann, also sage ich nur das:', z: { z: 'Ich fühle, was ich dir schuldig bin!', s: '76', wer: 'Der Sekretär zu Klara, Akt II' } },
        { f: 'Mein Standpunkt bei Streit', a: 'Ich bin lösungsorientiert.', z: { z: 'Einer von uns beiden muss sterben!', s: '85', wer: 'Der Sekretär zu Leonhard, Akt III' } }
      ],
      flaggen: ['Denkt bei Ärger zuerst an Waffen', 'Rettet dich, ohne dich zu fragen', 'Kommt gern im letzten Moment', 'Verliert sich in alten Gefühlen'],
      interessen: ['Kindheitserinnerungen', 'Ehre', 'Akten', 'Feder', 'Duelle'],
      aus: { z: 'Er hat sie auf den Weg des Todes hinaus gewiesen, ich, ich bin schuld, dass sie nicht wieder umgekehrt ist.', s: '94', wer: 'Der Sekretär, Akt III', u: 'Rückblick, spät' },
      deutung: 'Friedrich will Klaras Ehre retten und denkt früh an Gewalt. Auch er löst das Problem nicht gegen die Konvention, sondern mit deren Mitteln, dem Duell.',
      ja: { match: true, titel: 'Match', text: 'Er schreibt sofort zurück und will dich retten, vorsichtshalber mit einem Duell. Ob dir das hilft, bleibt offen.', z: { z: 'Nun, was schwer ist, ist darum nicht unmöglich.', s: '75', wer: 'Der Sekretär, Akt II' } },
      nein: 'Weggewischt. Im Stück kommt er genau so an: gut gemeint und zu spät.'
    },
    {
      id: 'karl', name: 'Karl', alter: 'jung', beruf: 'Tischlergeselle', ort: 'Untersuchungshaft (zu Unrecht)',
      kurz: 'Will weg. Am liebsten aufs Meer.',
      chips: ['Meer', 'Freiheit'],
      bio: 'Abends zwei Stunden länger arbeiten als die anderen? Nicht mit mir. Ich suche das Weite, am liebsten mit Salzwasser. Mein Ruf ist schon ruiniert, dafür bin ich unschuldig.',
      sucht: 'Jemanden, der mich nicht gleich verdächtigt.',
      prompts: [
        { f: 'Was mich nervt', a: 'Ungerechte Verteilung der Überstunden.', z: { z: 'Warum arbeit ich abends zwei Stunden länger, als die anderen?', s: '37', wer: 'Karl, Akt I' } },
        { f: 'Mein Plan', a: 'Ich bleibe nicht.', z: { z: 'Ja, wahrhaftig, jetzt hält mich nichts mehr an der Hobelbank fest!', s: '89', wer: 'Karl zu Klara, Akt III' } },
        { f: 'Familienfrieden', a: 'Ich biete Optionen an.', z: { z: 'Er sieht mich entweder nie wieder, oder Er wird mich auf die Schulter klopfen und sagen: Du hast recht getan!', s: '93', wer: 'Karl über den Vater, Akt III' } }
      ],
      flaggen: ['Trotzig, wenn es ums Geld geht', 'Droht schneller, als er nachdenkt', 'Hat schon einen schlechten Ruf, und die Stadt glaubt ihm nicht', 'Lässt seine Schwester mit allem allein'],
      interessen: ['Meer', 'Matrosenleben', 'Freiheit', 'Gulden', 'Streit mit Vätern'],
      aus: { z: 'So allerliebst, wie er als kleiner Lockenkopf um das Stück Zucker bat, so trotzig fordert er jetzt den Gulden!', s: '38', wer: 'Die Mutter über Karl, Akt I', u: 'Referenz von Mama' },
      deutung: 'Der Verdacht trifft Karl so leicht, weil sein Ruf schon schlecht ist. Sein Profil ist die Geschichte eines Menschen, den die Stadt zuerst verurteilt und erst später anhört.',
      ja: { match: false, titel: 'Kein Match', text: 'Kein Match. Karl sitzt gerade unschuldig in Haft, sein Status lautet «es ist kompliziert».' },
      nein: 'Weggewischt. Genau so hat ihn die Stadt zuerst auch behandelt, ohne hinzuschauen.'
    },
    {
      id: 'wolfram', name: 'Wolfram', alter: 'mittleren Alters', beruf: 'Kaufmann', ort: 'Bessere Gegend, mit Dienstboten',
      kurz: 'Angesehener Kaufmann. Klärt auf, was er selbst ins Rollen brachte.',
      chips: ['Handel', 'Diskretion'],
      bio: 'Kaufmann mit Haus, Personal und gutem Namen. Verlässlich im Geschäft, vorsichtig mit Worten. Zu Hause ist es gerade nicht einfach, darüber sprechen wir später.',
      sucht: 'Ruhe im Haus, Menschen, die nicht reizen, und alles am richtigen Platz.',
      prompts: [
        { f: 'Mein Haus', a: 'Wer bei mir arbeitet, bleibt.', z: { z: 'Keinen Dienstboten, den ich einmal in mein Haus nahm, hab ich wieder von mir gelassen', s: '67', wer: 'Wolfram, Akt II' } },
        { f: 'Gute Nachricht des Tages', a: 'Etwas ist wieder da.', z: { z: 'Ich komme – – meine Juwelen haben sich wieder gefunden.', s: '67', wer: 'Wolfram, Akt II' } },
        { f: 'Meine Lebensweisheit', a: 'Vorsicht ist besser.', z: { z: 'Man soll keinen reizen und die Schlimmen am wenigsten!', s: '70', wer: 'Wolfram, Akt II' } }
      ],
      flaggen: ['Zeigt erst an und klärt später', 'Verdächtigt zuerst den, der weniger hat', 'Seine Fehler kosten andere mehr als ihn', 'Redet über sein Zuhause nur im Konjunktiv'],
      interessen: ['Juwelen', 'Haushalt', 'Diskretion', 'Handel', 'Kerzenlicht'],
      aus: { z: 'Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!', s: '68', wer: 'Wolfram zu Klara, Akt II', u: 'Nachricht an Klara' },
      deutung: 'Wolfram zeigt, wie schnell Verdacht gegen den Schwächeren entsteht und wie wenig die Folgen den Besitzenden treffen. Er klärt den Fall auf, zu spät für die Mutter.',
      ja: { match: false, titel: 'Kein Match', text: 'Kein Match. Er ist verheiratet, und zu Hause gibt es Sorgen, die sein Profil nicht erwähnt.' },
      nein: 'Weggewischt. Dabei klärt er am Ende auf, was er selbst ins Rollen brachte.'
    },
    {
      id: 'adam', name: 'Adam', alter: 'Amtsperson', beruf: 'Gerichtsdiener', ort: 'Überall, wo man ihm den Hut nicht zieht',
      kurz: 'Kleiner Beamter, grosse Rechnung offen.',
      chips: ['Amt', 'Rache'],
      bio: 'Ich bin vom Amt. Ich vergesse nichts, schon gar nicht ein Glas im Wirtshaus. Zuständig für Recht, nicht für Nachsicht.',
      sucht: 'Bürger, die mich grüssen. Und eine Gelegenheit, alte Rechnungen zu begleichen.',
      prompts: [
        { f: 'Mein Menschenbild', a: 'Klar sortiert.', z: { z: 'Er hat Recht, wir sind nicht bei unsersgleichen, Schelme und Diebe sind nicht unsersgleichen!', s: '58', wer: 'Adam, Akt I' } },
        { f: 'Mein liebstes Hobby', a: 'Hausbesuche.', z: { z: 'Wühl ich dem alten Kerl in den Taschen?', s: '59', wer: 'Adam, Akt I' } },
        { f: 'Dienst nach Vorschrift', a: 'Nur wenn es mir passt. Ich lese das Verfahren so, dass es mir recht ist.' }
      ],
      flaggen: ['Nutzt sein Amt für private Rache', 'Verwechselt Recht mit Genugtuung', 'Trägt Kränkungen jahrelang nach', 'Gibt deine Daten gern weiter'],
      interessen: ['Dienstmütze', 'Akten', 'Wirtshaus', 'Genugtuung', 'Hausdurchsuchungen'],
      aus: { z: 'Der Gerichtsdiener hat im Wirtshaus einmal sein Glas neben das meines Vaters auf den Tisch gestellt', s: '69', wer: 'Klara über Adam, Akt II', u: 'Wie andere ihn sehen' },
      deutung: 'Adam nutzt sein Amt für alte Rache. Der Fall zeigt, wie Verfahren und Persönliches ineinanderlaufen und die Unschuld nicht schützen.',
      ja: { match: false, titel: 'Kein Match', text: 'Kein Match. Er hat dein Profil gemeldet. Amtlich, mit Stempel.' },
      nein: 'Weggewischt. Klug, aber das Amt vergisst nicht.'
    },
    {
      id: 'anton', name: 'Meister Anton', alter: 'älter', beruf: 'Tischlermeister, Vater', ort: 'Werkstatt, 3 Gehminuten',
      kurz: 'Ehrlich, fleissig, unnachgiebig. Die Ehre geht vor dem Glück.',
      chips: ['Holz', 'Ruf'],
      bio: 'Handwerksmeister mit eigener Werkstatt und einem Namen, den ich mir nicht nehmen lasse. Ich sehe die Dinge, wie sie sind, und urteile nicht über Menschen. Sage ich.',
      sucht: 'Ordnung im Haus und Kinder, die keine Schande machen.',
      prompts: [
        { f: 'Was ich über Menschen denke', a: 'Ich beobachte nur.', z: { z: 'Ich hoble mir die Bretter wohl zurecht mit meinem Eisen, aber nie die Menschen mit meinen Gedanken.', s: '47', wer: 'Anton, Akt I' } },
        { f: 'Mein Verhältnis zum Tod', a: 'Respektvoll, aber stur.', z: { z: 'ich bin von jetzt an ein Stein vor deiner Hippe', s: '62', wer: 'Anton, Akt II' } },
        { f: 'Wenn es um die Kinder geht', a: 'Ich bin involviert.', z: { z: 'Ich werde dich nicht aus den Augen lassen', s: '93', wer: 'Anton zu Karl, Akt III' } }
      ],
      flaggen: ['Hängt mehr an der Ehre als am Kind', 'Droht mit dem eigenen Tod, wenn die Familie Schande macht', 'Findet Mitgefühl peinlich und versteckt es hinter der Hobelbank', 'Erkennt seine Fehler erst, wenn es zu spät ist'],
      interessen: ['Holz', 'Ordnung', 'Ruf', 'Hobelbank', 'Pünktlichkeit'],
      aus: { z: 'Ich verstehe die Welt nicht mehr!', s: '95', wer: 'Meister Anton, letzter Satz des Stücks', u: 'Letzter Status' },
      deutung: 'Anton will die Ordnung bewahren und löst sie dadurch auf. Seine Schuld liegt weniger in bösem Willen als in einem Ehrbegriff, der kein Verzeihen kennt.',
      ja: { match: false, titel: 'Kein Match', text: 'Kein Match. Er sucht keine Verbindung, sondern Gehorsam, und der ist schon vergeben.' },
      nein: 'Weggewischt. Den Vater konnte auch Klara nicht wegwischen.'
    },
    {
      id: 'klara', name: 'Klara', alter: 'jung', beruf: 'Tochter des Tischlermeisters', ort: 'Zu Hause, immer in Hörweite',
      kurz: 'Hilfsbereit, aufmerksam, trägt vieles allein.',
      chips: ['Familie', 'Schweigen'],
      bio: 'Ich helfe, wo ich gebraucht werde, und das ist fast überall. Ich sehe, wie es den anderen geht. Wie es mir geht, frag lieber nicht gleich.',
      sucht: 'Jemanden, der zuhört, bevor es zu spät ist.',
      prompts: [
        { f: 'Mein Versprechen', a: 'Ich halte es, auch wenn es mich kostet.', z: { z: 'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s: '60', wer: 'Klara am Sarg der Mutter, Akt I' } },
        { f: 'Was mir an den Männern hier auffällt', a: 'Sie reden nicht gern über Gefühle.', z: { z: 'Die schämen sich ihrer Tränen mehr, als ihrer Sünden!', s: '38', wer: 'Klara, Akt I' } },
        { f: 'In der Not', a: 'Ich mache dir ein Angebot.', z: { z: 'Heirate mich – ich lebe nicht lange.', s: '80', wer: 'Klara zu Leonhard, Akt III' } }
      ],
      flaggen: ['Sagt nicht, was los ist', 'Stellt den Ruf der anderen über ihr eigenes Leben', 'Hat ein Versprechen gegeben, das sich nicht halten lässt', 'Rechnet nicht damit, dass jemand fragt'],
      interessen: ['Mutter pflegen', 'Familie', 'Ruhe', 'Zuhören', 'Schweigen'],
      aus: { z: 'Ich will mich niemals wieder an einen Traum kehren', s: '40', wer: 'Klara, Akt I', u: 'Lieblingssatz' },
      deutung: 'Klara ist weniger «schuldig» als eingeklemmt zwischen zwei Verpflichtungen, die sich nicht zugleich erfüllen lassen: dem Schwur an den Vater und ihrer Lage. Ihr Profil ist das einzige, in dem das Wichtigste fehlt.',
      ja: { match: true, titel: 'Match', text: 'Aber Klara schreibt nicht zuerst. Sie hat geschworen, keine Schande zu machen, und trägt ihr Geheimnis allein. Frag nach.', z: { z: 'Was ihr eine rechte Freude machen soll, das muss von ihm kommen!', s: '39', wer: 'Klara über ihre Mutter, Akt I' } },
      nein: 'Weggewischt. Genau das geschieht ihr im Stück: Alle sind mit sich beschäftigt.'
    }
  ],
  ende: {
    titel: 'Keine weiteren Profile',
    text: 'Du hast sieben Menschen nach einem Bild und ein paar Zeilen beurteilt. Das ging schnell. In Hebbels Stück geht es auch schnell: Die Stadt urteilt nach dem Ruf, und Klara hat keine Zeit, ihn zu widerlegen.'
  }
};
