/* Figuren-Porträt Wolfram. Zitate wörtlich aus dem Drama (Reclam UB 3173), Prüfung: node tools/figuren-pruefen.mjs wolfram
   Alles mit «Deutung» ist Interpretation, alles andere steht im Stück (Dialog oder Regieanweisung). */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.wolfram = {
  steckbrief: [
    {k:'Name', v:'Wolfram. Im Personenverzeichnis steht «Wolfram, ein Kaufmann». Einen Familiennamen nennt der Text nicht: im Text nicht angegeben.'},
    {k:'Alter', v:'Im Text nicht angegeben. Er hat Kinder, darunter eine «jüngste Tochter».'},
    {k:'Stand und Beruf', v:'Kaufmann. Er hat Dienstboten, einen Sekretär (Schreibmöbel) mit Juwelen darin. Er sagt, er reite hinaus. Er war beim Bürgermeister und kennt den Gerichtsdiener Adam. Nach Antons Worten ist er der Schwager des Bürgermeisters.'},
    {k:'Familie', v:'Seine Frau ist geisteskrank, ihren Namen nennt der Text nicht: im Text nicht angegeben. Er spricht von seinen «armen Kindern» und von seiner jüngsten Tochter, wie viele Kinder es sind, steht nicht im Text. Der Bürgermeister ist nach Anton sein Schwager.'},
    {k:'Ort im Stück', v:'Er tritt nur einmal auf: Akt II, Szene 3, bei Klara im Haus des Tischlers (S. 67 bis 70). In Akt I wird sein Name genannt (S. 56). In Akt III kommt er nicht mehr vor.'},
    {k:'Aussehen und Auftreten', v:'Das Aussehen ist im Text nicht angegeben. Die Zeichnung ist ein Vorschlag. Er tritt höflich ein («Guten Tag, Jungfer Klara»). Die Regieanweisungen nennen zwei Gesten: Er deutet auf die Stirn, und er bricht in den Ausruf aus.'},
    {k:'Sprache und Redeweise', v:'Er redet Klara in der Er/Sie-Form an («Sag’ Sie mir aufrichtig», «Höre Sie denn!»). Er erzählt geordnet und in langen Sätzen, in der Reihenfolge der Ereignisse. Er benutzt Ausrufe wie «Mein Gott! Mein Gott!» und Wörter wie «leider» und «gottlob».'},
    {k:'Eigenarten und Gewohnheiten', v:'Er verbirgt die Krankheit seiner Frau und kauft das Schweigen der Dienstboten mit doppeltem Lohn. Er beobachtet, bevor er handelt: Er schliesst die Augen, schleicht der Frau nach und durchsucht die Kiste mit einer Kerze. Er will keinen Streit («Man soll keinen reizen»).'}
  ],
  vorgeschichte: [
    {t:'Seine Frau war früher anders. Er beschreibt sie als die «edelste, mitleidigste Seele», die sich verändert hat. Wann das begann, steht nicht im Text.', q:{z:'die früher die edelste, mitleidigste Seele von der Welt war, boshaft und schadenfroh geworden ist', s:'68', wer:'Wolfram zu Klara, Akt II'}},
    {t:'Er verbarg die Krankheit seiner Frau seit längerer Zeit. Die Dienstboten bekamen doppelten Lohn und sahen über Nachlässigkeiten hinweg, damit sie schwiegen.', q:{z:'jedem habe ich doppelten Lohn gegeben und zu allen Nachlässigkeiten die Augen zugedrückt, um mir ihr Stillschweigen zu erkaufen', s:'67', wer:'Wolfram zu Klara, Akt II'}},
    {t:'Die Stadt wusste es trotzdem. Klara erzählt, dass Wolframs Frau bei einem Brand im Nachbarhaus gelacht und ins Feuer geblasen hat. Hunderte haben es gesehen.', q:{z:'seitdem hatte man nur die Wahl, ob man sie für einen Teufel, oder für eine Verrückte halten wollte', s:'68', wer:'Klara zu Wolfram, Akt II'}},
    {t:'Dass seine Frau auch Sachen versteckt, erfuhr Wolfram erst am Tag der Szene. Das Verschwinden der Juwelen konnte er sich vorher nicht erklären.', q:{z:'dass sie aber auch Sachen im Hause auf die Seite bringt, Geld versteckt, Papiere zerreißt, das habe ich leider zu spät erfahren, erst heute Mittag', s:'68', wer:'Wolfram zu Klara, Akt II'}},
    {t:'Er bemerkte das Verschwinden der Juwelen fast sofort, weil er Papiere aus dem Fach nehmen musste. Karl hatte kurz zuvor den Sekretär poliert. Daraus entstand sein Verdacht.', q:{z:'er hatte den Sekretär poliert, und mit ihm waren die Juwelen verschwunden', s:'69', wer:'Wolfram zu Klara, Akt II'}}
  ],
  akte: [
    {szenen:'Akt I: nicht auf der Bühne (genannt in Szene 6 und 7)', rolle:'Er ist nur ein Name, doch der Diebstahl bei ihm löst die Haussuchung im Haus Anton aus.', punkte:[
      'Leonhard liest im Wochenblatt von einem Juwelendiebstahl «beim Kaufmann Wolfram».',
      'Anton fällt sofort ein, dass sein Sohn Karl kürzlich einen Sekretär poliert hat. Die Mutter weist ihn zurecht: «Vergebe dir Gott dies Wort!»',
      'Adam kommt mit einem Papier und sagt, Karl habe Juwelen gestohlen. Er kündigt eine Haussuchung an.',
      'Die Mutter fällt um und stirbt. Von Wolfram selbst ist in dieser Szene nicht die Rede.'
    ], q:{z:'Da hat mein Karl vor ein paar Tagen einen Sekretär poliert!', s:'56', wer:'Anton zu Leonhard, Akt I'}},
    {szenen:'Akt II, Szene 3', rolle:'Er klärt den Diebstahl auf und entlastet Karl, aber erst nach dem Tod der Mutter.', punkte:[
      'Er sucht Anton und trifft nur Klara. Er meldet, die Juwelen hätten sich wiedergefunden.',
      'Er fragt Klara, ob sie das Gerücht über seine Frau kennt. Klara bestätigt es, Wolfram bricht in Klagen aus.',
      'Er berichtet, wie er die Frau beobachtete: Sie nahm den Schlüssel aus der Weste, holte eine Goldrolle und warf sie in eine Kiste auf dem Dachboden. Ganz unten lagen die Juwelen.',
      'Er rechtfertigt seinen Verdacht gegen Karl und erzählt, dass Adam gegen seinen Wunsch Anzeige erstattet hat.',
      'Er reitet hinaus, um Anton im Gebirge zu suchen. Beim Bürgermeister war er schon, der Sekretär hat einen Boten geschickt.'
    ], q:{z:'Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!', s:'68', wer:'Wolfram zu Klara, Akt II'}},
    {szenen:'Akt III: nicht auf der Bühne', rolle:'Er kommt nicht mehr vor, doch sein Fund hat Karl freigemacht.', punkte:[
      'Sein Name fällt in Akt III nicht. Ob er Anton im Gebirge fand, steht im Text nicht.',
      'Klara sagt zu Leonhard, ihr Bruder sei schon wieder freigesprochen. Wolfram wird dabei nicht genannt.',
      'Karl tritt auf und spricht von seinem «Turmloch». Er will als Matrose zur See. Wolfram nennt er nicht.',
      'Ob Wolfram vom Tod der Mutter oder Klaras Tod erfährt, steht im Text nicht.'
    ], q:{z:'nicht als Schwester eines unschuldig Verklagten, der schon wieder freigesprochen ist', s:'79', wer:'Klara zu Leonhard, Akt III'}}
  ],
  wandel: 'Wolfram verändert sich im Stück kaum, er hat nur einen Auftritt. Am Anfang der Szene verbirgt er noch, was los ist, und beschuldigt seine Dienstboten. Im Gespräch gibt er das Verbergen auf, weil die ganze Stadt Bescheid weiss. Dann erzählt er alles und schiebt die Tat dem «Wahnsinn» zu. Deutung: Mehr Entwicklung gibt der Text nicht her. Wolfram bringt die Wende der Handlung, aber er selbst wird dadurch nicht verändert.',
  schicksal: 'Sein Ende ist im Text nicht angegeben. Die letzte Spur ist sein Ritt ins Gebirge zu Anton (S. 70). Ob er ihn trifft, sagt das Stück nicht.',
  beziehungen: [
    {mit:'klara', art:'Besucher und Gegenüber', t:'Klara ist die einzige Figur, mit der Wolfram spricht. Er vertraut ihr den Zustand seiner Frau an. Klara tröstet ihn nicht, sie verteidigt aber seine Dienstboten und erzählt ihm vom Streit zwischen Anton und Adam.', q:{z:'Meine Frau – Sag’ Sie mir aufrichtig, Jungfer, hat Sie nicht auch schon etwas Wunderliches über meine Frau gehört?', s:'67', wer:'Wolfram zu Klara, Akt II'}},
    {mit:'anton', art:'keine direkte Begegnung', t:'Wolfram sucht Anton auf, verpasst ihn aber. Er spricht von «Achtung vor Ihrem Vater». Anton sagt in Akt II, der Kaufmann sei der Schwager des Bürgermeisters.', q:{z:'dass der Kaufmann, der die Juwelen vermisst, sein Schwager ist', s:'66', wer:'Anton über den Bürgermeister, Akt II'}},
    {mit:'mutter', art:'keine direkte Begegnung', t:'Die Mutter stirbt in Akt I, bevor Wolfram auftritt. Sie stirbt, als Adam wegen des Diebstahls ins Haus kommt. Klara erwähnt vor Wolfram den «jähen Tod» der Mutter, er geht darauf nicht ein.', q:{z:'Das hat meine Mutter mit einem jähen Tode bezahlen müssen!', s:'70', wer:'Klara zu Wolfram, Akt II'}},
    {mit:'karl', art:'Verdächtiger, keine direkte Begegnung', t:'Wolfram verdächtigt Karl, weil dieser den Sekretär poliert hatte, und sagt, das sei «natürlich» gewesen. Dass Karl unschuldig im Gefängnis sitzt, klärt er selbst auf. Karl nennt Wolfram nie.', q:{z:'er hatte den Sekretär poliert, und mit ihm waren die Juwelen verschwunden', s:'69', wer:'Wolfram über Karl, Akt II'}},
    {mit:'leonhard', art:'keine direkte Begegnung', t:'Leonhard liest den Diebstahl im Wochenblatt vor und nennt Wolfram nur dabei. Sonst reden sie nie voneinander. Beide haben nach dem Text mit dem Bürgermeister zu tun: Leonhard als Kassierer, Wolfram als dessen Schwager.', q:{z:'Man sieht daraus, dass trotz der schlechten Zeiten noch immer Leute unter uns leben, die Juwelen besitzen.', s:'56', wer:'Leonhard, Akt I'}},
    {mit:'sekretaer', art:'keine direkte Begegnung', t:'Wolfram erwähnt den Sekretär nur einmal: Er habe einen Boten abgeschickt, damit Karl zurückkommt. Im Personenverzeichnis gibt es nur einen Sekretär. Er tritt in Szene 5 auf und bringt Klara «eine fröhliche Botschaft». Deutung: Es ist wohl derselbe Sekretär.', q:{z:'der Sekretär hat sogleich einen Boten abgefertigt, Sie wird ihn noch vor Abend sehen', s:'70', wer:'Wolfram zu Klara, Akt II'}},
    {mit:'adam', art:'Anzeiger gegen Wolframs Willen (nur in Wolframs Bericht)', t:'Wolfram teilt Adam den Verlust mit und bittet um stille Nachforschungen. Adam besteht darauf, den Fall sofort anzuzeigen, und rennt davon. Auf der Bühne begegnen sich die beiden nicht.', q:{z:'ich teilte die Sache nur vorläufig dem Gerichtsdiener Adam mit und ersuchte ihn, ganz in der Stille Nachforschungen anzustellen', s:'69', wer:'Wolfram zu Klara, Akt II'}}
  ],
  sichtDerAnderen: [
    {von:'klara', t:'Klara sieht in ihm einen Mann, der zu schnell seine Dienstboten verdächtigt. Sie nimmt die Dienstboten in Schutz und lenkt den Blick auf die Frau.', q:{z:'Schelt’ Er Seine Leute nicht! Die sind gewiss unschuldig!', s:'68', wer:'Klara zu Wolfram, Akt II'}},
    {von:'anton', t:'Anton sieht in ihm den Mann, dessen Schaden zu einer übereilten Verhaftung führt, weil er mit dem Bürgermeister verwandt ist. Als er vom Diebstahl hört, denkt er zuerst an Karl.', q:{z:'dass der Kaufmann, der die Juwelen vermisst, sein Schwager ist', s:'66', wer:'Anton, Akt II'}},
    {von:'leonhard', t:'Für Leonhard ist Wolfram einer der Leute, die Juwelen besitzen. Mehr sagt er über ihn nicht.', q:{z:'Man sieht daraus, dass trotz der schlechten Zeiten noch immer Leute unter uns leben, die Juwelen besitzen.', s:'56', wer:'Leonhard, Akt I'}}
  ],
  innenleben: {
    selbstbild:'Er hält sich für einen Mann, der alles richtig gemacht hat: Er behandelte die Dienstboten gut, verbarg die Krankheit nur der Kinder wegen und wollte nur «vorläufig» und «in der Stille» nachforschen. Er sagt ausdrücklich, dass nicht er schuld sei. Deutung: Er sieht sich mehr als Opfer des Unglücks denn als Teil davon.',
    motive:[
      'Er will seine Kinder schützen und die Krankheit der Mutter verbergen.',
      'Er will seinen Besitz zurück und den Diebstahl klären.',
      'Er will den Fall leise behandeln und die Leute nicht reizen.',
      'Er will sich nicht schuldig fühlen: «Aber nicht ich bin schuld!»'
    ],
    werte:'Er achtet Anstand und Mass: Er spricht von «Achtung vor Ihrem Vater» und wollte keine strengen Massregeln. Er hält es für richtig, Untergebene gut zu bezahlen. Deutung: Seine Ehre ist der gute Ruf des Hauses, und deshalb verbirgt er, was dem Ruf schaden könnte, wie Anton es mit der Schande tut.',
    wuensche:[
      'Dass das Geschehene ungeschehen wäre: «Gott weiß, ich würde den Schmuck darum geben».',
      'Dass seine Frau wieder gesund und ruhig wäre, wie sie früher war.',
      'Dass die Dienstboten und die Stadt Frieden halten.'
    ],
    aengste:[
      'Dass der Zustand seiner Frau bekannt wird und den Kindern schadet.',
      'Dass er schlechte Menschen reizt: «Man soll keinen reizen und die Schlimmen am wenigsten!»',
      'Dass er für das Unglück verantwortlich gemacht wird.'
    ]
  },
  schuld: {
    frage:'Wolfram verdächtigt Karl, und die Verhaftung des Sohnes treibt die Mutter in den Tod. Wie viel davon geht auf ihn?',
    fuer:[
      'Sein Verdacht beruht nur darauf, dass Karl den Sekretär poliert hatte.',
      'Er wendet sich an Adam, der mit Anton verfeindet ist. Warum Adam aufgebracht ist, weiss er nach eigener Aussage nicht.',
      'Er klärt den Fall erst auf, als die Mutter schon tot ist und Karl im Gefängnis sitzt.'
    ],
    gegen:[
      'Er wollte nur «vorläufig» und «ganz in der Stille» Nachforschungen und keine strengen Massregeln.',
      'Adam hat gegen seinen Wunsch den Fall sofort angezeigt und ist nicht zu beschwichtigen.',
      'Die Juwelen nahm seine kranke Frau. Wolfram erfuhr erst am gleichen Tag davon.',
      'Er klärt den Irrtum selbst auf und reitet sofort zu Anton.'
    ],
    urteil:'Deutung: Wolfram trägt eine kleine, aber echte Schuld: Er verdächtigt zuerst den Handwerkersohn und gibt die Sache aus der Hand. Die grössere Schuld liegt bei Adam, der die Stille verweigert und Anton treffen will. Ein Urteil über den Tod der Mutter lässt der Text nicht zu, denn niemand sagt, dass Wolfram ihn gewollt oder vorhergesehen hat.'
  },
  deutung: 'Deutung: Wolfram steht für das wohlhabende Bürgertum, das einen Verdacht gegen den Schwächeren «natürlich» findet und dessen Folgen nicht trägt. Er steht ausserdem für das Verbergen: Wie Anton und Klara versteckt er etwas, um den Ruf zu schützen, und dieses Verbergen hat bei ihm das Gerücht nicht verhindert. Seine Aufklärung kommt zu spät und rettet niemanden mehr. Damit zeigt er, dass im Stück nicht der Irrtum selbst tödlich ist, sondern die Eile, mit der die Gesellschaft über Menschen urteilt.',
  themen: {
    ehre:'Wolfram verbirgt die Krankheit seiner Frau, weil er die Kinder schützen will («Bloß euretwegen suchte ich’s zu verbergen!»). Deutung: Auch hier geht es um den Ruf der Familie.',
    moral:'Er behandelt Dienstboten grosszügig und ist gegen Karl zunächst zurückhaltend. Deutung: Seine Moral ist die eines Mannes, der sich anständig fühlt und dem es nichts kostet.',
    schuld:'Sein Verdacht trifft Karl, die Anzeige kommt von Adam, die Tat kommt von der kranken Frau. Wolfram sagt: «nicht ich bin schuld». Deutung: Niemand ist ganz schuld, und trotzdem stirbt die Mutter.',
    enge:'Enge der Gesellschaft: Die ganze Stadt kennt sein Unglück, und die Dienstboten müssen mit Geld zum Schweigen gebracht werden. Ein Gerücht und ein Name im Wochenblatt genügen, um ein Haus zu treffen.'
  },
  stellen: [
    {akt:'I', z:'Die Polizei macht einen Juwelendiebstahl bekannt. Wunderbar genug.', s:'56', wer:'Leonhard, Akt I', t:'Zum ersten Mal wird der Diebstahl genannt, kurz danach der Name Wolfram.'},
    {akt:'I', z:'Da hat mein Karl vor ein paar Tagen einen Sekretär poliert!', s:'56', wer:'Anton zu Leonhard, Akt I', t:'Anton stellt sofort die Verbindung zu seinem Sohn her, noch bevor jemand Karl beschuldigt.'},
    {akt:'I', z:'Sein Sohn hat Juwelen gestohlen. Den Dieb haben wir schon. Nun wollen wir Haussuchung halten!', s:'58', wer:'Adam zu Anton, Akt I', t:'Die Folge des Diebstahls trifft das Haus Anton, die Mutter stirbt.'},
    {akt:'II', z:'Ich komme – – meine Juwelen haben sich wieder gefunden.', s:'67', wer:'Wolfram zu Klara, Akt II', t:'Wolframs erster Satz bringt die Wende, aber er stockt und kommt nicht gleich zur Sache.'},
    {akt:'II', z:'Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!', s:'68', wer:'Wolfram zu Klara, Akt II', t:'Die Aufklärung: Karl ist unschuldig, die Täterin ist Wolframs kranke Frau.'},
    {akt:'II', z:'Aber nicht ich bin schuld! Dass mein Verdacht, bei aller Achtung vor Ihrem Vater, auf Ihren Bruder fiel, war natürlich', s:'69', wer:'Wolfram zu Klara, Akt II', t:'Er weist die Schuld von sich und nennt den Verdacht «natürlich».'},
    {akt:'II', z:'Man soll keinen reizen und die Schlimmen am wenigsten!', s:'70', wer:'Wolfram zu Klara, Akt II', t:'Seine Antwort auf Klaras Bericht über den Streit zwischen Anton und Adam. Deutung: Von der toten Mutter sagt er nichts.'},
    {akt:'III', z:'nicht als Schwester eines unschuldig Verklagten, der schon wieder freigesprochen ist', s:'79', wer:'Klara zu Leonhard, Akt III', t:'Der Freispruch ist da, aber er ändert nichts mehr an Klaras Lage.'}
  ]
};
