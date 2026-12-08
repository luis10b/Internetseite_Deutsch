/* Figuren: Kopfdaten und Beziehungen. Die ausführlichen Porträts liegen in js/figuren-text-<id>.js.
   Jedes Zitat steht wörtlich im Drama (00_buch/maria-magdalena-drama.md), Seiten nach Reclam UB 3173.
   Prüfung: node tools/figuren-pruefen.mjs. pos = [x, y, z] im Netz. */
window.FIGUREN = {
  figuren: [
    {"id":"klara","name":"Klara","rolle":"Tochter","alter":"jung, unverheiratet","pos":[0,0,0.25],"kurz":"Sie schweigt wegen ihres Schwurs und opfert sich am Ende, um den Vater zu schützen.","zitat":{"z":"Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!","s":"60","wer":"Klara am Sarg der Mutter, Akt I"}},
    {"id":"anton","name":"Meister Anton","rolle":"Tischlermeister","alter":"älterer Mann, Vater","pos":[-1.02,-0.3,0.1],"kurz":"Rechtschaffen und hart. Seine Ehre ist ihm wichtiger als das Glück seiner Kinder.","zitat":{"z":"Ich verstehe die Welt nicht mehr!","s":"95","wer":"Meister Anton, letzte Worte des Dramas"}},
    {"id":"mutter","name":"Die Mutter","rolle":"Meister Antons Frau","alter":"älter, gerade genesen","pos":[-0.45,-1,-0.4],"kurz":"Nach schwerer Krankheit gerade genesen. Als Karl verhaftet wird, stirbt sie am Schreck.","zitat":{"z":"Er ist anders, als du, muss er darum gleich schlecht sein?","s":"57","wer":"die Mutter zu Anton, Akt I"}},
    {"id":"karl","name":"Karl","rolle":"Sohn","alter":"junger Mann","pos":[1,-0.45,0],"kurz":"Zu Unrecht des Diebstahls beschuldigt. Er will am Ende als Matrose zur See.","zitat":{"z":"Ja, wahrhaftig, jetzt hält mich nichts mehr an der Hobelbank fest!","s":"89","wer":"Karl zu Klara, Akt III"}},
    {"id":"leonhard","name":"Leonhard","rolle":"Schreiber, dann Kassierer","alter":"junger Mann, Klaras Verlobter","pos":[0.95,0.5,0.35],"kurz":"Der berechnende Aufsteiger. Er löst die Verlobung, sobald die Schande ihm nützt.","zitat":{"z":"Eben weil ich ein Mann von Wort bin, muss ich dir antworten, wie ich dir geantwortet habe.","s":"82","wer":"Leonhard zu Klara, Akt III"}},
    {"id":"sekretaer","name":"Der Sekretär","rolle":"Friedrich, Jugendliebe","alter":"junger Mann","pos":[-0.4,0.8,0.45],"kurz":"Er liebt Klara seit der Jugend. Über die Konvention kommt aber auch er nicht hinweg.","zitat":{"z":"Einer von uns beiden muss sterben!","s":"85","wer":"der Sekretär zu Leonhard, Akt III"}},
    {"id":"wolfram","name":"Wolfram","rolle":"Kaufmann","alter":"Mann mittleren Alters","pos":[0.65,-1.1,-0.55],"kurz":"Bei ihm sollen die Juwelen gestohlen worden sein. Seine kranke Frau hatte sie versteckt.","zitat":{"z":"Den Diebstahl, wegen dessen Ihr Bruder im Gefängnis sitzt, hat der Wahnsinn begangen!","s":"68","wer":"Wolfram zu Klara, Akt II"}},
    {"id":"adam","name":"Adam","rolle":"Gerichtsdiener","alter":"Amtsperson","pos":[-1,0.7,-0.45],"kurz":"Er hat mit Anton eine alte Rechnung offen und verhaftet Karl genüsslich.","zitat":{"z":"Wühl ich dem alten Kerl in den Taschen?","s":"59","wer":"Adam im Hause Anton, Akt I"}}
  ],
  kanten: [
    {"a":"klara","b":"anton","w":"Schwur","t":"Am Sarg der Mutter verlangt Anton den Schwur, nie Schande zu machen (S. 60)."},
    {"a":"klara","b":"mutter","w":"Tochter","t":"Klara verschweigt der kranken Mutter ihr Geheimnis; die Mutter stirbt in Akt I."},
    {"a":"klara","b":"karl","w":"Geschwister","t":"Bruder und Schwester, im gleichen engen Haus."},
    {"a":"klara","b":"leonhard","w":"Verlobung, Kind","t":"Leonhard ist ihr Verlobter und der Vater ihres Kindes; er löst die Verlobung."},
    {"a":"klara","b":"sekretaer","w":"Jugendliebe","t":"Friedrich liebt Klara seit der Jugend und erfährt von ihrer Not."},
    {"a":"anton","b":"mutter","w":"Ehe","t":"Seit Jahrzehnten verheiratet; sie vermittelt, er bestimmt."},
    {"a":"anton","b":"karl","w":"Vater, Sohn","t":"Spannungen über Gehorsam, Arbeit und Karls Zukunft."},
    {"a":"anton","b":"adam","w":"alte Rechnung","t":"Adam hasst Anton seit einem Streit im Wirtshaus."},
    {"a":"karl","b":"adam","w":"Verhaftung","t":"Adam verhaftet Karl wegen des Diebstahlsverdachts."},
    {"a":"karl","b":"wolfram","w":"Verdacht","t":"Wolfram verdächtigt Karl, weil er den Sekretär poliert hatte."},
    {"a":"wolfram","b":"adam","w":"Anzeige","t":"Adam zeigt den Fall an, gegen Wolframs Wunsch nach Schonung."},
    {"a":"leonhard","b":"sekretaer","w":"Duell","t":"Der Sekretär fordert Leonhard; das Duell endet für beide tödlich."}
  ]
};
