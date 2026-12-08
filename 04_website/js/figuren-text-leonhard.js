/* Figuren-Porträt Leonhard. Zitate wörtlich aus dem Drama (Reclam UB 3173), Seiten in den Feldern s.
   Prüfung: node tools/figuren-pruefen.mjs leonhard. Gedeutetes steht nach «Deutung:». */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.leonhard = {
  steckbrief: [
    {k:'Name', v:'Leonhard. Im Personenverzeichnis steht nur der Vorname, ohne Berufsangabe. Ein Familienname ist im Text nicht angegeben.'},
    {k:'Alter', v:'Im Text nicht angegeben. Er und der Sekretär waren Schulkameraden (S. 85). Deutung: Er ist ein junger Mann, etwa im Alter des Sekretärs.'},
    {k:'Stand und Beruf', v:'Zuerst Schreiber, Anton nennt ihn Klaras «Schreiber» (S. 62). Dann Kassierer: Den Posten bekommt er vom Bürgermeister (S. 44), und ihm sind öffentliche Gelder anvertraut (S. 79).'},
    {k:'Familie', v:'Eltern und Geschwister: im Text nicht angegeben. Er ist ledig, «ohne Weib und Kind» (S. 54). Er ist Klaras Verlobter, und Klara erwartet ein Kind von ihm (S. 80).'},
    {k:'Ort im Stück', v:'Akt I, Szene 4 bis 7, im Haus des Tischlers. Akt II: nicht auf der Bühne, nur sein Brief ist da. Akt III, Szene 1 bis 6, in seinem Zimmer.'},
    {k:'Aussehen und Auftreten', v:'Das Aussehen ist im Text nicht angegeben. Die Zeichnung ist ein Vorschlag. Die Mutter nennt ihn «gesetzt» (S. 39). Beim Bürgermeister küsst er demütig die Hand (S. 44). Anton sagt ihm, er sei «ordentlich blass geworden» (S. 50).'},
    {k:'Sprache und Redeweise', v:'Er spricht spöttisch und bildhaft und benutzt Bibelsprüche für seine Zwecke (Taube und Schlange, S. 45). Anton redet er mit «Er» an, den Sekretär zuerst mit «Sie» (S. 85), Klara mit «du».'},
    {k:'Eigenarten und Gewohnheiten', v:'Er plant im Voraus und fragt früh nach dem Geld des Vaters (S. 46). Er liest das Wochenblatt (S. 55) und führt Selbstgespräche. Aus Versehen stösst er sein Trinkglas vom Tisch (S. 86).'}
  ],
  vorgeschichte: [
    {t:'Leonhard und der Sekretär kennen sich aus der Schule. Später steht der Sekretär ihm bei Klara im Weg.', q:{z:'Du? Wir sind freilich Schulkameraden gewesen!', s:'85', wer:'Leonhard zum Sekretär, Akt III'}},
    {t:'Wie lange er Klara kennt, ist im Text nicht angegeben. Er ist eifersüchtig auf den Sekretär, Klaras Jugendfreund. Die Mutter hat ihm erlaubt, im Haus zu verkehren (S. 38).', q:{z:'Meinst du, ich sah die stillen Blicke nicht, die du mit dem Sekretär wechseltest?', s:'41', wer:'Leonhard zu Klara, Akt I'}},
    {t:'An einem Abend in der Laube stellt er Klara «auf die Probe» und will sie, wie er sagt, durch «das letzte Band» an sich binden (S. 41). Was dort genau geschah, sagt der Text nicht. Später trägt Klara sein Kind.', q:{z:'du standst vor mir, wie einer, der eine Schuld einfordert', s:'43', wer:'Klara über Leonhard, Akt I'}},
    {t:'Er bleibt vierzehn Tage weg, mit Absicht. In dieser Zeit macht er der Nichte des Bürgermeisters den Hof, um die Stelle zu bekommen.', q:{z:'Den kleinen Zwist führte ich selbst listig herbei, damit ich wegbleiben könnte, ohne dass es zu sehr auffiele.', s:'44', wer:'Leonhard zu Klara, Akt I'}},
    {t:'Den Mitbewerber um die Stelle, den Neffen des Pastors, lässt er von Kameraden betrunken machen. Beim Examen fällt dieser durch, Leonhard wird Kassierer.', q:{z:'Mit drei Gläsern war’s getan. Ein paar Kameraden von mir mussten ihm auf den Leib rücken.', s:'45', wer:'Leonhard zu Klara, Akt I'}},
    {t:'Anton will seine Tochter nur einem Mann geben, der sie ernähren kann. Die Stelle als Kassierer löst für Leonhard dieses Problem.', q:{z:'dass er seine Tochter nur dem gibt, der, wie er es nennt, nicht bloß Liebe im Herzen, sondern auch Brot im Schrank für sie hat', s:'44', wer:'Klara über Anton, Akt I'}}
  ],
  akte: [
    {szenen:'Akt I, Szene 4 bis 7', rolle:'Leonhard tritt als Klaras Verlobter auf und zeigt, wie berechnend er seinen Aufstieg plant.',
     punkte:['Er wirft Klara vor, sie habe dem Sekretär Blicke zugeworfen, und gibt zu, den Streit absichtlich herbeigeführt zu haben.',
             'Er erzählt, wie er die Stelle als Kassierer bekam: durch Schmeichelei bei der Bürgermeisternichte und durch den betrunkenen Mitbewerber.',
             'Er fragt Klara und dann Anton nach den tausend Talern in der Apotheke. Erst als Anton das Geld als verloren erklärt, hält Leonhard um Klara an.',
             'Als die Mutter stirbt, will er einen Arzt holen und geht. Seine letzten Worte dazu: «Schrecklich! Aber gut für mich!» (S. 58).'],
     q:{z:'Närrin, der Punkt ist ja gerade beseitigt! Ich habe die Stelle, ich bin Kassierer!', s:'44', wer:'Leonhard zu Klara, Akt I'}},
    {szenen:'Akt II: nicht auf der Bühne', rolle:'Er ist nur durch seinen Brief anwesend, der Klaras Verzweiflung auslöst.',
     punkte:['Sein Absagebrief kommt noch am Todestag der Mutter bei Klara an (S. 59).',
             'Anton verspottet ihn: Klara habe keinen Grund zu fluchen, «weil dein Schreiber davongelaufen ist» (S. 62).',
             'Klara hofft noch, er brauche «bloss kein Teufel zu sein» (S. 74), und beschliesst, zu ihm zu gehen.',
             'Der Sekretär liest den Brief und will den Mann, «der’s weiss», aus der Welt schaffen (S. 76).'],
     q:{z:'Das schrieb er dir denselben Tag, wo deine Mutter starb? Er bezeugt dir ja zugleich sein Beileid über ihren jähen Tod!', s:'75', wer:'der Sekretär zu Klara, Akt II'}},
    {szenen:'Akt III, Szene 1 bis 6', rolle:'Er weist Klara ab, ohne zu zögern, und wird vom Sekretär zum Duell gezwungen.',
     punkte:['Allein am Schreibtisch sorgt er sich mehr um die Verbindung zur Bürgermeisternichte als um Klara (S. 78).',
             'Klara bittet ihn, sie zu heiraten. Er fragt, ob sie ihn liebe, und sagt Nein.',
             'Er behält die Blumen, die Reue und Scham bedeuten, und schickt die dunkelroten zurück (S. 81 f.).',
             'Er beruft sich auf sein Wort, das er schon der Bürgermeisternichte gegeben habe, und gibt Anton die Schuld (S. 82).',
             'Nach Klaras Abgang zweifelt er kurz, dann kommt der Sekretär mit Pistolen. Jetzt bietet er an, Klara zu heiraten (S. 85).'],
     q:{z:'Ein Mensch, von dem du dies alles erwartest, überrascht dich doch nicht, wenn er Nein sagt?', s:'80', wer:'Leonhard zu Klara, Akt III'}}
  ],
  wandel: 'Leonhard ändert sich im Stück kaum. In Akt I plant er seinen Aufstieg, in Akt III weist er Klara mit den gleichen Gründen ab: Amt, Ansehen, Bürgermeister. Erst als der Sekretär ihm die Pistole zeigt, bietet er an, Klara zu heiraten (S. 85), und will sich noch am selben Abend verloben (S. 86). Deutung: Das ist kein Wandel der Gesinnung, sondern Angst.',
  schicksal: 'Der Sekretär führt ihn mit Pistolen aus dem Haus (S. 86). Das Duell wird nicht gezeigt. Später sagt der Sekretär: «Sie ist gerächt – Der Bube liegt» (S. 93). Dass Leonhard tot ist, steht nicht ausdrücklich im Text. Deutung: Gemeint ist Leonhard, er fällt im Duell.',
  beziehungen: [
    {mit:'klara', art:'Verlobter und Vater ihres Kindes', t:'Er drängt Klara, löst sich dann von ihr und schickt den Absagebrief am Todestag ihrer Mutter. Als Klara ihn in Akt III um die Heirat bittet, lehnt er ab, obwohl sie ein Kind erwartet. Danach lässt er sie gehen, obwohl sie ihren Tod ankündigt.',
     q:{z:'Er hat’s geschworen – heirate mich, nachher bring mich um, ich will dir für das eine noch dankbarer sein, wie für das andere!', s:'79', wer:'Klara zu Leonhard, Akt III'}},
    {mit:'anton', art:'künftiger Schwiegervater, dann Gegner', t:'In Akt I prüft Anton ihn mit der Geschichte vom Meister Gebhard. Leonhard sagt, er würde das Geld opfern (S. 54), und bekommt die Hand zur Verlobung. Nach dem Absagebrief nennt Anton ihn «Lump». In Akt III fürchtet Leonhard nur einen Mann: den alten Tischler (S. 78).',
     q:{z:'Du brauchst ihn nicht zu lesen! Er sagt sich von dir los!', s:'59', wer:'Anton zu Klara, Akt I'}},
    {mit:'mutter', art:'Verlobter der Tochter', t:'Die Mutter mag ihn und sorgt sich nur, dass er noch nichts sei. Beim Gespräch über den Totengräber spottet er (S. 55). Als sie stirbt, geht er hinaus, statt zu helfen.',
     q:{z:'Ich mag ihn sonst wohl leiden, er ist so gesetzt! Wenn er nur erst etwas wäre!', s:'39', wer:'die Mutter zu Klara, Akt I'}},
    {mit:'karl', art:'keine direkte Begegnung', t:'Die beiden stehen nie zusammen auf der Bühne. Leonhard erwähnt Karl nur im Absagebrief und in der Szene mit Klara (S. 79). Karl liest den Brief und droht dem Schreiber.',
     q:{z:'Kerl, den Arm, der das schrieb, schlag ich dir lahm!', s:'88', wer:'Karl zu Klara, Akt III'}},
    {mit:'sekretaer', art:'Nebenbuhler und Gegner im Duell', t:'Sie waren Schulkameraden. Leonhard ist von Anfang an eifersüchtig. In Akt III stellt der Sekretär ihn mit Pistolen. Leonhard bittet, leiser zu sprechen, und bietet die Heirat an.',
     q:{z:'Einer von uns beiden muss sterben! Sterben! Und das sogleich!', s:'85', wer:'der Sekretär zu Leonhard, Akt III'}},
    {mit:'wolfram', art:'keine direkte Begegnung', t:'Leonhard liest die Polizeimeldung über den Diebstahl bei Wolfram im Wochenblatt vor (S. 56). Wolfram tritt erst in Akt II auf und nennt Leonhard nicht. Anton sagt, Wolfram sei der Schwager des Bürgermeisters (S. 66). Deutung: Der Verdacht gegen Karl liefert Leonhard den Grund für seinen Brief.',
     q:{z:'Die Polizei macht einen Juwelendiebstahl bekannt. Wunderbar genug.', s:'56', wer:'Leonhard zu Anton, Akt I'}},
    {mit:'adam', art:'keine direkte Begegnung', t:'In Akt I, Szene 7, sind beide auf der Bühne, sie sprechen aber nicht miteinander. Leonhard erwähnt den Gerichtsdiener einmal als linke Hand des Bürgermeisters. Deutung: Beide leben von der Macht des Bürgermeisters.',
     q:{z:'die seine rechte Hand ist, wie der Gerichtsdiener die linke', s:'45', wer:'Leonhard über die Nichte des Bürgermeisters, Akt I'}}
  ],
  sichtDerAnderen: [
    {von:'klara', t:'Am Ende sieht Klara in ihm eine Schlange, vor der sie sich nur noch ekelt. Sie dankt ihm dafür, dass er sie gehen lässt.',
     q:{z:'Ich danke dir, wie ich einer Schlange danken würde, die mich umknotet hätte und mich von selbst wieder ließe', s:'83', wer:'Klara zu Leonhard, Akt III'}},
    {von:'sekretaer', t:'Der Sekretär verachtet ihn und hält ihn der Ehre nicht für würdig.',
     q:{z:'Vor dem Kerl, dem man ins Gesicht spucken möchte, die Augen niederschlagen müssen?', s:'76', wer:'der Sekretär über Leonhard, Akt II'}},
    {von:'anton', t:'Zuerst nimmt Anton ihn als Schwiegersohn an. Nach dem Absagebrief nennt er ihn «Lump».',
     q:{z:'Er spricht brav, und unser Herrgott nickt zu seinen Worten', s:'51', wer:'Anton zu Leonhard, Akt I'}},
    {von:'mutter', t:'Die Mutter mag ihn, auch wenn ihr sein Stand zu gering scheint.',
     q:{z:'Ich mag ihn sonst wohl leiden, er ist so gesetzt! Wenn er nur erst etwas wäre!', s:'39', wer:'die Mutter zu Klara, Akt I'}}
  ],
  innenleben: {
    selbstbild:'Leonhard hält sich für einen vernünftigen Mann, der seine Pflicht tut und sein Wort hält. Er sagt: «Wie fühlt sich der Mensch, wenn er seine Pflicht tut!» (S. 78). Er will «klug, wie die Schlange» sein (S. 45).',
    motive:['Aufstieg: Die Stelle als Kassierer und die Nähe zum Bürgermeister sind ihm wichtiger als alles andere.','Geld und Mitgift: Er fragt nach den tausend Talern und hätte gern eine Braut mit Vermögen (S. 51).','Eifersucht auf den Sekretär, die ihn zur «Probe» an Klara treibt (S. 42, S. 78).','Angst vor dem Urteil der Stadt: Er schreibt «aus Rücksicht auf mein Amt» (S. 75).'],
    werte:'Er beruft sich auf Wort, Amt und Pflicht. Die Argumente wechseln aber, je nachdem, was ihm nützt: Sein Wort gilt der Bürgermeisternichte, nicht Klara. Deutung: Seine Werte sind ein Mantel für den eigenen Vorteil.',
    wuensche:['Die Verbindung zur Bürgermeisternichte fest machen (S. 78).','Ohne Verlegenheit leben können und das Ansehen behalten (S. 78).'],
    aengste:['Den Bürgermeister zu verlieren: «Mit dem Bürgermeister ist nicht zu spaßen» (S. 82).','Antons Zorn (S. 78).','Aufsehen und Gefahr, als der Sekretär mit den Pistolen kommt (S. 85).']
  },
  schuld: {
    frage:'Wie viel Schuld trägt Leonhard an Klaras Tod?',
    fuer:['Er schickt die Absage am Tag, an dem Klaras Mutter stirbt (S. 75), und sagt zu ihrem Tod: «Schrecklich! Aber gut für mich!» (S. 58).',
          'Er weist Klara ab, obwohl er weiss, dass sie ein Kind erwartet (S. 82, S. 84).',
          'Er hört, dass sie sich töten will, und glaubt ihr nicht: «Meinst du, dass ich’s dir glaube?» (S. 84).',
          'Er plant seinen Aufstieg mit List: betrunkener Mitbewerber, geheuchelte Höflichkeit (S. 44 f.).',
          'Er schiebt die Schuld auf Anton (S. 82).'],
    gegen:['Klara sagt, ihr Schritt komme «über mich allein» (S. 84): Sie entscheidet sich selbst.',
           'Der Druck des Vaters ist gross: Anton hat angekündigt, sich zu töten (S. 64). Der Sekretär gibt später Anton und sich selbst die Schuld (S. 94).',
           'Nach ihrem Abgang sagt er sich: «Ich muss sie heiraten!» (S. 84). Er schwankt, ist also nicht ganz ohne Gewissen.'],
    urteil:'Deutung: Leonhard hat Klara nicht in den Brunnen gestossen, aber er hätte sie retten können. Seine Schuld ist die Gleichgültigkeit: Er weiss, was sie erwartet, und entscheidet sich für seinen Vorteil.'
  },
  deutung: 'Deutung: Leonhard steht für den Mann, der in der bürgerlichen Welt aufsteigen will und dafür Wort und Gefühl opfert. Er nennt sich «Mann von Wort» und bricht sein Wort. Er ist kein Monster, sondern handelt so, wie es in seiner Welt üblich ist: Er rechnet. Gerade das macht ihn gefährlich. Er zeigt, dass die Frau in dieser Welt an ihrem Ruf hängt und der Mann sein Ansehen auf ihre Kosten schützt.',
  themen: {
    ehre:'Leonhard denkt bei Ehre an Amt und Ansehen. Seine Ehre ist Fassade: Er beruft sich auf sein Wort, um Klara abzuweisen (S. 82).',
    moral:'Er kennt die Regeln, die Bibel und die Tugenden, und benutzt sie für sich. Klaras Schwur versteht er nicht (S. 81).',
    schuld:'Er schiebt die Schuld weg, zuerst auf Anton (S. 82), dann auf die Umstände. Er sieht seine Verantwortung nicht.',
    enge:'Enge der Gesellschaft: Seine Heirat hängt an der Gunst des Bürgermeisters. Wer in der kleinen Stadt aufsteigen will, darf keine Familie mit schlechtem Ruf haben (S. 79).'
  },
  stellen: [
    {akt:'I', z:'Den kleinen Zwist führte ich selbst listig herbei, damit ich wegbleiben könnte, ohne dass es zu sehr auffiele.', s:'44', wer:'Leonhard zu Klara', t:'Er plant jeden Schritt, auch den Streit.'},
    {akt:'I', z:'Sei du ohne Falsch, wie die Taube, ich will klug, wie die Schlange sein', s:'45', wer:'Leonhard zu Klara', t:'Er macht aus dem Bibelspruch eine Rechtfertigung für List.'},
    {akt:'I', z:'Ich hätte es gern gesehen, wenn Seine Tochter mir ein paar hundert Taler zugebracht hätte', s:'51', wer:'Leonhard zu Anton', t:'Die Mitgift ist ihm wichtig, obwohl er von Liebe spricht.'},
    {akt:'II', z:'Das schrieb er dir denselben Tag, wo deine Mutter starb? Er bezeugt dir ja zugleich sein Beileid über ihren jähen Tod!', s:'75', wer:'Sekretär zu Klara', t:'Der Sekretär macht den Zeitpunkt der Absage zum Vorwurf.'},
    {akt:'III', z:'Ein Mensch, von dem du dies alles erwartest, überrascht dich doch nicht, wenn er Nein sagt?', s:'80', wer:'Leonhard zu Klara', t:'Er gibt Klara die Schuld an seinem Nein.'},
    {akt:'III', z:'Eben weil ich ein Mann von Wort bin, muss ich dir antworten, wie ich dir geantwortet habe.', s:'82', wer:'Leonhard zu Klara', t:'Er benutzt das Wort «Wort» gegen Klara, die ihr Wort an den Vater hält.'},
    {akt:'III', z:'Du kannst gottlob nicht Selbstmörderin werden, ohne zugleich Kindesmörderin zu werden!', s:'84', wer:'Leonhard zu Klara', t:'Er versteht ihre Absicht und hält sie nicht auf, sondern denkt an das Kind.'},
    {akt:'III', z:'Wenn’s des Mädchens wegen ist, ich kann sie ja heiraten!', s:'85', wer:'Leonhard zum Sekretär', t:'Erst unter der Pistole ist er zur Heirat bereit.'}
  ]
};
