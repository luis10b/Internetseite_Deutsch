/* Figuren-Porträt: Adam, der Gerichtsdiener. Zitate wörtlich aus dem Drama (Reclam UB 3173), Prüfung: node tools/figuren-pruefen.mjs adam */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.adam = {
  steckbrief: [
    {k:'Name', v:'Adam. Im Personenverzeichnis steht «Adam, ein Gerichtsdiener». Neben ihm gibt es einen zweiten Gerichtsdiener ohne Namen.'},
    {k:'Alter', v:'Im Text nicht angegeben.'},
    {k:'Stand und Beruf', v:'Gerichtsdiener, also Amtsperson im Dienst der Stadt. Nach Wolfram gilt er beim Bürgermeister «so viel, dass er durchsetzen kann, was er will». Leonhard nennt ihn die linke Hand des Bürgermeisters.'},
    {k:'Familie', v:'Im Text nicht angegeben.'},
    {k:'Ort im Stück', v:'Er steht nur in Akt I, Szene 7, auf der Bühne, im Haus von Meister Anton. In Akt II und III sprechen die anderen über ihn. Das Stück spielt in «einer mittleren Stadt».'},
    {k:'Aussehen und Auftreten', v:'Körper und Gesicht: im Text nicht angegeben. Die Zeichnung ist ein Vorschlag. Im Text steht: Er behält im Haus den Hut auf, und Karl nennt ihn «Rotrock». Er spricht selbst von «Leute im roten Rock mit blauen Aufschlägen», die Regieanweisung sagt dazu «dies betont er stark».'},
    {k:'Sprache und Redeweise', v:'Er spricht Anton und den zweiten Gerichtsdiener mit «Er» an. Er befiehlt knapp («Aufgeschlossen! Und dann drei Schritt davon!»), stellt höhnische Fragen und spottet mit einem Bibelwort («Suchet, so werdet ihr finden!»). Die Regieanweisung nennt diesen Satz «hämisch».'},
    {k:'Eigenarten und Gewohnheiten', v:'Er lehnt Mitleid ab und sagt offen, dass er Anton hasst. Er will Fälle ohne Schonung sofort anzeigen und hält sich dabei die Ohren zu, wenn Wolfram ihn beschwichtigen will. Nach Karls Worten führte er ihn durch die ganze Stadt.'}
  ],
  vorgeschichte: [
    {t:'Im Wirtshaus stellte Adam sein Glas neben das von Anton und nickte ihm zu, als wolle er anstossen. Das erzählt Klara in Akt II.', q:{z:'Der Gerichtsdiener hat im Wirtshaus einmal sein Glas neben das meines Vaters auf den Tisch gestellt', s:'69', wer:'Klara über Adam, Akt II'}},
    {t:'Anton nahm sein Glas weg und antwortete mit einer Spottrede auf Leute im roten Rock. Damit meinte er die Gerichtsdiener.', q:{z:'Leute im roten Rock mit blauen Aufschlägen mussten ehemals aus Gläsern mit hölzernen Füßen trinken', s:'69', wer:'Anton im Wirtshaus, von Klara berichtet, Akt II'}},
    {t:'Seitdem hasst Adam Anton. Das sagt er selbst, mitten im Satz bricht er ab, und er hält es für eine Beleidigung, die auch der zweite Gerichtsdiener spüren müsste.', q:{z:'ich hasse ihn, wie ich nur hassen kann, seit er im Wirtshaus sein Glas', s:'59', wer:'Adam über Anton, Akt I'}},
    {t:'Adam steht dem Bürgermeister nahe. Leonhard vergleicht ihn mit der Nichte des Bürgermeisters: Sie ist die rechte, der Gerichtsdiener die linke Hand.', q:{z:'die seine rechte Hand ist, wie der Gerichtsdiener die linke', s:'45', wer:'Leonhard über Adam, Akt I'}},
    {t:'Karl wurde vor dem Auftritt in Akt I verhaftet. Nach Karls Worten geschah es auf der Kegelbahn, und Adam führte ihn danach durch die Stadt.', q:{z:'Rotrock, du hast mich auf der Kegelbahn nicht den letzten Wurf tun lassen', s:'87', wer:'Karl über seine Verhaftung, Akt III'}},
    {t:'Wolfram meldete den Diebstahl zuerst nur Adam und bat um stille Nachforschung. Adam lehnte ab und zeigte den Fall sofort an.', q:{z:'ich teilte die Sache nur vorläufig dem Gerichtsdiener Adam mit und ersuchte ihn, ganz in der Stille Nachforschungen anzustellen', s:'69', wer:'Wolfram, Akt II'}}
  ],
  akte: [
    {szenen:'Akt I, Szene 7 (in Szene 4 nur erwähnt)', rolle:'Adam bringt die Anzeige ins Haus und löst damit die Katastrophe aus, an der die Mutter stirbt.',
      punkte:['Er kommt mit dem zweiten Gerichtsdiener, behält den Hut auf und nennt Anton und sein Haus «Schelme und Diebe».',
              'Er befiehlt, die Kommode aufzuschliessen, und fragt Anton, ob er «geschriebene Schrift» lesen kann. Dann verkündet er Haussuchung.',
              'Die Mutter fällt um und stirbt. Adam zeigt kein Mitleid und sagt, dass er Anton hasst.',
              'Er fragt Klara nach der Kammer ihres Bruders und durchsucht sie. Beim Zurückkommen sagt er «hämisch» ein Bibelwort, und dem zweiten Gerichtsdiener befiehlt er das Maul zu halten.'],
      q:{z:'Sein Sohn hat Juwelen gestohlen. Den Dieb haben wir schon. Nun wollen wir Haussuchung halten!', s:'58', wer:'Adam zu Anton, Akt I'}},
    {szenen:'Akt II: nicht auf der Bühne', rolle:'Er ist in Wolframs und Klaras Bericht der Anzeiger, der sich nicht beschwichtigen lässt.',
      punkte:['Wolfram berichtet, dass die kranke Frau die Juwelen versteckt hat und der Verdacht gegen Karl ein Irrtum war.',
              'Wolfram schildert, wie Adam jede Schonung ablehnte, sich die Ohren zuhielt und fortrannte.',
              'Klara erklärt Wolfram, woher Adams Hass kommt, und verbindet damit den Tod der Mutter.',
              'Wolfram zieht daraus eine Regel für den Umgang mit solchen Leuten.'],
      q:{z:'Wenn Er mir den Schmuck geschenkt hätte, ich wäre nicht so vergnügt, wie jetzt!', s:'69', wer:'Adam, von Wolfram berichtet, Akt II'}},
    {szenen:'Akt III: nicht auf der Bühne', rolle:'Er ist in Karls Reden das Ziel der Rache und in Antons Worten ein Mensch, der trotzdem Hilfe verdient.',
      punkte:['Karl nennt ihn «Rotrock» und droht, ihn zu treffen, wenn er ihn allein antrifft.',
              'Karl fragt Klara, wie sich Adam im Haus benommen hat. Sie sagt, wie in einer Diebsherberge.',
              'Anton verbietet Karl, sich an Adam zu vergreifen, und sagt, er würde ihm beispringen.',
              'Als jemand im Brunnen liegt, ruft Anton nach Leiter und Haken, auch wenn es der Gerichtsdiener wäre.'],
      q:{z:'ich lasse dir nicht zum letzten Atemzug Zeit, wenn ich dich allein treffe, und das kann heut Abend noch geschehen', s:'87', wer:'Karl über Adam, Akt III'}}
  ],
  wandel: 'Adam tritt nur in Akt I auf und verändert sich im Text nicht. Das Bild von ihm ändert sich durch die anderen: erst die Amtsperson mit Haussuchung, in Akt II der Anzeiger eines Irrtums mit bekanntem Hass, in Akt III das Ziel von Karls Rache. Deutung: Er bleibt eine feste Grösse, an der sich die anderen Figuren ausrichten.',
  schicksal: 'Adams Ende ist im Text nicht angegeben. Nach Akt I ist er nie mehr auf der Bühne. Karl kündigt Rache an und Anton verbietet sie, ob etwas geschieht, sagt das Stück nicht.',
  beziehungen: [
    {mit:'klara', art:'Gegenüber im Haus, später Beschreiberin seines Hasses', t:'In Akt I fragt er Klara nach Karls Kammer, sie zeigt «Hinten». In Akt II erklärt sie Wolfram, woher sein Hass kommt. In Akt III beschreibt sie Karl sein Benehmen im Haus.', q:{z:'Wie in einer Diebsherberge. Die Mutter fiel um und war tot, sobald er nur den Mund aufgetan hatte!', s:'89', wer:'Klara über Adam, Akt III'}},
    {mit:'anton', art:'Feind', t:'Adam hasst Anton wegen des Streits im Wirtshaus und nutzt die Haussuchung, um ihn zu demütigen. Anton nennt ihn «Schuft» und duzt ihn, Adam spricht ihn dagegen mit «Er» an. Später verbietet Anton Karl einen Angriff auf Adam.', q:{z:'Er hat Recht, wir sind nicht bei unsersgleichen, Schelme und Diebe sind nicht unsersgleichen!', s:'58', wer:'Adam zu Anton, Akt I'}},
    {mit:'mutter', art:'Auslöser ihres Todes', t:'Adam spricht die Mutter nie an. Sie stirbt in dem Augenblick, in dem er die Haussuchung verkündet. Später sagt Klara, die Mutter sei tot gewesen, sobald er den Mund aufgetan hatte.', q:{z:'Die Mutter ist tot, es gibt keine mehr', s:'89', wer:'Karl, Akt III'}},
    {mit:'karl', art:'Verhafter und Rachegegner', t:'Adam hat Karl verhaftet und nach Karls Worten wie einen Fastnachtsochsen durch die Stadt geführt. Karl will ihn dafür bezahlen lassen und kündigt an, ihn allein zu treffen.', q:{z:'Straßauf, straßab, über den Markt, wie den Fastnachtsochsen, aber zweifle Er nicht, auch den werd ich bezahlen, eh ich gehe!', s:'93', wer:'Karl zu Anton über Adam, Akt III'}},
    {mit:'leonhard', art:'keine direkte Begegnung', t:'Beide sind im Umkreis des Bürgermeisters. Leonhard ist dort Kassierer, Adam nennt er die linke Hand des Bürgermeisters. In Akt I, Szene 7, stehen beide auf der Bühne, sie sprechen aber nicht miteinander.', q:{z:'die seine rechte Hand ist, wie der Gerichtsdiener die linke', s:'45', wer:'Leonhard über Adam, Akt I'}},
    {mit:'sekretaer', art:'keine direkte Begegnung', t:'Die beiden stehen nie zusammen auf der Bühne und sprechen nicht voneinander. Wolfram sagt nur, der Sekretär habe einen Boten abgefertigt. Wer der Bote ist, steht nicht im Text.'},
    {mit:'wolfram', art:'Auftraggeber, der die Kontrolle verliert', t:'Wolfram meldet den Verdacht zuerst nur Adam und bittet um Schonung. Adam lehnt ab und erstattet die Anzeige. Das erfahren wir nur aus Wolframs Bericht in Akt II.', q:{z:'dieser wollte von keiner Schonung wissen', s:'69', wer:'Wolfram über Adam, Akt II'}}
  ],
  sichtDerAnderen: [
    {von:'klara', t:'Klara sieht in ihm einen Mann, der aus einem Wirtshausstreit tödlichen Ernst macht und dessen Auftreten die Mutter nicht überlebt hat.', q:{z:'Wie in einer Diebsherberge. Die Mutter fiel um und war tot, sobald er nur den Mund aufgetan hatte!', s:'89', wer:'Klara über Adam, Akt III'}},
    {von:'wolfram', t:'Wolfram erlebt ihn als unbeherrschbar. Er kann nicht erklären, woher der Hass kommt, und weiss, dass Adam beim Bürgermeister Einfluss hat.', q:{z:'Der Mann scheint bis aufs Äußerste gegen Ihren Vater aufgebracht zu sein, ich weiß nicht, warum', s:'69', wer:'Wolfram über Adam, Akt II'}},
    {von:'karl', t:'Karl sieht in ihm den Gegner, dem er sich rächen will. Er nennt ihn nach seiner Kleidung.', q:{z:'Rotrock, du hast mich auf der Kegelbahn nicht den letzten Wurf tun lassen', s:'87', wer:'Karl über Adam, Akt III'}},
    {von:'anton', t:'Anton nennt ihn in Akt I «Schuft» und verbietet später Karl den Angriff. Er sagt, er würde ihm sogar beispringen.', q:{z:'ich selbst, ich würde dem Kerl beispringen, wenn du dich an ihm vergreifen wolltest!', s:'93', wer:'Anton zu Karl über Adam, Akt III'}}
  ],
  innenleben: {
    selbstbild:'Adam nennt sich nicht selbst, er zeigt es nur im Reden: Er hält sich für einen Mann von Ehre, dessen Beleidigung gerechte Folgen haben muss. Er verlangt vom zweiten Gerichtsdiener dasselbe Ehrgefühl. Deutung: Er sieht sich als Amtsträger, der endlich Recht bekommt.',
    motive:['Rache für die Beleidigung im Wirtshaus, die er selbst als Grund nennt.', 'Freude daran, Anton zu demütigen. Wolframs Bericht zeigt, wie vergnügt er den Fall verfolgt.', 'Will den Fall ohne Schonung sofort anzeigen.'],
    werte:'Ehre bedeutet für Adam, nicht übergangen oder verspottet zu werden. Er verachtet Menschen, die er für Diebe hält, und verlangt Respekt für sein Amt. Deutung: Seinen Ehrbegriff nutzt er für Rache, nicht für Gerechtigkeit.',
    wuensche:['Anton sichtbar gedemütigt sehen (nach Wolframs Bericht freut ihn der Fall mehr als ein Geschenk).', 'Den Fall ohne Schonung verfolgen und vor dem Bürgermeister durchsetzen.'],
    aengste:['Im Text nicht angegeben.', 'Deutung: Er scheint zu fürchten, nicht ernst genommen zu werden. Der Streit im Wirtshaus trifft ihn, weil er dort nicht als gleichwertig behandelt wurde.']
  },
  schuld: {
    frage:'Wie viel trägt Adam zum Unglück im Haus des Tischlers bei, vor allem zum Tod der Mutter?',
    fuer:['Er zeigt den Fall sofort an, obwohl Wolfram um stille Nachforschung bittet.', 'Er sagt offen, dass ihn Hass antreibt, und nutzt die Haussuchung zum Spott («Suchet, so werdet ihr finden!»).', 'Er zeigt kein Mitleid, als die Mutter stirbt, und fragt stattdessen nach Karls Kammer.', 'Er führt Karl nach dessen Worten durch die ganze Stadt, statt ihn auf kürzestem Weg zum Bürgermeister zu bringen.'],
    gegen:['Der Verdacht kommt von Wolfram, der seinen Verdacht gegen Karl «natürlich» nennt.', 'Er handelt auf Papier und im Auftrag des Bürgermeisters, der Karl ins Gefängnis werfen lässt.', 'Die wahre Ursache, Frau Wolframs Wahn, konnte er nicht kennen.', 'Anton hat ihn im Wirtshaus gereizt. Wolfram sagt dazu, man solle «keinen reizen und die Schlimmen am wenigsten». Ob Adam den Tod der Mutter wollte, ist im Text nicht angegeben.'],
    urteil:'Deutung: Adam trägt keine Schuld am Diebstahl und wohl keine Absicht am Tod der Mutter, aber Mitschuld an der Härte des Vorgehens. Sein Amt gibt ihm Macht, und er verwendet sie für alte Rache.'
  },
  deutung:'Deutung: Adam steht für ein Amt, das persönlich missbraucht wird. Der Streit im Wirtshaus zeigt, dass kleine Kränkungen im bürgerlichen Umfeld grosse Folgen haben. Er löst die Katastrophe aus, aber sie wäre nicht möglich gewesen ohne Antons Hochmut gegen Leute in Uniform und ohne Wolframs Verdacht. Er zeigt, wie schnell der Verdacht den Schwächeren trifft, wenn ein Amtsträger ihn will.',
  themen: {
    ehre:'Ehre ist für Adam, im Wirtshaus nicht verspottet zu werden. Er verlangt vom zweiten Gerichtsdiener, sich ebenfalls beleidigt zu fühlen. Deutung: Auch er handelt aus Ehrgefühl, aber ohne Rücksicht auf andere.',
    moral:'Adam gibt zu, dass Hass ihn leitet, und nennt es nicht Pflicht. Sein Mitgefühl fehlt, der zweite Gerichtsdiener fragt ihn deshalb nach Mitleid. Deutung: Die Moral des Amts hält bei ihm der privaten Rache nicht stand.',
    schuld:'Adam zeigt nach dem Tod der Mutter keine Reue. Klara nennt seinen Auftritt als Grund für ihren Tod. Deutung: Er ist ein Glied in einer Kette von Schuld, die auch Anton und Wolfram tragen.',
    enge:'Enge der Gesellschaft: In der kleinen Stadt kennt jeder jeden, und Amt, Wirtshaus und Familie hängen zusammen. Ein Streit im Wirtshaus wirkt Wochen später bis in Antons Haus. Der Bürgermeister, Wolfram als Schwager des Bürgermeisters und Adam sind eng verbunden.'
  },
  stellen: [
    {akt:'I', z:'Er hat Recht, wir sind nicht bei unsersgleichen, Schelme und Diebe sind nicht unsersgleichen!', s:'58', wer:'Adam zu Anton', t:'Adam beginnt mit einem Angriff auf Antons Ehre, bevor er den Grund nennt.'},
    {akt:'I', z:'Sein Sohn hat Juwelen gestohlen. Den Dieb haben wir schon. Nun wollen wir Haussuchung halten!', s:'58', wer:'Adam zu Anton', t:'Mit diesen Sätzen stirbt die Mutter, es ist der Wendepunkt von Akt I.'},
    {akt:'I', z:'ich hasse ihn, wie ich nur hassen kann, seit er im Wirtshaus sein Glas', s:'59', wer:'Adam über Anton', t:'Adam gibt den privaten Grund für sein Vorgehen offen zu.'},
    {akt:'II', z:'Wenn Er mir den Schmuck geschenkt hätte, ich wäre nicht so vergnügt, wie jetzt!', s:'69', wer:'Adam, von Wolfram berichtet', t:'Adam freut sich über den Fall mehr als über ein Geschenk.'},
    {akt:'II', z:'Der Gerichtsdiener hat im Wirtshaus einmal sein Glas neben das meines Vaters auf den Tisch gestellt', s:'69', wer:'Klara über Adam', t:'Klara erklärt den Ursprung des Hasses.'},
    {akt:'II', z:'Man soll keinen reizen und die Schlimmen am wenigsten!', s:'70', wer:'Wolfram', t:'Wolfram zieht aus Klaras Bericht die Lehre, dass Antons Spott Folgen hatte.'},
    {akt:'III', z:'Rotrock, du hast mich auf der Kegelbahn nicht den letzten Wurf tun lassen', s:'87', wer:'Karl über Adam', t:'Karl nennt Adam als Ziel seiner Rache.'},
    {akt:'III', z:'Die große Leiter her! Haken! Stricke! Was säumst du? Schnell! Und ob’s der Gerichtsdiener wäre!', s:'94', wer:'Anton zu Karl', t:'Anton würde auch Adam aus dem Brunnen holen, wenn er es wäre.'}
  ]
};
