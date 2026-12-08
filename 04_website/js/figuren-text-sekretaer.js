/* Figuren-Porträt: Der Sekretär (Friedrich). Zitate wörtlich aus dem Drama, Seiten nach Reclam UB 3173.
   Prüfung: node tools/figuren-pruefen.mjs sekretaer */
window.FIGUREN_TEXT = window.FIGUREN_TEXT || {};
window.FIGUREN_TEXT.sekretaer = {
  steckbrief: [
    {k:'Name', v:'Im Personenverzeichnis steht nur «Ein Sekretär». Klara nennt ihn Friedrich: «Nimm’s nicht übel, Friedrich!» (S. 74). Einen Familiennamen nennt der Text nicht: im Text nicht angegeben.'},
    {k:'Alter', v:'Im Text nicht angegeben. Leonhard nennt ihn einen Schulkameraden (S. 85), und Klara hat als Kind mit ihm gespielt. Deutung: Er ist also etwa so alt wie die beiden, ein junger Mann.'},
    {k:'Stand und Beruf', v:'Er ist Sekretär und hat an der Akademie Recht studiert: Er spricht von «Justinian und Gajus» und vom «Corpus juris» und sagt über die Studenten, die sich durcharbeiten: «Zu diesen gehöre ich.» (S. 71 f.). Wo genau er arbeitet, ist im Text nicht angegeben. Wolfram sagt nur, der Sekretär habe einen Boten abgefertigt (S. 70).'},
    {k:'Familie', v:'Im Text nicht angegeben. Eltern, Geschwister oder eigene Familie kommen nicht vor.'},
    {k:'Ort im Stück', v:'In Akt I tritt er nicht auf. In Akt II kommt er in Szene 5 ins Haus des Tischlers zu Klara. In Akt III zwingt er Leonhard in dessen Zimmer (Szene 6) und kommt verwundet ins Haus des Tischlers zurück (Szene 11).'},
    {k:'Aussehen und Auftreten', v:'Er trägt einen Schnurrbart, den er sich «auf der Akademie hat wachsen lassen» (S. 42), und ist gross geworden: Klara beginnt «wie groß und –» und bricht ab. Leonhards Spott über sein «kleines, lächerlich-rundes Gesicht» zeigt nur Leonhards Eifersucht. Alles andere im Text nicht angegeben. Die Zeichnung ist ein Vorschlag. Am Ende kommt er «bleich und wankend» herein, ein Tuch gegen die Brust gedrückt.'},
    {k:'Sprache und Redeweise', v:'Er redet viel und bildhaft, mit Witz und Vergleichen aus Natur und Studium (Eulen, Maulwurf, Fibel und Bibel). Klara und Leonhard duzt er, auch wenn Leonhard ihn siezt. Er bemerkt selbst: «Was man alles schwätzt, wenn man etwas auf dem Herzen hat». In Akt III spricht er knapp und befehlend.'},
    {k:'Eigenarten und Gewohnheiten', v:'Er begrüsst beim Eintreten einen Schrank wie einen alten Bekannten und erinnert sich an Kinderspiele mit Klara. Er spricht oft «für sich», wenn er etwas nicht sagen kann. Gewohnheiten im Alltag sind im Text nicht angegeben.'}
  ],
  vorgeschichte: [
    {t:'Friedrich und Klara spielen als Kinder miteinander. Er erinnert sich an den Schrank, auf dem der Zucker stand, und an ihr Mass im Türrahmen mit elf Jahren. Klara bestätigt gegenüber Leonhard, die beiden hätten zusammen gespielt und danach noch mehr gehabt.', q:{z:'Wir haben als Kinder zusammen gespielt, und nachher – du weißt recht gut!', s:'42', wer:'Klara zu Leonhard, Akt I'}},
    {t:'Er geht auf die Akademie und meldet sich nicht mehr. Klara muss Spott und Hohn hören, man hält ihre Zuneigung für Kinderei.', q:{z:'Spott und Hohn von allen Seiten, als du auf die Akademie gezogen warst und nichts mehr von dir hören ließest.', s:'75', wer:'Klara zum Sekretär, Akt II'}},
    {t:'Er räumt selbst ein, dass er sie jahrelang aus dem Blick verlor, obwohl sie ihm viel bedeutete.', q:{z:'dennoch war sie jahrelang für mich wie nicht mehr in der Welt.', s:'73', wer:'der Sekretär, Akt II'}},
    {t:'Er schliesst sein Studium ab und kommt zurück. Klara sieht ihn «seit so langer Zeit zum ersten Mal wieder» (S. 42). Leonhard bemerkt die Blicke zwischen beiden und stellt Klara noch am selben Abend auf die Probe. Aus Leonhards Sicht beginnt damit der Weg, der zu Klaras Schwangerschaft führt. Friedrich weiss davon nichts.', q:{z:'Meinst du, ich sah die stillen Blicke nicht, die du mit dem Sekretär wechseltest?', s:'41', wer:'Leonhard zu Klara, Akt I'}},
    {t:'Klara liebt ihn weiterhin. Das sagt sie ihm erst in Akt II. Dass er schon vorher kommen wollte, es aber wegen der Krankheit und des Todes der Mutter nicht tat, sagt er selbst.', q:{z:'Längst wäre ich hier gewesen, doch deine Mutter war krank, dann starb sie.', s:'74', wer:'der Sekretär zu Klara, Akt II'}}
  ],
  akte: [
    {szenen:'Akt I: nicht auf der Bühne', rolle:'Er ist nur als Name und als Nebenbuhler im Gespräch, aber seine Rückkehr setzt Leonhards Verhalten in Gang.',
      punkte:['Leonhard sagt, er habe die Blicke zwischen Klara und dem Sekretär gesehen.', 'Leonhard sagt, er sei auf den Sekretär erbittert, weil dieser ihm lange bei Klara im Weg gestanden habe.', 'Klara spricht von seinem Schnurrbart und von der Kinderzeit mit ihm.', 'Aus Eifersucht stellt Leonhard Klara noch am selben Abend auf die Probe. Deutung: Ohne die Rückkehr des Sekretärs wäre dieser Abend nicht so verlaufen.'],
      q:{z:'er hat mir lange genug bei dir im Wege gestanden', s:'42', wer:'Leonhard über den Sekretär, Akt I'}},
    {szenen:'Akt II, Szene 5 (Szene 3: nur im Gespräch)', rolle:'Er will helfen, Klara zu heiraten und sie von Leonhard zu lösen, und erfährt dabei ihre Not.',
      punkte:['Wolfram berichtet, der Sekretär habe sofort einen Boten abgefertigt, damit Karl freikommt.', 'Er bringt Klara die frohe Nachricht von Karls baldiger Rückkehr und spricht lange von der gemeinsamen Kindheit.', 'Er bietet Klara die Ehe an und will ihr das Wort an Leonhard zurückschaffen.', 'Klara zeigt ihm Leonhards Brief, und er liest ihn.', 'Er versteht, dass sie ein Kind von Leonhard erwartet, und denkt daran, Leonhard zu erschiessen.'],
      q:{z:'Klara, werde mein Weib! Ich kam zu dir, um dir noch einmal auf die alte Weise ins Auge zu sehen.', s:'74', wer:'der Sekretär zu Klara, Akt II'}},
    {szenen:'Akt III, Szene 6 und 11', rolle:'Er handelt: Er zwingt Leonhard zum Duell und steht am Ende an Klaras Stelle als Ankläger.',
      punkte:['Er kommt mit Pistolen zu Leonhard und sagt, einer von ihnen müsse sterben.', 'Er verbietet Leonhard, Klara noch zu berühren, und führt ihn unter dem Arm hinaus.', 'Er kehrt verwundet in das Haus des Tischlers zurück und fragt nach Klara.', 'Er bittet Anton, die Tochter nicht zu verstossen, und sagt: «Sie ist gerächt».', 'Als Klaras Tod gemeldet wird, klagt er sich selbst und Anton an.'],
      q:{z:'Einer von uns beiden muss sterben! Sterben! Und das sogleich!', s:'85', wer:'der Sekretär zu Leonhard, Akt III'}}
  ],
  wandel: 'Zu Beginn spricht er heiter, redet viel und hält zurück, was er fühlt. Als er Klaras Not versteht, antwortet er zuerst mit dem Antrag, dann mit dem Gedanken an Gewalt. In Akt III wird aus dem Redner ein Handelnder mit der Pistole. Am Ende nimmt er einen Teil der Schuld auf sich. Deutung: Er handelt spät und mit den Mitteln, die die Gesellschaft ihm lässt. Das Duell ändert nichts an Klaras Lage.',
  schicksal: 'In Szene 11 kommt er verwundet zurück, drückt ein Tuch gegen die Brust und sagt, es sei «gleich aus». Er sagt auch: «ich bezahl’s mit dem Leben». Ob er stirbt, ist im Text nicht angegeben. Karl hilft ihm auf und führt ihn ab.',
  beziehungen: [
    {mit:'klara', art:'Jugendliebe und Vertraute', t:'Beide kennen sich seit der Kindheit. In Akt II bietet er ihr die Ehe an, sie gesteht ihre Liebe, lehnt aber einen Kuss ab und will trotzdem zu Leonhard. Er begleitet ihre Verzweiflung, kann sie aber nicht aufhalten.', q:{z:'Dich! Dich lieb ich! Da! Da! Ich ruf’s dir zu, als ob ich schon jenseits des Grabes wandelte', s:'74', wer:'Klara zum Sekretär, Akt II'}},
    {mit:'anton', art:'keine Vertrautheit, einzige Begegnung am Schluss', t:'Friedrich und Anton begegnen sich nur in Szene 11. Friedrich bittet ihn, Klara nicht zu verstossen, und wirft ihm vor, sie in den Tod getrieben zu haben. Anton antwortet knapp und hart.', q:{z:'Aber ich werde ihr Platz machen, und sie weiß das, ich hab’s ihr gesagt!', s:'94', wer:'Anton zum Sekretär, Akt III'}},
    {mit:'mutter', art:'keine direkte Begegnung', t:'Die Mutter stirbt in Akt I, bevor Friedrich auftritt. Er erwähnt ihre Krankheit und ihren Tod als Grund, warum er nicht früher kam. Klara berichtet, die Mutter habe ihr geraten, sich an ihresgleichen zu halten. Ob das auf Friedrich zielt, sagt der Text nicht ausdrücklich.', q:{z:'Längst wäre ich hier gewesen, doch deine Mutter war krank, dann starb sie.', s:'74', wer:'der Sekretär zu Klara, Akt II'}},
    {mit:'karl', art:'kurze Begegnung am Schluss', t:'Karl und Friedrich treffen sich nur in Szene 11. Friedrich fragt zuerst nach Klara. Karl meldet später, dass sie tot ist, hilft Friedrich dann auf und führt ihn ab.', q:{z:'Gott sei Dank, dass ich noch herkam! Wo ist sie?', s:'93', wer:'der Sekretär, Akt III'}},
    {mit:'leonhard', art:'Rivale und Gegner', t:'Leonhard sieht in ihm schon in Akt I einen Nebenbuhler und spottet über ihn. In Akt III erscheint Friedrich bei ihm, fordert ihn zum Duell und verbietet ihm, Klara noch zu berühren. Leonhard bittet und verspricht alles, was Friedrich will.', q:{z:'Ich bitte Sie – Sie sehen einen Menschen vor sich, der zu allem bereit ist, was Sie vorschreiben!', s:'86', wer:'Leonhard zum Sekretär, Akt III'}},
    {mit:'wolfram', art:'keine direkte Begegnung', t:'Beide stehen nie zusammen auf der Bühne. Wolfram nennt den Sekretär nur im Gespräch mit Klara: Er habe sogleich einen Boten abgefertigt, nachdem Wolfram beim Bürgermeister war.', q:{z:'der Sekretär hat sogleich einen Boten abgefertigt, Sie wird ihn noch vor Abend sehen.', s:'70', wer:'Wolfram zu Klara, Akt II'}},
    {mit:'adam', art:'keine direkte Begegnung', t:'Die beiden treffen sich nie, und keiner spricht von dem anderen. Beide hängen indirekt am Fall Karl: Adam zeigt Karl an, der Sekretär sorgt für eine Nachricht, dass er freikommt. Im Text nicht angegeben, ob sie sich kennen.'}
  ],
  sichtDerAnderen: [
    {von:'klara', t:'Klara erschrickt zuerst vor ihm, weil seine Rückkehr alles schwerer macht. Später gesteht sie ihm ihre Liebe, und schickt ihn dann weg: «Geh nun, geh!»', q:{z:'Der! O, wenn der nicht zurückgekommen wäre –', s:'70', wer:'Klara über den Sekretär, Akt II'}},
    {von:'leonhard', t:'Leonhard sieht in ihm einen Konkurrenten. Er macht sich über sein Aussehen lustig und gibt dem Sekretär die Schuld an seiner Unruhe. Für ihn bleibt er ein Gegner, nicht ein Freund.', q:{z:'er hat mir lange genug bei dir im Wege gestanden', s:'42', wer:'Leonhard über den Sekretär, Akt I'}},
    {von:'anton', t:'Anton sieht ihn erst am Ende, als Friedrich verwundet vor ihm sitzt. Er fragt besorgt, was mit ihm sei, folgt aber seiner Bitte nicht.', q:{z:'Was hat Er? Was ist mit Ihm?', s:'93', wer:'Anton zum Sekretär, Akt III'}},
    {von:'wolfram', t:'Wolfram nennt ihn nur als den, der beim Bürgermeister rasch gehandelt hat. Mehr sagt er über ihn nicht.', q:{z:'der Sekretär hat sogleich einen Boten abgefertigt, Sie wird ihn noch vor Abend sehen.', s:'70', wer:'Wolfram zu Klara, Akt II'}}
  ],
  innenleben: {
    selbstbild:'Er sieht sich als jemand, der Klara vernachlässigt hat: «Ich bin schuld. Ich fühl’s.» Zugleich traut er sich zu, ihr Wort zurückzuholen. Am Ende wirft er sich vor, sie nicht in die Arme genommen zu haben.',
    motive:['Liebe zu Klara seit der Kindheit.', 'Schuldgefühl, weil er sich lange nicht gemeldet hat.', 'Der Wunsch, Klaras Ehre zu retten und Leonhard zur Rechenschaft zu ziehen.'],
    werte:'Für ihn gehört Ehre zusammen mit Mut und Verantwortung: Wer ein Mädchen in Schande bringt, muss dafür einstehen. Er wertet aber selbst nach der Konvention: Er sagt «Darüber kann kein Mann weg!» und kommt nicht über Klaras Lage hinweg. Deutung: Auch er denkt in den Massstäben der Gesellschaft, die er kritisiert.',
    wuensche:['Klara zur Frau zu gewinnen.', 'Klaras Wort an Leonhard zurückzuschaffen.', 'Dass Anton seine Tochter nicht verstösst.'],
    aengste:['Deutung: Er fürchtet, nach Klaras Geständnis vor Leonhard die Augen niederschlagen zu müssen.', 'Er fürchtet, dass Klara etwas Unwiderrufliches tut («Er oder der Tod?»).']
  },
  schuld: {
    frage:'Trägt Friedrich Mitschuld an Klaras Tod?',
    fuer:['Er sagt selbst: «ich, ich bin schuld, dass sie nicht wieder umgekehrt ist» (S. 94).', 'Auf Klaras Geständnis antwortet er mit «Darüber kann kein Mann weg!» und denkt sofort an Gewalt gegen Leonhard (S. 76).', 'Er nimmt Klara nicht in die Arme, weil er an den «Buben» denkt, der dazu ein Gesicht ziehen könnte (S. 95).', 'Er zwingt Leonhard mit der Pistole zum Duell und tut damit etwas, das Klaras Lage nicht ändert (S. 85 f.).'],
    gegen:['Er bietet Klara die Ehe an, sobald er ihre Not ahnt (S. 74).', 'Er will ihr Wort an Leonhard zurückschaffen: «Ich schaff dir dein Wort zurück» (S. 75).', 'Von Antons Schwur und Drohung erfährt er erst in Szene 11 (S. 94).', 'Leonhards Brief und Antons Schwur setzen Klara schon vorher unter Druck.'],
    urteil:'Deutung: Friedrich ist nicht der Hauptschuldige. Er versagt in einem Augenblick, in dem seine Liebe das Urteil der Gesellschaft hätte überwinden müssen. Das wiegt weniger als Leonhards Verrat und Antons Schwur, bleibt aber ein Teil der Kette.'
  },
  deutung: 'Deutung: Friedrich steht für die Hoffnung, es gebe einen Weg aus der Enge. Er kennt Klara von klein auf und liebt sie. Gerade er zeigt aber, dass auch der Gebildete nicht frei ist: «Darüber kann kein Mann weg!» Seine einzige Antwort ist das Duell, also wieder ein Mittel der Ehre. Damit wird er zu einer Figur, die verändern will und doch im Denken der Zeit bleibt.',
  themen: {
    ehre:'Friedrich schlägt ein Duell vor, um Klaras Ehre zu retten. Deutung: Damit folgt er dem Ehrbegriff der Zeit, obwohl er Klaras Schande nicht verurteilt.',
    moral:'Er will Klara heiraten, obwohl sie ein Kind von einem anderen erwartet. Deutung: Das zeigt eine menschlichere Moral als die von Anton, kommt aber zu spät.',
    schuld:'Er sagt selbst «ich bin schuld» und zahlt mit der eigenen Verwundung. Deutung: Er ist bereit, Schuld zu tragen, wo die anderen sie abschieben.',
    enge:'Enge der Gesellschaft: Er kehrt aus der Welt der Akademie zurück und wird trotzdem von denselben Regeln von Ruf und Schande eingeholt. Deutung: Auch Bildung öffnet keinen Ausweg.'
  },
  stellen: [
    {akt:'I', z:'Meinst du, ich sah die stillen Blicke nicht, die du mit dem Sekretär wechseltest?', s:'41', wer:'Leonhard zu Klara', t:'Leonhards Eifersucht auf den Sekretär löst den Abend aus, der alles Weitere in Gang bringt.'},
    {akt:'II', z:'Klara, werde mein Weib! Ich kam zu dir, um dir noch einmal auf die alte Weise ins Auge zu sehen.', s:'74', wer:'der Sekretär zu Klara', t:'Friedrich bietet ihr die Ehe an, noch bevor er alles weiss.'},
    {akt:'II', z:'Darüber kann kein Mann weg! Vor dem Kerl, dem man ins Gesicht spucken möchte, die Augen niederschlagen müssen?', s:'76', wer:'der Sekretär zu Klara', t:'Er versteht ihre Lage, bleibt aber im Denken der Ehre gefangen.'},
    {akt:'II', z:'Oder man müsste den Hund, der’s weiß, aus der Welt wegschießen! Dass er Mut hätte! Dass er sich stellte!', s:'76', wer:'der Sekretär für sich', t:'Er fasst den Plan, Leonhard zum Kampf zu zwingen.'},
    {akt:'III', z:'Einer von uns beiden muss sterben! Sterben! Und das sogleich!', s:'85', wer:'der Sekretär zu Leonhard', t:'Er fordert Leonhard mit der Pistole heraus.'},
    {akt:'III', z:'Das tu ich, oder keiner. Und wenn die Welt daran hinge, nicht den Saum ihres Kleides sollst du wieder berühren!', s:'86', wer:'der Sekretär zu Leonhard', t:'Er verbietet Leonhard, Klara zu heiraten.'},
    {akt:'III', z:'Er hat sie auf den Weg des Todes hinaus gewiesen, ich, ich bin schuld, dass sie nicht wieder umgekehrt ist.', s:'94', wer:'der Sekretär zu Anton', t:'Er klagt Anton an und nimmt zugleich eigene Schuld auf sich.'},
    {akt:'III', z:'ich bezahl’s mit dem Leben, dass ich mich von einem, der schlechter war, als ich, so abhängig machte', s:'95', wer:'der Sekretär zu Anton', t:'Er sieht seinen Fehler darin, sich von Leonhards Meinung abhängig gemacht zu haben.'}
  ]
};
