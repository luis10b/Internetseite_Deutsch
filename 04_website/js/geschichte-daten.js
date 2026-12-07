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
        'Mutter steht mitten im Raum und trägt ihr Hochzeitskleid. Du hast es seit Jahren nicht gesehen. Es roch immer nach Lavendel und Truhe, und sie hat es nie angezogen, weil sie sagt, es sei jetzt ihr Leichenkleid. Heute passt es ihr, als wäre es gestern genäht worden.',
        'Sie ist seit ein paar Tagen wieder auf den Beinen. Sie geht zum Abendmahl und möchte dabei weiss sein. In der Krankheit hat sie dich ein gutes Gemüt genannt.',
        'In dir liegt etwas, das sie nicht wissen darf. Es liegt dort seit vierzehn Tagen, seit dem Abend in der Laube, und es wird nicht kleiner.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'mein Brautkleid ist’s nicht mehr, es ist nun mein Leichenkleid, und damit soll man nicht spielen', s: '35' }],
        warum: 'Hebbel eröffnet das Stück mit einem Gegenstand. Hochzeit und Tod hängen am selben Stoff: Für eine Frau dieser Stadt ist das Kleid der Anfang ihres Lebens und zugleich das Tuch, in dem man sie begräbt. Mehr Wege sind im Stoff nicht vorgesehen.'
      },
      weiter: 'leonhard1'
    },

    leonhard1: {
      art: 'dialog', titel: 'Leonhard', ort: 'Kurz darauf · die Stube', ton: 'tag',
      text: [
        'Du denkst an die Laube. An die Bank, den Mond, der hinter Wolken verschwand, und an den Rosenbusch, der dein Kleid festhielt, als du wegrennen wolltest. Seitdem trägst du etwas mit dir, das zu Hause niemand weiss und das nicht mehr lange verborgen bleibt.',
        'Leonhard tritt ein. Vierzehn Tage hat er sich nicht blicken lassen, jetzt ist er guter Dinge. «Ich habe die Stelle», sagt er, «ich bin Kassierer.» Er will heute noch bei deinem Vater um dich anhalten. «Ist dir’s nicht recht?»'
      ],
      frage: 'Was sagst du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Mein Tod wär’s, wenn ich nicht bald dein Weib würde.»', kurz: 'Du sagst Ja, weil du musst.', ziel: 'mutter',
          folge: 'Er nickt, als hätte er nichts anderes erwartet.',
          beleg: { z: [{ wer: 'Klara', z: 'Nicht recht? Mein Tod wär’s, wenn ich nicht bald dein Weib würde', s: '43' }],
            warum: 'Fast wortgleich sagt es Klara im Stück. Nach der Nacht in der Laube hängt ihre Ehre an Leonhard. Ein Mädchen gilt in dieser Stadt als anständig, solange sie ein Mann zur Frau nimmt, und sie braucht dieses «Ja» schnell, bevor man ihr etwas ansieht.' } },
        { id: 'b', label: '«Nein. Ich will dich nicht heiraten.»', kurz: 'Du sagst Nein.', ziel: 'mutter',
          folge: 'Er lächelt. Das hat er schon einmal gehört, und er weiss, was es kostet.',
          beleg: { z: [{ wer: 'Leonhard', z: 'Will sie mein Weib werden, so weiß sie, dass sie nichts wagt. Sagt sie Nein, so –', s: '42' }, { wer: 'Klara', z: 'O mein Gott, an diesen Menschen bin ich gekettet!', s: '45' }],
            warum: 'Das Nein ist im Stück schon gesprochen worden, damals in der Laube. Leonhard hat es als Probe gemeint, und danach gehört Klaras Nein ihm nicht mehr. Wer in dieser Welt Nein sagt, sagt es mit der Ehre, und die hat sie hergegeben.' } }
      ]
    },

    mutter: {
      art: 'still', titel: 'Mittag', ort: 'Am selben Tag', ton: 'tag',
      text: [
        'Gegen Mittag klingelt es. Zwei Männer im roten Rock mit blauen Aufschlägen, einer hat den Hut aufbehalten. Der andere hält ein Papier hoch. Dein Bruder, sagt er. Juwelen. Haussuchung.',
        'Mutter sagt nur: Jesus. Dann fällt sie, und das weisse Kleid breitet sich auf dem Boden aus, ohne ein Geräusch.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Gute Nacht, Therese! Du starbst, als du’s hörtest!', s: '58' }],
        warum: 'Die Mutter stirbt am Verdacht. Es gibt noch keinen Beweis und kein Urteil, und das Gerede reicht, um eine Familie zu treffen. Hebbel zeigt damit früh, wie wenig es in dieser Stadt braucht, damit der gute Ruf kippt.'
      },
      weiter: 'brief'
    },

    brief: {
      art: 'brief', titel: 'Der Brief', ort: 'Wenige Minuten später', ton: 'tag',
      text: [
        'Eine Magd bringt einen Brief. Du kennst die Schrift. Er ist höflich und kurz, so wie Menschen schreiben, die etwas loswerden wollen. Leonhard sagt sich von dir los, am Tag, an dem deine Mutter stirbt.',
        'Der Vater kann ihn nicht lesen, aber er hat verstanden. «Lass ihn!», sagt er. Du sagst, du könntest nicht. «Kannst nicht? Kannst nicht? Was ist das? Bist du –» Er spricht nicht zu Ende. Er sieht dich an und wartet.'
      ],
      brief: { wer: 'Leonhard', z: 'Ich als Kassierer – Dein Bruder – Dieb – sehr leid – aber ich kann nicht umhin, aus Rücksicht auf mein Amt –', s: '75' },
      frage: 'Der Satz hängt im Raum. Was tust du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du weichst aus: «Vater, Er ist schrecklich!»', kurz: 'Du schweigst über dein Geheimnis.', ziel: 'schwur',
          folge: 'Er nimmt dein Ausweichen als Antwort.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Kannst nicht? Kannst nicht? Was ist das? Bist du –', s: '59' }, { wer: 'Klara', z: 'Vater, Er ist schrecklich!', s: '59' }],
            warum: 'Klara spricht das Wort das ganze Stück lang nie aus. Das Geheimnis ist bei Hebbel keine Mitteilung, es liegt als Druck unter allem, was sie sagt. Das Publikum versteht es, die Figuren im Raum dürfen es nicht verstehen.' } },
        { id: 'b', label: 'Du sagst es ihm: Du bekommst ein Kind von Leonhard.', kurz: 'Du sagst es dem Vater.', ziel: 'schwur', flag: 'vaterWeiss',
          folge: 'Er sagt eine Weile nichts. Dann wird seine Stimme sehr sanft.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'oder sag mir, es kommt mir so vor, dass du’s schon bist!', s: '60' }, { wer: 'Meister Anton', z: 'alles, alles kann ich ertragen und hab’s bewiesen, nur nicht die Schande!', s: '65' }],
            warum: 'Dein Vater ahnt es längst, er will das Wort nur nicht hören. Dass du es aussprichst, ändert die Lage nicht, sondern macht sie amtlich. Für ihn zählt, was die Nachbarn sehen werden, und nicht, was dir geschehen ist.' } }
      ]
    },

    schwur: {
      art: 'zeit', titel: 'Der Schwur', ort: 'Neben der Toten', ton: 'abend', zeit: 12, zeitOption: 'a',
      text: [
        'Er kniet neben ihr nieder. Das weisse Kleid liegt um sie wie ein Tuch, das niemand mehr glatt streicht.',
        { wenn: 'vaterWeiss', t: 'Er weiss jetzt, was du ihm gesagt hast, und er spricht es nicht aus. Er will etwas anderes von dir.' },
        { nicht: 'vaterWeiss', t: 'Er ahnt, was du ihm nicht gesagt hast, und er spricht es nicht aus. Er will etwas anderes von dir.' },
        '«Fass die Hand der Toten», sagt er, «und schwöre mir, dass du bist, was du sein sollst.» Mutters Hand ist noch warm.'
      ],
      frage: 'Er wartet nicht lange.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Ich schwöre dir, dass ich dir nie Schande machen will.»', kurz: 'Du schwörst.', ziel: 'sonne',
          folge: 'Er setzt den Hut auf. «Es ist schönes Wetter», sagt er.',
          beleg: { z: [{ wer: 'Klara', z: 'Ich – schwöre – dir – dass – ich – dir – nie – Schande – machen – will!', s: '60' }],
            warum: 'Im Stück zerfällt der Satz in einzelne Wörter, so spricht ein Kind ein Gedicht, dessen Sinn es nicht fasst. Der Vater verlangt den Schwur, weil bei ihm die Ehre vor der Tochter kommt: Sie soll bürgen für den Namen, den ihr Bruder beschädigt hat.' } },
        { id: 'b', label: '«Das kann ich nicht schwören, Vater.»', kurz: 'Du verweigerst den Schwur.', ziel: 'sonne', flag: 'verweigert',
          folge: 'Seine Hand lässt die deine los. Er antwortet nicht, aber er vergisst es auch nicht.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'halte du deinen Schwur, damit ich den meinigen nicht zu halten brauche!', s: '66' }],
            warum: 'Dein Nein ändert nichts. Der Vater hat seinen eigenen Schwur, und der bindet auch dich, ob du schwörst oder nicht. Im Stück sagt er es am nächsten Nachmittag, und es klingt, als hätte sie längst zugestimmt.' } }
      ]
    },

    /* ---------- Akt II ---------- */
    sonne: {
      art: 'monolog', titel: 'Der Nachmittag', ort: 'Am nächsten Tag · die leere Stube', ton: 'abend',
      text: [
        'Das Haus ist leer. Der Vater ist ins Gebirge gegangen, zum Holzhändler, dem einzigen, der noch nichts weiss, weil er taub ist. Du räumst Teller ab, die niemand angerührt hat.',
        'Draussen liegt die Sonne auf der Gasse, Kinder greifen nach ihr, die Blumen wachsen weiter. Alles lebt, denkst du, alles will leben.',
        'Dann kommt Kaufmann Wolfram: Die Juwelen sind wieder da, seine Frau hat sie versteckt. Karl ist unschuldig. Du wartest auf die Erleichterung. «Nun sollt’ ich mich freuen!», denkst du. Sie kommt nicht.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Alles lebt, alles will leben', s: '66' }, { wer: 'Klara', z: 'Nun sollt’ ich mich freuen!', s: '70' }],
        warum: 'Der Bruder ist frei, und für Klara ändert das nichts. Ihre Not hat mit dem Diebstahl nichts zu tun. Hebbel legt hier zwei Katastrophen übereinander, ohne dass die eine die andere löst.'
      },
      weiter: 'sekretaer'
    },

    sekretaer: {
      art: 'dialog', titel: 'Friedrich', ort: 'Spätnachmittag · die Stube', ton: 'abend',
      text: [
        'Es klopft nicht. Friedrich, der Sekretär, steht in der Stube, und zuerst redet er nur: über die Schränke, an denen ihr als Kinder den Zucker gesucht habt, über Bücher, über das Wetter. Er redet, weil er etwas sagen will und nicht weiss, wie.',
        'Dann sagt er, dass dein Bruder heute Abend nach Hause kommt. Und dann ohne Umweg: «Klara, werde mein Weib.» Er schaffe dir dein Wort zurück.',
        'Es ist der, den du immer gemeint hast. Er hält dir eine Tür auf, und sie führt hinaus.'
      ],
      frage: 'Was antwortest du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Ich muss zu Leonhard.»', kurz: 'Du gehst zu Leonhard.', ziel: 'gang',
          folge: 'Friedrich fragt nicht weiter. Das ist das Schlimmste: Er versteht schon.',
          beleg: { z: [{ wer: 'Klara', z: 'Zu Leonhard, wohin denn sonst! Nur den einen Weg hab ich auf dieser Welt noch zu machen!', s: '74' }],
            warum: 'Klara kennt keinen anderen Weg, weil sie sich keinen erlauben darf. Ihr Wort an Leonhard ist ihre Schuld, und die will sie bezahlen, bevor sie etwas für sich will. Friedrichs Angebot ist ehrlich, aber das Geheimnis bleibt, wen auch immer sie heiratet.' } },
        { id: 'b', label: '«Ja, Friedrich.»', kurz: 'Du sagst Ja zu Friedrich.', ziel: 'wenn',
          folge: 'Für einen Augenblick glaubst du es.',
          beleg: { z: [{ wer: 'Friedrich', z: 'Klara, werde mein Weib!', s: '74' }],
            warum: 'Das Stück spielt diesen Ausgang kurz an und nimmt ihn zurück. Der nächste Absatz zeigt, wie.' } }
      ]
    },

    wenn: {
      art: 'wenn', titel: 'Was wäre, wenn …', ort: 'Ein Gedanke, kein Geschehen', ton: 'abend', abweichung: true,
      text: [
        'Stell dir vor, du hättest Ja gesagt.',
        'Er würde dich küssen wollen, und du würdest sagen: nicht für ewig, nur damit ich nicht umfalle. Du würdest dich an ihn lehnen. Ein paar Atemzüge lang wäre es ein Ausgang.',
        'Dann käme die Frage, die du dir selbst schon gestellt hast: Was war zwischen dir und Leonhard? Du würdest es ihm sagen. Er würde nicht schreien. Er würde dich an sich ziehen und «Ärmste» sagen, und in diesem Wort läge alles. Darüber kann kein Mann weg.',
        'Und du? Du würdest dich fragen, ob du es selbst könntest. Die Antwort kennst du schon.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Nein, darüber kann kein Mann weg! Und wenn – Könntest du selbst darüber hinweg?', s: '76' }, { wer: 'Klara', z: 'Du müsstest dich selbst einriegeln in deine Hölle, wenn man dir von außen die Tore öffnen wollte', s: '77' }],
        warum: 'Hebbel verwirft diesen Ausgang von innen. Es ist nicht allein Friedrich, der nicht darüber hinwegkommt: Klara hat die Massstäbe der Stadt so tief gelernt, dass sie sich selbst einsperrt, auch wenn man ihr von aussen die Tür aufmacht.'
      },
      weiter: 'gang', weiterLabel: 'Du schiebst den Gedanken weg'
    },

    gang: {
      art: 'still', titel: 'Der Weg', ort: 'Abend · die Gassen', ton: 'nacht',
      text: [
        'Du nimmst den Brief, mehr nicht. Die Gassen sind leer, die Läden zu. Auf dem Weg zu Leonhard liegen drei Brunnen. Du gehst an allen vorbei, ohne den Blick zu heben.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'Drei Brunnen triffst du auf dem Weg zu ihm', s: '77' }, { wer: 'Klara', z: 'Bleib ich etwa zu lange weg, wenn ich abends zum Brunnen gehe, dass du Grund zum Verdacht hast?', s: '38' }],
        warum: 'Der Brunnen gehört zu den wenigen Orten, an die eine Tochter abends allein gehen darf. Hebbel stellt ihn gleich in der ersten Szene als Alltag hin, damit er am Schluss nichts Neues mehr sein muss.'
      },
      weiter: 'leonhard2'
    },

    /* ---------- Akt III ---------- */
    leonhard2: {
      art: 'dialog', titel: 'Bei Leonhard', ort: 'Nacht · sein Zimmer', ton: 'nacht',
      text: [
        'Sein Zimmer ist aufgeräumt. Akten, Tinte, ein Stuhl, auf den man sich nicht setzen soll. Er sieht kaum auf: «Du kommst vielleicht für deinen Vater und willst die Steuer bezahlen!»',
        'Du legst den Brief auf den Tisch. Er liest ihn mit grossem Ernst und findet ihn vernünftig: Ein Mann in seiner Stellung könne nicht in eine Familie heiraten, zu der dein Bruder gehört. Du sagst, dein Bruder sei freigesprochen. Du sagst, dein Vater habe etwas geschworen. «Heirate mich!»',
        'Er lässt sich Zeit. Dann fragt er, fast sanft: «Kannst du schwören, dass du mich liebst?»'
      ],
      frage: 'Was antwortest du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: '«Nein, das kann ich nicht schwören.»', kurz: 'Du sagst ihm die Wahrheit.', ziel: 'nein',
          folge: 'Er hört es und nickt, wie man bei einem Preis nickt.',
          beleg: { z: [{ wer: 'Klara', z: 'Nein, das kann ich nicht schwören! Aber dies kann ich schwören: ob ich dich liebe, ob ich dich nicht liebe, nie sollst du’s erfahren!', s: '80' }],
            warum: 'Klara lügt auch jetzt nicht. Sie bietet etwas an, das die Liebe ersetzen soll: Arbeit, Schweigen, Dienst. Es ist das Angebot, sich selbst abzuschaffen, und es zeigt, wie wenig eine Frau hier zu bieten hat ausser Unterwerfung.' } },
        { id: 'b', label: '«Ja. Ich liebe dich.»', kurz: 'Du lügst.', ziel: 'nein',
          folge: 'Er lächelt dünn. Es kostet ihn nichts, dir zu glauben.',
          beleg: { z: [{ wer: 'Leonhard', z: 'ich habe schon ein Wort gegeben und eins empfangen', s: '82' }],
            warum: 'Die Frage ist ein Vorwand, er hat sich längst anders entschieden. Ob du ja oder nein sagst, ändert nichts, weil Leonhard nicht nach Liebe fragt, sondern nach einem Grund, dich ohne Mühe wegzuschicken.' } },
        { id: 'c', label: '«Ich sage dem Bürgermeister, was du getan hast.»', kurz: 'Du drohst ihm.', ziel: 'nein',
          folge: 'Für einen Moment hat er Angst. Dann fällt ihm ein, wer ihm glauben wird.',
          beleg: { z: [{ wer: 'Leonhard', z: 'aber du wirst einsehen – mit dem Bürgermeister ist nicht zu spaßen!', s: '82' }],
            warum: 'Der Bürgermeister steht auf seiner Seite, und der Kassierer hat das Amt und den Onkel. Die Tischlertochter hat nur ihr Wort, und das hat in dieser Stadt kein Gewicht. Leonhard darf lügen, Klara muss schweigen.' } }
      ]
    },

    nein: {
      art: 'szene', titel: 'Seine Antwort', ort: 'Nacht · sein Zimmer', ton: 'nacht',
      text: [
        'Seine Antwort kommt höflich. Er habe sich in diesen acht Tagen gebunden, ein Wort gegeben, eins empfangen, und das Recht dazu habe er gehabt, denn du hast nicht widersprochen. Mit dem Bürgermeister sei nicht zu spassen. Er bedaure es sehr.',
        'Dann kommt der Satz, auf den du nicht gefasst warst: Dein Vater sei allein schuld. Das könntest du ihm ruhig ins Gesicht sagen. Wer die Aussteuer seiner Tochter wegschenke, dürfe sich nicht wundern. Er bietet sogar an, mit ihm zu reden. Er habe den Mut.',
        'Du richtest dich auf. «Ich danke dir», sagst du, «wie ich einer Schlange danken würde, die mich umknotet hätte und mich von selbst wieder ließe.» Du sagst es leise, ohne Zorn. Sie lässt dich los, weil ihr eine andere Beute lockt.',
        'Die Tür ist offen. Leonhard steht da und ist für einen Augenblick unsicher, als zweifle er an seiner eigenen Rechnung.'
      ],
      frage: 'Gehst du?',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du gehst.', kurz: 'Du gehst.', ziel: 'heim',
          folge: 'Hinter dir fällt nichts zu. Es bleibt einfach offen.',
          beleg: { z: [{ wer: 'Klara', z: 'Fort von hier! Der Mensch kann sprechen!', s: '84' }, { wer: 'Klara', z: 'Ich danke dir, wie ich einer Schlange danken würde', s: '83' }],
            warum: 'Klara geht, weil ihr gegen die Unterwerfung nur noch die Würde bleibt: Sie dankt ihm und lässt ihn stehen. Es ist ihr stärkster Auftritt im Stück, und Hebbel führt sie damit nicht in die Rettung, sondern aus der Tür.' } },
        { id: 'b', label: 'Du bleibst stehen und wartest.', kurz: 'Du bleibst stehen.', ziel: 'pistolen',
          folge: 'Leonhard sagt etwas vor sich hin. Dann klopft jemand, ohne zu klopfen.',
          beleg: { z: [{ wer: 'Leonhard', z: 'Ich muss! Ich muss sie heiraten!', s: '84' }, { wer: 'Leonhard', z: 'Ich muss ihr nach!', s: '84' }],
            warum: 'Leonhard schwankt im Stück tatsächlich, aber nur, weil ihn das Gerede stört, und in dem Moment ist Klara fort. Wärst du geblieben, hätte keine Einsicht ihn bewegt. Das wirklich Entscheidende im nächsten Schritt wäre Gewalt.' } }
      ]
    },

    pistolen: {
      art: 'szene', titel: 'Zwei Pistolen', ort: 'Nacht · sein Zimmer', ton: 'nacht', abweichung: true,
      text: [
        'Du bleibst. Leonhard geht auf und ab und redet mit sich selbst. Dann geht die Tür, und Friedrich steht im Raum, bleich und ruhig. Er hat zwei Pistolen. «Einer von uns beiden muss sterben.»',
        'Leonhard wird weiss. Er ruft, wenn es des Mädchens wegen sei, er könne sie ja heiraten. Noch heute Abend verlobe er sich mit ihr. Du hast bekommen, was du verlangt hast, in einem Satz, aus einem Mund, der zittert.',
        'Friedrich sieht dich an. Er sagt nichts. Er legt die Pistolen auf den Tisch und geht, ohne sich umzudrehen.'
      ],
      fund: {
        z: [{ wer: 'Leonhard', z: 'Noch heut Abend verlobe ich mich mit ihr!', s: '86' }, { wer: 'Friedrich', z: 'Das tu ich, oder keiner.', s: '86' }],
        warum: 'Im Stück sagt Leonhard den Satz auch, aus Todesangst, und Friedrich lehnt ab. Er will keine erzwungene Ehe, er will Rache. Hebbel zeigt, was ein Ja von Leonhard wert wäre: Es gilt nur, solange eine Pistole auf ihn zeigt.'
      },
      weiter: 'ende_ehe', weiterLabel: 'Weiterlesen'
    },

    heim: {
      art: 'szene', titel: 'Zu Hause', ort: 'Spät · die Stube', ton: 'nacht',
      text: [
        'Zu Hause brennt Licht. Karl sitzt am Tisch, frei, lauter als sonst, ein Glas in der Hand. Er sieht den Brief in deiner Hand und hat ihn dir abgenommen, bevor du etwas sagen kannst. Er liest ihn. «Kerl, den Arm, der das schrieb, schlag ich dir lahm!»',
        'Dann kippt sein Ton. Er redet vom Vater, der nie an seiner Schuld gezweifelt habe. «Ich möcht ihn sehen, wenn du ein Weiberschicksal hättest!» Er lacht, er meint es nicht gegen dich. Morgen will er zur See, und er singt schon davon.',
        'Der Vater kommt erst später. Es liegt Papier in der Schublade der Mutter, und dein Bruder ist noch hier.'
      ],
      frage: 'Was tust du?',
      stueck: 'b',
      optionen: [
        { id: 'a', label: 'Du sagst Karl alles.', kurz: 'Du sagst es Karl.', ziel: 'karlfaust', flag: 'karlWeiss',
          folge: 'Er stellt das Glas ab. Er sagt kein Wort.',
          beleg: { z: [{ wer: 'Karl', z: 'Kerl, den Arm, der das schrieb, schlag ich dir lahm!', s: '88' }, { wer: 'Karl', z: 'so fluche nicht auf den Mörder!', s: '89' }],
            warum: 'Karl hilft, wie er immer hilft: mit Zorn. Er ist kein schlechter Bruder, aber er kennt nur die Sprache, in der Männer hier ihre Ehre verteidigen. Im Stück richtet er sie gegen den Gerichtsdiener, und Klara weiss das.' } },
        { id: 'b', label: 'Du setzt an und sagst es doch nicht.', kurz: 'Du schweigst auch vor Karl.', ziel: 'wasser',
          folge: '«Das Vaterunser», sagst du. Er schaut dich an und lässt es gelten.',
          beleg: { z: [{ wer: 'Klara', z: 'Bruder! Bruder! – Hilf mir –', s: '91' }, { wer: 'Karl', z: 'Was hast du?', s: '91' }, { wer: 'Klara', z: 'Das Vaterunser!', s: '91' }],
            warum: 'Klara ruft nach Hilfe, bevor sie einen Namen für ihre Not hat, und im nächsten Satz nimmt sie den Ruf zurück. Das Stück zeigt, wie ein Mensch mitten im Satz die Tür wieder schliesst, weil niemand da ist, der hindurchdürfte.' } },
        { id: 'c', label: 'Du schreibst dem Vater, was du ihm nicht sagen kannst.', kurz: 'Du schreibst dem Vater.', ziel: 'briefschreiben',
          folge: 'Du holst Feder und Papier und setzt dich ans Fenster.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Soll ich können, was nicht einmal mein Schulmeister konnte?', s: '58' }],
            warum: 'Dieser Weg steht im Stück nicht offen: Der Vater kann nicht lesen, und das sagt Hebbel schon im ersten Akt. Was Klara ihm schreiben würde, ginge durch fremde Münder zu ihm.' } }
      ]
    },

    briefschreiben: {
      art: 'brief', titel: 'Der Brief an den Vater', ort: 'Spät · am Fenster', ton: 'nacht', abweichung: true,
      text: [
        'Du schreibst langsam. Du streichst nichts durch, denn Streichen heisst, dass man Zeit hat.',
        'Dann fällt dir ein, was du in dieser Stunde schon weisst: Der Vater kann nicht lesen. Es müsste ihm jemand vorlesen, der Kantor, der Pfarrer, Karl. Der erste, der es erführe, wäre nicht er.'
      ],
      briefEigen: ['Lieber Vater,', 'was ich dir nicht sagen kann, schreibe ich. Ich bekomme ein Kind, von Leonhard. Er will mich nicht. Ich habe getan, was du fürchtest, und ich habe es nicht gewollt, und beides ist wahr.', 'Deine Klara'],
      frage: 'Der Brief liegt vor dir.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du zerreisst ihn.', kurz: 'Du zerreisst den Brief.', ziel: 'wasser',
          folge: 'Die Schnipsel brennen im Ofen schneller, als du denkst.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Soll ich können, was nicht einmal mein Schulmeister konnte?', s: '58' }],
            warum: 'Im Stück gibt es keinen Brief. Der Vater würde ihn nicht selbst lesen können, und jedes Wort ginge zuerst zu einem Fremden. Wer so ein Geheimnis hat, trägt es ohne Schrift.' } },
        { id: 'b', label: 'Du legst ihn auf den Tisch.', kurz: 'Du legst den Brief auf den Tisch.', ziel: 'ende_vater', flag: 'briefGelegt',
          folge: 'Du stellst den Leuchter daneben, damit er ihn sieht.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'alles, alles kann ich ertragen und hab’s bewiesen, nur nicht die Schande!', s: '65' }],
            warum: 'Ein Brief für einen Vater, der nicht lesen kann, wird zu Gerede, noch bevor er gelesen ist. Der Vater würde ihn vorlesen lassen, und aus der Schande wäre ein Tischgespräch geworden.' } }
      ]
    },

    karlfaust: {
      art: 'szene', titel: 'Karl hört zu', ort: 'Spät · die Stube', ton: 'nacht', abweichung: true,
      text: [
        'Karl hört zu. Sein Gesicht wird weiss, dann rot, und dann ist er an der Tür, mit dem Hut, den er sonst nie aufsetzt. Er fragt, wo Leonhard wohnt, aber er weiss es.',
        'Du rufst ihn. Er hört dich nicht, oder er will nicht. Draussen schlägt eine Tür. Die Suppe auf dem Herd kocht über.'
      ],
      fund: {
        z: [{ wer: 'Karl', z: 'Wer es auch sei: auf gutes Gelingen!', s: '89' }],
        warum: 'Im Stück plant Karl Gewalt gegen den Gerichtsdiener Adam, und niemand hält ihn auf. Dass er bereit ist zu schlagen, zeigt Hebbel früh, und es passt zu einem Haus, in dem die Ehre mit der Faust verteidigt wird.'
      },
      weiter: 'ende_karl', weiterLabel: 'Weiterlesen'
    },

    wasser: {
      art: 'dialog', titel: 'Das Glas Wasser', ort: 'Nacht · die Stube', ton: 'nacht',
      text: [
        'Du hast getan, was im Haus zu tun ist. Der Abendtrank für den Vater steht am Feuer. Du hast die Küchentür hinter dir zugezogen und einen Moment lang die Hand auf der Klinke gelassen.',
        'Karl singt wieder. Dann sagt er, ohne aufzusehen: «Ein Glas Wasser könntest du mir noch bringen, aber es muss recht frisch sein!»'
      ],
      frage: 'Draussen ist Mondschein. Der Brunnen ist nicht weit.',
      stueck: 'a',
      optionen: [
        { id: 'a', label: 'Du gehst, das Wasser zu holen.', kurz: 'Du gehst zum Brunnen.', ziel: 'ende_brunnen',
          folge: 'Du nimmst den Krug und sagst nichts mehr.',
          beleg: { z: [{ wer: 'Klara', z: 'Das Letzte ist getan, des Vaters Abendtrank steht am Feuer.', s: '90' }, { wer: 'Klara', z: 'Ich will es dir vom Brunnen holen!', s: '91' }],
            warum: 'Klara geht als Tochter: Das Haus ist in Ordnung, das Wasser wird geholt. Hebbel lässt sie auch im letzten Gang tun, was man von einem Mädchen erwartet. Die Regeln, die sie in die Enge getrieben haben, sind dieselben, nach denen sie sich bis zuletzt richtet.' } },
        { id: 'b', label: '«Hol es dir selbst, Karl. Ich warte auf den Vater.»', kurz: 'Du bleibst und wartest auf den Vater.', ziel: 'ende_vater',
          folge: 'Karl zuckt die Schultern. Er hat gesungen, er singt weiter.',
          beleg: { z: [{ wer: 'Meister Anton', z: 'Aber ich werde ihr Platz machen, und sie weiß das, ich hab’s ihr gesagt!', s: '94' }],
            warum: 'Der Vater hat dir längst gesagt, was er tun wird. Im Stück ist es der Satz, der Friedrich entsetzt, als er ihn hört. Dieser Vater öffnet nachts keine Arme: Er steckt die Hände in die Taschen.' } }
      ]
    },

    /* ---------- Enden ---------- */
    ende_brunnen: {
      art: 'ende', titel: 'Der Brunnen', ort: 'Nacht', ton: 'nacht', ende: 'brunnen',
      text: [
        'Du gehst mit dem Krug hinaus. Der Mond steht hoch, die Gasse ist still. Die Tür zur Stube bleibt hinter dir angelehnt, und Karl singt noch.',
        'Hier hört diese Geschichte für dich auf, und das Stück macht es genauso. Es zeigt nicht, was draussen geschieht. Es zeigt, wer danach in die Stube tritt: ein Bruder, ein Mann, der sich kaum aufrecht hält, und zuletzt der Vater, der als Letzter spricht.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Ich verstehe die Welt nicht mehr!', s: '95' }],
        warum: 'Das ist der letzte Satz des Dramas. Er gehört nicht Klara, sondern dem Mann, der ihr den Schwur abverlangt hat. Er ändert sich nicht einmal jetzt. Er versteht die Welt nicht, die er selbst mit gebaut hat.'
      },
      hilfe: true,
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_ehe: {
      art: 'ende', titel: 'Der Name', ort: 'Januar', ton: 'nacht', ende: 'ehe', abweichung: true,
      text: [
        'Ihr heiratet im Januar. Es ist eine kleine Hochzeit, der Bürgermeister kommt nicht. Du trägst Mutters Kleid, die Ärmel hat man enger genäht. Leonhard spricht mit dir nur, wenn Gäste dabei sind.',
        'Du hast, was du erbeten hast: einen Namen, ein Dach, einen Mann, der dich nicht fragt, ob du ihn liebst. Du hast auch, was du versprochen hast: Du schweigst. Der Vater schläft ruhig. Er hat nie erfahren, wie nah sein Schwur war.',
        'Friedrich ist abgereist, ohne sich zu verabschieden. Es gibt jetzt nur noch dich und diesen Haushalt. Es ist eine Lösung, und sie sieht aus wie das, was du damals im Zimmer angeboten hast.'
      ],
      fund: {
        z: [{ wer: 'Klara', z: 'ob ich dich liebe, ob ich dich nicht liebe, nie sollst du’s erfahren!', s: '80' }],
        warum: 'Hebbel lässt diese Ehe nie zustande kommen. Er lässt Klara aber im Stück ausführlich beschreiben, wie sie wäre, und er macht klar: Selbst ein erreichtes Ja rettet nur den Namen, nicht die Frau.'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_vater: {
      art: 'ende', titel: 'Platz machen', ort: 'Später Abend', ton: 'nacht', ende: 'vater', abweichung: true,
      text: [
        { wenn: 'briefGelegt', t: 'Der Brief liegt auf dem Tisch. Der Vater kommt spät heim, dreht ihn um, hält ihn gegen das Licht und kann nichts damit anfangen. Er schickt Karl zum Kantor. Zwei Stunden später weiss es mehr als eine Familie.' },
        { nicht: 'briefGelegt', t: 'Du wartest. Als der Vater in die Stube tritt, setzt du dich nicht, damit du nicht zitterst. Du sagst es ihm in einem Satz.' },
        'Er setzt sich. Er steht wieder auf. Er steckt beide Hände in die Taschen. Er sagt nicht Nein, er sagt gar nichts, aber er gibt dir die Hand nicht. Am nächsten Morgen steht die Haustür offen. Er hat dich nicht hinausgeschickt, er hat nur Platz gemacht.',
        'Draussen redet die Stadt schon. Eine Frau ohne Mann und ohne Namen hat hier wenige Türen. Die des Vaters ist zu. Die des Ehemanns hat es nie gegeben. Die Kirche öffnet nur denen, die Busse tun. Du bist am Leben. Das Stück rechnet nicht damit, dass das reicht.'
      ],
      fund: {
        z: [{ wer: 'Meister Anton', z: 'Aber ich werde ihr Platz machen', s: '94' }],
        warum: 'Der Satz fällt im Stück, kurz bevor die Nachricht vom Brunnen kommt. Hebbel lässt keinen Vater zu, der seiner Tochter nach der Wahrheit anders begegnet, denn sein Leben hängt an der Ehre. Dass er sie lieben könnte, sagt keiner.'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    ende_karl: {
      art: 'ende', titel: 'Karls Faust', ort: 'Am Morgen', ton: 'nacht', ende: 'karl', abweichung: true,
      text: [
        'Am Morgen ist die Stadt voll davon. Es hat vor Leonhards Haus eine Schlägerei gegeben, und der Sohn des Tischlers steht beim Bürgermeister. Derselbe Bürgermeister, dieselben Gerichtsdiener, zum zweiten Mal in einer Woche.',
        'Der Vater hört alles in einer Stunde: erst, was dein Bruder getan hat, dann, warum. Er sagt nur: «Beide.» Dann sitzt er an der Hobelbank mit der Mütze auf dem Kopf, und niemand bringt Arbeit.',
        'Du hast Karl nicht gerettet und dich nicht. Du hast ihm gegeben, was er längst in der Hand hielt: einen Grund.'
      ],
      fund: {
        z: [{ wer: 'Karl', z: 'Hat man ihn nicht schon oft angefallen?', s: '89' }],
        warum: 'Karl steht im Stück für den Ausweg des Aufbruchs: Er will zur See, er will schlagen. Beides führt weg vom Haus, nicht aus der Moral. Seine Gewalt trifft am Ende dieselbe Familie, deren Ehre er zu verteidigen meint.'
      },
      weiter: 'aufloesung', weiterLabel: 'Zur Auflösung'
    },

    aufloesung: { art: 'aufloesung', titel: 'Auflösung', ort: 'Am Ende', ton: 'nacht' }
  },

  /* ---------- Auflösung ---------- */
  aufloesung: {
    entscheidungen: ['leonhard1', 'brief', 'schwur', 'sekretaer', 'leonhard2', 'nein', 'heim', 'wasser'],
    enden: {
      brunnen: { titel: 'Der Brunnen', zeile: 'Du bist dem Stück bis zum letzten Satz gefolgt.', deutung: 'Du bist Hebbels Klara gefolgt. Das Stück nennt sich «bürgerliches Trauerspiel»: Eine Familie geht an den eigenen Regeln zugrunde, und keine dieser Regeln ist böse gemeint.' },
      ehe: { titel: 'Der Name', zeile: 'Du hast ein Ja gewonnen. Es kam mit der Pistole.', deutung: 'Das ist die Lösung, die das Stück nicht zulässt, und sie bringt Klara genau dorthin, wo sie sich selbst hingestellt hat: in ein Leben, in dem sie schweigt. Ein erzwungenes Ja rettet den Namen, nicht die Frau.' },
      vater: { titel: 'Platz machen', zeile: 'Du hast dem Vater die Wahrheit gesagt, und er hat getan, was er angekündigt hatte.', deutung: 'Ehrlichkeit nützt nichts gegen einen Schwur, der auf Ehre gebaut ist. Der Vater kann nicht anders, und das ist es, was Hebbel zeigt.' },
      karl: { titel: 'Karls Faust', zeile: 'Du hast den Bruder zu Hilfe gerufen. Er hat geholfen, wie er kann.', deutung: 'Auch der Sohn, der ausbrechen will, benutzt die Logik der Gewalt, die er am Vater verachtet. Wer Ehre mit Fäusten verteidigt, bleibt in der Welt der Ehre.' }
    },
    stueck: 'Hebbel hat Klara keinen Ausgang gelassen. Wohin du sie auch geführt hast, hinter jeder Tür stand dieselbe Moral: der Vater, der seine Ehre höher hält als seine Tochter, Leonhard, der Gerede und Karriere gegen sie aufrechnet, Friedrich, der liebt und doch nicht darüber hinwegkann, Karl, der nur Fäuste kennt, und Klara selbst, die dieselben Regeln in sich trägt. Niemand ist ein Monster, und das macht es schlimmer: Alle handeln, wie es in ihrer Stadt üblich ist.',
    these: 'Klara macht in Hebbels Stück keine Fehler, die sich vermeiden liessen: Jede Entscheidung, die sie treffen könnte, wird von Menschen bewertet, die dieselbe bürgerliche Moral anwenden, und deshalb gibt es für sie keinen Ausweg.',
    fragen: [
      'Welche deiner Entscheidungen war am schwersten, und warum fällt sie im Stück anders?',
      'Welche Figur hätte etwas ändern können, und was hätte sie dafür aufgeben müssen? Belege mit Textstellen.',
      'Ist der Vater Täter oder selbst Opfer derselben Moral? Wo im Text zeigt sich das?',
      'Verändert sich dein Urteil über Klara, wenn du ihre Entscheidungen selbst getroffen hast?',
      'Welche Aussagen dieser Geschichte haben wir geprüft, welche nur übernommen?'
    ]
  }
};
