/* Figuren-Porträt Klara. Zitate wörtlich aus Hebbel, Maria Magdalena (Reclam UB 3173). Prüfung: node tools/figuren-pruefen.mjs klara */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.klara = {
  steckbrief: [
    {k:'Name', v:'Klara, im Personenverzeichnis «seine Tochter», also die Tochter von Meister Anton. Ein Nachname ist im Text nicht angegeben.'},
    {k:'Alter', v:'Im Text nicht angegeben. Sie gilt als unverheiratetes «Mädchen» (S. 71) und wird «Jungfer» genannt (S. 67).'},
    {k:'Stand und Beruf', v:'Tochter eines Tischlermeisters in «einer mittleren Stadt». Ein Beruf ist im Text nicht angegeben. Sie arbeitet im Haushalt: Sie geht in die Küche (S. 46), kommt mit Tischzeug (S. 58) und stickt für den Vater ein Tuch (S. 40).'},
    {k:'Familie', v:'Vater Anton, Mutter Therese (S. 58) und Bruder Karl. Von Leonhard erwartet sie ein Kind, das der Text nur indirekt nennt (S. 80 f.).'},
    {k:'Ort im Stück', v:'Sie kommt in allen drei Akten vor: im Haus des Tischlers (Akt I und II), bei Leonhard (Akt III, Szene 2 bis 4) und wieder im Elternhaus. Ihr Tod geschieht ausserhalb der Bühne und wird in Akt III, Szene 11 berichtet.'},
    {k:'Aussehen und Auftreten', v:'Der Text nennt ein Wärzchen auf der linken Backe (S. 42), Locken (Regieanweisung, S. 82) und eine «blasse Leidensmiene» (Anton, S. 61). Anton sagt, sie habe «ein hübsches Gesicht» (S. 60). Grösse, Haar- und Augenfarbe sind im Text nicht angegeben. Die Zeichnung ist ein Vorschlag.'},
    {k:'Sprache und Redeweise', v:'Klara duzt Mutter, Bruder, Leonhard und Friedrich. Den Vater und Wolfram redet sie mit «Er» an (S. 63, S. 68). Unter Druck bricht sie Sätze ab, etwa «Ich – schwöre – dir» (S. 60). In Monologen spricht sie in langen Bildern.'},
    {k:'Eigenarten und Gewohnheiten', v:'Sie träumt dreimal, die Mutter liege im Sarg (S. 39). Sie errötet leicht (S. 42), isst bei Tisch nicht (S. 61) und betet das Vaterunser (S. 91). Sie hat eine Sparbüchse (S. 40).'}
  ],
  vorgeschichte: [
    {t:'Klara und Friedrich, der spätere Sekretär, spielen als Kinder zusammen. Was danach zwischen ihnen war, sagt der Text nicht genau. Leonhard nennt es «die alte Jugendliebe» (S. 43).', q:{z:'Wir haben als Kinder zusammen gespielt, und nachher – du weißt recht gut!', s:'42', wer:'Klara zu Leonhard, Akt I'}},
    {t:'Friedrich geht auf die Akademie und meldet sich nicht mehr. Im Ort wird Klara dafür verspottet.', q:{z:'Spott und Hohn von allen Seiten, als du auf die Akademie gezogen warst und nichts mehr von dir hören ließest.', s:'75', wer:'Klara zum Sekretär, Akt II'}},
    {t:'Leonhard kommt mit Erlaubnis der Mutter ins Haus. Klara hört von der Mutter und von anderen, er sei «brav», und viele wundern sich, dass sie ihn kühl behandelt.', q:{z:'Der Leonhard ist doch recht brav, alle wundern sich, dass du ihn über die Achsel ansiehst.', s:'75', wer:'Klara zum Sekretär, Akt II'}},
    {t:'Eines Abends in der Laube stösst Klara Leonhard zurück, doch er setzt sie unter Druck. Leonhard spricht von einem «letzten Band», das er knüpfen wollte (S. 41). Was genau geschah, sagt der Text nicht. Aus späteren Stellen über «mein Kind» (S. 80) folgt, dass sie ein Kind erwartet.', q:{z:'du lästertest mein Herz, und ich traute ihm selbst nicht mehr, du standst vor mir, wie einer, der eine Schuld einfordert', s:'43', wer:'Klara zu Leonhard, Akt I'}},
    {t:'Danach findet Klara die Mutter «todkrank» vor und gibt sich selbst die Schuld. Sie bringt kein Geständnis heraus.', q:{z:'ich hätte ihr zuschreien mögen, was ich dachte und fühlte: meinetwegen liegst du so da!', s:'43', wer:'Klara zu Leonhard, Akt I'}},
    {t:'Der Vater verlangt von einem Bewerber festen Besitz. Klara weiss, dass Leonhard ohne Stelle nicht erhört wird.', q:{z:'er hat hundertmal erklärt, dass er seine Tochter nur dem gibt', s:'44', wer:'Klara über Anton, Akt I'}}
  ],
  akte: [
    {szenen:'Akt I, Szene 1 bis 5 und 7', rolle:'Klara trägt ein Geheimnis, verliert die Mutter und wird vom Vater zum Schwur gedrängt.',
      punkte:[
        'Sie spricht mit der kranken, gerade genesenen Mutter und bittet sie, nicht vom Tod zu reden (Szene 1).',
        'Allein am Fenster sieht sie der Mutter nach und fürchtet sich vor ihren Träumen (Szene 3).',
        'Leonhard wirft ihr die Blicke zum Sekretär vor und erzählt seine Intrige um die Stelle als Kassierer. Klara sagt, sie sei an ihn «gekettet» (Szene 4).',
        'Die Gerichtsdiener erscheinen, die Mutter stirbt, und Klara erhält Leonhards Absagebrief (Szene 7).',
        'Der Vater zwingt sie an der Leiche zum Schwur, ihm nie Schande zu machen (Szene 7).'],
      q:{z:'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s:'60', wer:'Klara am Sarg der Mutter, Akt I'}},
    {szenen:'Akt II, Szene 1 bis 6', rolle:'Klara hört die Drohung des Vaters, hofft kurz auf Rettung und entscheidet sich, zu Leonhard zu gehen.',
      punkte:[
        'Der Vater beschimpft sie und droht, sich bei Schande das Leben zu nehmen (Szene 1).',
        'Allein bittet sie den Tod, sie statt des Vaters zu nehmen (Szene 2).',
        'Wolfram bringt die Nachricht, dass die Juwelen gefunden sind. Klara denkt nur: «nun bist du’s allein» (Szene 3 und 4).',
        'Friedrich bietet ihr die Ehe an. Sie gesteht ihm ihre Liebe, wirft ihm aber Leonhards Brief hin und schickt ihn weg (Szene 5).',
        'Allein entscheidet sie, zu Leonhard zu gehen, und denkt an die drei Brunnen auf dem Weg (Szene 6).'],
      q:{z:'Lieben? Er oder der Tod! Wundert’s wen, dass ich ihn wähle? Ich tät’s nicht, dächt ich an mich allein!', s:'74', wer:'Klara zum Sekretär, Akt II'}},
    {szenen:'Akt III, Szene 2 bis 4 und 8; Tod berichtet in Szene 11', rolle:'Klara bittet Leonhard um die Heirat, wird abgewiesen und geht in den Tod.',
      punkte:[
        'Bei Leonhard bittet sie um die Ehe, damit der Vater nicht zum Selbstmörder wird. Sie kann ihm nicht schwören, dass sie ihn liebt (Szene 2).',
        'Ein Knabe bringt Blumen. Klara bestätigt mit einem Nicken, dass diese Blumen Reue und Scham bedeuten (Szene 3).',
        'Leonhard lehnt ab, weil er sich an eine andere gebunden hat. Klara dankt ihm bitter und sagt, sie gehe noch heute aus der Welt (Szene 4).',
        'Zu Hause verbirgt sie Karl den Brief. Sie sagt dem Vater nichts, betet das Vaterunser und geht zum Brunnen, angeblich um Wasser zu holen (Szene 8).',
        'Karl und der Sekretär melden ihren Tod. Eine Magd hat gesehen, dass sie hineinsprang (Szene 11).'],
      q:{z:'Das Letzte ist getan, des Vaters Abendtrank steht am Feuer.', s:'90', wer:'Klara zu Karl, Akt III'}}
  ],
  wandel: 'Zu Beginn trägt Klara ein Geheimnis und hofft auf eine rasche Heirat. Nach dem Tod der Mutter und Leonhards Brief hängt alles an ihrem Schwur. In Akt III verliert sie jede Hoffnung auf Leonhard: Sie sagt, sie habe nun «einen ruhigen Tod» (S. 83). Deutung: Aus der gehorsamen, ängstlichen Tochter wird eine Frau, die ihr Ende selbst bestimmt.',
  schicksal: 'Klara geht zum Brunnen und springt hinein. Karl berichtet, ihr Kopf sei am Brunnenrand zerschmettert, und eine Magd habe den Sprung gesehen (S. 94). Der Vater sagt am Schluss nur: «Ich verstehe die Welt nicht mehr!»',
  beziehungen: [
    {mit:'anton', art:'Vater', t:'Anton verlangt von ihr den Schwur und droht, sich bei Schande das Leben zu nehmen (S. 64). Klara schweigt, um ihn zu schonen. Erst nach ihrem Tod fragt er sich, ob er ihr Unrecht getan hat (S. 94).', q:{z:'Fass die Hand der Toten und schwöre mir, dass du bist, was du sein sollst!', s:'60', wer:'Anton zu Klara, Akt I'}},
    {mit:'mutter', art:'Mutter', t:'In Szene 1 bewundert Klara das Hochzeitskleid der Mutter und will von ihrem Tod nichts hören. Sie verschweigt ihr, was in der Laube geschah. Die Mutter stirbt vor Schreck in Akt I, Szene 7.', q:{z:'Hör davon auf, liebe Mutter, dich greift’s an!', s:'36', wer:'Klara zur Mutter, Akt I'}},
    {mit:'karl', art:'Bruder', t:'Klara verteidigt Karl, als er verhaftet wird. Im Akt III nennt Karl sie das «Schoßkind» des Vaters. Klara bittet ihn zwar um Hilfe, sagt ihm aber nicht, was sie vorhat.', q:{z:'Du! Sein Schoßkind! Was wächst dir für Unkraut im Kopf, dass du fragst!', s:'90', wer:'Karl zu Klara, Akt III'}},
    {mit:'leonhard', art:'Verlobter, Vater ihres Kindes', t:'Leonhard hat sie bedrängt, löst sich dann per Brief von ihr und weist sie in Akt III erneut ab. Klara bittet ihn trotzdem um die Heirat, um den Vater zu retten. Beim Abschied sagt sie ihm, mit ihm habe sie nichts mehr zu schaffen, und das sei ein Trost (S. 83).', q:{z:'Ich danke dir, wie ich einer Schlange danken würde, die mich umknotet hätte und mich von selbst wieder ließe', s:'83', wer:'Klara zu Leonhard, Akt III'}},
    {mit:'sekretaer', art:'Jugendfreund, Friedrich', t:'Friedrich liebt sie und bietet ihr die Ehe an. Klara gesteht ihm ihre Liebe, schickt ihn aber weg, weil sie Leonhard heiraten muss. Er ahnt ihre Lage, zwingt Leonhard zum Pistolenkampf und kommt schwer verletzt zurück: «Sie ist gerächt» (S. 93).', q:{z:'Mädchen, du liebst ihn nicht, du hast dein Wort zurück', s:'76', wer:'der Sekretär zu Klara, Akt II'}},
    {mit:'wolfram', art:'kurze Begegnung', t:'Wolfram kommt in Akt II, Szene 3 ins Haus und sucht den Vater. Klara erfährt von ihm, dass seine Frau die Juwelen versteckt hat und Karl unschuldig ist. Sie schildert ihm den Streit zwischen dem Vater und Adam.', q:{z:'Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!', s:'68', wer:'Wolfram zu Klara, Akt II'}},
    {mit:'adam', art:'Amtsperson im Haus, Feind der Familie', t:'Adam durchsucht das Haus und fragt Klara nach der Kammer des Bruders (S. 59). Klara gibt ihm später die Mitschuld am Tod der Mutter (S. 70). Mehr direkte Begegnung gibt es nicht.', q:{z:'Wie in einer Diebsherberge. Die Mutter fiel um und war tot, sobald er nur den Mund aufgetan hatte!', s:'89', wer:'Klara zu Karl über Adam, Akt III'}}
  ],
  sichtDerAnderen: [
    {von:'anton', t:'Für Anton ist sie das Kind, das nach Karls Schande die Ehre der Familie retten soll.', q:{z:'Dein Bruder ist der schlechteste Sohn, werde du die beste Tochter!', s:'63', wer:'Anton zu Klara, Akt II'}},
    {von:'leonhard', t:'Für Leonhard ist sie ein Fall wie viele andere, nicht eine Einzelne, die Rücksicht verdient.', q:{z:'Du sprichst, als ob du die Erste und Letzte wärst!', s:'81', wer:'Leonhard zu Klara, Akt III'}},
    {von:'sekretaer', t:'Der Sekretär sagt dem Vater nach ihrem Tod, sie habe getan, was sie konnte. Deutung: Mit «Er» meint er wohl den Vater, den er mit «Er» anredet.', q:{z:'Sie hat getan was sie konnte – Er war’s nicht wert, dass ihre Tat gelang!', s:'95', wer:'der Sekretär zu Anton, Akt III'}},
    {von:'karl', t:'Karl hält Klara für das Lieblingskind des Vaters.', q:{z:'Du! Sein Schoßkind! Was wächst dir für Unkraut im Kopf, dass du fragst!', s:'90', wer:'Karl zu Klara, Akt III'}}
  ],
  innenleben: {
    selbstbild: 'Klara versteht sich als Tochter ihres Vaters. Sie sagt Leonhard: «ich bin die Tochter meines Vaters» (S. 79). Sie gibt sich die Schuld am Zustand der Mutter (S. 43) und an dem, was dem Vater droht (S. 81).',
    motive: ['Sie will den Schwur halten, den sie am Sarg der Mutter gegeben hat.', 'Sie will den Vater schützen, der mit Selbstmord droht.', 'Sie will die Schande vermeiden, damit der Vater nicht auf der Strasse verspottet wird.', 'Sie will für ihr Kind einen Vater, der ihm den Namen gibt.'],
    werte: 'Für Klara zählen der Schwur, die Treue zum Vater und der gute Ruf der Familie. Sie glaubt an Gott, betet und spricht von Sünde und Gnade. Sie sagt zu Leonhard, er begreife nicht, wie jemand seinen Schwur halten könne (S. 81).',
    wuensche: ['Sie wünscht, dass der Vater nichts erfährt (S. 83).', 'Sie wünscht, dass man nach ihrem Tod nur sagt, sie habe ein Unglück gehabt (S. 88).', 'Sie wünscht, dass ihr Kind sie nicht verachtet (S. 80 f.).'],
    aengste: ['Sie fürchtet, dass der Vater sich tötet, wenn er von ihrer Schande erfährt.', 'Sie fürchtet Leonhard, vor dem sie noch mehr zittert als vor der Schande (S. 79).', 'Sie fürchtet Gottes Urteil, wenn sie sich das Leben nimmt (S. 80).']
  },
  schuld: {
    frage:'Hat Klara sich schuldig gemacht, oder wird sie schuldig gesprochen?',
    fuer:['Sie hat dem Vater den Zustand verschwiegen und ihm nichts anvertraut.', 'Sie nimmt sich das Leben, obwohl sie selbst sagt, dass man Sünde mit Sünde nicht büsst (S. 84).', 'Sie tötet mit sich auch das ungeborene Kind, worauf Leonhard sie hinweist (S. 84).'],
    gegen:['Leonhard hat sie in der Laube unter Druck gesetzt (S. 42 f.).', 'Der Vater zwingt ihr den Schwur an der Leiche der Mutter ab (S. 60).', 'Der Vater droht, sich bei Schande das Leben zu nehmen (S. 64).', 'Leonhard weist sie ab und verweigert Hilfe (S. 82).'],
    urteil:'Deutung: Klara opfert sich und ihr Kind, damit der Vater seine Ehre behält. Die Tat folgt aus dem Schwur, den ihr der Vater aufgezwungen hat. Die Hauptschuld liegt nach dieser Deutung bei den Männern, die sie unter Druck setzen: Leonhard, der sie abweist, und Anton, der ihr den Schwur abnimmt.'
  },
  deutung: 'Deutung: Klara steht für die Frau im Bürgertum des 19. Jahrhunderts, deren Wert an Ruf und Gehorsam hängt. Sie hat im Stück keine eigene Entscheidung, die nicht von Vater oder Verlobtem bestimmt wird. Ihr Selbstmord ist der einzige Entschluss, der ganz ihr gehört, und er macht den Vater zum Schuldigen. Das Stück zeigt damit, dass die strenge Ehre Anton nicht schützt, sondern seine Tochter zerstört.',
  themen: {
    ehre:'Klaras Ehre ist die des Vaters. Seit dem Schwur wacht sie darüber, dass er «nie Schande» erleidet. Deutung: Die Ehre der Familie gilt mehr als ihr Leben.',
    moral:'Klara hält sich an die Gebote: Sie betet, hält den Schwur und verschweigt die Sünde. Leonhard dagegen handelt nach Vorteil, und der Vater nach dem Ruf.',
    schuld:'Klara sucht die Schuld zuerst bei sich (S. 43). Leonhard schiebt sie dem Vater zu: Dieser sei «allein schuld» (S. 82). Wer wie viel trägt, bleibt im Stück offen.',
    enge:'Enge der Gesellschaft: In der Kleinstadt, in der sich alles herumspricht, ist ein uneheliches Kind das Ende der Familienehre. Die Eltern und der Ort bestimmen Klaras Weg, sie selbst hat keine Wahl.'
  },
  stellen: [
    {akt:'I', z:'O mein Gott, an diesen Menschen bin ich gekettet!', s:'45', wer:'Klara über Leonhard', t:'Klara erkennt, dass Leonhard sie in der Hand hat, und kann ihm doch nicht entkommen.'},
    {akt:'I', z:'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s:'60', wer:'Klara zu Anton', t:'Der Schwur an der Leiche der Mutter bindet sie bis in den Tod.'},
    {akt:'II', z:'Verschone den, dessen Seele sich am tiefsten vor dir wegkrümmt, lass ihm so lange Frist, bis die schöne Welt wieder grau und öde wird, nimm mich für ihn!', s:'67', wer:'Klara an den Tod', t:'Klara bietet ihr Leben für das des Vaters an.'},
    {akt:'II', z:'Lieben? Er oder der Tod! Wundert’s wen, dass ich ihn wähle? Ich tät’s nicht, dächt ich an mich allein!', s:'74', wer:'Klara zum Sekretär', t:'Sie zeigt, dass sie Leonhard nur aus Not wählt.'},
    {akt:'III', z:'Heirate mich – ich lebe nicht lange.', s:'80', wer:'Klara zu Leonhard', t:'Sie bietet Leonhard alles an, nur damit er sie heiratet.'},
    {akt:'III', z:'Beides lieber, als Vatermörderin! O ich weiß, dass man Sünde mit Sünde nicht büßt!', s:'84', wer:'Klara zu Leonhard', t:'Sie entscheidet sich für den Tod, um den Vater nicht zum Selbstmörder zu machen.'},
    {akt:'III', z:'Nun werden sie doch sagen: sie hat ein Unglück gehabt! Sie ist hineingestürzt!', s:'91', wer:'Klara vor dem Gang zum Brunnen', t:'Klara will, dass ihr Tod wie ein Unfall aussieht.'},
    {akt:'III', z:'sie ist nicht hineingestürzt, sie ist hineingesprungen, eine Magd hat’s gesehen!', s:'94', wer:'Karl über Klaras Tod', t:'Karl berichtet, dass die Tat kein Unfall war.'}
  ]
};
