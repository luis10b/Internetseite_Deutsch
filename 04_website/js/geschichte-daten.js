/* «Du bist Klara», Wahlaufgabe W1.
   Alle Knoten der Geschichte. Zitate (z) stehen wörtlich im Drama, Seitenzahl (s) = Reclam UB 3173.
   Ein «…» im Zitat trennt Fragmente. Geprüft mit tools/geschichte-pruefen.mjs.
   Text-Absätze: Zeichenkette oder {wenn:'flag', t:'…'} / {nicht:'flag', t:'…'}.
   Option: id, label (was du tust), kurz (für die Auflösung), ziel, flag, folge, beleg{z:[{wer,z,s}], warum}.
   stueck = Option, die Klara im Drama «wählt». */
window.GESCHICHTE = {
  start: 'start',
  knoten: {

    start: { art: 'titel', weiter: 'kleid' },

    /* ---------- Akt I ---------- */
    kleid: {
      art: 'gegenstand', titel: 'Das Kleid', ort: 'Sonntagmorgen · die Stube', ton: 'tag',
      text: [
        'Mutter steht mitten im Raum und trägt ihr Hochzeitskleid. Du wolltest es zuletzt gar nicht mehr sehen. Es hing jahrelang an der Wand, weiss und still, und sie hat es nie angezogen, weil sie sagt, es sei jetzt ihr Leichenkleid. Heute passt es ihr, als wäre es für diesen Tag gemacht.',
        'Sie ist wieder gesund und geht heute zum Abendmahl. Dort will sie in Weiss erscheinen. Als sie krank war, hat sie dich angesehen und gesagt: «welch ein Gemüt!»',
        'In dir liegt etwas, das sie nicht wissen darf. Es liegt dort seit jenem Abend in der Laube, und es wird nicht kleiner.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'mein Brautkleid ist’s nicht mehr, es ist nun mein Leichenkleid, und damit soll man nicht spielen', s: '35' }],
        warum: 'Das Stück beginnt mit einem Kleid. Die Mutter nennt es ihr Brautkleid und sagt doch, es sei jetzt ihr Leichenkleid. Man kann das so lesen, dass für Frauen in dieser Stadt Hochzeit und Tod nahe beieinanderliegen. Klara erinnert sich zudem, dass sie das Kleid an den Tag erinnerte, an dem man es der Mutter über den Kopf ziehen würde (S. 35).'
      },
      weiter: 'leonhard1'
    },

    leonhard1: {
      art: 'dialog', titel: 'Leonhard', ort: 'Kurz darauf · die Stube', ton: 'tag',
      text: [
        'Du denkst an die Laube, an die Bank, den Mond hinter den Wolken und an den Rosenbusch, der dein Kleid festhielt, als du weglaufen wolltest. Seit diesem Abend trägst du etwas mit dir, das zu Hause niemand weiss und das nicht mehr lange verborgen bleibt.',
        'Leonhard kommt herein. Vierzehn Tage hat er sich nicht blicken lassen, jetzt ist er guter Dinge. Er sagt, er wolle noch heute bei deinem Vater um dich anhalten. «Ist dir’s nicht recht?», fragt er. Dass er die Stelle als Kassierer hat, sagt er erst später.'
      ],
      frage: 'Was sagst du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Mein Tod wär’s, wenn ich nicht bald dein Weib würde.»', kurz: 'Du sagst Ja, weil du musst.', ziel: 'mutter',
          folge: 'Er nickt, als hätte er nichts anderes erwartet.',
          beleg: { z: [{ wer: 'Klara', z: 'Nicht recht? Mein Tod wär’s, wenn ich nicht bald dein Weib würde', s: '43' }],
            warum: 'Genau so sagt es Klara im Stück. Sie hat es eilig, weil ihr Vater sonst Fragen stellt und weil man ihr bald etwas ansehen wird. Sie sagt auch, dass ihr Vater nie erfahren darf, warum sie sich so beeilen (S. 43 f.).' } },
        { id: 'b', label: '«Nein. Ich will dich nicht heiraten.»', kurz: 'Du sagst Nein.', ziel: 'mutter',
          folge: 'Er lächelt, als hätte er mit dieser Antwort gerechnet.',
          beleg: { z: [{ wer: 'Leonhard', z: 'Will sie mein Weib werden, so weiß sie, dass sie nichts wagt. Sagt sie Nein, so –', s: '42' }, { wer: 'Klara', z: 'O mein Gott, an diesen Menschen bin ich gekettet!', s: '45' }],
            warum: 'Im Stück sagt Klara nicht Nein. In der Laube hat sie Leonhard zurückgestossen, und er wollte sie vorher genau damit «auf die Probe» stellen (S. 42). Danach kommt sie nicht mehr von ihm los. Im Gespräch sagt sie später, sie sei an diesen Menschen «gekettet» (S. 45).' } }
      ]
    },

    mutter: {
      art: 'still', titel: 'Mittag', ort: 'Am selben Tag', ton: 'tag',
      text: [
        'Gegen Mittag stehen zwei Männer im roten Rock mit blauen Aufschlägen in der Stube, einer hat den Hut aufbehalten. Er hält ein Papier hoch. Dein Bruder, sagt er, habe Juwelen gestohlen, und jetzt werde das Haus durchsucht.',
        'Die Mutter sagt nur «Jesus!». Dann fällt sie um, und das weisse Kleid breitet sich auf dem Boden aus.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Gute Nacht, Therese! Du starbst, als du’s hörtest!', s: '58' }],
        warum: 'Die Mutter stirbt, als sie das Wort «Juwelen» hört. Es gibt noch kein Urteil, und trotzdem trifft die Nachricht die Familie sofort. Anton sagt über die Tote, sie sei gestorben, als sie es hörte (S. 58). Klara führt den Tod später auch darauf zurück, dass ihr Vater den Gerichtsdiener beleidigt hat (S. 70).'
      },
      weiter: 'brief'
    },

    brief: {
      art: 'brief', titel: 'Der Brief', ort: 'Wenige Minuten später', ton: 'tag',
      text: [
        'Eine Magd bringt einen Brief von Leonhard. Er ist höflich und kurz. Leonhard sagt sich von dir los, am selben Tag, an dem deine Mutter stirbt.',
        'Der Vater kann nicht lesen, aber er weiss schon, was drinsteht. «Lass ihn!», sagt er. Du sagst, du könntest nicht. «Kannst nicht? Kannst nicht? Was ist das? Bist du –» Er spricht nicht zu Ende. Er sieht dich an und wartet.'
      ],
      brief: { wer: 'Leonhard', z: 'Ich als Kassierer – Dein Bruder – Dieb – sehr leid – aber ich kann nicht umhin, aus Rücksicht auf mein Amt –', s: '75' },
      frage: 'Der angefangene Satz hängt im Raum. Was tust du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du weichst aus: «Vater, Er ist schrecklich!»', kurz: 'Du schweigst über dein Geheimnis.', ziel: 'schwur',
          folge: 'Er nimmt dein Ausweichen als Antwort.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Kannst nicht? Kannst nicht? Was ist das? Bist du –', s: '59' }, { wer: 'Klara', z: 'Vater, Er ist schrecklich!', s: '59' }],
            warum: 'Im Stück sagt Klara dem Vater nie, dass sie schwanger ist. Der Zuschauer weiss es, der Vater ahnt es («es kommt mir so vor, dass du’s schon bist», S. 60), und Klara bestätigt es nicht.' } },
        { id: 'b', label: 'Du sagst es ihm: Du bekommst ein Kind von Leonhard.', kurz: 'Du sagst es dem Vater.', ziel: 'schwur', flag: 'vaterWeiss',
          folge: 'Er sagt eine Weile nichts. Dann wird seine Stimme sehr sanft.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'oder sag mir, es kommt mir so vor, dass du’s schon bist!', s: '60' }, { wer: 'Meister Anton', z: 'alles, alles kann ich ertragen und hab’s bewiesen, nur nicht die Schande!', s: '65' }],
            warum: 'Der Vater ahnt es in diesem Moment schon. Wenn du es aussprichst, wird aus der Ahnung eine Tatsache. Ihn beschäftigt vor allem, was die Nachbarn sagen werden. Das zeigt sein Satz «alles, alles kann ich ertragen und hab’s bewiesen, nur nicht die Schande!» (S. 65).' } }
      ]
    },

    schwur: {
      art: 'zeit', titel: 'Der Schwur', ort: 'Neben der Toten', ton: 'abend', zeit: 12, zeitOption: 'a',
      text: [
        'Du liegst ihr zu Füssen, er steht über dir. Das weisse Kleid liegt um sie wie ein Tuch, das niemand mehr glatt streicht.',
        { wenn: 'vaterWeiss', t: 'Er weiss jetzt, was du ihm gesagt hast, und spricht es nicht aus. Er will etwas anderes von dir.' },
        { nicht: 'vaterWeiss', t: 'Er ahnt, was du ihm nicht gesagt hast, und spricht es nicht aus. Er will etwas anderes von dir.' },
        '«Fass die Hand der Toten», sagt er, «und schwöre mir, dass du bist, was du sein sollst.» Die Hand der Mutter ist noch warm.'
      ],
      frage: 'Er wartet nicht lange.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Ich schwöre dir, dass ich dir nie Schande machen will.»', kurz: 'Du schwörst.', ziel: 'sonne',
          folge: 'Er setzt den Hut auf. «Es ist schönes Wetter», sagt er.',
          beleg: { z: [{ wer: 'Klara', z: 'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s: '60' }],
            warum: 'Im Stück ist Klara «fast wahnsinnig» und spricht den Satz Wort für Wort, mit Gedankenstrichen dazwischen (S. 60). Der Vater verlangt den Schwur, weil ihm die Ehre der Familie am wichtigsten ist, gerade jetzt, wo der Bruder verhaftet ist.' } },
        { id: 'b', label: '«Das kann ich nicht schwören, Vater.»', kurz: 'Du verweigerst den Schwur.', ziel: 'sonne', flag: 'verweigert',
          folge: 'Seine Hand lässt die deine los. Er antwortet nicht, aber vergessen wird er es nicht.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'halte du deinen Schwur, damit ich den meinigen nicht zu halten brauche!', s: '66' }],
            warum: 'Im Stück schwört Klara. Der Vater hat aber auch seinen eigenen Schwur, und den erwähnt er etwa eine Woche später: Sie solle ihren Schwur halten, damit er den seinen nicht halten müsse (S. 66).' } }
      ]
    },

    /* ---------- Akt II ---------- */
    sonne: {
      art: 'monolog', titel: 'Der Nachmittag', ort: 'Eine Woche später · die leere Stube', ton: 'abend',
      text: [
        'Das Haus ist ziemlich leer. Der Vater ist zu einem tauben Holzhändler im Gebirge gegangen, und du räumst den Tisch ab.',
        'Draussen scheint die Sonne auf die Gasse, und Kinder spielen im Licht. «Alles lebt, alles will leben», denkst du.',
        'Dann kommt Kaufmann Wolfram. Die Juwelen sind wieder da, seine Frau hatte sie versteckt, und Karl ist unschuldig. Du wartest auf die Erleichterung. «Nun sollt’ ich mich freuen!», denkst du, aber das Gefühl kommt nicht.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Alles lebt, alles will leben', s: '66' }, { wer: 'Klara', z: 'Nun sollt’ ich mich freuen!', s: '70' }],
        warum: 'Karl ist frei, und damit hat Leonhard keinen Grund mehr, sich auf den Diebstahl zu berufen. Klaras eigentliche Not ist damit aber nicht gelöst. Sie sagt es selbst: «Nun sollt’ ich mich freuen!» (S. 70).'
      },
      weiter: 'sekretaer'
    },

    sekretaer: {
      art: 'dialog', titel: 'Friedrich', ort: 'Spätnachmittag · die Stube', ton: 'abend',
      text: [
        'Friedrich, der Sekretär, steht plötzlich in der Stube. Zuerst redet er nur über Nebensachen, über Schränke, Bücher und das Wetter. Er will etwas sagen und weiss nicht, wie er anfangen soll.',
        'Er sagt, dein Bruder komme heute Abend nach Hause. Dann, nach einigem Hin und Her, bittet er dich: «Klara, werde mein Weib.» Er werde dir dein Wort zurückschaffen.',
        'Du kennst ihn seit der Kindheit, und auf einmal bietet er dir einen Ausweg an.'
      ],
      frage: 'Was antwortest du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Ich muss zu Leonhard.»', kurz: 'Du gehst zu Leonhard.', ziel: 'gang',
          folge: 'Friedrich versteht, was du nicht sagst.',
          beleg: { z: [{ wer: 'Klara', z: 'Zu Leonhard, wohin denn sonst! Nur den einen Weg hab ich auf dieser Welt noch zu machen!', s: '74' }],
            warum: 'Klara geht zu Leonhard, weil sie an den Vater denkt: «Ich tät’s nicht, dächt ich an mich allein!» (S. 74). Sie hat Angst, was der Vater tut, wenn sie nicht heiratet. Friedrichs Angebot ist ehrlich gemeint, aber ihr Geheimnis bliebe auch bei ihm.' } },
        { id: 'b', label: '«Ja, Friedrich.»', kurz: 'Du sagst Ja zu Friedrich.', ziel: 'wenn',
          folge: 'Für einen Augenblick glaubst du es.',
          beleg: { z: [{ wer: 'Friedrich', z: 'Klara, werde mein Weib!', s: '74' }],
            warum: 'Im Stück sagt Klara nicht Ja. Der nächste Absatz zeigt, was dabei im Gespräch passiert.' } }
      ]
    },

    wenn: {
      art: 'wenn', titel: 'Was wäre, wenn …', ort: 'Ein Gedanke, kein Geschehen', ton: 'abend', abweichung: true,
      text: [
        'Stell dir vor, du hättest Ja gesagt.',
        'Er würde dich küssen wollen, und du würdest sagen, nicht für ewig, nur damit du nicht umfällst. Du würdest dich an ihn lehnen, und ein paar Atemzüge lang wäre es ein Ausweg.',
        'Dann käme die Frage, was zwischen dir und Leonhard war, und du würdest es ihm sagen. Er würde nicht schreien. Er würde dich an sich ziehen und «Ärmste» sagen. Und doch käme er nicht darüber hinweg, denn «darüber kann kein Mann weg».',
        'Und du würdest dich fragen, ob du selbst darüber hinwegkämest. Die Antwort kennst du schon.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Nein, darüber kann kein Mann weg! Und wenn – Könntest du selbst darüber hinweg?', s: '76' }, { wer: 'Klara', z: 'Du müsstest dich selbst einriegeln in deine Hölle, wenn man dir von außen die Tore öffnen wollte', s: '77' }],
        warum: 'Im Stück sagt Friedrich: «Darüber kann kein Mann weg!» (S. 76). Danach ist Klara allein und wiederholt den Satz. Sie fragt sich sogar, ob sie selbst darüber hinwegkäme (S. 76 f.). Dass sie sich dann «selbst einriegeln» müsste «in deine Hölle», zeigt, dass sie die Massstäbe ihrer Stadt längst selbst trägt.'
      },
      weiter: 'gang', weiterLabel: 'Du schiebst den Gedanken weg'
    },

    gang: {
      art: 'still', titel: 'Der Weg', ort: 'Abend · die Gassen', ton: 'nacht',
      text: [
        'Du nimmst den Brief mit und sonst nichts. Auf dem Weg zu Leonhard liegen drei Brunnen. Du gehst an allen vorbei.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Drei Brunnen triffst du auf dem Weg zu ihm', s: '77' }, { wer: 'Klara', z: 'Bleib ich etwa zu lange weg, wenn ich abends zum Brunnen gehe, dass du Grund zum Verdacht hast?', s: '38' }],
        warum: 'Der Brunnen ist schon im ersten Akt ein Ort, an den Klara abends geht (S. 38). Hier warnt sie sich selbst, an keinem stehen zu bleiben. Am Schluss geht sie dann doch zu einem.'
      },
      weiter: 'leonhard2'
    },

    /* ---------- Akt III ---------- */
    leonhard2: {
      art: 'dialog', titel: 'Bei Leonhard', ort: 'Nacht · sein Zimmer', ton: 'nacht',
      text: [
        'Leonhard sitzt an einem Tisch voller Akten und schreibt. Er sieht kaum auf und sagt: «Du kommst vielleicht für deinen Vater und willst die Steuer bezahlen!»',
        'Du legst den Brief auf den Tisch. Er liest ihn ernst durch und findet, ein Mann in seiner Stellung könne nicht in eine Familie einheiraten, zu der dein Bruder gehört. Du sagst, dein Bruder sei freigesprochen. Du sagst, dein Vater habe geschworen, sich etwas anzutun. «Heirate mich!»',
        'Er lässt sich Zeit. Dann fragt er: «Kannst du schwören, dass du mich liebst?»'
      ],
      frage: 'Was antwortest du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Nein, das kann ich nicht schwören.»', kurz: 'Du sagst ihm die Wahrheit.', ziel: 'nein',
          folge: 'Er hört es und nickt.',
          beleg: { z: [{ wer: 'Klara', z: 'Nein, das kann ich nicht schwören! Aber dies kann ich schwören: ob ich dich liebe, ob ich dich nicht liebe, nie sollst du’s erfahren!', s: '80' }],
            warum: 'Im Stück sagt Klara genau das und bietet stattdessen Arbeit und Schweigen an. Sie will ihm dienen und sich selbst ernähren, sie würde sogar Schläge ertragen (S. 80). Das zeigt, wie verzweifelt sie ist.' } },
        { id: 'b', label: '«Ja. Ich liebe dich.»', kurz: 'Du lügst.', ziel: 'nein',
          folge: 'Er lächelt. Es kostet ihn nichts, dir zu glauben.',
          beleg: { z: [{ wer: 'Leonhard', z: 'ich habe schon ein Wort gegeben und eins empfangen', s: '82' }],
            warum: 'Im Stück antwortet Klara ehrlich. Leonhard hat sich aber schon anders entschieden, er sagt ja später: «ich habe schon ein Wort gegeben und eins empfangen» (S. 82). Die Frage nach der Liebe ist wohl nur ein Grund mehr, sie wegzuschicken.' } },
        { id: 'c', label: '«Ich sage dem Bürgermeister, was du getan hast.»', kurz: 'Du drohst ihm.', ziel: 'nein',
          folge: 'Für einen Moment ist er unsicher. Dann fällt ihm ein, wem man glauben wird.',
          beleg: { z: [{ wer: 'Leonhard', z: 'aber du wirst einsehen – mit dem Bürgermeister ist nicht zu spaßen!', s: '82' }],
            warum: 'Im Stück hat Leonhard den Bürgermeister auf seiner Seite, dessen Nichte er heiraten will (S. 45). Er sagt zu Klara, mit dem Bürgermeister sei nicht zu spassen (S. 82). Klara hat gegen ihn nur ihr Wort.' } }
      ]
    },

    nein: {
      art: 'szene', titel: 'Seine Antwort', ort: 'Nacht · sein Zimmer', ton: 'nacht',
      text: [
        'Seine Antwort kommt höflich. Er habe dir schon vor acht Tagen abgeschrieben und sich inzwischen anderweitig gebunden, mit dem Bürgermeister sei nicht zu spassen. Er bedaure es sehr.',
        'Dann sagt er etwas, womit du nicht gerechnet hast. Dein Vater sei allein schuld, das könntest du ihm ruhig ins Gesicht sagen. Er bietet sogar an, dich nach Hause zu begleiten, er habe den Mut.',
        'Du richtest dich auf. «Ich danke dir», sagst du, «wie ich einer Schlange danken würde, die mich umknotet hätte und mich von selbst wieder ließe.» Du sagst es leise und ohne Zorn.',
        'Die Tür ist offen. Leonhard steht da und weiss für einen Augenblick nicht, was er sagen soll.'
      ],
      frage: 'Gehst du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du gehst.', kurz: 'Du gehst.', ziel: 'heim',
          folge: 'Du gehst, und niemand hält dich auf.',
          beleg: { z: [{ wer: 'Klara', z: 'Fort von hier! Der Mensch kann sprechen!', s: '84' }, { wer: 'Klara', z: 'Ich danke dir, wie ich einer Schlange danken würde', s: '83' }],
            warum: 'Im Stück geht Klara mit den Worten «Fort von hier! Der Mensch kann sprechen!» (S. 84). Sie lässt Leonhard stehen. Es ist einer ihrer stärksten Momente, aber er rettet sie nicht.' } },
        { id: 'b', label: 'Du bleibst stehen und wartest.', kurz: 'Du bleibst stehen.', ziel: 'pistolen',
          folge: 'Leonhard murmelt etwas vor sich hin. Dann geht die Tür auf.',
          beleg: { z: [{ wer: 'Leonhard', z: 'Ich muss! Ich muss sie heiraten!', s: '84' }, { wer: 'Leonhard', z: 'Ich muss ihr nach!', s: '84' }],
            warum: 'Im Stück geht Klara fort. Leonhard schwankt dann zwar kurz («Ich muss! Ich muss sie heiraten!», S. 84), aber nur, weil ihn das Gerede stört. Dass er wirklich umdenkt, steht nirgends. Was ihn im Stück später bewegt, ist die Angst vor Friedrich.' } }
      ]
    },

    pistolen: {
      art: 'szene', titel: 'Zwei Pistolen', ort: 'Nacht · sein Zimmer', ton: 'nacht', abweichung: true,
      text: [
        'Du bleibst. Leonhard geht auf und ab und redet mit sich selbst. Dann geht die Tür, und Friedrich steht im Raum, bleich und ruhig. Er hat zwei Pistolen und sagt: «Einer von uns beiden muss sterben.»',
        'Leonhard wird weiss im Gesicht. Er ruft, wenn es um das Mädchen gehe, könne er sie ja heiraten, noch heute Abend verlobe er sich mit ihr. Du hast bekommen, worum du gebeten hast, aber aus einem Mund, der vor Angst zittert.',
        'Friedrich sieht dich an und sagt nichts. Er legt die Pistolen auf den Tisch und geht, ohne sich umzudrehen.'
      ],
      fund: {
        z: [{ wer: 'Leonhard', z: 'Noch heut Abend verlobe ich mich mit ihr!', s: '86' }, { wer: 'Friedrich', z: 'Das tu ich, oder keiner.', s: '86' }],
        warum: 'Im Stück sagt Leonhard den Satz tatsächlich aus Angst, und Friedrich geht nicht darauf ein (S. 85 f.). Später kommt er tödlich verwundet zurück und erzählt, dass Leonhard gefallen ist (S. 93 f.). Ein Ja unter Todesangst wäre ohnehin kaum etwas wert.'
      },
      weiter: 'ende_ehe', weiterLabel: 'Weiterlesen'
    },

    heim: {
      art: 'szene', titel: 'Zu Hause', ort: 'Spät · die Stube', ton: 'nacht',
      text: [
        'Zu Hause ist Karl schon da. Er ist wieder frei und lauter als sonst. Er sieht den Brief in deiner Hand und nimmt ihn dir weg, bevor du etwas sagen kannst. Er liest ihn und ruft: «Kerl, den Arm, der das schrieb, schlag ich dir lahm!»',
        'Dann wechselt er das Thema. Er redet vom Vater, der nie an seiner Schuld gezweifelt habe. «Ich möcht ihn sehen, wenn du ein Weiberschicksal hättest!», sagt er. Er meint es nicht gegen dich. Er will zur See, und er singt schon davon.',
        'Der Vater ist noch nicht da. Dein Bruder ist hier, und du hast nicht mehr viel Zeit.'
      ],
      frage: 'Was tust du?',
      stueck: 'b',
      optionen: [
        { id: 'a', label: 'Du sagst Karl alles.', kurz: 'Du sagst es Karl.', ziel: 'karlfaust', flag: 'karlWeiss',
          folge: 'Er stellt das Glas ab. Er sagt kein Wort.',
          beleg: { z: [{ wer: 'Karl', z: 'Kerl, den Arm, der das schrieb, schlag ich dir lahm!', s: '88' }, { wer: 'Karl', z: 'so fluche nicht auf den Mörder!', s: '89' }],
            warum: 'Im Stück sagt Klara Karl nichts. Karl droht lieber dem Gerichtsdiener Adam: Wenn man ihn erschlagen finde, solle sie nicht auf den Mörder fluchen (S. 89). Er reagiert mit Wut und nicht mit Rat.' } },
        { id: 'b', label: 'Du setzt an und sagst es doch nicht.', kurz: 'Du schweigst auch vor Karl.', ziel: 'wasser',
          folge: '«Das Vaterunser», sagst du. Er schaut dich an und lässt es gelten.',
          beleg: { z: [{ wer: 'Klara', z: 'Bruder! Bruder! – Hilf mir –', s: '91' }, { wer: 'Karl', z: 'Was hast du?', s: '91' }, { wer: 'Klara', z: 'Das Vaterunser!', s: '91' }],
            warum: 'Im Stück ruft Klara «Bruder! Bruder! – Hilf mir –», und als Karl fragt, was sie habe, sagt sie «Das Vaterunser!» (S. 91). Sie fängt an, sich zu öffnen, und schliesst sich im nächsten Satz wieder ein.' } },
        { id: 'c', label: 'Du schreibst dem Vater, was du ihm nicht sagen kannst.', kurz: 'Du schreibst dem Vater.', ziel: 'briefschreiben',
          folge: 'Du holst Feder und Papier und setzt dich ans Fenster.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Soll ich können, was nicht einmal mein Schulmeister konnte?', s: '58' }],
            warum: 'Das gibt es im Stück nicht. Der Vater kann nicht lesen, das sagt er schon im ersten Akt selbst (S. 58). Ein Brief müsste ihm von jemand anderem vorgelesen werden.' } }
      ]
    },

    briefschreiben: {
      art: 'brief', titel: 'Der Brief an den Vater', ort: 'Spät · am Fenster', ton: 'nacht', abweichung: true,
      text: [
        'Du schreibst langsam und streichst nichts durch.',
        'Dann fällt dir ein, dass der Vater nicht lesen kann. Es müsste ihm jemand vorlesen, vielleicht der Kantor oder Karl. Der Erste, der es erführe, wäre also nicht er.'
      ],
      briefEigen: ['Lieber Vater,', 'was ich dir nicht sagen kann, schreibe ich. Ich bekomme ein Kind, von Leonhard. Er will mich nicht. Ich habe getan, was du fürchtest, und ich habe es nicht gewollt, und beides ist wahr.', 'Deine Klara'],
      frage: 'Der Brief liegt vor dir.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du zerreisst ihn.', kurz: 'Du zerreisst den Brief.', ziel: 'wasser',
          folge: 'Die Schnipsel brennen im Ofen.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Soll ich können, was nicht einmal mein Schulmeister konnte?', s: '58' }],
            warum: 'Im Stück gibt es diesen Brief nicht. Klara trägt ihr Geheimnis allein, und der Vater kann ohnehin nicht lesen (S. 58).' } },
        { id: 'b', label: 'Du legst ihn auf den Tisch.', kurz: 'Du legst den Brief auf den Tisch.', ziel: 'ende_vater', flag: 'briefGelegt',
          folge: 'Du stellst den Leuchter daneben, damit er ihn findet.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'alles, alles kann ich ertragen und hab’s bewiesen, nur nicht die Schande!', s: '65' }],
            warum: 'Ein Brief für einen Vater, der nicht lesen kann, müsste ihm vorgelesen werden. Genau das wollte Klara vermeiden. Für Anton ist die Schande das Schlimmste, und er fürchtet den Ruf bei den Nachbarn (S. 65).' } }
      ]
    },

    karlfaust: {
      art: 'szene', titel: 'Karl hört zu', ort: 'Spät · die Stube', ton: 'nacht', abweichung: true,
      text: [
        'Karl hört zu. Sein Gesicht wird weiss, dann rot, und dann ist er schon an der Tür und nimmt seinen Hut. Er fragt, wo Leonhard wohnt, aber er weiss es längst.',
        'Du rufst ihn, aber er hört dich nicht oder will dich nicht hören. Draussen fällt die Tür ins Schloss.'
      ],
      fund: {
        z: [{ wer: 'Karl', z: 'Wer es auch sei: auf gutes Gelingen!', s: '89' }],
        warum: 'Im Stück droht Karl dem Gerichtsdiener Adam mit Gewalt (S. 89). Er kündigt es nur an, und Klara fragt ihn, ob er das wirklich tun würde. Dass Karl schnell zornig wird, ist also schon im Stück angelegt.'
      },
      weiter: 'ende_karl', weiterLabel: 'Weiterlesen'
    },

    wasser: {
      art: 'dialog', titel: 'Das Glas Wasser', ort: 'Nacht · die Stube', ton: 'nacht',
      text: [
        'Du hast alles erledigt, was im Haus zu tun ist. Der Abendtrank für den Vater steht am Feuer. Du hast die Küchentür hinter dir zugezogen und die Hand einen Moment auf der Klinke gelassen.',
        'Karl singt wieder. Dann sagt er, ohne aufzusehen: «Ein Glas Wasser könntest du mir noch bringen, aber es muss recht frisch sein!»'
      ],
      frage: 'Draussen ist Mondschein. Der Brunnen ist nicht weit.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du gehst, das Wasser zu holen.', kurz: 'Du gehst zum Brunnen.', ziel: 'ende_brunnen',
          folge: 'Du nimmst den Krug und sagst nichts mehr.',
          beleg: { z: [{ wer: 'Klara', z: 'Das Letzte ist getan, des Vaters Abendtrank steht am Feuer.', s: '90' }, { wer: 'Klara', z: 'Ich will es dir vom Brunnen holen!', s: '91' }],
            warum: 'Im Stück räumt Klara noch alles auf, bevor sie geht. «Das Letzte ist getan», sagt sie (S. 90). Sie erledigt bis zuletzt, was man von einer Tochter erwartet, und sagt dann, sie wolle das Wasser vom Brunnen holen (S. 91).' } },
        { id: 'b', label: '«Hol es dir selbst, Karl. Ich warte auf den Vater.»', kurz: 'Du bleibst und wartest auf den Vater.', ziel: 'ende_vater',
          folge: 'Karl zuckt die Schultern. Er hat gesungen, er singt weiter.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Aber ich werde ihr Platz machen, und sie weiß das, ich hab’s ihr gesagt!', s: '94' }],
            warum: 'Im Stück sagt Anton diesen Satz erst ganz am Ende zum sterbenden Friedrich. Friedrich bittet ihn um die Hand darauf, dass er seine Tochter nicht verstossen will. Anton steckt beide Hände in die Tasche und sagt, er werde ihr «Platz machen». Friedrich ist entsetzt (S. 94).' } }
      ]
    },

    /* ---------- Enden ---------- */
    ende_brunnen: {
      art: 'ende', titel: 'Der Brunnen', ort: 'Nacht', ton: 'nacht', ende: 'brunnen',
      text: [
        'Du gehst mit dem Krug hinaus. Der Mond steht hoch, die Gasse ist still. Die Tür zur Stube bleibt hinter dir angelehnt, und Karl singt noch.',
        'Hier endet die Geschichte für dich, und das Stück macht es genauso. Es zeigt nicht, was am Brunnen geschieht. Es zeigt, wie die anderen es erfahren: der Sekretär, Karl und zuletzt der Vater.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Ich verstehe die Welt nicht mehr!', s: '95' }],
        warum: 'Das ist der letzte Satz des Dramas. Er gehört nicht Klara, sondern ihrem Vater, der ihr den Schwur abverlangt hat. Auch jetzt gibt er sich nicht die Schuld, sondern sagt, er verstehe die Welt nicht mehr.'
      },
      hilfe: true,
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_ehe: {
      art: 'ende', titel: 'Der Name', ort: 'Januar', ton: 'nacht', ende: 'ehe', abweichung: true,
      text: [
        'Ihr heiratet im Januar, in einer kleinen Hochzeit. Du trägst das Kleid deiner Mutter, die Ärmel hat man enger genäht. Leonhard spricht nur mit dir, wenn Gäste dabei sind.',
        'Du hast, worum du gebeten hast, nämlich einen Namen, ein Dach und einen Mann, der dich nicht fragt, ob du ihn liebst. Du hast auch gehalten, was du versprochen hast, und schweigst. Der Vater schläft ruhig. Er hat nie erfahren, wie ernst seine Drohung genommen wurde.',
        'Friedrich ist abgereist, ohne sich zu verabschieden. Es ist eine Lösung, und sie sieht aus wie das, was du Leonhard damals angeboten hast.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'ob ich dich liebe, ob ich dich nicht liebe, nie sollst du’s erfahren!', s: '80' }],
        warum: 'Im Stück kommt diese Ehe nie zustande. Klara beschreibt aber selbst, wie sie sie sich vorstellt: Sie würde für ihn arbeiten und schweigen (S. 80). Selbst mit einem Ja von Leonhard hätte sie also nur den Namen gerettet.'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_vater: {
      art: 'ende', titel: 'Platz machen', ort: 'Später Abend', ton: 'nacht', ende: 'vater', abweichung: true,
      text: [
        { wenn: 'briefGelegt', t: 'Der Brief liegt auf dem Tisch. Der Vater kommt spät heim, dreht ihn um und kann nichts damit anfangen. Er schickt Karl zum Kantor, und zwei Stunden später weiss es die halbe Stadt.' },
        { nicht: 'briefGelegt', t: 'Du wartest. Als der Vater in die Stube tritt, bleibst du stehen und sagst es ihm in einem Satz.' },
        'Er setzt sich und steht wieder auf. Er steckt beide Hände in die Taschen und gibt dir die Hand nicht. Am nächsten Morgen steht die Haustür offen. Er hat dich nicht hinausgeschickt, er hat nur Platz gemacht.',
        'Draussen redet die Stadt schon. Eine Frau ohne Mann und ohne Namen hat hier nicht viele Türen, die ihr offenstehen. Die des Vaters ist zu, und einen Ehemann gibt es nicht. Du bist am Leben, aber ob das reicht, ist eine andere Frage.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Aber ich werde ihr Platz machen', s: '94' }],
        warum: 'Im Stück sagt Anton diesen Satz kurz bevor Karl vom Brunnen berichtet. Mit «Platz machen» meint er wohl, dass er Klara aus dem Haus weisen würde. Ganz einfach ist es nicht, denn Anton sagt im Stück auch, er habe ihr nicht Unrecht tun wollen («Hätt ich ihr nicht Unrecht getan?», S. 94).'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_karl: {
      art: 'ende', titel: 'Karls Faust', ort: 'Am Morgen', ton: 'nacht', ende: 'karl', abweichung: true,
      text: [
        'Am Morgen redet die Stadt über nichts anderes. Vor Leonhards Haus gab es eine Schlägerei, und der Sohn des Tischlers steht vor dem Bürgermeister. Dieselben Gerichtsdiener sind wieder im Haus, zum zweiten Mal in kurzer Zeit.',
        'Der Vater erfährt alles innerhalb einer Stunde, erst was dein Bruder getan hat, dann warum. Er sagt nur: «Beide.» Dann sitzt er an der Hobelbank, und niemand bringt Arbeit.',
        'Du hast weder Karl noch dich gerettet. Du hast ihm nur einen Grund gegeben, um loszuschlagen.'
      ],
      fund: {
        z: [{ wer: 'Karl', z: 'Hat man ihn nicht schon oft angefallen?', s: '89' }],
        warum: 'Karl will im Stück zur See und fort vom Haus (S. 89). Dass er Gewalt androht, gehört zu seiner Wut auf die Zustände. Verändern kann er sie damit nicht.'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    aufloesung: { art: 'aufloesung', titel: 'Auflösung', ort: 'Am Ende', ton: 'nacht' }
  },

  /* ---------- Auflösung ---------- */
  aufloesung: {
    entscheidungen: ['leonhard1', 'brief', 'schwur', 'sekretaer', 'leonhard2', 'nein', 'heim', 'wasser'],
    enden: {
      brunnen: { titel: 'Der Brunnen', zeile: 'Du bist dem Stück bis zum letzten Satz gefolgt.', deutung: 'Du bist Hebbels Klara gefolgt. Das Stück nennt sich «bürgerliches Trauerspiel». Eine Familie geht an den eigenen Regeln zugrunde, und die meisten Beteiligten meinen es nicht böse.' },
      ehe: { titel: 'Der Name', zeile: 'Du hast ein Ja bekommen, aber nur mit der Pistole.', deutung: 'Das ist die Lösung, die das Stück nicht zulässt. Sie bringt Klara genau dorthin, wo sie sich selbst hingestellt hat, in ein Leben, in dem sie schweigt. Ein erzwungenes Ja rettet den Namen, aber nicht die Frau.' },
      vater: { titel: 'Platz machen', zeile: 'Du hast dem Vater die Wahrheit gesagt, und er hat getan, was er angekündigt hatte.', deutung: 'Ehrlichkeit nützt wenig gegen einen Vater, dem die Ehre so wichtig ist. Er kann kaum anders, und genau das will Hebbel zeigen.' },
      karl: { titel: 'Karls Faust', zeile: 'Du hast den Bruder zu Hilfe gerufen. Er hat geholfen, wie er kann.', deutung: 'Auch der Sohn, der ausbrechen will, antwortet mit Gewalt. Wer die Ehre mit Fäusten verteidigt, bleibt in der Welt der Ehre.' }
    },
    stueck: 'Hebbel hat Klara keinen Ausweg gelassen. Wohin du sie auch geführt hast, überall galt dieselbe Moral. Der Vater hält seine Ehre für wichtiger als seine Tochter, Leonhard denkt an seine Karriere, Friedrich liebt sie und kommt doch nicht über die Schande hinweg, und Karl antwortet mit Wut. Auch Klara selbst misst sich an diesen Regeln. Die meisten handeln nicht aus Bosheit, sondern so, wie es in ihrer Stadt üblich ist.',
    these: 'Klaras Entscheidungen werden alle von Menschen beurteilt, die dieselbe bürgerliche Moral anwenden. Deshalb hat sie im Stück keinen Ausweg.',
    fragen: [
      'Welche deiner Entscheidungen war am schwersten, und warum fällt sie im Stück anders?',
      'Welche Figur hätte etwas ändern können, und was hätte sie dafür aufgeben müssen? Belege mit Textstellen.',
      'Ist der Vater Täter oder selbst Opfer derselben Moral? Wo im Text zeigt sich das?',
      'Verändert sich dein Urteil über Klara, wenn du ihre Entscheidungen selbst getroffen hast?',
      'Welche Aussagen dieser Geschichte haben wir geprüft, welche nur übernommen?'
    ]
  }
};
