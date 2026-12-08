/* Figuren-Porträt: Die Mutter (Meister Antons Frau). Zitate wörtlich aus dem Drama, Seiten nach Reclam UB 3173.
   Prüfung: node tools/figuren-pruefen.mjs mutter. Gedeutetes steht nach «Deutung:». */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.mutter = {
  steckbrief: [
    {k:'Name', v:'Im Personenverzeichnis heisst sie «Seine Frau», in den Reden meist «die Mutter». Ihren Vornamen nennt nur Anton an ihrer Leiche: «Gute Nacht, Therese!» (S. 58).'},
    {k:'Alter', v:'Im Text nicht angegeben. Anton fragt sie, ob sie bedauere, «dass du mit 20 Jahren besser vergoldet warst, als mit 50» (S. 55). Deutung: Sie ist also wohl um die fünfzig.'},
    {k:'Stand und Beruf', v:'Frau eines Tischlermeisters, Hausfrau. Sie sagt von sich: «ich habe im Hause geschafft, was ich konnte» (S. 36). Sie zählt sich zu den «geringeren Leuten» und kann nicht lesen und schreiben (S. 39).'},
    {k:'Familie', v:'Ehemann ist Meister Anton, der laut Klara sechzig Jahre alt ist (S. 90). Die Kinder sind Klara und Karl. Ihre eigene Mutter ist gestorben und hat ihr den Segen gegeben (S. 39). Weitere Verwandte: im Text nicht angegeben.'},
    {k:'Ort im Stück', v:'Nur Akt I: Szene 1 bis 3 und Szene 6 bis 7, im Zimmer im Haus des Tischlers. Zwischen Szene 3 und 6 geht sie zur Kirche. In Szene 7 stirbt sie.'},
    {k:'Aussehen und Auftreten', v:'Im Text nicht angegeben, ausser: Sie trägt ihr altes Hochzeitskleid (S. 35). Klara sieht sie «fest und sicher» ausschreiten (S. 40). Anton findet, sie habe «ordentlich wieder rote Backen» (S. 55). Die Zeichnung ist ein Vorschlag.'},
    {k:'Sprache und Redeweise', v:'Sie spricht schlicht und fromm, mit Bildern aus der Bibel und dem Alltag (die «sieben Jungfrauen», S. 36). Sie scherzt mit Anton, nennt Klara «Kind» und erzählt gern eine Anekdote, etwa die vom Totengräber (S. 55 f.).'},
    {k:'Eigenarten und Gewohnheiten', v:'Sie pflegte jahrelang den Myrtenbaum für den Brautkranz (S. 35). Sie gibt den Armen und gibt zu viel, wenn sie einmal abgewiesen hat (S. 36). Anton sagt, sie sage ihm über alles die Wahrheit, «nur nicht über den Jungen» (S. 48).'}
  ],

  vorgeschichte: [
    {t:'Sie hat als junge Frau geheiratet. Das Hochzeitskleid und der Myrtenbaum für den Kranz gehören noch immer zu ihr.', q:{z:'Wozu hätt ich sonst den Myrtenbaum jahrelang im Scherben gepflegt!', s:'35', wer:'die Mutter zu Klara, Akt I'}},
    {t:'Sie führt den Haushalt, zieht die Kinder in der Furcht Gottes auf und spart für die Armen.', q:{z:'ich habe dich und deinen Bruder in der Furcht des Herrn aufgezogen', s:'36', wer:'die Mutter zu Klara, Akt I'}},
    {t:'Sie wurde schwer krank und war dem Tod nahe. Klara fand sie bei der Heimkehr «todkrank». Die Mutter hatte verboten, Klara zu holen.', q:{z:'Der Vater hatte nach mir schicken wollen, sie hatte es nicht zugegeben, um mich in meiner Freude nicht zu stören.', s:'43', wer:'Klara über die Mutter, Akt I'}},
    {t:'Nach der Genesung fasste sie fromme Vorsätze und zieht das Hochzeitskleid an, um zum Abendmahl zu gehen.', q:{z:'Ich trug es den Tag, wo ich die frömmsten und besten Vorsätze meines Lebens fasste.', s:'36', wer:'die Mutter zu Klara, Akt I'}},
    {t:'Sie hat von ihrer eigenen Mutter einen Spruch und den Segen erhalten und gibt beides an Klara weiter.', q:{z:'So sprach meine alte Mutter zu mir, als sie aus der Welt ging, und mir den Segen gab', s:'39', wer:'die Mutter zu Klara, Akt I'}},
    {t:'Der Streit um Karl besteht schon lange. Anton erinnert sich, wie er der Mutter sonst zu antworten pflegte: mit Schweigen.', q:{z:'ich will dir antworten, wie ich ihr zu antworten pflegte, ich will stillschweigen!', s:'65', wer:'Anton zu Klara, Akt II'}}
  ],

  akte: [
    {szenen:'Akt I, Szene 1 bis 3 und Szene 6 bis 7', rolle:'Sie ist die genesene, fromme Mutter, die zwischen Vater und Sohn vermittelt, und ihr Tod am Aktende löst die Handlung aus.',
      punkte:[
        'Sie trägt das Hochzeitskleid zum Abendmahl und erzählt Klara von ihrer Todesangst in der Krankheit (Szene 1).',
        'Sie weist Karl zurecht und gibt ihm keinen Gulden, sorgt sich aber um ihn (Szene 2 und 3).',
        'Sie fragt Klara nach Leonhard und gibt ihr den Segen der eigenen Mutter (Szene 3).',
        'Zurück aus der Kirche scherzt sie mit Anton, erzählt vom Totengräber und verteidigt Karl (Szene 6).',
        'Als Adam die Haussuchung ankündigt, ruft sie «Jesus!», fällt um und stirbt (Szene 7).'
      ],
      q:{z:'Er ist anders, als du, muss er darum gleich schlecht sein?', s:'57', wer:'die Mutter zu Anton, Akt I'}},
    {szenen:'Akt II: nicht auf der Bühne',  rolle:'Sie fehlt, doch alle Figuren messen an ihr und an ihrem Tod.',
      punkte:[
        'Anton hat den Sargdeckel selbst zugenagelt: «dies ist mein Meisterstück!» (S. 61).',
        'Anton verlangt von Klara: «Werde du ein Weib, wie deine Mutter war» (S. 63 f.).',
        'Anton sagt, Karl werde so wenig rein aus dem Prozess hervorgehen «wie deine Mutter lebendig aus ihrer Gruft» (S. 66).',
        'Klara erzählt Wolfram, der Streit mit Adam habe die Mutter das Leben gekostet (S. 70).',
        'Der Sekretär sagt, er sei wegen der Krankheit und dem Tod der Mutter nicht früher gekommen (S. 74).'
      ],
      q:{z:'Das hat meine Mutter mit einem jähen Tode bezahlen müssen!', s:'70', wer:'Klara zu Wolfram, Akt II'}},
    {szenen:'Akt III: nicht auf der Bühne', rolle:'Sie ist nur noch Erinnerung, vor allem für Karl und Klara.',
      punkte:[
        'Karl ruft beim Heimkommen nach der Mutter und merkt, dass sie tot ist (S. 87).',
        'Klara hat heimlich eine Flasche Wein für den Geburtstag der Mutter aufgehoben (S. 88).',
        'Karl sagt, die Mutter sei die Letzte gewesen, die sich um ihn sorgte (S. 89).',
        'Karl wirft Anton vor, die Mutter nicht genug geliebt zu haben (S. 93).',
        'Klaras Leiche kommt in die Hinterstube, «wo die Mutter stand» (S. 95).'
      ],
      q:{z:'Ich meinte, Er hätte die Mutter auch lieb gehabt.', s:'93', wer:'Karl zu Anton, Akt III'}}
  ],

  wandel: 'Die Mutter ändert sich im Stück kaum. Die Krankheit hat sie schon vor Beginn nachdenklich und fromm gemacht (S. 35 f.). Auf der Bühne ist sie gesund, heiter und streitbar für Karl (S. 55 bis 57). Mit ihrem Tod wechselt sie die Rolle: Aus der Vermittlerin wird die Tote, auf die sich Anton, Klara und Karl berufen. Deutung: Ihr Tod nimmt dem Haus die Person, die Anton bremsen konnte.',
  schicksal: 'Sie stirbt in Akt I, Szene 7, als Adam die Haussuchung ankündigt: «Jesus!», sie fällt um und ist tot (S. 58). Anton deutet es sofort: «Du starbst, als du’s hörtest!» Deutung: Sie stirbt wegen eines falschen Verdachts, nicht wegen einer Tat.',

  beziehungen: [
    {mit:'klara', art:'Tochter', t:'Die Mutter liebt Klara und ahnt nichts von ihrer Not. Klara schweigt vor ihr und fühlt sich am Zustand der Mutter schuldig. Die Mutter segnet Klaras Verbindung mit Leonhard.', q:{z:'Ich verging, ich hätte ihr ein Geständnis tun, ich hätte ihr zuschreien mögen, was ich dachte und fühlte: meinetwegen liegst du so da!', s:'43', wer:'Klara über die Mutter, Akt I'}},
    {mit:'anton', art:'Ehemann', t:'Beide kennen sich lange und necken sich. Anton nennt sie «Gute Hausmutter!» und will ihr den «letzten Liebesdienst» erweisen. Sie wirft ihm vor, gegen Karl «nur ein halber Vater» zu sein.', q:{z:'Gegen deinen Sohn, das muss ich dir sagen, bist du nur ein halber Vater.', s:'56', wer:'die Mutter zu Anton, Akt I'}},
    {mit:'karl', art:'Sohn', t:'Sie sorgt sich um Karl und verteidigt ihn, auch wo sie ihn eigentlich tadeln müsste. Zu seinem Gulden sagt sie Nein und nennt ihn «unverschämt». Dass er sie nicht lieben könnte, fürchtet sie (S. 38).', q:{z:'Das war natürlich, er musste die schwere Arbeit verrichten!', s:'38', wer:'die Mutter zu Klara, Akt I'}},
    {mit:'leonhard', art:'Klaras Bewerber', t:'Sie hat ihm erlaubt, ins Haus zu kommen, und mag ihn «wohl leiden». Er ist bei ihr Thema, aber sie spricht nie mit ihm. Beim Tod der Mutter sagt er für sich: «Schrecklich! Aber gut für mich!» (S. 58).', q:{z:'Ich mag ihn sonst wohl leiden, er ist so gesetzt! Wenn er nur erst etwas wäre!', s:'39', wer:'die Mutter zu Klara, Akt I'}},
    {mit:'sekretaer', art:'keine direkte Begegnung', t:'Die beiden sprechen nie miteinander. Der Sekretär nennt die Mutter in Akt II als Grund, warum er nicht früher kam. Ob die Mutter von ihm und Klara etwas weiss, steht im Text nicht.', q:{z:'Längst wäre ich hier gewesen, doch deine Mutter war krank, dann starb sie.', s:'74', wer:'der Sekretär zu Klara, Akt II'}},
    {mit:'wolfram', art:'keine direkte Begegnung', t:'Sie begegnen sich nie. Wolframs Anzeige setzt aber die Haussuchung in Gang, die die Mutter tötet. Klara sagt ihm in Akt II, der Streit mit Adam habe die Mutter das Leben gekostet; er antwortet nur allgemein.', q:{z:'ich teilte die Sache nur vorläufig dem Gerichtsdiener Adam mit', s:'69', wer:'Wolfram zu Klara, Akt II'}},
    {mit:'adam', art:'Auslöser ihres Todes', t:'Adam betritt das Haus und kündigt die Haussuchung an. Die Mutter ruft «Jesus!» und stirbt. Der zweite Gerichtsdiener fragt Adam, ob er kein Mitleid fühle. Adam hasst Anton und zeigt keine Rührung.', q:{z:'Sein Sohn hat Juwelen gestohlen. Den Dieb haben wir schon.', s:'58', wer:'Adam zu Anton, Akt I'}}
  ],

  sichtDerAnderen: [
    {von:'klara', t:'Klara sieht in der Mutter die Fromme, der man Freude machen will. Sie schenkt ihr gern etwas.', q:{z:'Ich wollt’, es wäre so! Was ihr eine rechte Freude machen soll, das muss von ihm kommen!', s:'39', wer:'Klara beiseite, Akt I'}},
    {von:'anton', t:'Anton schätzt ihre Wahrhaftigkeit und kennt ihre Schwäche für Karl.', q:{z:'Denn über alles in der Welt sagt sie mir die Wahrheit, nur nicht über den Jungen.', s:'48', wer:'Anton zu Leonhard, Akt I'}},
    {von:'karl', t:'Für Karl ist sie der Halt im Haus, den er mit ihrem Tod verliert.', q:{z:'Die Mutter ist tot, es gibt keine mehr, die nach jedem Sturm aufhören würde, Fische zu essen', s:'89', wer:'Karl, Akt III'}},
    {von:'leonhard', t:'Leonhard sieht ihren Tod als Vorteil. Am selben Tag, an dem sie stirbt, schreibt er den Absagebrief an Klara.', q:{z:'Das schrieb er dir denselben Tag, wo deine Mutter starb?', s:'75', wer:'der Sekretär zu Klara, Akt II'}}
  ],

  innenleben: {
    selbstbild: 'Sie hält sich für gewissenhaft und fromm: «ich bin auf Gottes Wegen gegangen» (S. 36). Zugleich sagt sie, die Krankheit habe ihr gezeigt, dass ihr «Feierkleid noch nicht fleckenlos und rein» sei (S. 36).',
    motive:['Gottesfurcht und der Wunsch, die Vorsätze aus der Krankheit zu halten (S. 36)', 'Sorge um Karl und Frieden zwischen Vater und Sohn (S. 56 f.)', 'Fürsorge für Klara und ihre Zukunft (S. 38 f.)'],
    werte:'Sie misst sich an der Bibel: Gebet, Abendmahl, Nächstenliebe, Pfennig für die Armen (S. 36). Anton hebt ihre Aufrichtigkeit hervor (S. 54).',
    wuensche:['noch eine Weile mit Anton zusammenbleiben («wir bleiben noch eine Weile beisammen», S. 55)', 'Klara bald gut verheiratet sehen (S. 39)', 'Karls Liebe: «er ist gut und hat mich lieb!» (S. 39)'],
    aengste:['der Tod («Der Tod ist schrecklicher, als man glaubt», S. 35)', 'dass Karl sie nicht liebt («ich glaube, er liebt mich nicht einmal», S. 38)']
  },

  schuld: {
    frage:'Trägt die Mutter einen Teil der Schuld am Unglück der Familie?',
    fuer:[
      'Sie verteidigt Karl auch dann, wenn der Augenschein gegen ihn spricht (S. 38). Anton wirft ihr vor, über Karl nicht die Wahrheit zu sagen (S. 48).',
      'Sie hat Leonhard erlaubt, ins Haus zu kommen (S. 38), und lobt ihn: «er ist so gesetzt» (S. 39). Deutung: Sie sieht seinen Charakter nicht.'
    ],
    gegen:[
      'Sie stirbt durch Adams Auftritt und nicht durch eigenes Handeln (S. 58).',
      'Mit ihrer Verteidigung Karls hat sie recht: Er ist unschuldig (S. 67).',
      'Klara hat ihr ihre Not verschwiegen, die Mutter konnte sie nicht kennen (S. 43).'
    ],
    urteil:'Deutung: Die Mutter ist nicht schuldig. Ihre Blindheit ist menschlich: Sie sieht an ihren Kindern das Gute. Ihr Tod hat dennoch Folgen, weil er den Schwur an der Leiche möglich macht.'
  },

  deutung: 'Deutung: Die Mutter steht für das mildere, fromme Gegenstück zu Antons Strenge. Sie verteidigt Karl, nimmt Klara ernst und scherzt mit Anton. Solange sie lebt, bleibt der Ton im Haus erträglich. Ihr Tod ist der Wendepunkt: Anton schwört Klara an der Leiche zur Unschuld, und damit beginnt die Tragödie. Der Text zeigt, dass ein Haus ohne vermittelnde Stimme zusammenbricht.',

  themen: {
    ehre:'Für die Mutter zählt das Gewissen vor Gott («mein Feierkleid noch nicht fleckenlos und rein ist», S. 36), nicht der Ruf bei den Nachbarn. Deutung: Sie ist das Gegenstück zu Antons Ehrbegriff.',
    moral:'Sie lebt nach der Bibel: Abendmahl, Gebet und Gaben an die Armen (S. 36). Sie legt an andere Menschen eher den Massstab der Nachsicht an («muss er darum gleich schlecht sein?», S. 57).',
    schuld:'Klara fühlt sich am Zustand der Mutter schuldig («meinetwegen liegst du so da!», S. 43). Anton gibt Karl die Schuld am Tod: «er hat die Mutter umgebracht» (S. 59). Im Text stirbt sie, als Adam die Haussuchung ankündigt.',
    enge:'Enge der Gesellschaft: Schon der Abendbesuch eines Bewerbers wird kontrolliert: «Das hat meine Mutter auch nicht gelitten!» (S. 38). Der Diebstahl steht im Wochenblatt (S. 56), und ein blosser Verdacht gegen den Sohn tötet sie.'
  },

  stellen: [
    {akt:'I', z:'Der Tod ist schrecklicher, als man glaubt, o, er ist bitter!', s:'35', wer:'die Mutter zu Klara', t:'Sie spricht von ihrer Krankheit und zeigt ihre Angst vor dem Tod.'},
    {akt:'I', z:'Ich bin mir eben nichts Böses bewusst, ich bin auf Gottes Wegen gegangen', s:'36', wer:'die Mutter zu Klara', t:'Hier beschreibt sie ihr Selbstbild als fromme, gewissenhafte Frau.'},
    {akt:'I', z:'So allerliebst, wie er als kleiner Lockenkopf um das Stück Zucker bat, so trotzig fordert er jetzt den Gulden!', s:'38', wer:'die Mutter zu Klara', t:'Sie leidet an Karls Wandel vom Kind zum trotzigen jungen Mann.'},
    {akt:'I', z:'Und was deinen Leonhard betrifft, so liebe ihn, wie er Gott liebt, nicht mehr, nicht weniger.', s:'39', wer:'die Mutter zu Klara', t:'Sie gibt Klara den Segen der eigenen Mutter und ahnt nicht, was zwischen Klara und Leonhard geschehen ist.'},
    {akt:'I', z:'Er ist anders, als du, muss er darum gleich schlecht sein?', s:'57', wer:'die Mutter zu Anton', t:'Sie wehrt sich gegen Antons Härte gegenüber Karl.'},
    {akt:'I', z:'Du starbst, als du’s hörtest! Das soll man dir aufs Grab setzen!', s:'58', wer:'Anton zur toten Mutter', t:'Anton fasst ihren Tod in einem Satz zusammen.'},
    {akt:'II', z:'Das hat meine Mutter mit einem jähen Tode bezahlen müssen!', s:'70', wer:'Klara zu Wolfram', t:'Klara sieht den Tod der Mutter als Folge von Antons Streit mit Adam.'},
    {akt:'III', z:'Die Mutter ist tot, es gibt keine mehr, die nach jedem Sturm aufhören würde, Fische zu essen', s:'89', wer:'Karl', t:'Karl erkennt, was ihm mit der Mutter fehlt.'}
  ]
};
