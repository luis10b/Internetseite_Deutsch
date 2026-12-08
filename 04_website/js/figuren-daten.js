/* Figuren-Porträt: Daten. Jedes Zitat steht wörtlich im Drama (00_buch/maria-magdalena-drama.md), Seiten nach Reclam UB 3173.
   Prüfung: node tools/figuren-pruefen.mjs
   Texte mit «Deutung» sind Interpretation, alles andere ist Handlung oder Zitat. Koordinaten pos = [x, y, z] im Netz. */
window.FIGUREN = {
  figuren: [
    {
      id: 'klara', name: 'Klara', rolle: 'Tochter', alter: 'jung, unverheiratet', pos: [0, 0, .25],
      kurz: 'Sie schweigt wegen ihres Schwurs und opfert sich am Ende, um den Vater zu schützen.',
      zitat: { z: 'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s: '60', wer: 'Klara am Sarg der Mutter, Akt I' },
      selbst: { t: 'Klara spricht von sich selten offen. Sie beobachtet die Männer im Haus genau und hält ihre Not zurück. Ihre eigenen Worte zeigen eine Frau, die vor allem fürchtet, anderen zur Last zu fallen.',
        q: [ { z: 'Heirate mich – ich lebe nicht lange.', s: '80', wer: 'Klara zu Leonhard, Akt II' },
             { z: 'Ich will mich niemals wieder an einen Traum kehren', s: '40', wer: 'Klara, Akt I' } ] },
      andere: [
        { von: 'leonhard', t: 'Leonhard liest ihre Verschlossenheit als Vorwurf an ihn.', q: { z: 'in deinem Gesicht steht, wenn man endlich wiederkommt, immer noch die alte Wolke!', s: '41', wer: 'Leonhard' } },
        { von: 'karl', t: 'Karl sieht in ihr, was die Bürgerwelt in einem Mädchen sehen will: Anstand oder Sünde.', q: { z: 'Wo sich vier rote Lippen zusammenbacken, da ist dem Teufel eine Brücke gebaut!', s: '87', wer: 'Karl' } },
        { von: 'sekretaer', t: 'Für Friedrich ist sie die alte Vertraute, der er etwas schuldig ist.', q: { z: 'Ich fühle, was ich dir schuldig bin!', s: '76', wer: 'Friedrich, der Sekretär' } } ],
      stand: 'Tochter eines Tischlermeisters, also Handwerkerhaushalt, nicht arm, aber vom guten Ruf abhängig. Eine Frau ihrer Zeit hat keinen Beruf, ihr Wert hängt an Ehe und Ehre.',
      konflikt: 'Klara ist schwanger von Leonhard, hat dem Vater aber geschworen, keine Schande zu machen. Der Schwur bindet sie, die Schwangerschaft bedroht ihn. Deutung: Sie ist weniger «schuldig» als eingeklemmt zwischen zwei Verpflichtungen, die sich nicht zugleich erfüllen lassen.',
      akte: ['Sie sorgt sich um die kranke Mutter und trägt ihr Geheimnis allein.', 'Sie wird an der Leiche der Mutter zum Schwur gedrängt und sucht danach Hilfe bei Leonhard.', 'Leonhard weist sie ab. Am Ende springt sie in den Brunnen; Karl berichtet, sie sei «hineingesprungen».'] },

    {
      id: 'anton', name: 'Meister Anton', rolle: 'Tischlermeister', alter: 'älterer Mann, Vater', pos: [-1.02, -.3, .1],
      kurz: 'Rechtschaffen und hart. Seine Ehre ist ihm wichtiger als das Glück seiner Kinder.',
      zitat: { z: 'Ich verstehe die Welt nicht mehr!', s: '95', wer: 'Meister Anton, letzte Worte des Dramas' },
      selbst: { t: 'Anton sieht sich als nüchternen Handwerker, der Dinge sieht, wie sie sind. Menschen, meint er, lassen sich nicht zurechthobeln. Deutung: Gerade diese Selbstbeschreibung als Beobachter passt schlecht dazu, wie streng er über seine Kinder urteilt.',
        q: [ { z: 'Ich hoble mir die Bretter wohl zurecht mit meinem Eisen, aber nie die Menschen mit meinen Gedanken.', s: '47', wer: 'Anton, Akt I' },
             { z: 'ich bin von jetzt an ein Stein vor deiner Hippe', s: '62', wer: 'Anton zum Tod, Akt II' } ] },
      andere: [
        { von: 'klara', t: 'Klara sieht hinter der Härte einen Mann, der seine Gefühle verbirgt.', q: { z: 'Schluchzte er nicht den Nachmittag, wo dir zur Ader gelassen wurde, und kein Blut kommen wollte, an seiner Hobelbank', s: '38', wer: 'Klara über den Vater' } },
        { von: 'mutter', t: 'Die Mutter kennt ihn lange und spricht halb im Scherz über seine Redlichkeit.', q: { z: 'Hab ich nicht einen aufrichtigen Mann?', s: '54', wer: 'die Mutter' } },
        { von: 'adam', t: 'Adam hasst ihn seit einem Streit im Wirtshaus und lässt ihn das spüren.', q: { z: 'Schelme und Diebe sind nicht unsersgleichen!', s: '58', wer: 'Adam' } } ],
      stand: 'Handwerksmeister mit eigener Werkstatt, ehrlich und angesehen. Sein Stand lebt vom Ruf: Ein Meister, über den man redet, verliert Kunden und Achtung.',
      konflikt: 'Anton verlangt von Klara den Schwur und droht für den Fall der Schande mit seinem Tod. Er will die Ordnung bewahren und löst sie dadurch auf. Deutung: Seine Schuld liegt weniger in bösem Willen als in einem Ehrbegriff, der kein Verzeihen kennt.',
      akte: ['Er hält an seinen Prinzipien fest, auch als Karl unter Verdacht gerät.', 'Er verlangt den Schwur und behauptet sich gegen die Schicksalsschläge.', 'Am Ende steht er vor dem Zusammenbruch seiner Ordnung: «Ich verstehe die Welt nicht mehr!»'] },

    {
      id: 'mutter', name: 'Die Mutter', rolle: 'Meister Antons Frau', alter: 'älter, gerade genesen', pos: [-.45, -1.0, -.4],
      kurz: 'Nach schwerer Krankheit gerade genesen. Als Karl verhaftet wird, stirbt sie am Schreck.',
      zitat: { z: 'Er ist anders, als du, muss er darum gleich schlecht sein?', s: '57', wer: 'die Mutter zu Anton, Akt I' },
      selbst: { t: 'Die Mutter versteht sich als fromme, gewissenhafte Frau. Die Krankheit hat sie nachdenklich gemacht, nun freut sie sich auf die gemeinsame Zeit.',
        q: [ { z: 'Ich bin mir eben nichts Böses bewusst, ich bin auf Gottes Wegen gegangen', s: '36', wer: 'die Mutter, Akt I' },
             { z: 'Gott sei Dank, wir bleiben noch eine Weile beisammen.', s: '55', wer: 'die Mutter, Akt I' } ] },
      andere: [
        { von: 'klara', t: 'Klara liebt sie und verschweigt ihr, was sie bedrückt.', q: { z: 'Sie nahm’s für kindliche Besorgnis, und winkte mich zu sich heran, als ich mich langsam nahte', s: '43', wer: 'Klara über die Mutter' } },
        { von: 'anton', t: 'Anton reagiert auf ihren Tod hart.', q: { z: 'Du starbst, als du’s hörtest! Das soll man dir aufs Grab setzen!', s: '58', wer: 'Anton' } },
        { von: 'karl', t: 'Für Karl ist sie der letzte Halt im Haus.', q: { z: 'Die Mutter ist tot, es gibt keine mehr, die nach jedem Sturm aufhören würde, Fische zu essen', s: '89', wer: 'Karl' } } ],
      stand: 'Hausfrau im Handwerkerhaushalt. Sie hält die Familie zusammen, hat aber im Streit zwischen Vater und Sohn nur eine vermittelnde Stimme.',
      konflikt: 'Sie steht zwischen Anton und Karl und stirbt, als die Gerichtsdiener ins Haus kommen und Karl des Diebstahls bezichtigen. Deutung: Ihr Tod nimmt dem Haus die Vermittlerin und macht den Schwur erst möglich.',
      akte: ['Sie ist wieder gesund und geht im Hochzeitskleid zur Kirche.', 'Sie fehlt. Ihr Tod wirkt in jeder Szene nach.', 'Sie ist nur noch Erinnerung, vor allem für Karl und Klara.'] },

    {
      id: 'karl', name: 'Karl', rolle: 'Sohn', alter: 'junger Mann', pos: [1.0, -.45, 0],
      kurz: 'Zu Unrecht des Diebstahls beschuldigt. Er will am Ende als Matrose zur See.',
      zitat: { z: 'Ja, wahrhaftig, jetzt hält mich nichts mehr an der Hobelbank fest!', s: '89', wer: 'Karl zu Klara, Akt III' },
      selbst: { t: 'Karl fühlt sich ausgenutzt und missverstanden. Er will weg aus der Werkstatt, in der er sich nicht gesehen fühlt, und setzt auf Mut und Glück.',
        q: [ { z: 'Warum arbeit ich abends zwei Stunden länger, als die anderen?', s: '37', wer: 'Karl, Akt I' },
             { z: 'Er sieht mich entweder nie wieder, oder Er wird mich auf die Schulter klopfen und sagen: Du hast recht getan!', s: '93', wer: 'Karl zu Anton, Akt III' } ] },
      andere: [
        { von: 'mutter', t: 'Die Mutter sorgt sich um ihn und verteidigt ihn.', q: { z: 'So allerliebst, wie er als kleiner Lockenkopf um das Stück Zucker bat, so trotzig fordert er jetzt den Gulden!', s: '38', wer: 'die Mutter' } },
        { von: 'anton', t: 'Anton spricht ironisch von ihm als «Lehrer».', q: { z: 'Gottlob, ich habe in meinem Karl einen braven Lehrer', s: '47', wer: 'Anton' } },
        { von: 'adam', t: 'Für Adam ist Karl ein bequemes Opfer, um sich an Anton zu rächen.' } ],
      stand: 'Sohn und Geselle in der Werkstatt, abhängig vom Vater, aber ungeduldig. Ein Aufstieg im eigenen Stand scheint ihm versperrt.',
      konflikt: 'Er gerät unter Diebstahlsverdacht und wird verhaftet, obwohl er unschuldig ist. Im Haus gilt er als der «Schwierige». Deutung: Der Verdacht trifft ihn so leicht, weil sein Ruf schon schlecht ist.',
      akte: ['Er fehlt zunächst und gilt schon als Sorgenkind.', 'Er sitzt im Gefängnis, bis Wolfram den Irrtum aufklärt.', 'Er droht Adam und beschliesst, zur See zu gehen.'] },

    {
      id: 'leonhard', name: 'Leonhard', rolle: 'Schreiber, dann Kassierer', alter: 'junger Mann, Klaras Verlobter', pos: [.95, .5, .35],
      kurz: 'Der berechnende Aufsteiger. Er löst die Verlobung, sobald die Schande ihm nützt.',
      zitat: { z: 'Eben weil ich ein Mann von Wort bin, muss ich dir antworten, wie ich dir geantwortet habe.', s: '82', wer: 'Leonhard zu Klara, Akt III' },
      selbst: { t: 'Leonhard versteht sich als vernünftigen Mann, der sich an die Spielregeln hält. Seine Worte zeigen, wie kühl er rechnet.',
        q: [ { z: 'Den kleinen Zwist führte ich selbst listig herbei, damit ich wegbleiben könnte, ohne dass es zu sehr auffiele.', s: '44', wer: 'Leonhard, Akt I' },
             { z: 'Ein Mensch, von dem du dies alles erwartest, überrascht dich doch nicht, wenn er Nein sagt?', s: '80', wer: 'Leonhard zu Klara, Akt III' } ] },
      andere: [
        { von: 'klara', t: 'Klara verteidigt ihn noch, obwohl sie ihn längst durchschaut ahnt.', q: { z: 'Der Leonhard ist doch recht brav, alle wundern sich, dass du ihn über die Achsel ansiehst.', s: '75', wer: 'Klara zum Sekretär' } },
        { von: 'sekretaer', t: 'Friedrich sieht in ihm den Mann, der Klara im Stich gelassen hat.' } ],
      stand: 'Schreiber, der zum Kassierer aufsteigt. Er will oben ankommen, und Klaras Ruf ist dabei nur Ballast. Deutung: Er verkörpert den Aufstieg um jeden Preis.',
      konflikt: 'Er hat sich innerlich von Klara gelöst und weist sie ab. Als der Sekretär ihn stellt, gibt er nach und knickt ein. Deutung: Seine Kälte ist keine Stärke, sondern Angst vor Ansehensverlust.',
      akte: ['Er kommt zu Klara und provoziert einen Streit, um wegbleiben zu können.', 'Er ist in Briefen und Gerüchten präsent, aber nicht anwesend.', 'Er weist Klara ab, wird vom Sekretär gestellt und fällt im Duell.'] },

    {
      id: 'sekretaer', name: 'Der Sekretär', rolle: 'Friedrich, Jugendliebe', alter: 'junger Mann', pos: [-.4, .8, .45],
      kurz: 'Er liebt Klara seit der Jugend. Über die Konvention kommt aber auch er nicht hinweg.',
      zitat: { z: 'Einer von uns beiden muss sterben!', s: '85', wer: 'der Sekretär zu Leonhard, Akt III' },
      selbst: { t: 'Friedrich versteht sich als jemand, der seine Liebe nie ganz aufgegeben hat. Er spricht schwer von sich, handelt aber am Ende entschlossen.',
        q: [ { z: 'Ich kam zu dir, um dir noch einmal auf die alte Weise ins Auge zu sehen.', s: '74', wer: 'der Sekretär zu Klara, Akt II' },
             { z: 'Nun, was schwer ist, ist darum nicht unmöglich.', s: '75', wer: 'der Sekretär, Akt II' } ] },
      andere: [
        { von: 'leonhard', t: 'Leonhard sieht in ihm von Anfang an einen Nebenbuhler.', q: { z: 'Meinst du, ich sah die stillen Blicke nicht, die du mit dem Sekretär wechseltest?', s: '41', wer: 'Leonhard zu Klara' } },
        { von: 'klara', t: 'Klara ist ihm vertraut, aber sie will ihn nicht belasten und sagt ihm nichts.' } ],
      stand: 'Beamter, gebildeter als die Handwerker, aber ohne die Macht der Reichen. Er gehört zur Welt der Papiere und Gesetze und steht doch am Rand.',
      konflikt: 'Er will Klaras Ehre retten und denkt früh an Gewalt. Deutung: Auch er löst das Problem nicht gegen die Konvention, sondern mit deren Mitteln, dem Duell.',
      akte: ['Er taucht kaum auf und bleibt eine Erinnerung.', 'Er besucht Klara, ahnt ihre Not und erwägt, Leonhard aus der Welt zu schaffen.', 'Er fordert Leonhard zum Duell; nach Klaras Tod klagt er sich selbst an.'] },

    {
      id: 'wolfram', name: 'Wolfram', rolle: 'Kaufmann', alter: 'Mann mittleren Alters', pos: [.65, -1.1, -.55],
      kurz: 'Bei ihm sollen die Juwelen gestohlen worden sein. Seine kranke Frau hatte sie versteckt.',
      zitat: { z: 'Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!', s: '68', wer: 'Wolfram zu Klara, Akt II' },
      selbst: { t: 'Wolfram versteht sich als anständigen Mann in einer schweren Lage: Er verbirgt den Zustand seiner Frau und glaubt, immer richtig gehandelt zu haben.',
        q: [ { z: 'Keinen Dienstboten, den ich einmal in mein Haus nahm, hab ich wieder von mir gelassen', s: '67', wer: 'Wolfram, Akt II' },
             { z: 'Man soll keinen reizen und die Schlimmen am wenigsten!', s: '70', wer: 'Wolfram, Akt II' } ] },
      andere: [
        { von: 'adam', t: 'Adam hat gegen seinen Wunsch den Fall sofort angezeigt.', q: { z: 'dieser wollte von keiner Schonung wissen', s: '69', wer: 'Wolfram über Adam' } } ],
      stand: 'Angesehener Kaufmann, wohlhabend, mit Kontakten zur Obrigkeit. Er steht in der Stadt über der Tischlerfamilie.',
      konflikt: 'Sein Verdacht trifft Karl, ohne dass er wirklich schuld sein will. Deutung: Er zeigt, wie schnell Verdacht gegen den Schwächeren entsteht und wie wenig die Folgen den Besitzenden treffen.',
      akte: ['Er kommt nur als Name vor, der Verdacht liegt in der Luft.', 'Er klärt den Diebstahl auf, zu spät für die Mutter.', 'Er bleibt ausserhalb der Katastrophe.'] },

    {
      id: 'adam', name: 'Adam', rolle: 'Gerichtsdiener', alter: 'Amtsperson', pos: [-1.0, .7, -.45],
      kurz: 'Er hat mit Anton eine alte Rechnung offen und verhaftet Karl genüsslich.',
      zitat: { z: 'Wühl ich dem alten Kerl in den Taschen?', s: '59', wer: 'Adam im Hause Anton, Akt I' },
      selbst: { t: 'Adam macht aus seinem Hass keinen Hehl. Er sieht sich als Mann des Amtes, der endlich Macht über Anton hat.',
        q: [ { z: 'Schelme und Diebe sind nicht unsersgleichen!', s: '58', wer: 'Adam zu Anton, Akt I' },
             { z: 'ich hasse ihn, wie ich nur hassen kann', s: '59', wer: 'Adam über Anton, Akt I' } ] },
      andere: [
        { von: 'klara', t: 'Klara erzählt, woher der Hass kommt.', q: { z: 'Der Gerichtsdiener hat im Wirtshaus einmal sein Glas neben das meines Vaters auf den Tisch gestellt', s: '69', wer: 'Klara über Adam' } },
        { von: 'wolfram', t: 'Wolfram erlebt ihn als unbeherrschbar.', q: { z: 'dieser wollte von keiner Schonung wissen', s: '69', wer: 'Wolfram über Adam' } } ],
      stand: 'Gerichtsdiener, also unterer Beamter. Das Amt gibt ihm Macht über Bürger, die ihm sonst nicht den Hut ziehen würden.',
      konflikt: 'Er nutzt sein Amt für alte Rache. Deutung: Der Fall zeigt, wie Verfahren und Persönliches ineinanderlaufen und die Unschuld nicht schützen.',
      akte: ['Er verhaftet Karl und durchsucht das Haus.', 'Er steht im Hintergrund, Wolfram nennt ihn als Anzeiger.', 'Er wird in Karls Drohung genannt.'] }
  ],

  kanten: [
    { a: 'klara', b: 'anton', w: 'Schwur', t: 'Am Sarg der Mutter verlangt Anton den Schwur, nie Schande zu machen (S. 60).' },
    { a: 'klara', b: 'mutter', w: 'Tochter', t: 'Klara verschweigt der kranken Mutter ihr Geheimnis; die Mutter stirbt in Akt I.' },
    { a: 'klara', b: 'karl', w: 'Geschwister', t: 'Bruder und Schwester, im gleichen engen Haus.' },
    { a: 'klara', b: 'leonhard', w: 'Verlobung, Kind', t: 'Leonhard ist ihr Verlobter und der Vater ihres Kindes; er löst die Verlobung.' },
    { a: 'klara', b: 'sekretaer', w: 'Jugendliebe', t: 'Friedrich liebt Klara seit der Jugend und erfährt von ihrer Not.' },
    { a: 'anton', b: 'mutter', w: 'Ehe', t: 'Seit Jahrzehnten verheiratet; sie vermittelt, er bestimmt.' },
    { a: 'anton', b: 'karl', w: 'Vater, Sohn', t: 'Spannungen über Gehorsam, Arbeit und Karls Zukunft.' },
    { a: 'anton', b: 'adam', w: 'alte Rechnung', t: 'Adam hasst Anton seit einem Streit im Wirtshaus.' },
    { a: 'karl', b: 'adam', w: 'Verhaftung', t: 'Adam verhaftet Karl wegen des Diebstahlsverdachts.' },
    { a: 'karl', b: 'wolfram', w: 'Verdacht', t: 'Wolfram verdächtigt Karl, weil er den Sekretär poliert hatte.' },
    { a: 'wolfram', b: 'adam', w: 'Anzeige', t: 'Adam zeigt den Fall an, gegen Wolframs Wunsch nach Schonung.' },
    { a: 'leonhard', b: 'sekretaer', w: 'Duell', t: 'Der Sekretär fordert Leonhard; das Duell endet für beide tödlich.' }
  ]
};
