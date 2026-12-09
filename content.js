// Dojo · contenido: kana, vocabulario, kanji, gramática, conversaciones y cultura.
// Diez etapas, de Tokio al monte Fuji: del hiragana al N5.
(function (root) {
'use strict';

// ===== Kana =====
// [romaji, hiragana]. El katakana se calcula (mismo carácter + 0x60).
const KANA_ROWS = [
  { id: 'a', name: 'Vocales', k: [['a','あ'],['i','い'],['u','う'],['e','え'],['o','お']] },
  { id: 'ka', name: 'Fila K', k: [['ka','か'],['ki','き'],['ku','く'],['ke','け'],['ko','こ']] },
  { id: 'sa', name: 'Fila S', k: [['sa','さ'],['shi','し'],['su','す'],['se','せ'],['so','そ']] },
  { id: 'ta', name: 'Fila T', k: [['ta','た'],['chi','ち'],['tsu','つ'],['te','て'],['to','と']] },
  { id: 'na', name: 'Fila N', k: [['na','な'],['ni','に'],['nu','ぬ'],['ne','ね'],['no','の']] },
  { id: 'ha', name: 'Fila H', k: [['ha','は'],['hi','ひ'],['fu','ふ'],['he','へ'],['ho','ほ']] },
  { id: 'ma', name: 'Fila M', k: [['ma','ま'],['mi','み'],['mu','む'],['me','め'],['mo','も']] },
  { id: 'ya', name: 'Filas Y, R, W y la n', k: [['ya','や'],['yu','ゆ'],['yo','よ'],['ra','ら'],['ri','り'],['ru','る'],['re','れ'],['ro','ろ'],['wa','わ'],['wo','を'],['n','ん']] },
  { id: 'dk', name: 'Sonidos con comillas (゛ y ゜)', k: [['ga','が'],['gi','ぎ'],['gu','ぐ'],['ge','げ'],['go','ご'],['za','ざ'],['ji','じ'],['zu','ず'],['ze','ぜ'],['zo','ぞ'],['da','だ'],['de','で'],['do','ど'],['ba','ば'],['bi','び'],['bu','ぶ'],['be','べ'],['bo','ぼ'],['pa','ぱ'],['pi','ぴ'],['pu','ぷ'],['pe','ぺ'],['po','ぽ']] },
  { id: 'yo', name: 'Combinaciones (きゃ, しゅ…)', k: [['kya','きゃ'],['kyu','きゅ'],['kyo','きょ'],['sha','しゃ'],['shu','しゅ'],['sho','しょ'],['cha','ちゃ'],['chu','ちゅ'],['cho','ちょ'],['nya','にゃ'],['nyu','にゅ'],['nyo','にょ'],['hya','ひゃ'],['hyu','ひゅ'],['hyo','ひょ'],['mya','みゃ'],['myu','みゅ'],['myo','みょ'],['rya','りゃ'],['ryu','りゅ'],['ryo','りょ'],['gya','ぎゃ'],['gyu','ぎゅ'],['gyo','ぎょ'],['ja','じゃ'],['ju','じゅ'],['jo','じょ'],['bya','びゃ'],['byu','びゅ'],['byo','びょ'],['pya','ぴゃ'],['pyu','ぴゅ'],['pyo','ぴょ']] }
];
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

// Pistas para las parejas que más se confunden
const KANA_TIPS = {
  'h:shi': 'Ojo con つ (tsu): し es un anzuelo que cuelga, つ una ola tumbada.',
  'h:tsu': 'Ojo con し (shi): つ es una ola tumbada.',
  'h:ne': 'ね (ne) acaba en lazo; れ (re) acaba en patita; わ (wa) en curva.',
  'h:re': 'れ (re) acaba en patita hacia fuera.',
  'h:wa': 'わ (wa) acaba en una curva cerrada.',
  'h:nu': 'ぬ (nu) tiene lazo al final; め (me) no.',
  'h:me': 'め (me) no tiene lazo; ぬ (nu) sí.',
  'h:sa': 'さ (sa) y ち (chi) son espejo: さ mira a la izquierda.',
  'h:chi': 'ち (chi) es una さ (sa) al revés.',
  'h:ha': 'は se lee «wa» cuando es partícula (わたしは…).',
  'h:wo': 'を solo se usa como partícula y suena «o».',
  'h:he': 'へ se lee «e» cuando es partícula de dirección.',
  'h:ru': 'る (ru) tiene lazo; ろ (ro) no.',
  'h:ro': 'ろ (ro) sin lazo; る (ru) con lazo.',
  'h:n': 'ん es la única consonante que va sola.',
  'k:shi': 'シ (shi): rayitas tumbadas y trazo de abajo arriba. ツ (tsu): rayitas de pie y trazo de arriba abajo.',
  'k:tsu': 'ツ (tsu): rayitas de pie. シ (shi): rayitas tumbadas.',
  'k:so': 'ソ (so): rayita de pie. ン (n): rayita tumbada.',
  'k:n': 'ン (n): rayita tumbada, como una sonrisa. ソ (so): de pie.',
  'k:ku': 'ク (ku) y タ (ta): タ tiene una rayita dentro.',
  'k:ta': 'タ (ta) es una ク con una rayita dentro.',
  'k:wa': 'ワ (wa) y ウ (u): ウ lleva un palito encima.',
  'k:u': 'ウ (u) es una ワ con un palito encima.'
};

// Trucos visuales (mnemotecnia) para recordar cada kana: una imagen que une la forma con el sonido
const MNEMO = {
  'h:a': 'Una cruz clavada en una «a» redonda: al verla dices «¡Ah!».', 'h:i': 'Dos palitos de incienso, uno al lado del otro: i.',
  'h:u': 'Una persona doblada de dolor con un sombrerito: «¡Uh, qué daño!».', 'h:e': 'Alguien bailando con el brazo fuera que te grita: «¡Eh!».',
  'h:o': 'Como あ pero con una pelota a la derecha: una pelota de gOlf.',
  'h:ka': 'Un karateka dando una patada (la rayita de la derecha): ¡ka!', 'h:ki': 'Una llave antigua con dos dientes: en inglés key, «ki».',
  'h:ku': 'El pico abierto de un cuco: ¡ku, ku!', 'h:ke': 'Una puerta con un palito al lado: una K torcida, ke.',
  'h:ko': 'Dos rayas, una encima de otra: la colcha y el colchón de la cama (ko).',
  'h:sa': 'Un samurái con la espada cruzada por delante: sa.', 'h:shi': 'Un anzuelo de pesca: «¡Sí, pican!» → shi.',
  'h:su': 'Un columpio con un nudo en la cuerda: su-be y baja.', 'h:se': 'Una silla vista de lado, con su respaldo: se sienta.',
  'h:so': 'Un zigzag como el que hace un sonido al viajar: so.',
  'h:ta': 'Una «t» con dos rayitas al lado (こ): t + a = ta.', 'h:chi': 'Parece un número 5: «cinco chicos» → chi.',
  'h:tsu': 'Una ola tumbada: la ola de un tsunami.', 'h:te': 'Una mano estirada pidiendo algo: «te» significa mano.',
  'h:to': 'El dedo gordo del pie con una astilla clavada: «¡to-ca, cómo duele!».',
  'h:na': 'Alguien rezando de rodillas junto a una cruz… y no pide nada: na.', 'h:ni': 'Un palito mirando dos rayas: «ni una ni dos».',
  'h:nu': 'Unos fideos (noodles) enredados con sus palillos: nu.', 'h:ne': 'Un gato (neko) tumbado con la cola enroscada: ne.',
  'h:no': 'Una señal de prohibido redonda: ¡NO!',
  'h:ha': 'Una H con una «a» pequeñita al lado: ha. ¡Ja, ja!', 'h:hi': 'Una sonrisa enorme de oreja a oreja: ¡hi, hi, hi!',
  'h:fu': 'El monte Fuji con nubecitas alrededor: fu.', 'h:he': 'La cima de una montaña: «¡He llegado!».',
  'h:ho': 'Un hotel: como は, pero con una planta más (otra raya).',
  'h:ma': 'Un mástil con dos velas y un nudo abajo: ma-r.', 'h:mi': 'Parece un 21 enredado: «mi» número de la suerte.',
  'h:mu': 'Una vaca con un cuerno torcido: ¡muuu!', 'h:me': 'Un ojo con una rayita: «me» significa ojo.',
  'h:mo': 'Un anzuelo con dos cortes para pescar más (mo) peces.',
  'h:ya': 'Un yak con sus cuernos y su cola: ya.', 'h:yu': 'Un pez nadando en el agua caliente del onsen: «yu» es agua caliente.',
  'h:yo': 'Un yo-yo colgando de un dedo: yo.',
  'h:ra': 'Una rana sentada con una gorra (la rayita de arriba): ra.', 'h:ri': 'Dos ríos que caen en paralelo: ri.',
  'h:ru': 'Una ruta que acaba en una rotonda (el lazo): ru.', 'h:re': 'Un remero con la pierna estirada hacia fuera: re.',
  'h:ro': 'Como る pero sin lazo: se le ha roto → ro.',
  'h:wa': 'Un cisne nadando en el agua (water): wa.', 'h:wo': 'Alguien saliendo disparado: «¡wo-oh!». Suena «o».',
  'h:n': 'Una «n» minúscula escrita muy deprisa: n.',
  'k:a': 'Un hacha (axe) vista de lado: a.', 'k:i': 'Una «I» mayúscula que se ha caído un poco: i.',
  'k:u': 'Como う, pero cuadrada: una U con tejado.', 'k:e': 'Una viga de hierro, como una «E» tumbada: e.',
  'k:o': 'Como お sin la pelota: una cruz con una pierna, o.',
  'k:ka': 'Como か sin la rayita: el karateka, ahora más serio.', 'k:ki': 'La llave (key) de き, sin la parte de abajo.',
  'k:ku': 'El pico abierto del cuco, ahora más recto: ku.', 'k:ke': 'Una «K» tumbada e inclinada: ke.',
  'k:ko': 'Una esquina de la cocina: dos lados de un cuadrado, ko.',
  'k:sa': 'Un sable con su empuñadura: sa.', 'k:shi': 'Una cara sonriendo de lado; las rayitas, tumbadas: shi.',
  'k:su': 'Alguien con las piernas abiertas dando un super salto: su.', 'k:se': 'Como せ, pero sin el suelo: se sienta.',
  'k:so': 'Una aguja que cose (sew) de arriba abajo: so.',
  'k:ta': 'Una ク con una rayita dentro: ta.', 'k:chi': 'Un chico con los brazos abiertos: chi.',
  'k:tsu': 'Tres gotas que caen de pie, como un tsunami: tsu.', 'k:te': 'Una mesa con un tejadillo encima: te.',
  'k:to': 'Un tótem: un palo con una rayita: to.',
  'k:na': 'Una cruz inclinada: «nada» que ver con una t, na.', 'k:ni': 'Dos rayas: «ni» significa dos (二).',
  'k:nu': 'Unos palillos cogiendo fideos (noodles): nu.', 'k:ne': 'Como ね pero recto y sin lazo: ne.',
  'k:no': 'Una sola raya en diagonal: tachado, ¡NO!',
  'k:ha': 'Dos rayitas separadas, como una carcajada: ¡ha!', 'k:hi': 'Alguien sentado que se ríe: hi.',
  'k:fu': 'Como ふ simplificado en una sola curva: fu.', 'k:he': 'Igual que へ: la cima de la montaña, ¡he!',
  'k:ho': 'Una cruz con dos patitas: ho.',
  'k:ma': 'La cara de mamá de perfil, con su nariz: ma.', 'k:mi': 'Tres rayas: mi, mi, mi (do-re-mi).',
  'k:mu': 'Un brazo doblado enseñando músculo: mu.', 'k:me': 'Una X con una rayita: un ojo (me) tachado.',
  'k:mo': 'Como も, pero con la parte de arriba recta: mo.',
  'k:ya': 'Como や, pero sin el punto: el yak, ya.', 'k:yu': 'Una «U» tumbada de lado: yu.', 'k:yo': 'Una «E» al revés: yo.',
  'k:ra': 'Como ら, con la gorra recta: ra.', 'k:ri': 'Igual que り: dos ríos, ri.', 'k:ru': 'Dos raíces de árbol: ru.',
  'k:re': 'La pierna del remero, doblada: re.', 'k:ro': 'Un cuadrado, como una roca: ro.',
  'k:wa': 'Una ola (wave) que rompe: wa.', 'k:wo': 'Como ワ con una raya extra. Casi no se usa: suena «o».',
  'k:n': 'Una boca sonriendo de lado: nnn.'
};

// Cómo suena cada kana cuando no es igual que en español
const SOUND = {
  u: 'Como nuestra «u», pero con los labios más relajados. A final de palabra casi no se oye.',
  shi: 'No es «si»: es «shi», con la «sh» del inglés «she».', chi: 'Como «chi» de «chico».',
  tsu: 'Una «ts» pegada, como al final de «pizza»: tsu. No es «tu».', fu: 'Sopla con los labios casi juntos, sin tocar los dientes: entre «f» y «j» suave.',
  ha: 'Una h aspirada, más suave que nuestra j.', hi: 'Una h aspirada, muy suave, casi un soplo: hi.', he: 'Una h aspirada, más suave que nuestra j.', ho: 'Una h aspirada, más suave que nuestra j.',
  su: 'La u final casi no se oye: です suena «des».',
  ra: 'Un toque rápido de lengua, como la r de «pero», nunca la de «perro». A veces suena casi como una l.',
  ri: 'Un toque rápido de lengua, como la r de «pero».', ru: 'Un toque rápido de lengua, como la r de «pero».', re: 'Un toque rápido de lengua, como la r de «pero».', ro: 'Un toque rápido de lengua, como la r de «pero».',
  n: 'Es una sílaba entera, aunque sea una sola letra: ほん = ho-n, dos tiempos.', wo: 'Se pronuncia «o». Solo se usa como partícula.',
  ga: 'Siempre g suave, como en «gato».', gi: 'Es «gui» (como «guiso»), nunca «ji».', ge: 'Es «gue» (como «guerra»), nunca «je».',
  za: 'Una z que zumba, como la del inglés «zoo», no la z española.', zu: 'Una z que zumba, como la del inglés «zoo».', ze: 'Una z que zumba, como la del inglés «zoo».', zo: 'Una z que zumba, como la del inglés «zoo».',
  ji: 'Como la «j» del inglés «jeans», no como nuestra j.', ya: 'Como «ya» en español.', yu: 'Como «yu» en «yugo».', yo: 'Como «yo» en español.'
};

// Una palabra de ejemplo para cada kana (no hace falta leerla entera todavía) · [palabra, rōmaji, español]
const EXW = {
  h: { a: ['あさ','asa','mañana (temprano)'], i: ['いぬ','inu','perro'], u: ['うみ','umi','mar'], e: ['えき','eki','estación'], o: ['おちゃ','ocha','té'],
    ka: ['かさ','kasa','paraguas'], ki: ['きもの','kimono','kimono'], ku: ['くるま','kuruma','coche'], ke: ['けさ','kesa','esta mañana'], ko: ['こども','kodomo','niño'],
    sa: ['さくら','sakura','cerezo'], shi: ['しお','shio','sal'], su: ['すし','sushi','sushi'], se: ['せんせい','sensei','profesor'], so: ['そら','sora','cielo'],
    ta: ['たこ','tako','pulpo'], chi: ['ちず','chizu','mapa'], tsu: ['つき','tsuki','luna'], te: ['て','te','mano'], to: ['とり','tori','pájaro'],
    na: ['なつ','natsu','verano'], ni: ['にほん','Nihon','Japón'], nu: ['いぬ','inu','perro'], ne: ['ねこ','neko','gato'], no: ['のり','nori','alga nori'],
    ha: ['はな','hana','flor'], hi: ['ひと','hito','persona'], fu: ['ふじさん','Fuji-san','monte Fuji'], he: ['へや','heya','habitación'], ho: ['ほし','hoshi','estrella'],
    ma: ['まど','mado','ventana'], mi: ['みみ','mimi','oreja'], mu: ['むし','mushi','insecto'], me: ['め','me','ojo'], mo: ['もも','momo','melocotón'],
    ya: ['やま','yama','montaña'], yu: ['ゆき','yuki','nieve'], yo: ['よる','yoru','noche'],
    ra: ['そら','sora','cielo'], ri: ['りんご','ringo','manzana'], ru: ['くるま','kuruma','coche'], re: ['れきし','rekishi','historia'], ro: ['いろ','iro','color'],
    wa: ['わたし','watashi','yo'], wo: ['ほんを よむ','hon o yomu','leer un libro'], n: ['ほん','hon','libro'] },
  k: { a: ['アイス','aisu','helado'], i: ['イギリス','Igirisu','Reino Unido'], u: ['ウイスキー','uisukī','whisky'], e: ['エアコン','eakon','aire acondicionado'], o: ['オレンジ','orenji','naranja'],
    ka: ['カメラ','kamera','cámara'], ki: ['キス','kisu','beso'], ku: ['クラス','kurasu','clase'], ke: ['ケーキ','kēki','tarta'], ko: ['コーヒー','kōhī','café'],
    sa: ['サラダ','sarada','ensalada'], shi: ['シャツ','shatsu','camisa'], su: ['スープ','sūpu','sopa'], se: ['セーター','sētā','jersey'], so: ['ソファ','sofa','sofá'],
    ta: ['タクシー','takushī','taxi'], chi: ['チーズ','chīzu','queso'], tsu: ['ツアー','tsuā','tour'], te: ['テレビ','terebi','tele'], to: ['トマト','tomato','tomate'],
    na: ['ナイフ','naifu','cuchillo'], ni: ['テニス','tenisu','tenis'], nu: ['カヌー','kanū','canoa'], ne: ['ネクタイ','nekutai','corbata'], no: ['ノート','nōto','cuaderno'],
    ha: ['ハンバーガー','hanbāgā','hamburguesa'], hi: ['コーヒー','kōhī','café'], fu: ['フランス','Furansu','Francia'], he: ['ヘリコプター','herikoputā','helicóptero'], ho: ['ホテル','hoteru','hotel'],
    ma: ['マスク','masuku','mascarilla'], mi: ['ミルク','miruku','leche'], mu: ['ゲーム','gēmu','videojuego'], me: ['メニュー','menyū','menú'], mo: ['モデル','moderu','modelo'],
    ya: ['タイヤ','taiya','neumático'], yu: ['ユーロ','yūro','euro'], yo: ['ヨーグルト','yōguruto','yogur'],
    ra: ['ラジオ','rajio','radio'], ri: ['リモコン','rimokon','mando a distancia'], ru: ['ホテル','hoteru','hotel'], re: ['レモン','remon','limón'], ro: ['ロボット','robotto','robot'],
    wa: ['ワイン','wain','vino'], n: ['パン','pan','pan'] }
};

// Lo que se cuenta antes de cada lección de kana
const KNOTE = {
  'h:a-i': 'Empezamos por las vocales: son la base de todo. En japonés solo hay cinco y suenan igual que en español. Hoy, solo dos: あ (a) e い (i).\n\nCon cada una: mírala, escúchala, repásala con el dedo y lee su truco en voz alta. Decirlo ayuda a recordarlo.',
  'h:u-e': 'Dos vocales más: う (u) y え (e).\n\nFíjate en que las dos llevan una rayita arriba, como un sombrerito. Lo que las distingue es lo de abajo: う es una curva que se abre; え tiene una patita en zigzag.',
  'h:o': 'La última vocal: お (o). Se parece mucho a あ (a). El truco para no confundirlas: お lleva una «pelota» suelta arriba a la derecha.\n\nCon esta ya tendrás las cinco, en el orden japonés: あ い う え お (a, i, u, e, o).',
  'h:ka-ki': 'Empieza la fila K. Todas sus sílabas son k + una de las vocales que ya sabes: ka, ki, ku, ke, ko. No hay sonidos nuevos que aprender, solo formas.\n\nHoy: か (ka) y き (ki).',
  'h:ku-ke': 'Ahora く (ku), la más fácil: un solo trazo, como el pico de un pájaro; y け (ke).\n\nPista: か y け tienen las dos un palito a la izquierda. La diferencia está a la derecha.',
  'h:ko': 'こ (ko): dos rayas cortas, una encima de otra. Con ella completas la fila K: か き く け こ.\n\nDila en voz alta varias veces, como una cantinela: ka-ki-ku-ke-ko.',
  'h:sa-shi': 'Fila S: s + vocal. Pero ojo, la primera excepción: la i no da «si», sino し (shi), como el «sh» inglés.\n\nHoy: さ (sa) y し (shi).',
  'h:su-se': 'す (su) y せ (se).\n\nTruco de pronunciación: en japonés la u final casi no se oye. です suena «des». Por eso す, al final de una palabra, suena casi como una s.',
  'h:so': 'そ (so) cierra la fila S: さ し す せ そ.\n\nCántala: sa-shi-su-se-so. Ya llevas 15 caracteres.',
  'h:ta-chi-tsu': 'Fila T, con dos excepciones: ち no es «ti» sino «chi», y つ no es «tu» sino «tsu».\n\nHoy van tres: た (ta), ち (chi) y つ (tsu).',
  'h:te-to': 'て (te) y と (to). Curiosidad: て significa «mano», ¡y ya la puedes leer!\n\nCon ellas completas la fila T: た ち つ て と.',
  'h:na-ni-nu': 'Fila N: n + vocal, sin sorpresas. な (na), に (ni) y ぬ (nu).\n\nOjo con ぬ: no la confundas con め (me), que verás pronto. ぬ tiene un lacito al final.',
  'h:ne-no': 'ね (ne) y の (no).\n\nの es de las más usadas del japonés: es la partícula «de» (わたしの = mío). La verás por todas partes.',
  'h:ha-hi-fu': 'Fila H: una h aspirada, más suave que nuestra j. Excepción: ふ suena «fu», soplando.\n\nUn secreto: cuando は va de partícula, se lee «wa». Lo verás en Hakone.',
  'h:he-ho': 'へ (he) y ほ (ho). へ es casi igual en hiragana y en katakana: un regalo.\n\nCuando へ es partícula («hacia») se lee «e».',
  'h:ma-mi-mu': 'Fila M: m + vocal. ま (ma), み (mi) y む (mu).\n\nYa llevas más de la mitad del hiragana. ¡Vas muy bien!',
  'h:me-mo': 'め (me) y も (mo).\n\nOjo con め y ぬ: め no tiene lazo y ぬ sí. Y も significa «también»: わたしも = yo también.',
  'h:ya-yu-yo': 'Fila Y: solo tiene tres, や (ya), ゆ (yu) y よ (yo). Las sílabas «yi» y «ye» desaparecieron del japonés hace siglos.',
  'h:ra-ri-ru': 'Fila R. La r japonesa es un toque rápido de lengua, como la r de «pero», nunca la de «perro». A veces suena casi como una l.\n\nHoy: ら (ra), り (ri) y る (ru).',
  'h:re-ro': 'れ (re) y ろ (ro).\n\nOjo: ろ y る se parecen. る tiene un lazo abajo y ろ no.',
  'h:wa-wo-n': '¡Las últimas!\n• わ (wa).\n• を (wo): se pronuncia «o» y solo se usa como partícula.\n• ん (n): el único kana que es solo una consonante.\n\nTras esta lección sabrás leer todo el hiragana básico.',
  'h:ga-gi-gu-ge-go': 'Primer adorno: las comillas ゛. Con ellas, la fila K pasa a sonar con g: か → が.\n\nSon los kana que ya sabes, así que esta lección va más rápida.',
  'h:za-ji-zu-ze-zo': 'さ + ゛ = ざ. La z japonesa zumba, como en el inglés «zoo». Y じ suena «ji», como en el inglés «jeans», no como nuestra j.',
  'h:da-de-do': 'た + ゛ = だ. Solo tres de uso normal: だ, で y ど. ぢ y づ existen, pero casi no se usan.',
  'h:ba-bi-bu-be-bo': 'は + ゛ = ば. La fila H con comillas suena con b.',
  'h:pa-pi-pu-pe-po': 'は + ゜ (el circulito) = ぱ. La fila H con circulito suena con p. Es el único sitio donde se usa el circulito.',
  'k:a-i-u': 'Empieza el katakana. ¡Ya sabes cómo suena todo! Solo aprendes formas nuevas, más rectas y angulosas.\n\nMuchas vienen del mismo kanji que su pareja en hiragana, por eso a veces se parecen: カ/か, キ/き, ヘ/へ, リ/り, モ/も, セ/せ, ヤ/や. En cada ficha verás su pareja.',
  'k:sa-shi-su': 'Ojo a la pareja más traicionera del katakana: シ (shi) y ツ (tsu). En シ las rayitas están tumbadas y el trazo largo sube de abajo arriba. En ツ las rayitas están de pie y el trazo baja.',
  'k:se-so': 'Otra pareja difícil: ソ (so) y ン (n), que verás pronto. ソ tiene la rayita de pie; ン, tumbada, como una sonrisa.',
  'k:wa-wo-n': 'ワ (wa), ヲ (wo, casi no se usa nunca) y ン (n). Recuerda: ン tiene la rayita tumbada, ソ de pie.'
};

// Cápsulas «Cómo funciona»: la lógica del japonés, antes de cada salto
const LOGIC = {
  escritura: { id: 'x:escritura', t: 'Cómo se escribe el japonés', min: 3,
    s: [['Tres sistemas', 'Hiragana (ひらがな) para palabras japonesas y gramática; katakana (カタカナ) para palabras extranjeras; kanji (漢字) para el significado. Una frase normal los mezcla: 私はコーヒーを飲みます.'],
        ['Sílabas, no letras', 'Cada kana es una sílaba entera: か = ka. No se deletrea: se lee carácter a carácter. Y solo hay 5 vocales, que suenan igual que en español: a, i, u, e, o. ¡Ventaja para hispanohablantes!'],
        ['Una tabla de 5 columnas', 'Los kana forman una tabla: las 5 vocales combinadas con k, s, t, n, h, m, y, r, w. Cuando sepas la fila de か (ka, ki, ku, ke, ko), sabrás cómo suena una fila entera.'],
        ['El romaji', 'El rōmaji es el japonés escrito con nuestras letras. Te ayuda al principio y se irá retirando.']],
    q: ['¿Qué representa normalmente un kana como か?', ['Una sílaba: ka', 'Una letra: k', 'Una palabra entera'], 'Cada kana es una sílaba.'] },
  memoria: { id: 'x:memoria', t: 'Cómo vas a aprender (y recordar)', min: 2,
    s: [['Poco a poco', 'Al principio, 1 o 2 caracteres por lección. Primero ves uno, lo practicas, luego el siguiente… y al final los mezclas todos.'],
        ['Imágenes absurdas', 'Cada kana tiene un truco: una imagen que une su forma con su sonido. Cuanto más absurda y visual, mejor se queda. Imagínala de verdad unos segundos.'],
        ['En voz alta', 'Di el sonido en voz alta cada vez que lo veas. Ver + oír + decir se graba mucho mejor que solo mirar.'],
        ['Con el dedo', 'Repasar la forma con el dedo activa la memoria del movimiento. No hace falta que quede bonito.'],
        ['Fallar es parte del método', 'Lo que fallas te sale otra vez al final de la lección. Y al día siguiente la app te lo vuelve a preguntar, luego a los 2 días, a los 4… Así pasa a la memoria de largo plazo. No te saltes el repaso.']],
    q: ['¿Qué ayuda más a recordar un kana?', ['Verlo, decirlo en voz alta e imaginar su truco', 'Mirarlo muchas veces en silencio', 'Estudiarlos todos de golpe el domingo'], 'Ver, oír, decir e imaginar: cuantos más sentidos, mejor.'] },
  sonidos: { id: 'x:sonidos', t: 'Cómo suena el japonés', min: 2,
    s: [['Cinco vocales', 'a, i, u, e, o: las mismas que en español. Gran ventaja: no hay vocales raras, como en inglés o en francés.'],
        ['Todas las sílabas igual de largas', 'El japonés suena regular, como un metrónomo: cada kana dura lo mismo. にほん son tres tiempos: ni-ho-n.'],
        ['Sin acento fuerte', 'No se golpea una sílaba como en «ca-MI-sa»: se sube o baja un poco el tono. Al principio, habla plano y regular.'],
        ['Vocales que casi desaparecen', 'La u y la i a veces casi no suenan: です suena «des» y すき, «ski». Lo irás oyendo en los audios.']],
    q: ['¿Cómo suena normalmente です?', ['«des», con la u casi muda', '«de-su», marcando bien la u', '«dés», con acento fuerte'], 'La u final casi no se oye: «des».'] },
  tabla: { id: 'x:tabla', t: 'La tabla de los kana', min: 2,
    s: [['Filas y columnas', 'Los kana se ordenan en una tabla llamada gojūon (五十音, «los cincuenta sonidos»). Columnas: a, i, u, e, o. Filas: las vocales, y luego k, s, t, n, h, m, y, r, w.'],
        ['La lógica', 'Cada fila es una consonante + las cinco vocales: k + a = か (ka), k + i = き (ki)… Como ya sabes las vocales, en cuanto conoces la consonante sabes cómo suena la fila entera.'],
        ['Pocas excepciones', 'Solo cuatro se saltan la regla: し (shi), ち (chi), つ (tsu) y ふ (fu). Te avisaré cuando lleguen.'],
        ['Cántala', 'Diccionarios y listas siguen este orden: a-i-u-e-o, ka-ki-ku-ke-ko… Cantarlo en voz alta te ayuda a recordarlo.']],
    q: ['Si la fila K es ka, ki, ku, ke, ko… ¿cómo suena la fila N?', ['na, ni, nu, ne, no', 'an, in, un, en, on', 'na, na, na, na, na'], 'Consonante + las cinco vocales.'] },
  tenten: { id: 'x:tenten', t: 'Las comillas ゛ y el circulito ゜', min: 2,
    s: [['Un adorno, 25 sonidos', 'Las dos rayitas ゛ (dakuten o «tenten») hacen el sonido más sonoro: か ka → が ga, さ sa → ざ za, た ta → だ da, は ha → ば ba.'],
        ['El circulito ゜', 'Solo va con la fila H: は ha → ぱ pa, ひ hi → ぴ pi, ふ fu → ぷ pu.'],
        ['Pequeñas rarezas', 'し con comillas es じ (ji). La fila H con comillas suena B: ば = ba. ぢ y づ existen, pero casi no se usan.'],
        ['Nada nuevo que dibujar', 'Son los mismos kana que ya sabes, con un adorno. Por eso estas lecciones llevan 5 de golpe.']],
    q: ['Si か es ka, ¿qué es が?', ['ga', 'ka', 'pa'], 'Las comillas convierten la k en g.'] },
  yoon: { id: 'x:yoon', t: 'Sílabas pegadas, pausas y vocales largas', min: 3,
    s: [['ゃ, ゅ, ょ pequeñas', 'Una や, ゆ o よ en pequeño se pega al kana anterior y forman una sola sílaba: き + ゃ = きゃ (kya). Compara きや (ki-ya, dos sílabas) con きゃ (kya, una).'],
        ['La っ pequeña', 'Una つ pequeña no suena: es una pausa que dobla la consonante siguiente. きて (kite) → きって (kitte, sello).'],
        ['Vocales largas', 'Una vocal escrita dos veces se alarga: おばさん (tía) y おばあさん (abuela). お + う también alarga: とうきょう = Tōkyō. En rōmaji se marca con una rayita: ō.'],
        ['Por qué importa', 'La duración cambia el significado. Escucha y alarga sin miedo.']],
    q: ['¿Cómo se lee きって?', ['kitte, con una pausa', 'kitsute', 'kite'], 'La っ pequeña dobla la consonante: kitte.'] },
  katakana: { id: 'x:katakana', t: 'Katakana: los mismos sonidos, otras formas', min: 2,
    s: [['Para qué sirve', 'Para palabras extranjeras (コーヒー, café), nombres de fuera (スペイン) y para dar énfasis, como nuestra cursiva.'],
        ['Los sonidos ya los sabes', 'Cada hiragana tiene su pareja en katakana: あ/ア, か/カ. Solo cambian las formas, más rectas y angulosas.'],
        ['La raya ー', 'En katakana la vocal larga se escribe con una raya: ケーキ (kēki, tarta), コーヒー (kōhī).'],
        ['Parejas traicioneras', 'シ (shi) y ツ (tsu), ソ (so) y ン (n) se parecen mucho. La app te dará pistas para no confundirlas.'],
        ['Tu nombre', 'Los nombres extranjeros se escriben en katakana: アルベルト (Aruberuto).']],
    q: ['¿Cómo se marca una vocal larga en katakana?', ['Con una raya: ー', 'Con dos rayitas: ゛', 'Repitiendo la vocal'], 'ケーキ: la raya alarga la e.'] },
  frase: { id: 'x:frase', t: 'La lógica de la frase japonesa', min: 3,
    s: [['El verbo, al final', 'Primero quién, luego el resto y el verbo al final: わたしは すしを たべます = «yo sushi como».'],
        ['Partículas: etiquetas', 'Unas palabritas detrás de cada pieza dicen qué papel tiene: は (de qué hablo), を (lo que recibe la acción), に (adónde)… Son como etiquetas pegadas a cada palabra.'],
        ['Sin artículos ni plurales', 'No hay «el», «la» ni «los». ねこ puede ser «el gato», «un gato» o «gatos». Lo aclara el contexto.'],
        ['El sujeto se calla', 'Si se entiende, no se dice: すしを たべます ya es «(yo) como sushi».'],
        ['Educado por defecto', 'Las formas en 〜ます y です son las educadas, las que usarás con desconocidos. Son las que aprenderás primero.']],
    q: ['¿Dónde va normalmente el verbo?', ['Al final de la frase', 'Al principio', 'Después del sujeto, como en español'], 'Quién, el resto y, al final, el verbo.'] }
};

// Lecturas: palabras reales escritas solo con los kana que ya conoces · [kana, rōmaji, español]
const READS = {
  h: {
    a: [['あい','ai','amor'],['いえ','ie','casa'],['うえ','ue','arriba'],['あお','ao','azul'],['いいえ','iie','no'],['いう','iu','decir']],
    ka: [['かお','kao','cara'],['あき','aki','otoño'],['いけ','ike','estanque'],['こえ','koe','voz'],['ここ','koko','aquí'],['きく','kiku','escuchar']],
    sa: [['すし','sushi','sushi'],['あさ','asa','mañana (temprano)'],['いす','isu','silla'],['しお','shio','sal'],['かさ','kasa','paraguas'],['せき','seki','asiento'],['そこ','soko','ahí']],
    ta: [['たこ','tako','pulpo'],['くつ','kutsu','zapatos'],['て','te','mano'],['そと','soto','fuera'],['いと','ito','hilo'],['ちかてつ','chikatetsu','metro'],['した','shita','abajo']],
    na: [['なに','nani','qué'],['いぬ','inu','perro'],['ねこ','neko','gato'],['なつ','natsu','verano'],['くに','kuni','país'],['おかね','okane','dinero'],['きのこ','kinoko','seta']],
    ha: [['はな','hana','flor / nariz'],['ひと','hito','persona'],['ふね','fune','barco'],['ほし','hoshi','estrella'],['へそ','heso','ombligo'],['ふたつ','futatsu','dos (cosas)'],['ほね','hone','hueso']],
    ma: [['うみ','umi','mar'],['くも','kumo','nube'],['みみ','mimi','oreja'],['あめ','ame','lluvia'],['むし','mushi','insecto'],['もも','momo','melocotón'],['さしみ','sashimi','sashimi']],
    ya: [['やま','yama','montaña'],['ゆき','yuki','nieve'],['よむ','yomu','leer'],['へや','heya','habitación'],['ゆめ','yume','sueño'],['やさい','yasai','verdura']],
    ra: [['さくら','sakura','cerezo'],['よる','yoru','noche'],['いろ','iro','color'],['はれ','hare','soleado'],['くるま','kuruma','coche'],['ふろ','furo','bañera'],['りす','risu','ardilla']],
    wa: [['わたし','watashi','yo'],['ほん','hon','libro'],['みかん','mikan','mandarina'],['にほん','nihon','Japón'],['かわ','kawa','río'],['せんせい','sensei','profesor'],['ほんを よむ','hon o yomu','leer un libro']],
    ga: [['かぎ','kagi','llave'],['ごご','gogo','por la tarde'],['かぜ','kaze','viento'],['だれ','dare','quién'],['ぶた','buta','cerdo'],['てんぷら','tenpura','tempura'],['えいご','eigo','inglés'],['でんわ','denwa','teléfono']],
    kya: [['おちゃ','ocha','té'],['きょう','kyō','hoy'],['しゃしん','shashin','foto'],['きって','kitte','sello (de correos)'],['がっこう','gakkō','escuela'],['とうきょう','Tōkyō','Tokio'],['りょこう','ryokō','viaje']]
  },
  k: {
    ka: [['ケーキ','kēki','tarta'],['ココア','kokoa','cacao (bebida)'],['キウイ','kiui','kiwi'],['カカオ','kakao','cacao (grano)']],
    ta: [['アイス','aisu','helado'],['テスト','tesuto','examen'],['タクシー','takushī','taxi'],['スキー','sukī','esquí'],['セーター','sētā','jersey'],['スーツ','sūtsu','traje']],
    na: [['ハート','hāto','corazón'],['テニス','tenisu','tenis'],['ノート','nōto','cuaderno'],['ネクタイ','nekutai','corbata'],['コーヒー','kōhī','café'],['ナイフ','naifu','cuchillo']],
    ma: [['メモ','memo','nota'],['マスク','masuku','mascarilla'],['ハム','hamu','jamón de York'],['タイム','taimu','tiempo (cronómetro)'],['ユーモア','yūmoa','humor'],['タイヤ','taiya','neumático']],
    ra: [['ホテル','hoteru','hotel'],['ミルク','miruku','leche'],['ラーメン','rāmen','ramen'],['レモン','remon','limón'],['アメリカ','Amerika','Estados Unidos'],['ワイン','wain','vino']],
    ga: [['テレビ','terebi','tele'],['ゲーム','gēmu','videojuego'],['パン','pan','pan'],['バス','basu','autobús'],['デザート','dezāto','postre'],['スペイン','Supein','España']],
    kya: [['メニュー','menyū','menú'],['ジュース','jūsu','zumo'],['シャツ','shatsu','camisa'],['チョコレート','chokorēto','chocolate'],['コンピューター','konpyūtā','ordenador'],['カップ','kappu','taza']]
  }
};

// ===== Vocabulario =====
// [id, japonés, kana, romaji, español]  (si japonés == kana, kana va vacío)
const V = (id, jp, kana, ro, es) => ({ id: 'v:' + id, jp, kana: kana || jp, ro, es });
const VOCAB = {
  t1: [
    V('ohayou','おはよう','','ohayō','buenos días'), V('konnichiwa','こんにちは','','konnichiwa','hola / buenas tardes'),
    V('konbanwa','こんばんは','','konbanwa','buenas noches (saludo)'), V('sayounara','さようなら','','sayōnara','adiós'),
    V('arigatou','ありがとう','','arigatō','gracias'), V('sumimasen','すみません','','sumimasen','perdón / disculpe'),
    V('hai','はい','','hai','sí'), V('iie','いいえ','','iie','no'), V('oyasumi','おやすみ','','oyasumi','buenas noches (al dormir)'),
    V('itadakimasu','いただきます','','itadakimasu','¡que aproveche! (antes de comer)'),
    V('gochisousama','ごちそうさま','','gochisōsama','gracias por la comida (después)')
  ],
  t2: [
    V('inu','いぬ','','inu','perro'), V('neko','ねこ','','neko','gato'), V('sakana','さかな','','sakana','pescado / pez'),
    V('sushi','すし','','sushi','sushi'), V('mizu','みず','','mizu','agua'), V('ocha','おちゃ','','ocha','té'),
    V('gohan','ごはん','','gohan','arroz / comida'), V('yama','やま','','yama','montaña'), V('hana','はな','','hana','flor'),
    V('tori','とり','','tori','pájaro'), V('kasa','かさ','','kasa','paraguas'), V('eki','えき','','eki','estación'),
    V('kuruma','くるま','','kuruma','coche'), V('ie','いえ','','ie','casa'), V('tomodachi','ともだち','','tomodachi','amigo')
  ],
  k1: [
    V('koohii','コーヒー','','kōhī','café'), V('juusu','ジュース','','jūsu','zumo'), V('biiru','ビール','','bīru','cerveza'),
    V('pan','パン','','pan','pan'), V('keeki','ケーキ','','kēki','pastel'), V('miruku','ミルク','','miruku','leche'),
    V('aisu','アイスクリーム','','aisukurīmu','helado'), V('menyuu','メニュー','','menyū','menú / carta'),
    V('resutoran','レストラン','','resutoran','restaurante'), V('konbini','コンビニ','','konbini','tienda 24 h')
  ],
  k2: [
    V('terebi','テレビ','','terebi','televisión'), V('kamera','カメラ','','kamera','cámara'), V('hoteru','ホテル','','hoteru','hotel'),
    V('takushii','タクシー','','takushī','taxi'), V('basu','バス','','basu','autobús'), V('toire','トイレ','','toire','baño'),
    V('sumaho','スマホ','','sumaho','móvil'), V('pasokon','パソコン','','pasokon','ordenador'),
    V('supein','スペイン','','supein','España'), V('amerika','アメリカ','','amerika','Estados Unidos')
  ],
  h1: [
    V('watashi','私','わたし','watashi','yo'), V('anata','あなた','','anata','tú / usted'), V('namae','名前','なまえ','namae','nombre'),
    V('hito','人','ひと','hito','persona'), V('nihon','日本','にほん','nihon','Japón'), V('nihonjin','日本人','にほんじん','nihonjin','japonés (persona)'),
    V('supeinjin','スペイン人','スペインじん','supeinjin','español (persona)'), V('nihongo','日本語','にほんご','nihongo','idioma japonés'),
    V('supeingo','スペイン語','スペインご','supeingo','idioma español'), V('hajimemashite','はじめまして','','hajimemashite','encantado (al conocer)'),
    V('yoroshiku','よろしくおねがいします','','yoroshiku onegaishimasu','un placer / cuento contigo'), V('san','〜さん','','~san','señor/a (tras el nombre)')
  ],
  h2: [
    V('gakusei','学生','がくせい','gakusei','estudiante'), V('sensei','先生','せんせい','sensei','profesor'),
    V('kaishain','会社員','かいしゃいん','kaishain','oficinista'), V('isha','医者','いしゃ','isha','médico'),
    V('kodomo','子供','こども','kodomo','niño / hijo'), V('onna','女の人','おんなのひと','onna no hito','mujer'),
    V('otoko','男の人','おとこのひと','otoko no hito','hombre'), V('tomodachi2','友達','ともだち','tomodachi','amigo (con kanji)'),
    V('kazoku','家族','かぞく','kazoku','familia'), V('tsuma','妻','つま','tsuma','mi esposa')
  ],
  h3: [
    V('kore','これ','','kore','esto'), V('sore','それ','','sore','eso'), V('are','あれ','','are','aquello'),
    V('nan','何','なん','nan / nani','qué'), V('dare','だれ','','dare','quién'), V('hon','本','ほん','hon','libro'),
    V('kagi','かぎ','','kagi','llave'), V('saifu','さいふ','','saifu','cartera'), V('heya','へや','','heya','habitación'),
    V('onsen','温泉','おんせん','onsen','aguas termales'), V('ryokan','旅館','りょかん','ryokan','posada japonesa')
  ],
  n1: [
    V('ichi','一','いち','ichi','uno'), V('ni','二','に','ni','dos'), V('san3','三','さん','san','tres'), V('yon','四','よん','yon','cuatro'),
    V('go','五','ご','go','cinco'), V('roku','六','ろく','roku','seis'), V('nana','七','なな','nana','siete'),
    V('hachi','八','はち','hachi','ocho'), V('kyuu','九','きゅう','kyū','nueve'), V('juu','十','じゅう','jū','diez'),
    V('hyaku','百','ひゃく','hyaku','cien'), V('sen','千','せん','sen','mil'), V('man','一万','いちまん','ichiman','diez mil')
  ],
  n2: [
    V('en','円','えん','en','yen'), V('ikura','いくら','','ikura','¿cuánto (cuesta)?'), V('kudasai','ください','','kudasai','deme / por favor'),
    V('takai','高い','たかい','takai','caro / alto'), V('yasui','安い','やすい','yasui','barato'), V('mise','店','みせ','mise','tienda'),
    V('fukuro','ふくろ','','fukuro','bolsa'), V('kaado','カード','','kādo','tarjeta'), V('genkin','現金','げんきん','genkin','efectivo'),
    V('bentou','お弁当','おべんとう','obentō','fiambrera / comida preparada'), V('atatameru','あたためますか','','atatamemasu ka','¿se lo caliento?')
  ],
  n3: [
    V('ima','今','いま','ima','ahora'), V('ji','〜時','〜じ','~ji','... en punto (hora)'), V('fun','〜分','〜ふん / ぷん','~fun','... minutos'),
    V('han','半','はん','han','y media'), V('gozen','午前','ごぜん','gozen','de la mañana (a. m.)'), V('gogo','午後','ごご','gogo','de la tarde (p. m.)'),
    V('nanji','何時','なんじ','nanji','¿qué hora?'), V('kyou','今日','きょう','kyō','hoy'), V('ashita','明日','あした','ashita','mañana'),
    V('yoji','四時','よじ','yoji','las cuatro (¡ojo: yo-ji!)'), V('kuji','九時','くじ','kuji','las nueve (¡ojo: ku-ji!)')
  ],
  // Kioto · verbos
  k5a: [
    V('iku','行きます','いきます','ikimasu','ir'), V('kuru','来ます','きます','kimasu','venir'), V('kaeru','帰ります','かえります','kaerimasu','volver (a casa)'),
    V('okiru','起きます','おきます','okimasu','levantarse'), V('neru','寝ます','ねます','nemasu','acostarse / dormir'), V('yasumu','休みます','やすみます','yasumimasu','descansar / faltar'),
    V('hataraku','働きます','はたらきます','hatarakimasu','trabajar'), V('benkyou','勉強します','べんきょうします','benkyō shimasu','estudiar')
  ],
  k5b: [
    V('taberu','食べます','たべます','tabemasu','comer'), V('nomu','飲みます','のみます','nomimasu','beber'), V('miru','見ます','みます','mimasu','ver / mirar'),
    V('kiku','聞きます','ききます','kikimasu','escuchar / preguntar'), V('yomu','読みます','よみます','yomimasu','leer'), V('kaku','書きます','かきます','kakimasu','escribir'),
    V('hanasu','話します','はなします','hanashimasu','hablar'), V('kau','買います','かいます','kaimasu','comprar'), V('toru','撮ります','とります','torimasu','hacer (una foto)')
  ],
  k5c: [
    V('otera','お寺','おてら','otera','templo budista'), V('jinja','神社','じんじゃ','jinja','santuario sintoísta'), V('shashin','写真','しゃしん','shashin','foto'),
    V('kimono','着物','きもの','kimono','kimono'), V('kippu','切符','きっぷ','kippu','billete (de tren)'), V('asagohan','朝ご飯','あさごはん','asagohan','desayuno'),
    V('bangohan','晩ご飯','ばんごはん','bangohan','cena'), V('maiasa','毎朝','まいあさ','maiasa','cada mañana'), V('yoku','よく','','yoku','a menudo'),
    V('tokidoki','ときどき','','tokidoki','a veces'), V('amari','あまり〜ません','','amari … masen','no mucho')
  ],
  // Nara · lugares y direcciones
  n6a: [
    V('ginkou','銀行','ぎんこう','ginkō','banco'), V('byouin','病院','びょういん','byōin','hospital'), V('kouen','公園','こうえん','kōen','parque'),
    V('toshokan','図書館','としょかん','toshokan','biblioteca'), V('gakkou','学校','がっこう','gakkō','escuela'), V('kaisha','会社','かいしゃ','kaisha','empresa'),
    V('suupaa','スーパー','','sūpā','supermercado'), V('yuubinkyoku','郵便局','ゆうびんきょく','yūbinkyoku','oficina de correos'), V('uchi','うち','','uchi','casa (mi casa)')
  ],
  n6b: [
    V('ue','上','うえ','ue','arriba / encima'), V('shita','下','した','shita','abajo / debajo'), V('naka','中','なか','naka','dentro'), V('soto','外','そと','soto','fuera'),
    V('mae','前','まえ','mae','delante'), V('ushiro','後ろ','うしろ','ushiro','detrás'), V('migi','右','みぎ','migi','derecha'), V('hidari','左','ひだり','hidari','izquierda'),
    V('tonari','となり','','tonari','al lado'), V('chikaku','ちかく','','chikaku','cerca'), V('massugu','まっすぐ','','massugu','todo recto')
  ],
  n6c: [
    V('shika','鹿','しか','shika','ciervo'), V('senbei','せんべい','','senbei','galleta de arroz'), V('daibutsu','大仏','だいぶつ','daibutsu','gran Buda'),
    V('higashi','東','ひがし','higashi','este'), V('nishi','西','にし','nishi','oeste'), V('minami','南','みなみ','minami','sur'), V('kita','北','きた','kita','norte'),
    V('chizu','地図','ちず','chizu','mapa')
  ],
  // Osaka · adjetivos y comida
  o7a: [
    V('ookii','大きい','おおきい','ōkii','grande'), V('chiisai','小さい','ちいさい','chiisai','pequeño'), V('atarashii','新しい','あたらしい','atarashii','nuevo'),
    V('furui','古い','ふるい','furui','viejo (cosa)'), V('oishii','おいしい','','oishii','rico / delicioso'), V('atsui','あつい','','atsui','caliente / caluroso'),
    V('samui','さむい','','samui','frío (tiempo)'), V('ii','いい','','ii','bueno'), V('warui','わるい','','warui','malo'), V('tanoshii','楽しい','たのしい','tanoshii','divertido'),
    V('nagai','長い','ながい','nagai','largo')
  ],
  o7b: [
    V('kirei','きれい','','kirei','bonito / limpio'), V('shizuka','静か','しずか','shizuka','tranquilo'), V('nigiyaka','にぎやか','','nigiyaka','animado (lugar)'),
    V('yuumei','有名','ゆうめい','yūmei','famoso'), V('suki','好き','すき','suki','que gusta'), V('daisuki','大好き','だいすき','daisuki','que encanta'),
    V('kirai','きらい','','kirai','que no gusta'), V('genki','元気','げんき','genki','animado / con salud'), V('benri','便利','べんり','benri','práctico')
  ],
  o7c: [
    V('takoyaki','たこ焼き','たこやき','takoyaki','bolitas de pulpo'), V('okonomiyaki','お好み焼き','おこのみやき','okonomiyaki','tortita japonesa a la plancha'),
    V('raamen','ラーメン','','rāmen','ramen'), V('niku','肉','にく','niku','carne'), V('yasai','野菜','やさい','yasai','verdura'), V('tamago','卵','たまご','tamago','huevo'),
    V('ooi','多い','おおい','ōi','muchos'), V('sukunai','少ない','すくない','sukunai','pocos'), V('sukoshi','少し','すこし','sukoshi','un poco')
  ],
  // Hiroshima · familia, tiempo, transporte y peticiones
  h8a: [
    V('chichi','父','ちち','chichi','mi padre'), V('haha','母','はは','haha','mi madre'), V('otousan','お父さん','おとうさん','otōsan','padre (de otro)'),
    V('okaasan','お母さん','おかあさん','okāsan','madre (de otro)'), V('kyoudai','兄弟','きょうだい','kyōdai','hermanos'), V('tenki','天気','てんき','tenki','el tiempo (clima)'),
    V('ame','雨','あめ','ame','lluvia'), V('hare','晴れ','はれ','hare','soleado'), V('kumori','くもり','','kumori','nublado'), V('yuki','雪','ゆき','yuki','nieve')
  ],
  h8b: [
    V('densha','電車','でんしゃ','densha','tren'), V('shinkansen','新幹線','しんかんせん','shinkansen','tren bala'), V('chikatetsu','地下鉄','ちかてつ','chikatetsu','metro'),
    V('jitensha','自転車','じてんしゃ','jitensha','bicicleta'), V('fune','船','ふね','fune','barco'), V('hikouki','飛行機','ひこうき','hikōki','avión'),
    V('bansen','〜番線','〜ばんせん','~bansen','andén número…'), V('noru','乗ります','のります','norimasu','subir (a un transporte)'), V('oriru','降ります','おります','orimasu','bajar (de un transporte)')
  ],
  h8c: [
    V('matte','待ってください','まってください','matte kudasai','espere, por favor'), V('misete','見せてください','みせてください','misete kudasai','enséñemelo, por favor'),
    V('mouichido','もう一度','もういちど','mō ichido','otra vez'), V('yukkuri','ゆっくり','','yukkuri','despacio'), V('oshiete','教えてください','おしえてください','oshiete kudasai','dígame, por favor'),
    V('totte','撮ってください','とってください','totte kudasai','hágame (una foto), por favor'), V('daijoubu','だいじょうぶ','','daijōbu','bien / no pasa nada'),
    V('wakarimasen','わかりません','','wakarimasen','no entiendo')
  ],
  // Fukuoka · días, semanas y la noche en el yatai
  f9a: [
    V('getsuyoubi','月曜日','げつようび','getsuyōbi','lunes'), V('kayoubi','火曜日','かようび','kayōbi','martes'), V('suiyoubi','水曜日','すいようび','suiyōbi','miércoles'),
    V('mokuyoubi','木曜日','もくようび','mokuyōbi','jueves'), V('kinyoubi','金曜日','きんようび','kin’yōbi','viernes'), V('doyoubi','土曜日','どようび','doyōbi','sábado'),
    V('nichiyoubi','日曜日','にちようび','nichiyōbi','domingo'), V('nanyoubi','何曜日','なんようび','nan’yōbi','¿qué día de la semana?')
  ],
  f9b: [
    V('kinou','昨日','きのう','kinō','ayer'), V('mainichi','毎日','まいにち','mainichi','cada día'), V('konshuu','今週','こんしゅう','konshū','esta semana'),
    V('raishuu','来週','らいしゅう','raishū','la semana que viene'), V('senshuu','先週','せんしゅう','senshū','la semana pasada'), V('shuumatsu','週末','しゅうまつ','shūmatsu','fin de semana'),
    V('kotoshi','今年','ことし','kotoshi','este año'), V('kyonen','去年','きょねん','kyonen','el año pasado'), V('rainen','来年','らいねん','rainen','el año que viene')
  ],
  f9c: [
    V('yatai','屋台','やたい','yatai','puesto de comida callejero'), V('tonkotsu','とんこつ','','tonkotsu','caldo de hueso de cerdo'), V('kaedama','替え玉','かえだま','kaedama','ración extra de fideos'),
    V('issho','いっしょに','','issho ni','juntos'), V('yoru','夜','よる','yoru','noche'), V('tanoshikatta','楽しかった','たのしかった','tanoshikatta','fue divertido'),
    V('kara','〜から','','~kara','desde…'), V('made','〜まで','','~made','hasta…')
  ],
  // Monte Fuji · naturaleza, contadores y examen
  z10a: [
    V('fujisan','富士山','ふじさん','Fuji-san','monte Fuji'), V('kawa','川','かわ','kawa','río'), V('umi','海','うみ','umi','mar'), V('sora','空','そら','sora','cielo'),
    V('ki','木','き','ki','árbol'), V('mizuumi','湖','みずうみ','mizuumi','lago'), V('kumo','雲','くも','kumo','nube'), V('hinode','日の出','ひので','hinode','amanecer'),
    V('choujou','頂上','ちょうじょう','chōjō','cima'), V('noboru','登ります','のぼります','noborimasu','subir (una montaña)')
  ],
  z10b: [
    V('hitotsu','ひとつ','','hitotsu','uno (cosa)'), V('futatsu','ふたつ','','futatsu','dos (cosas)'), V('mittsu','みっつ','','mittsu','tres (cosas)'),
    V('hitori','一人','ひとり','hitori','una persona / solo'), V('futari','二人','ふたり','futari','dos personas'), V('sannin','三人','さんにん','sannin','tres personas'),
    V('nannin','何人','なんにん','nannin','¿cuántas personas?'), V('ikutsu','いくつ','','ikutsu','¿cuántos? (cosas)'), V('mai','〜枚','〜まい','~mai','contador de cosas planas'),
    V('hon2','〜本','〜ほん','~hon','contador de cosas alargadas')
  ],
  z10c: [
    V('kuni','国','くに','kuni','país'), V('gaikoku','外国','がいこく','gaikoku','extranjero'), V('jikan','時間','じかん','jikan','tiempo / horas'),
    V('kotoba','言葉','ことば','kotoba','palabra'), V('shitsumon','質問','しつもん','shitsumon','pregunta'), V('shiken','試験','しけん','shiken','examen'),
    V('ganbaru','頑張ります','がんばります','ganbarimasu','esforzarse / darlo todo'), V('wakaru','わかります','','wakarimasu','entender')
  ]
};

// ===== Kanji (N5) =====
// [kanji, significado, on, kun, palabra, lectura, traducción, chino si cambia]
const KJ = [
  // Hakone · personas
  ['人','persona','ジン, ニン','ひと','日本人','にほんじん','japonés (persona)'],
  ['日','sol, día','ニチ, ジツ','ひ, か','日本','にほん','Japón'],
  ['本','libro, origen','ホン','もと','本','ほん','libro'],
  ['語','idioma','ゴ','かた(る)','日本語','にほんご','idioma japonés','语'],
  ['名','nombre','メイ, ミョウ','な','名前','なまえ','nombre'],
  ['学','estudiar','ガク','まな(ぶ)','学生','がくせい','estudiante'],
  ['生','vida, nacer','セイ, ショウ','い(きる), う(まれる)','先生','せんせい','profesor'],
  ['先','antes, punta','セン','さき','先生','せんせい','profesor'],
  ['子','niño','シ','こ','子供','こども','niño'],
  ['女','mujer','ジョ','おんな','女の人','おんなのひと','mujer'],
  ['男','hombre','ダン, ナン','おとこ','男の人','おとこのひと','hombre'],
  ['何','qué','カ','なに, なん','何','なん','qué'],
  ['友','amigo','ユウ','とも','友達','ともだち','amigo'],
  // Nagoya · números, dinero y hora
  ['一','uno','イチ','ひと(つ)','一つ','ひとつ','uno (cosa)'],
  ['二','dos','ニ','ふた(つ)','二つ','ふたつ','dos (cosas)'],
  ['三','tres','サン','みっ(つ)','三つ','みっつ','tres (cosas)'],
  ['四','cuatro','シ','よん, よ','四時','よじ','las cuatro'],
  ['五','cinco','ゴ','いつ(つ)','五つ','いつつ','cinco (cosas)'],
  ['六','seis','ロク','むっ(つ)','六つ','むっつ','seis (cosas)'],
  ['七','siete','シチ','なな','七時','しちじ','las siete'],
  ['八','ocho','ハチ','やっ(つ)','八つ','やっつ','ocho (cosas)'],
  ['九','nueve','キュウ, ク','ここの(つ)','九時','くじ','las nueve'],
  ['十','diez','ジュウ','とお','十円','じゅうえん','diez yenes'],
  ['百','cien','ヒャク','—','三百','さんびゃく','trescientos'],
  ['千','mil','セン','ち','三千','さんぜん','tres mil'],
  ['万','diez mil','マン','—','一万円','いちまんえん','10 000 yenes'],
  ['円','yen, círculo','エン','まる(い)','百円','ひゃくえん','cien yenes','元 / 圆'],
  ['時','hora, tiempo','ジ','とき','何時','なんじ','¿qué hora?','时'],
  ['半','mitad','ハン','なか(ば)','三時半','さんじはん','las tres y media'],
  ['今','ahora','コン','いま','今','いま','ahora'],
  ['午','mediodía','ゴ','—','午後','ごご','por la tarde'],
  // Kioto · verbos
  ['行','ir','コウ, ギョウ','い(く)','行きます','いきます','ir'],
  ['来','venir','ライ','く(る), き(ます)','来ます','きます','venir'],
  ['見','ver','ケン','み(る)','見ます','みます','ver','见'],
  ['食','comer','ショク','た(べる)','食べます','たべます','comer'],
  ['飲','beber','イン','の(む)','飲みます','のみます','beber','饮'],
  ['聞','oír, preguntar','ブン','き(く)','聞きます','ききます','escuchar','闻'],
  ['読','leer','ドク','よ(む)','読みます','よみます','leer','读'],
  ['書','escribir','ショ','か(く)','書きます','かきます','escribir','书'],
  ['話','hablar','ワ','はな(す)','話します','はなします','hablar','话'],
  ['買','comprar','バイ','か(う)','買います','かいます','comprar','买'],
  ['休','descansar','キュウ','やす(む)','休みます','やすみます','descansar'],
  ['出','salir','シュツ','で(る), だ(す)','出ます','でます','salir'],
  ['入','entrar','ニュウ','はい(る), い(れる)','入ります','はいります','entrar'],
  // Nara · lugares y direcciones
  ['上','arriba','ジョウ','うえ, あ(がる)','上','うえ','arriba'],
  ['下','abajo','カ, ゲ','した, さ(がる)','下','した','abajo'],
  ['中','dentro, centro','チュウ','なか','中','なか','dentro'],
  ['外','fuera','ガイ','そと','外国','がいこく','extranjero'],
  ['右','derecha','ウ, ユウ','みぎ','右','みぎ','derecha'],
  ['左','izquierda','サ','ひだり','左','ひだり','izquierda'],
  ['前','delante, antes','ゼン','まえ','名前','なまえ','nombre'],
  ['後','detrás, después','ゴ, コウ','うし(ろ), あと','後ろ','うしろ','detrás','后'],
  ['東','este','トウ','ひがし','東京','とうきょう','Tokio','东'],
  ['西','oeste','セイ, サイ','にし','西','にし','oeste'],
  ['南','sur','ナン','みなみ','南','みなみ','sur'],
  ['北','norte','ホク','きた','北','きた','norte'],
  ['間','intervalo, entre','カン','あいだ, ま','時間','じかん','tiempo / horas','间'],
  // Osaka · adjetivos
  ['大','grande','ダイ, タイ','おお(きい)','大きい','おおきい','grande'],
  ['小','pequeño','ショウ','ちい(さい), こ','小さい','ちいさい','pequeño'],
  ['高','alto, caro','コウ','たか(い)','高い','たかい','caro / alto'],
  ['安','barato, tranquilo','アン','やす(い)','安い','やすい','barato'],
  ['新','nuevo','シン','あたら(しい)','新しい','あたらしい','nuevo'],
  ['古','viejo','コ','ふる(い)','古い','ふるい','viejo (cosa)'],
  ['長','largo','チョウ','なが(い)','長い','ながい','largo','长'],
  ['白','blanco','ハク','しろ','白い','しろい','blanco'],
  ['多','mucho','タ','おお(い)','多い','おおい','muchos'],
  ['少','poco','ショウ','すく(ない), すこ(し)','少し','すこし','un poco'],
  // Hiroshima · familia, tiempo y transporte
  ['父','padre','フ','ちち','父','ちち','mi padre'],
  ['母','madre','ボ','はは','母','はは','mi madre'],
  ['気','espíritu, ánimo','キ','—','元気','げんき','animado / bien','气'],
  ['天','cielo','テン','あま','天気','てんき','el tiempo (clima)'],
  ['雨','lluvia','ウ','あめ','雨','あめ','lluvia'],
  ['電','electricidad','デン','—','電車','でんしゃ','tren','电'],
  ['車','coche','シャ','くるま','車','くるま','coche','车'],
  ['会','reunirse','カイ','あ(う)','会社','かいしゃ','empresa'],
  ['店','tienda','テン','みせ','店','みせ','tienda'],
  ['駅','estación','エキ','—','駅','えき','estación','站'],
  // Fukuoka · días y semanas
  ['月','luna, mes','ゲツ, ガツ','つき','月曜日','げつようび','lunes'],
  ['火','fuego','カ','ひ','火曜日','かようび','martes'],
  ['水','agua','スイ','みず','水曜日','すいようび','miércoles'],
  ['木','árbol','モク','き','木曜日','もくようび','jueves'],
  ['金','oro, dinero','キン','かね','金曜日','きんようび','viernes'],
  ['土','tierra','ド','つち','土曜日','どようび','sábado'],
  ['曜','día de la semana','ヨウ','—','日曜日','にちようび','domingo'],
  ['毎','cada','マイ','—','毎日','まいにち','cada día','每'],
  ['週','semana','シュウ','—','今週','こんしゅう','esta semana','周'],
  ['年','año','ネン','とし','今年','ことし','este año'],
  // Monte Fuji · naturaleza y repaso
  ['山','montaña','サン','やま','富士山','ふじさん','monte Fuji'],
  ['川','río','セン','かわ','川','かわ','río'],
  ['国','país','コク','くに','外国','がいこく','extranjero'],
  ['校','escuela','コウ','—','学校','がっこう','escuela'],
  ['社','empresa, santuario','シャ','やしろ','会社','かいしゃ','empresa']
].map(([k, es, on, kun, w, wk, wes, zh]) => ({ id: 'j:' + k, k, es, on, kun, w, wk, wes, zh: zh || null }));
const KJ_BY = {}; KJ.forEach(x => KJ_BY[x.k] = x);
const kj = s => s.split('').map(c => 'j:' + c);

// ===== Gramática (píldoras) =====
// ex: [japonés, romaji, español] · q: [frase con ＿, opciones (la primera es la buena), explicación]
const GRAMMAR = {
  'g:wa': { t: 'は: el tema de la frase', p: 'は marca de qué hablas: «en cuanto a…». Se escribe は pero se lee «wa».',
    ex: [['わたしは アルベルトです。','watashi wa Aruberuto desu','Yo soy Alberto.'], ['これは すしです。','kore wa sushi desu','Esto es sushi.']],
    q: [['わたし＿ スペインじんです。',['は','を','か'],'は marca el tema: «yo» y se lee wa.'], ['ねこ＿ かわいいです。',['は','の','か'],'Hablamos del gato: tema con は.']] },
  'g:desu': { t: 'です y じゃありません: ser / no ser', p: 'です al final hace la frase educada: «es / soy». Para negarlo: じゃありません.',
    ex: [['がくせいです。','gakusei desu','Soy estudiante.'], ['いしゃじゃありません。','isha ja arimasen','No soy médico.']],
    q: [['わたしは せんせい＿。 (no soy profesor)',['じゃありません','です','ですか'],'Negativo: じゃありません.'], ['これは ほん＿。 (es un libro)',['です','じゃありません','か'],'Afirmativo educado: です.']] },
  'g:ka': { t: 'か: preguntas', p: 'Para preguntar, añade か al final. No hace falta cambiar el orden ni poner «¿?».',
    ex: [['がくせいですか。','gakusei desu ka','¿Eres estudiante?'], ['はい、そうです。','hai, sō desu','Sí, así es.']],
    q: [['にほんじんです＿。 (¿eres japonés?)',['か','は','の'],'か al final convierte la frase en pregunta.'], ['これは なんです＿。',['か','を','も'],'¿Qué es esto? → …なんですか.']] },
  'g:no': { t: 'の: de (posesión)', p: 'A の B = «B de A». El dueño va delante: わたしの ほん = mi libro.',
    ex: [['わたしの なまえ','watashi no namae','mi nombre'], ['にほんごの せんせい','nihongo no sensei','profesor de japonés']],
    q: [['わたし＿ かぎです。 (es mi llave)',['の','は','か'],'Posesión: わたしの = mío/mi.'], ['ともだち＿ くるま (el coche de mi amigo)',['の','は','も'],'A の B: el coche del amigo.']] },
  'g:mo': { t: 'も: también', p: 'も sustituye a は para decir «también».',
    ex: [['わたしも がくせいです。','watashi mo gakusei desu','Yo también soy estudiante.']],
    q: [['A: わたしは スペインじんです。 B: わたし＿ スペインじんです。',['も','は','の'],'«Yo también» → わたしも.']] },
  'g:kosoa': { t: 'これ, それ, あれ', p: 'これ: esto (cerca de mí). それ: eso (cerca de ti). あれ: aquello (lejos de los dos). どれ: ¿cuál?',
    ex: [['それは なんですか。','sore wa nan desu ka','¿Qué es eso?'], ['あれは ふじさんです。','are wa Fuji-san desu','Aquello es el monte Fuji.']],
    q: [['(lejos, en el horizonte) ＿は ふじさんです。',['あれ','これ','それ'],'Lejos de los dos: あれ.'], ['(en mi mano) ＿は わたしの さいふです。',['これ','あれ','それ'],'En mi mano: これ.']] },
  'g:num': { t: 'Números y precios', p: 'Los números se construyen como bloques: 二十 = 20, 三百 = 300. Ojo: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく, 3000 = さんぜん.',
    ex: [['ごひゃくえん','gohyaku en','500 yenes'], ['せんにひゃくえん','sen nihyaku en','1200 yenes']],
    q: [['300 yenes',['さんびゃくえん','さんひゃくえん','みっつえん'],'300 cambia a さんびゃく.'], ['20',['にじゅう','じゅうに','ふたつ'],'2 × 10 = にじゅう. じゅうに es 12.']] },
  'g:ikura': { t: 'いくらですか: ¿cuánto es?', p: 'Señala o nombra la cosa y pregunta いくらですか. Te responderán «X えんです».',
    ex: [['これは いくらですか。','kore wa ikura desu ka','¿Cuánto cuesta esto?'], ['さんびゃくえんです。','sanbyaku en desu','Son 300 yenes.']],
    q: [['この ケーキは ＿ですか。',['いくら','なん','だれ'],'Precio: いくら.']] },
  'g:kudasai': { t: '〜を ください: deme…', p: 'Cosa + を + ください = «deme…, por favor». を se lee «o».',
    ex: [['コーヒーを ください。','kōhī o kudasai','Un café, por favor.'], ['これを ください。','kore o kudasai','Esto, por favor.']],
    q: [['みず＿ ください。',['を','は','の'],'Lo que pides va con を.']] },
  'g:ji': { t: 'La hora: 〜じ〜ふん', p: 'Hora + じ, minutos + ふん/ぷん. Y media: はん. Ojo: 4 en punto = よじ, 7 = しちじ, 9 = くじ.',
    ex: [['いま なんじですか。','ima nanji desu ka','¿Qué hora es?'], ['さんじはんです。','sanji han desu','Son las tres y media.']],
    q: [['Las 4:00',['よじ','しじ','よんじ'],'Las cuatro es よじ.'], ['Las 9:30',['くじはん','きゅうじはん','くじはんぶん'],'Nueve en punto = くじ; y media = はん.']] },
  // Kioto
  'g:masu': { t: 'Verbos en ます: sí y no', p: 'Los verbos educados acaban en ます (afirmativo) y ません (negativo). No hay futuro aparte: たべます vale para «como» y para «comeré».',
    ex: [['すしを たべます。','sushi o tabemasu','Como sushi.'], ['おさけを のみません。','osake o nomimasen','No bebo alcohol.']],
    q: [['あした きょうとに いき＿。 (iré)',['ます','ません','です'],'Afirmativo: 〜ます. Sirve también para el futuro.'], ['わたしは コーヒーを のみ＿。 (no bebo)',['ません','ます','じゃありません'],'Negativo de verbo: 〜ません. じゃありません es para sustantivos.']] },
  'g:wo': { t: 'を: lo que recibe la acción', p: 'を marca lo que comes, ves, compras o lees. Se escribe を y se lee «o».',
    ex: [['ほんを よみます。','hon o yomimasu','Leo un libro.'], ['しゃしんを とります。','shashin o torimasu','Hago una foto.']],
    q: [['テレビ＿ みます。',['を','は','の'],'Lo que ves va con を.'], ['にほんご＿ はなします。',['を','か','の'],'Lo que hablas, el idioma, va con を.']] },
  'g:freq': { t: 'まいにち, よく, ときどき, あまり', p: 'La frecuencia va antes del verbo: まいにち (cada día), よく (a menudo), ときどき (a veces). あまり (no mucho) y ぜんぜん (nada) piden el verbo en negativo.',
    ex: [['よく おてらを みます。','yoku otera o mimasu','Veo templos a menudo.'], ['あまり テレビを みません。','amari terebi o mimasen','No veo mucho la tele.']],
    q: [['あまり おさけを のみ＿。',['ません','ます','です'],'あまり siempre va con negativo.'], ['＿ コーヒーを のみます。 (cada día)',['まいにち','あまり','ぜんぜん'],'Cada día = まいにち.']] },
  'g:mashou': { t: '〜ませんか y 〜ましょう: invitar', p: 'Cambia ます por ませんか para invitar con cortesía («¿por qué no…?») y por ましょう para «¡vamos a…!».',
    ex: [['いっしょに いきませんか。','issho ni ikimasen ka','¿Vamos juntos?'], ['はい、いきましょう！','hai, ikimashō','¡Sí, vamos!']],
    q: [['(invitas con cortesía) おちゃを のみ＿か。',['ません','ます','ましょう'],'Invitación educada: 〜ませんか.'], ['(aceptas con ganas) はい、たべ＿！',['ましょう','ません','ませんか'],'«¡Comamos!» → 〜ましょう.']] },
  // Nara
  'g:ni': { t: 'に y へ: adónde y a qué hora', p: 'Con verbos de movimiento, に o へ marcan el destino: えきに いきます. に también marca la hora exacta: 七時に おきます. へ se lee «e».',
    ex: [['ならに いきます。','Nara ni ikimasu','Voy a Nara.'], ['六時に おきます。','rokuji ni okimasu','Me levanto a las seis.']],
    q: [['こうえん＿ いきます。',['に','を','の'],'Destino: に (o へ).'], ['八時＿ がっこうに いきます。',['に','で','を'],'Hora exacta: に.']] },
  'g:de': { t: 'で: dónde y con qué', p: 'で marca el lugar donde haces algo (こうえんで あそびます) y el medio (バスで いきます: voy en autobús).',
    ex: [['としょかんで ほんを よみます。','toshokan de hon o yomimasu','Leo en la biblioteca.'], ['でんしゃで いきます。','densha de ikimasu','Voy en tren.']],
    q: [['こうえん＿ しかを みます。',['で','に','を'],'Lugar donde haces algo: で.'], ['バス＿ ならに いきます。',['で','を','は'],'Medio de transporte: で.']] },
  'g:aru': { t: 'あります y います: hay', p: 'あります para cosas y plantas; います para personas y animales. Lugar + に + cosa + が + あります.',
    ex: [['こうえんに しかが います。','kōen ni shika ga imasu','En el parque hay ciervos.'], ['えきの まえに ぎんこうが あります。','eki no mae ni ginkō ga arimasu','Delante de la estación hay un banco.']],
    q: [['こうえんに しかが ＿。',['います','あります','です'],'Los animales usan います.'], ['つくえの うえに ほんが ＿。',['あります','います','です'],'Las cosas usan あります.']] },
  'g:doko': { t: 'どこですか: ¿dónde está?', p: 'Cosa + は + どこですか = «¿dónde está…?». La respuesta: lugar + です, o una posición: ぎんこうの となりです (al lado del banco).',
    ex: [['トイレは どこですか。','toire wa doko desu ka','¿Dónde está el baño?'], ['ぎんこうの となりです。','ginkō no tonari desu','Al lado del banco.']],
    q: [['すみません、えきは ＿ですか。',['どこ','なん','だれ'],'Lugar: どこ.'], ['ゆうびんきょくは ぎんこう＿ みぎです。',['の','を','で'],'Posición: A の みぎ = a la derecha de A.']] },
  // Osaka
  'g:iadj': { t: 'Adjetivos い', p: 'Acaban en い y van antes del nombre o antes de です. Negativo: い → くないです. Ojo: いい → よくないです.',
    ex: [['たこやきは おいしいです。','takoyaki wa oishii desu','Los takoyaki están ricos.'], ['きょうは さむくないです。','kyō wa samuku nai desu','Hoy no hace frío.']],
    q: [['この ラーメンは たか＿。 (no es caro)',['くないです','じゃありません','いです'],'Negativo de adjetivo い: 〜くないです.'], ['この みせは ＿ないです。 (no es bueno)',['よく','いく','いい'],'いい es irregular: よくないです.']] },
  'g:naadj': { t: 'Adjetivos な', p: 'Delante de un nombre llevan な: きれいな まち. Al final, solo です. El negativo, como los sustantivos: じゃありません.',
    ex: [['おおさかは にぎやかな まちです。','Ōsaka wa nigiyaka na machi desu','Osaka es una ciudad animada.'], ['ここは しずかじゃありません。','koko wa shizuka ja arimasen','Aquí no hay tranquilidad.']],
    q: [['きれい＿ おてら',['な','い','の'],'Adjetivo な delante de un nombre: な.'], ['この こうえんは しずか＿。 (no es tranquilo)',['じゃありません','くないです','ないです'],'Adjetivo な en negativo: じゃありません.']] },
  'g:suki': { t: '好きです: me gusta', p: 'Lo que te gusta va con が: すしが すきです. «Me encanta»: だいすき. «No me gusta»: きらい, o más suave, あまり すきじゃありません.',
    ex: [['たこやきが だいすきです。','takoyaki ga daisuki desu','Me encantan los takoyaki.'], ['やさいが あまり すきじゃありません。','yasai ga amari suki ja arimasen','No me gustan mucho las verduras.']],
    q: [['ラーメン＿ すきです。',['が','を','で'],'Lo que te gusta va con が.'], ['にくが あまり ＿。',['すきじゃありません','すきです','だいすきです'],'あまり va con negativo.']] },
  'g:adjn': { t: 'Adjetivo + nombre', p: 'El adjetivo va delante del nombre, nunca detrás: ちいさい いぬ (perro pequeño), ゆうめいな おてら (templo famoso).',
    ex: [['あたらしい カメラです。','atarashii kamera desu','Es una cámara nueva.'], ['ゆうめいな みせです。','yūmei na mise desu','Es una tienda famosa.']],
    q: [['Un perro pequeño',['ちいさい いぬ','いぬ ちいさい','ちいさいな いぬ'],'Adjetivo い delante del nombre, sin な.'], ['Un templo famoso',['ゆうめいな おてら','ゆうめい おてら','おてら ゆうめい'],'Adjetivo な + な + nombre.']] },
  // Hiroshima
  'g:te': { t: 'La forma て', p: 'La forma て une frases y sirve para pedir. Por grupos: たべます → たべて, みます → みて; かきます → かいて; のみます → のんで; まちます → まって; はなします → はなして. Y la rebelde: いきます → いって.',
    ex: [['まって','matte','espera (forma て de まちます)'], ['のんで','nonde','bebe (forma て de のみます)']],
    q: [['みます → ＿',['みて','みって','みんで'],'みます, たべます…: quita ます y pon て.'], ['のみます → ＿',['のんで','のみて','のって'],'〜みます → 〜んで.'], ['いきます → ＿',['いって','いきて','いいて'],'いきます es la excepción: いって.']] },
  'g:kudasai2': { t: '〜てください: hágalo, por favor', p: 'Forma て + ください = petición educada. Con すみません delante suena aún más amable.',
    ex: [['ゆっくり はなして ください。','yukkuri hanashite kudasai','Hable despacio, por favor.'], ['もう いちど いって ください。','mō ichido itte kudasai','Repítalo, por favor.']],
    q: [['(quieres que espere) ちょっと ＿ ください。',['まって','まち','まつ'],'Forma て: まって ください.'], ['しゃしんを ＿ ください。',['とって','とりて','とんで'],'とります → とって.']] },
  'g:teiru': { t: '〜ています: estar haciendo', p: 'Forma て + います = acción en curso: あめが ふって います (está lloviendo). También estados: けっこんして います (estoy casado).',
    ex: [['いま なにを して いますか。','ima nani o shite imasu ka','¿Qué estás haciendo?'], ['ともだちを まって います。','tomodachi o matte imasu','Estoy esperando a un amigo.']],
    q: [['いま ごはんを たべて ＿。',['います','あります','です'],'Acción en curso: 〜て います.'], ['(estoy esperando) ともだちを ＿ います。',['まって','まち','まつ'],'Forma て + います.']] },
  'g:temo': { t: '〜てもいいですか: ¿puedo…?', p: 'Forma て + も いいですか = «¿puedo…?». Respuestas: はい、どうぞ (adelante) o すみません、ちょっと… (lo siento, mejor no).',
    ex: [['しゃしんを とっても いいですか。','shashin o tottemo ii desu ka','¿Puedo hacer una foto?'], ['はい、どうぞ。','hai, dōzo','Sí, adelante.']],
    q: [['ここに すわって＿ いいですか。',['も','を','は'],'Pedir permiso: 〜ても いいですか.'], ['A: たばこを すっても いいですか。 B: すみません、＿。',['ちょっと…','どうぞ','いいですね'],'Para negar con tacto: ちょっと….']] },
  // Fukuoka
  'g:mashita': { t: 'Pasado: 〜ました', p: 'Pasado afirmativo: ます → ました. Pasado negativo: ません → ませんでした.',
    ex: [['きのう ラーメンを たべました。','kinō rāmen o tabemashita','Ayer comí ramen.'], ['せんしゅう はたらきませんでした。','senshū hatarakimasen deshita','La semana pasada no trabajé.']],
    q: [['きのう えいがを み＿。 (vi)',['ました','ます','ません'],'Pasado: 〜ました.'], ['どようびは うちに いました。どこにも いき＿。 (no fui)',['ませんでした','ません','ました'],'Pasado negativo: 〜ませんでした.']] },
  'g:katta': { t: 'Pasado de adjetivos: 〜かった, 〜でした', p: 'Adjetivo い: い → かったです (たのしかったです). Ojo: いい → よかったです. Sustantivos y adjetivos な: です → でした (きれいでした).',
    ex: [['りょこうは たのしかったです。','ryokō wa tanoshikatta desu','El viaje fue divertido.'], ['まつりは にぎやかでした。','matsuri wa nigiyaka deshita','El festival estuvo animado.']],
    q: [['ラーメンは おいし＿。 (estaba rico)',['かったです','いでした','かったでした'],'い → かったです.'], ['おまつりは にぎやか＿。 (estuvo animado)',['でした','かったです','です'],'Adjetivo な: でした.'], ['えいがは ＿です。 (estuvo bien)',['よかった','いかった','いいでした'],'いい es irregular: よかったです.']] },
  'g:tai': { t: '〜たいです: quiero…', p: 'Quita ます y pon たいです: たべます → たべたいです (quiero comer). Lo que quieres puede ir con が o を.',
    ex: [['とんこつラーメンが たべたいです。','tonkotsu rāmen ga tabetai desu','Quiero comer ramen tonkotsu.'], ['また にほんに いきたいです。','mata Nihon ni ikitai desu','Quiero volver a Japón.']],
    q: [['やたいに いき＿です。 (quiero ir)',['たい','ます','たく'],'Deseo: raíz + たいです.'], ['なにを のみ＿ですか。 (¿qué quieres beber?)',['たい','ました','ません'],'のみたいですか.']] },
  'g:made': { t: 'から y まで: de… a…', p: 'から = desde y まで = hasta. Valen para horas, días y lugares: 九時から 五時まで.',
    ex: [['やたいは 六時からです。','yatai wa rokuji kara desu','Los yatai abren desde las seis.'], ['げつようびから きんようびまで はたらきます。','getsuyōbi kara kin’yōbi made hatarakimasu','Trabajo de lunes a viernes.']],
    q: [['九時＿ 五時まで はたらきます。',['から','まで','に'],'Desde: から.'], ['とうきょうから ふくおか＿ ひこうきで いきます。',['まで','から','を'],'Hasta: まで.']] },
  // Monte Fuji
  'g:count': { t: 'Contar cosas y personas', p: 'Cosas: ひとつ, ふたつ, みっつ, よっつ, いつつ… Personas: ひとり, ふたり, さんにん, よにん. Para preguntar: いくつ (cosas) y なんにん (personas).',
    ex: [['おにぎりを みっつ ください。','onigiri o mittsu kudasai','Tres onigiri, por favor.'], ['なんにんですか。ふたりです。','nannin desu ka. futari desu','¿Cuántos son? Dos.']],
    q: [['(en el restaurante, sois dos) ＿です。',['ふたり','ふたつ','ににん'],'Dos personas: ふたり.'], ['おにぎりを ＿ ください。 (tres)',['みっつ','さんにん','さんまい'],'Cosas en general: みっつ.']] },
  'g:ga': { t: 'は y が', p: 'は presenta el tema (de qué hablas). が señala quién o qué: tras だれ y なに, y con あります, います, すき y わかります.',
    ex: [['だれが きましたか。たなかさんが きました。','dare ga kimashita ka. Tanaka-san ga kimashita','¿Quién vino? Vino Tanaka.'], ['にほんごが わかります。','nihongo ga wakarimasu','Entiendo japonés.']],
    q: [['だれ＿ いますか。',['が','は','を'],'Tras だれ va が, nunca は.'], ['わたしは えいご＿ わかります。',['が','を','で'],'わかります pide が.']] },
  'g:kara': { t: 'から: porque', p: 'Razón + から, y después el resultado: さむいですから、うちに います (como hace frío, me quedo en casa).',
    ex: [['あしたは しけんですから、べんきょうします。','ashita wa shiken desu kara, benkyō shimasu','Como mañana hay examen, estudio.'], ['どうしてですか。つかれましたから。','dōshite desu ka. tsukaremashita kara','¿Por qué? Porque estoy cansado.']],
    q: [['あめです＿、かさを もって いきます。',['から','まで','が'],'Razón: から.'], ['どうして のぼりますか。― ふじさんが すきです＿。',['から','まで','か'],'Para responder «¿por qué?»: 〜から.']] },
  'g:dou': { t: 'どうですか y どうでしたか', p: 'どうですか = ¿qué tal? (ahora). どうでしたか = ¿qué tal fue? Para ofrecer algo con mucha cortesía: おちゃは いかがですか.',
    ex: [['にほんは どうでしたか。','Nihon wa dō deshita ka','¿Qué tal Japón?'], ['すばらしかったです！','subarashikatta desu','¡Fue maravilloso!']],
    q: [['(el viaje ya pasó) りょこうは ＿でしたか。',['どう','なに','どこ'],'¿Qué tal fue? → どうでしたか.'], ['A: ふじさんは どうでしたか。 B: ＿。',['たのしかったです','たのしいでした','たのしくです'],'Adjetivo い en pasado: 〜かったです.']] }
};

// ===== Conversaciones en situación =====
// Líneas: {w:'a'|'b', jp, ro, es} (hablan otros) o {w:'me', o:[[jp, ro, es, ok, porqué]]} (eliges tú)
const C = (id, t, mission, lines, note) => ({ id: 'c:' + id, t, mission, lines, note });
const ME = (...o) => ({ w: 'me', o });
const CONVS = {
  saludos: C('saludos', 'Saludos en el hotel', 'Saluda por la mañana, da las gracias y despídete.', [
    { w: 'a', jp: 'おはようございます！', ro: 'ohayō gozaimasu', es: '¡Buenos días! (educado)' },
    ME(['おはようございます。','ohayō gozaimasu','Buenos días.',1], ['こんばんは。','konbanwa','Buenas noches.',0,'こんばんは es para la noche.'], ['さようなら。','sayōnara','Adiós.',0,'Aún no te vas.']),
    { w: 'a', jp: 'どうぞ、コーヒーです。', ro: 'dōzo, kōhī desu', es: 'Tenga, un café.' },
    ME(['ありがとうございます。','arigatō gozaimasu','Muchas gracias.',1], ['すみません、いいえ。','sumimasen, iie','Perdón, no.',0,'Te están ofreciendo algo: agradece.'], ['おやすみなさい。','oyasumi nasai','Buenas noches (a dormir).',0,'Eso se dice al irse a dormir.']),
    { w: 'a', jp: 'いってらっしゃい！', ro: 'itterasshai', es: '¡Que vaya bien! (al salir)' },
    ME(['いってきます！','ittekimasu','¡Me voy (y vuelvo)!',1], ['いただきます。','itadakimasu','¡Que aproveche!',0,'いただきます es antes de comer.'], ['はじめまして。','hajimemashite','Encantado.',0,'Eso es al conocer a alguien.'])
  ], 'En Japón se dice おはようございます hasta media mañana y, al salir de casa o del hotel, いってきます: «me voy y vuelvo».'),
  cafe: C('cafe', 'En la cafetería', 'Pide un café con hielo y paga.', [
    { w: 'a', jp: 'いらっしゃいませ！', ro: 'irasshaimase', es: '¡Bienvenido! (no se contesta)' },
    { w: 'a', jp: 'ごちゅうもんは？', ro: 'go-chūmon wa?', es: '¿Qué va a pedir?' },
    ME(['アイスコーヒーを ください。','aisu kōhī o kudasai','Un café con hielo, por favor.',1], ['アイスコーヒーです。','aisu kōhī desu','Soy un café con hielo.',0,'Suena a «soy un café». Usa を ください.'], ['ありがとう、コーヒー。','arigatō, kōhī','Gracias, café.',0,'Para pedir: cosa + を ください.']),
    { w: 'a', jp: 'サイズは？', ro: 'saizu wa?', es: '¿De qué tamaño?' },
    ME(['エムで おねがいします。','emu de onegaishimasu','Mediano (M), por favor.',1], ['ミルクです。','miruku desu','Es leche.',0,'Te han preguntado el tamaño.']),
    { w: 'a', jp: 'はい、ごひゃくえんです。', ro: 'hai, gohyaku en desu', es: 'Sí, son 500 yenes.' },
    ME(['はい、どうぞ。','hai, dōzo','Sí, aquí tiene.',1], ['いくらですか。','ikura desu ka','¿Cuánto es?',0,'Ya te lo han dicho: 500 yenes.'])
  ], 'En Japón no se deja propina, y el dinero se deja en la bandejita de la caja, no en la mano.'),
  conbini: C('conbini', 'En el konbini', 'Compra una bebida y un dulce.', [
    { w: 'a', jp: 'いらっしゃいませ。', ro: 'irasshaimase', es: 'Bienvenido.' },
    ME(['これと これを ください。','kore to kore o kudasai','Esto y esto, por favor.',1], ['これは だれですか。','kore wa dare desu ka','¿Quién es esto?',0,'だれ es «quién».']),
    { w: 'a', jp: 'ふくろは いりますか。', ro: 'fukuro wa irimasu ka', es: '¿Necesita bolsa?' },
    ME(['いいえ、だいじょうぶです。','iie, daijōbu desu','No, no hace falta.',1], ['はい、ジュースです。','hai, jūsu desu','Sí, es zumo.',0,'Te preguntan por la bolsa.']),
    { w: 'a', jp: 'ろっぴゃくえんです。', ro: 'roppyaku en desu', es: 'Son 600 yenes.' },
    ME(['カードで いいですか。','kādo de ii desu ka','¿Puedo pagar con tarjeta?',1], ['ろっぴゃくですか。いいえ。','roppyaku desu ka. iie','¿600? No.',0,'Mejor pregunta si aceptan tarjeta.'])
  ], 'Los konbini abren 24 h y tienen de todo: comida caliente, cajero, recogida de paquetes y hasta para pagar facturas.'),
  ryokan: C('ryokan', 'Check-in en el ryokan', 'Preséntate y recoge la llave.', [
    { w: 'a', jp: 'いらっしゃいませ。おなまえは？', ro: 'irasshaimase. o-namae wa?', es: 'Bienvenido. ¿Su nombre?' },
    ME(['ミランダです。よろしく おねがいします。','Miranda desu. yoroshiku onegaishimasu','Soy Miranda. Un placer.',1], ['わたしの ミランダです。','watashi no Miranda desu','Soy de mi Miranda.',0,'Aquí no hace falta の: «X です».']),
    { w: 'a', jp: 'ミランダさまですね。おへやは 二〇三です。', ro: 'Miranda-sama desu ne. o-heya wa ni-maru-san desu', es: 'Sr. Miranda, ¿verdad? Su habitación es la 203.' },
    ME(['かぎは どれですか。','kagi wa dore desu ka','¿Cuál es la llave?',1], ['かぎは だれですか。','kagi wa dare desu ka','¿Quién es la llave?',0,'だれ = quién. Para «cuál», どれ.']),
    { w: 'a', jp: 'これです。おんせんは あちらです。', ro: 'kore desu. onsen wa achira desu', es: 'Es esta. Las termas están por allí.' },
    ME(['ありがとうございます。','arigatō gozaimasu','Muchas gracias.',1], ['いただきます。','itadakimasu','¡Que aproveche!',0,'Solo antes de comer.'])
  ], 'En un ryokan te descalzas en la entrada y te dan un yukata (bata de algodón) que puedes llevar hasta para cenar.'),
  presentar: C('presentar', 'Te presentas en la cena', 'Di quién eres, de dónde y a qué te dedicas.', [
    { w: 'b', jp: 'はじめまして。たなかです。', ro: 'hajimemashite. Tanaka desu', es: 'Encantada. Soy Tanaka.' },
    ME(['はじめまして。アルベルトです。','hajimemashite. Aruberuto desu','Encantado. Soy Alberto.',1], ['たなかさんですか。いいえ。','Tanaka-san desu ka. iie','¿Tanaka? No.',0,'Preséntate tú también.']),
    { w: 'b', jp: 'アルベルトさんは スペインじんですか。', ro: 'Aruberuto-san wa supeinjin desu ka', es: '¿Alberto, eres español?' },
    ME(['はい、スペインじんです。','hai, supeinjin desu','Sí, soy español.',1], ['はい、スペインごです。','hai, supeingo desu','Sí, soy idioma español.',0,'〜ご es el idioma; 〜じん la persona.']),
    { w: 'b', jp: 'おしごとは？', ro: 'o-shigoto wa?', es: '¿Y a qué te dedicas?' },
    ME(['かいしゃいんです。','kaishain desu','Soy oficinista.',1], ['かいしゃいんですか。','kaishain desu ka','¿Eres oficinista?',0,'Con か lo preguntas en vez de responder.']),
    { w: 'b', jp: 'わたしも かいしゃいんです！', ro: 'watashi mo kaishain desu', es: '¡Yo también soy oficinista!' }
  ], 'Al presentarte se dice primero el apellido y luego el nombre. Y nunca uses 〜さん contigo mismo: solo con los demás.'),
  precio: C('precio', 'Recuerdos en Nagoya', 'Pregunta precios y compra dos cosas.', [
    { w: 'a', jp: 'いらっしゃいませ。', ro: 'irasshaimase', es: 'Bienvenido.' },
    ME(['すみません、これは いくらですか。','sumimasen, kore wa ikura desu ka','Perdone, ¿cuánto es esto?',1], ['これは なんじですか。','kore wa nanji desu ka','¿Qué hora es esto?',0,'なんじ es la hora; el precio, いくら.']),
    { w: 'a', jp: 'それは せんにひゃくえんです。', ro: 'sore wa sen nihyaku en desu', es: 'Eso son 1200 yenes.' },
    ME(['じゃあ、それを ふたつ ください。','jā, sore o futatsu kudasai','Entonces, deme dos de esos.',1], ['じゃあ、それは ふたつです。','jā, sore wa futatsu desu','Entonces, eso son dos.',0,'Para pedir: を ください.']),
    { w: 'a', jp: 'にせんよんひゃくえんです。', ro: 'nisen yonhyaku en desu', es: 'Son 2400 yenes.' },
    ME(['はい。ありがとうございます。','hai. arigatō gozaimasu','Aquí tiene. Gracias.',1], ['にせんえんですか。','nisen en desu ka','¿2000 yenes?',0,'Escucha bien: にせん よんひゃく = 2400.'])
  ], 'En las tiendas japonesas no se regatea. Y muchos sitios pequeños aún solo aceptan efectivo.'),
  hora: C('hora', 'A qué hora sale el tren', 'Pregunta la hora y a qué hora sale tu tren.', [
    ME(['すみません、いま なんじですか。','sumimasen, ima nanji desu ka','Perdone, ¿qué hora es?',1], ['すみません、いま いくらですか。','sumimasen, ima ikura desu ka','Perdone, ¿cuánto es ahora?',0,'いくら es para precios.']),
    { w: 'b', jp: 'いま 九時半です。', ro: 'ima kuji han desu', es: 'Son las nueve y media.' },
    ME(['でんしゃは なんじですか。','densha wa nanji desu ka','¿A qué hora es el tren?',1], ['でんしゃは だれですか。','densha wa dare desu ka','¿Quién es el tren?',0,'だれ = quién.']),
    { w: 'b', jp: '十時十分です。', ro: 'jūji juppun desu', es: 'A las diez y diez.' },
    ME(['ありがとうございます。','arigatō gozaimasu','Muchas gracias.',1], ['十時ですか。おやすみなさい。','jūji desu ka. oyasumi nasai','¿A las diez? Buenas noches.',0,'Aún es por la mañana.'])
  ], 'Los trenes japoneses salen a su hora exacta: un retraso de un minuto se anuncia con disculpas.'),
  // Kioto
  planes: C('planes', 'Planes para el día en Kioto', 'Cuenta qué harás hoy y acepta una invitación.', [
    { w: 'b', jp: 'きょうは なにを しますか。', ro: 'kyō wa nani o shimasu ka', es: '¿Qué vas a hacer hoy?' },
    ME(['きんかくじを みます。','Kinkakuji o mimasu','Voy a ver el Kinkaku-ji.',1], ['きんかくじを たべます。','Kinkakuji o tabemasu','Me voy a comer el Kinkaku-ji.',0,'たべます es comer; para visitar, みます.'], ['きんかくじは みません。','Kinkakuji wa mimasen','No voy a ver el Kinkaku-ji.',0,'Eso es lo que NO harás.']),
    { w: 'b', jp: 'いいですね。ひるごはんは？', ro: 'ii desu ne. hirugohan wa?', es: '¡Qué bien! ¿Y para comer?' },
    ME(['ゆどうふを たべます。','yudōfu o tabemasu','Comeré tofu hervido.',1], ['ゆどうふを のみます。','yudōfu o nomimasu','Beberé tofu hervido.',0,'のみます es beber; el tofu se come: たべます.']),
    { w: 'b', jp: 'ごごは いっしょに おちゃを のみませんか。', ro: 'gogo wa issho ni ocha o nomimasen ka', es: '¿Por qué no tomamos un té juntos por la tarde?' },
    ME(['はい、のみましょう！','hai, nomimashō','¡Sí, vamos a tomarlo!',1], ['いいえ、おちゃです。','iie, ocha desu','No, es té.',0,'Te invitan: acepta con 〜ましょう.'])
  ], 'Kioto fue la capital de Japón durante más de mil años y tiene unos 1600 templos. El 金閣寺 (Pabellón Dorado) está cubierto de pan de oro.'),
  kimono: C('kimono', 'Alquilar un kimono', 'Alquila un kimono y entiende a qué hora devolverlo.', [
    { w: 'a', jp: 'いらっしゃいませ。きものですか。', ro: 'irasshaimase. kimono desu ka', es: 'Bienvenido. ¿Viene por un kimono?' },
    ME(['はい。きものを かります。','hai. kimono o karimasu','Sí. Quiero alquilar un kimono.',1], ['はい。きものを よみます。','hai. kimono o yomimasu','Sí. Voy a leer un kimono.',0,'よみます es leer.']),
    { w: 'a', jp: 'どれが いいですか。', ro: 'dore ga ii desu ka', es: '¿Cuál le gusta?' },
    ME(['これを おねがいします。','kore o onegaishimasu','Este, por favor.',1], ['これは だれですか。','kore wa dare desu ka','¿Quién es este?',0,'だれ = quién.']),
    { w: 'a', jp: 'ごご 五時に かえして ください。', ro: 'gogo goji ni kaeshite kudasai', es: 'Devuélvalo a las cinco de la tarde, por favor.' },
    ME(['はい、五時ですね。わかりました。','hai, goji desu ne. wakarimashita','Sí, a las cinco. Entendido.',1], ['はい、五時に ねます。','hai, goji ni nemasu','Sí, me acuesto a las cinco.',0,'ねます es acostarse.'])
  ], 'Alquilar un kimono para pasear por Kioto es muy común, también entre extranjeros. Además, en muchos templos la entrada es más barata si vas con kimono.'),
  // Nara
  camino: C('camino', 'Perdido en Nara', 'Pregunta cómo llegar al Gran Buda.', [
    ME(['すみません、だいぶつは どこですか。','sumimasen, daibutsu wa doko desu ka','Perdone, ¿dónde está el Gran Buda?',1], ['すみません、だいぶつは いくらですか。','sumimasen, daibutsu wa ikura desu ka','Perdone, ¿cuánto cuesta el Gran Buda?',0,'Para lugares: どこ.']),
    { w: 'b', jp: 'とうだいじに あります。この みちを まっすぐ いって ください。', ro: 'Tōdaiji ni arimasu. kono michi o massugu itte kudasai', es: 'Está en el Tōdai-ji. Siga recto por esta calle.' },
    ME(['まっすぐですね。','massugu desu ne','Todo recto, ¿verdad?',1], ['みぎですね。','migi desu ne','A la derecha, ¿verdad?',0,'Te ha dicho まっすぐ: todo recto.']),
    { w: 'b', jp: 'こうえんの なかです。しかが たくさん いますよ。', ro: 'kōen no naka desu. shika ga takusan imasu yo', es: 'Está dentro del parque. ¡Hay muchos ciervos!' },
    ME(['ありがとうございます！','arigatō gozaimasu','¡Muchas gracias!',1], ['しかは どこですか。','shika wa doko desu ka','¿Dónde están los ciervos?',0,'Ya te lo ha dicho: en el parque.'])
  ], 'El 大仏 del Tōdai-ji mide unos 15 m y está dentro de uno de los mayores edificios de madera del mundo.'),
  shika: C('shika', 'Galletas para los ciervos', 'Compra senbei y no te dejes sorprender.', [
    { w: 'a', jp: 'しかせんべい、二百えんです。', ro: 'shika senbei, nihyaku en desu', es: 'Galletas para ciervos, 200 yenes.' },
    ME(['ひとつ ください。','hitotsu kudasai','Uno, por favor.',1], ['しかを ください。','shika o kudasai','Deme un ciervo.',0,'Querías las galletas, no el ciervo.']),
    { w: 'a', jp: 'しかは おじぎを しますよ。', ro: 'shika wa ojigi o shimasu yo', es: 'Los ciervos hacen reverencias, ¿sabe?' },
    ME(['ほんとうですか！','hontō desu ka','¿De verdad?',1], ['しかは ほんですか。','shika wa hon desu ka','¿El ciervo es un libro?',0,'ほん es libro; ほんとう = de verdad.']),
    { w: 'a', jp: 'あ、うしろに しかが いますよ！', ro: 'a, ushiro ni shika ga imasu yo', es: '¡Ay, tiene un ciervo detrás!' },
    ME(['あ、うしろ！こんにちは！','a, ushiro! konnichiwa','¡Ah, detrás! ¡Hola!',1], ['あ、うえ！','a, ue!','¡Ah, arriba!',0,'うしろ = detrás; うえ = arriba.'])
  ], 'Los ciervos de Nara se consideran mensajeros de los dioses. Si les haces una reverencia, muchos te la devuelven… esperando su galleta.'),
  // Osaka
  gustos: C('gustos', 'Lo que te gusta de Osaka', 'Habla de comida y de la ciudad con un nuevo amigo.', [
    { w: 'b', jp: 'おおさかは どうですか。', ro: 'Ōsaka wa dō desu ka', es: '¿Qué tal Osaka?' },
    ME(['にぎやかな まちですね。たのしいです！','nigiyaka na machi desu ne. tanoshii desu','Es una ciudad animada. ¡Es divertida!',1], ['にぎやかじゃありません。さむいです。','nigiyaka ja arimasen. samui desu','No es animada. Hace frío.',0,'¡Osaka es famosa justo por lo contrario!']),
    { w: 'b', jp: 'たこやきが すきですか。', ro: 'takoyaki ga suki desu ka', es: '¿Te gustan los takoyaki?' },
    ME(['はい、だいすきです！','hai, daisuki desu','¡Sí, me encantan!',1], ['はい、たこやきを すきます。','hai, takoyaki o sukimasu','Sí, «gusto» los takoyaki.',0,'すき no es un verbo: 〜が すきです.']),
    { w: 'b', jp: 'なにが きらいですか。', ro: 'nani ga kirai desu ka', es: '¿Qué no te gusta?' },
    ME(['なっとうが あまり すきじゃありません。','nattō ga amari suki ja arimasen','No me gusta mucho el natto.',1], ['なっとうが あまり すきです。','nattō ga amari suki desu','Me gusta «no mucho» el natto.',0,'あまり siempre va con negativo.']),
    { w: 'b', jp: 'わたしも！', ro: 'watashi mo', es: '¡A mí tampoco!' }
  ], 'Osaka es «la cocina de Japón». Su lema es 食い倒れ (kuidaore): comer hasta caer rendido.'),
  okonomi: C('okonomi', 'En el restaurante de okonomiyaki', 'Pide comida y di qué te parece.', [
    { w: 'a', jp: 'いらっしゃいませ！なんに しますか。', ro: 'irasshaimase! nan ni shimasu ka', es: '¡Bienvenido! ¿Qué va a tomar?' },
    ME(['おこのみやきと ビールを ください。','okonomiyaki to bīru o kudasai','Un okonomiyaki y una cerveza, por favor.',1], ['おこのみやきは おおきいですか。いいえ。','okonomiyaki wa ōkii desu ka. iie','¿El okonomiyaki es grande? No.',0,'Pide con 〜を ください.']),
    { w: 'a', jp: 'はい、どうぞ。あついですよ。', ro: 'hai, dōzo. atsui desu yo', es: 'Aquí tiene. ¡Cuidado, quema!' },
    ME(['わあ、おいしい！','wā, oishii','¡Uau, qué rico!',1], ['わあ、さむい！','wā, samui','¡Uau, qué frío!',0,'Te dicen que quema: あつい.']),
    { w: 'a', jp: 'どうですか。', ro: 'dō desu ka', es: '¿Qué tal?' },
    ME(['とても おいしいです！','totemo oishii desu','¡Está riquísimo!',1], ['おいしくないです。','oishiku nai desu','No está rico.',0,'Es correcto… pero nada amable.'])
  ], 'お好み焼き significa «a la plancha, como te guste». En Osaka muchas veces la cocinas tú mismo en la plancha de la mesa.'),
  // Hiroshima
  shinkansen: C('shinkansen', 'Rumbo a Hiroshima en shinkansen', 'Compra el billete y encuentra tu andén.', [
    ME(['ひろしままで おとな いちまい ください。','Hiroshima made otona ichimai kudasai','Un billete de adulto hasta Hiroshima, por favor.',1], ['ひろしまは どこですか。','Hiroshima wa doko desu ka','¿Dónde está Hiroshima?',0,'Estás en la taquilla: pide el billete.']),
    { w: 'a', jp: 'のぞみで いいですか。', ro: 'Nozomi de ii desu ka', es: '¿Le va bien el Nozomi?' },
    ME(['すみません、もう いちど いって ください。','sumimasen, mō ichido itte kudasai','Perdone, ¿puede repetirlo?',1], ['のぞみを たべます。','Nozomi o tabemasu','Me como el Nozomi.',0,'Si no entiendes algo, pide que lo repitan.']),
    { w: 'a', jp: 'のぞみは しんかんせんの なまえです。一万えんです。', ro: 'Nozomi wa shinkansen no namae desu. ichiman en desu', es: 'Nozomi es un tipo de shinkansen. Son 10 000 yenes.' },
    ME(['はい。なんばんせんですか。','hai. nanbansen desu ka','Vale. ¿Qué andén es?',1], ['はい。いま なんじですか。','hai. ima nanji desu ka','Vale. ¿Qué hora es?',0,'Pregunta por el andén: なんばんせん.']),
    { w: 'a', jp: '十四ばんせんです。', ro: 'jūyon bansen desu', es: 'El andén 14.' },
    ME(['ありがとうございます！','arigatō gozaimasu','¡Muchas gracias!',1], ['十四時ですね。','jūyoji desu ne','A las 14 h, ¿verdad?',0,'ばんせん es andén, no hora.'])
  ], 'El shinkansen va a hasta 300 km/h y su retraso medio es de menos de un minuto. En la última parada, el equipo de limpieza deja cada vagón listo en solo 7 minutos.'),
  foto: C('foto', 'Una foto en Miyajima', 'Pide a alguien que te haga una foto con el torii.', [
    ME(['すみません、しゃしんを とって ください。','sumimasen, shashin o totte kudasai','Perdone, ¿me hace una foto, por favor?',1], ['すみません、しゃしんを たべて ください。','sumimasen, shashin o tabete kudasai','Perdone, cómase la foto, por favor.',0,'Para fotos, とって (de とります).']),
    { w: 'b', jp: 'いいですよ。どこで とりますか。', ro: 'ii desu yo. doko de torimasu ka', es: '¡Claro! ¿Dónde la hago?' },
    ME(['とりいの まえで おねがいします。','torii no mae de onegaishimasu','Delante del torii, por favor.',1], ['とりいの なかで ねます。','torii no naka de nemasu','Dormiré dentro del torii.',0,'Indica dónde: とりいの まえで.']),
    { w: 'b', jp: 'はい、チーズ！…もう いちまい とっても いいですか。', ro: 'hai, chīzu! … mō ichimai tottemo ii desu ka', es: '¡Patata! … ¿Hago otra?' },
    ME(['はい、おねがいします！','hai, onegaishimasu','¡Sí, por favor!',1], ['いいえ、ともだちを まって います。','iie, tomodachi o matte imasu','No, estoy esperando a un amigo.',0,'Te ofrecen otra foto: acepta con おねがいします.']),
    { w: 'b', jp: 'どうぞ。いい しゃしんですね！', ro: 'dōzo. ii shashin desu ne', es: 'Tome. ¡Qué buena foto!' }
  ], 'El gran torii de Itsukushima, en Miyajima, parece flotar sobre el mar con la marea alta. Con la marea baja puedes llegar andando hasta él.'),
  // Fukuoka
  weekend: C('weekend', '¿Qué hiciste el fin de semana?', 'Cuenta tu fin de semana y queda para otro plan.', [
    { w: 'b', jp: 'しゅうまつは なにを しましたか。', ro: 'shūmatsu wa nani o shimashita ka', es: '¿Qué hiciste el fin de semana?' },
    ME(['どようびに やたいで ラーメンを たべました。','doyōbi ni yatai de rāmen o tabemashita','El sábado comí ramen en un yatai.',1], ['どようびに ラーメンを たべます。','doyōbi ni rāmen o tabemasu','El sábado como ramen.',0,'Te preguntan por el pasado: 〜ました.']),
    { w: 'b', jp: 'どうでしたか。', ro: 'dō deshita ka', es: '¿Qué tal estuvo?' },
    ME(['とても おいしかったです！','totemo oishikatta desu','¡Estaba buenísimo!',1], ['とても おいしいでした。','totemo oishii deshita','«Estaba buenísimo» (mal dicho).',0,'Adjetivo い en pasado: おいしかったです.']),
    { w: 'b', jp: 'いいですね。らいしゅう いっしょに いきませんか。', ro: 'ii desu ne. raishū issho ni ikimasen ka', es: '¡Qué bien! ¿Vamos juntos la semana que viene?' },
    ME(['はい、いきたいです！なんようびが いいですか。','hai, ikitai desu! nan’yōbi ga ii desu ka','¡Sí, me apetece! ¿Qué día te va bien?',1], ['はい、きのう いきました。','hai, kinō ikimashita','Sí, fui ayer.',0,'Te proponen un plan para el futuro.']),
    { w: 'b', jp: 'きんようびの よるは どうですか。', ro: 'kin’yōbi no yoru wa dō desu ka', es: '¿Qué tal el viernes por la noche?' },
    ME(['いいですね。そう しましょう！','ii desu ne. sō shimashō','¡Genial! ¡Quedamos así!',1], ['きんようびは げつようびです。','kin’yōbi wa getsuyōbi desu','El viernes es lunes.',0,'きんようび = viernes; げつようび = lunes.'])
  ], 'En japonés los días de la semana llevan nombres de elementos: luna, fuego, agua, árbol, metal (oro), tierra y sol.'),
  yatai: C('yatai', 'Cena en un yatai de Hakata', 'Pide ramen, repite fideos y despídete.', [
    { w: 'a', jp: 'いらっしゃい！どうぞ、すわって ください。', ro: 'irasshai! dōzo, suwatte kudasai', es: '¡Bienvenido! Siéntese, por favor.' },
    ME(['とんこつラーメンを ひとつ ください。','tonkotsu rāmen o hitotsu kudasai','Un ramen tonkotsu, por favor.',1], ['とんこつラーメンは どこですか。','tonkotsu rāmen wa doko desu ka','¿Dónde está el ramen tonkotsu?',0,'Pide con 〜を ください.']),
    { w: 'a', jp: 'めんは？かため、ふつう、やわらかめ。', ro: 'men wa? katame, futsū, yawarakame', es: '¿Cómo quiere los fideos? Duros, normales o blandos.' },
    ME(['かためで おねがいします。','katame de onegaishimasu','Duros, por favor.',1], ['めんは きらいです。','men wa kirai desu','Odio los fideos.',0,'¡Has pedido ramen!']),
    { w: 'a', jp: 'かえだま、どうですか。', ro: 'kaedama, dō desu ka', es: '¿Le pongo más fideos?' },
    ME(['はい、おねがいします！','hai, onegaishimasu','¡Sí, por favor!',1], ['はい、ごちそうさまでした。','hai, gochisōsama deshita','Sí, gracias por la comida.',0,'Eso se dice al terminar.']),
    { w: 'a', jp: 'ありがとうございました！', ro: 'arigatō gozaimashita', es: '¡Muchas gracias!' },
    ME(['ごちそうさまでした。たのしかったです！','gochisōsama deshita. tanoshikatta desu','Gracias por la comida. ¡Me lo he pasado muy bien!',1], ['いただきます！','itadakimasu','¡Que aproveche!',0,'いただきます es antes de comer.'])
  ], 'El ramen de Hakata lleva fideos finos. Si te quedas con hambre, pides 替え玉 y te echan más fideos en el mismo caldo.'),
  // Monte Fuji
  cabana: C('cabana', 'En la cabaña del Fuji', 'Reserva sitio y entiende a qué hora hay que levantarse.', [
    { w: 'a', jp: 'こんばんは。なんにんですか。', ro: 'konbanwa. nannin desu ka', es: 'Buenas noches. ¿Cuántas personas son?' },
    ME(['ふたりです。','futari desu','Somos dos.',1], ['ふたつです。','futatsu desu','Son dos (cosas).',0,'Para personas: ふたり.']),
    { w: 'a', jp: 'ばんごはんは 六時から、ひのでは 四時半ごろです。', ro: 'bangohan wa rokuji kara, hinode wa yoji han goro desu', es: 'La cena es a partir de las seis, y el amanecer, hacia las cuatro y media.' },
    ME(['なんじに おきますか。','nanji ni okimasu ka','¿A qué hora nos levantamos?',1], ['なんじに ねましたか。','nanji ni nemashita ka','¿A qué hora se acostó?',0,'Pregunta por el futuro: 〜ますか.']),
    { w: 'a', jp: '三時半に おきて ください。さむいですから、ジャケットを きて ください。', ro: 'sanji han ni okite kudasai. samui desu kara, jaketto o kite kudasai', es: 'Levántense a las tres y media. Como hace frío, pónganse la chaqueta.' },
    ME(['わかりました。ありがとうございます。','wakarimashita. arigatō gozaimasu','Entendido. Muchas gracias.',1], ['あついですね。','atsui desu ne','Qué calor, ¿no?',0,'¡Te acaban de decir que hace frío!'])
  ], 'Las cabañas del Fuji (山小屋) tienen literas compartidas. Casi todo el mundo se levanta de madrugada para ver desde la cima el 御来光 (goraikō), el amanecer.'),
  final: C('final', 'En la cima del Fuji', 'Celebra en la cima con otra montañera y despídete.', [
    { w: 'b', jp: 'おはようございます！ひのでが きれいですね。', ro: 'ohayō gozaimasu! hinode ga kirei desu ne', es: '¡Buenos días! Qué bonito el amanecer, ¿verdad?' },
    ME(['ほんとうに きれいですね！','hontō ni kirei desu ne','¡Precioso de verdad!',1], ['きれいじゃありません。','kirei ja arimasen','No es bonito.',0,'¡Has subido hasta aquí! Disfrútalo.']),
    { w: 'b', jp: 'どこから きましたか。', ro: 'doko kara kimashita ka', es: '¿De dónde vienes?' },
    ME(['スペインから きました。','Supein kara kimashita','Vengo de España.',1], ['スペインまで いきます。','Supein made ikimasu','Voy hasta España.',0,'Te preguntan de dónde vienes: 〜から きました.']),
    { w: 'b', jp: 'にほんごが じょうずですね！', ro: 'nihongo ga jōzu desu ne', es: '¡Qué bien hablas japonés!' },
    ME(['いいえ、まだまだです。','iie, mada mada desu','Qué va, aún me queda mucho.',1], ['はい、じょうずです。','hai, jōzu desu','Sí, hablo muy bien.',0,'Ante un elogio, en Japón se responde con modestia: まだまだです.']),
    { w: 'b', jp: 'きを つけて。がんばって ください！', ro: 'ki o tsukete. ganbatte kudasai', es: '¡Ten cuidado! ¡Mucho ánimo!' },
    ME(['ありがとう！がんばります！','arigatō! ganbarimasu','¡Gracias! ¡Lo daré todo!',1], ['いただきます！','itadakimasu','¡Que aproveche!',0,'Para despedirte con ánimo: がんばります.'])
  ], 'Responder まだまだです a un elogio es muy japonés: muestra modestia. Y tú… ¡has llegado a la cima del N5!')
};

// ===== Cultura =====
const CULTURE = {
  ojigi: { id: 'u:ojigi', t: 'La reverencia (お辞儀)', min: 2, charm: 'Tokio',
    s: [['Cuándo', 'Al saludar, dar las gracias, pedir perdón y despedirse. Sustituye al apretón de manos y a los besos.'],
        ['Cuánto', 'Una inclinación ligera (15°) para el día a día; más profunda (30°) para agradecer de verdad o disculparse.'],
        ['Cómo', 'Espalda recta, mirada al suelo y manos a los lados (o delante, juntas). Como extranjero, una pequeña inclinación de cabeza ya se agradece.']],
    q: ['Te equivocas de pedido y quieres disculparte de verdad. ¿Qué reverencia haces?', ['Una más profunda, de unos 30°', 'Un gesto con la mano', 'Ninguna'], 'Para disculparse en serio, la reverencia es más profunda.'] },
  templo: { id: 'u:templo', t: '¿Templo o santuario?', min: 2, charm: 'Kamakura',
    s: [['神社 じんじゃ', 'Santuario sintoísta. Se reconoce por el torii, la puerta roja.'],
        ['お寺 おてら', 'Templo budista. Tiene un gran portón, incienso y a veces una pagoda.'],
        ['Cómo rezar en un santuario', '2 reverencias, 2 palmadas, 1 reverencia. Antes, lávate en la fuente: mano izquierda, derecha y la boca con el agua de la mano, nunca del cazo. En el templo budista no se dan palmadas.'],
        ['El goshuin (ごしゅいん)', 'Sello caligrafiado que te dan en templos y santuarios. Los sellos de tu mapa se inspiran en él.']],
    q: ['Estás en una お寺. ¿Das palmadas al rezar?', ['No, solo manos juntas en silencio', 'Sí, dos'], 'Las palmadas son para el santuario sintoísta (神社).'] },
  onsen: { id: 'u:onsen', t: 'Normas del onsen', min: 2, charm: 'Hakone',
    s: [['Primero, ducha', 'Te lavas entero sentado en un taburete antes de entrar. El baño es para relajarse, no para lavarse.'],
        ['Sin bañador', 'Se entra desnudo, separado por sexos. La toallita pequeña no entra en el agua: se deja en la cabeza.'],
        ['Tatuajes', 'Muchos onsen no admiten tatuajes. Hay sitios «tattoo-friendly» o baños privados (貸切 かしきり).'],
        ['Señales', '男 = hombres (cortina azul). 女 = mujeres (cortina roja). Ya puedes leerlos.']],
    q: ['¿Qué haces con la toallita pequeña?', ['Me la pongo en la cabeza', 'La meto en el agua', 'Me la quedo como bañador'], 'Nunca toca el agua del baño.'] },
  dinero: { id: 'u:dinero', t: 'Pagar en Japón', min: 2, charm: 'Nagoya',
    s: [['La bandejita', 'En la caja hay una bandeja (トレー): deja ahí el dinero o la tarjeta, y ahí te devuelven el cambio.'],
        ['Sin propina', 'No se deja propina en ningún sitio. Si la dejas, pueden salir corriendo detrás de ti para devolvértela.'],
        ['Efectivo', 'Muchos restaurantes pequeños y templos solo aceptan efectivo. Los cajeros de los konbini aceptan tarjetas extranjeras.'],
        ['Precios', 'A veces verás 税込 (impuesto incluido) y 税抜 (sin impuesto).']],
    q: ['El camarero ha sido amabilísimo. ¿Le dejas propina?', ['No, se agradece con ありがとうございます', 'Sí, un 10 %'], 'La propina no existe en Japón: puede incluso incomodar.'] },
  kimono: { id: 'u:kimono', t: 'Kimono y yukata', min: 2, charm: 'Kioto',
    s: [['Kimono (着物)', 'Literalmente «cosa para vestir». De seda, para bodas, ceremonias y Año Nuevo. Se ata con un cinturón ancho: el obi (帯).'],
        ['Yukata (浴衣)', 'Kimono ligero de algodón para el verano, los festivales y el ryokan.'],
        ['Izquierda sobre derecha', 'La solapa izquierda va siempre por encima. Al revés solo se viste a los difuntos.'],
        ['Geiko y maiko', 'En el barrio de Gion, en Kioto, aún trabajan las geiko (geishas) y sus aprendizas, las maiko. No las fotografíes sin permiso.']],
    q: ['¿Qué solapa va encima al ponerte un yukata?', ['La izquierda', 'La derecha', 'Da igual'], 'Izquierda sobre derecha: al revés es como se viste a los difuntos.'] },
  shika: { id: 'u:shika', t: 'Los ciervos sagrados de Nara', min: 2, charm: 'Nara',
    s: [['Mensajeros divinos', 'Según la leyenda, un dios llegó a Nara a lomos de un ciervo blanco. Desde entonces se los protege: hay más de 1000 sueltos por la ciudad.'],
        ['Shika senbei', 'Solo se les dan las galletas especiales que venden en el parque. Nada de tu comida.'],
        ['La reverencia', 'Muchos ciervos inclinan la cabeza para pedir galletas. Devuélveles la reverencia.'],
        ['Con cuidado', 'Son animales salvajes: si ven galletas, empujan y mordisquean. Cuando se acaben, enséñales las manos vacías.']],
    q: ['Se te acaban las galletas y un ciervo te sigue. ¿Qué haces?', ['Le enseño las manos vacías', 'Le doy mi bocadillo', 'Le hago fotos con flash'], 'Con las manos vacías entiende que no hay más.'] },
  hashi: { id: 'u:hashi', t: 'Modales en la mesa', min: 2, charm: 'Osaka',
    s: [['Palillos (箸 はし)', 'Nunca los claves de pie en el arroz ni pases comida de palillo a palillo: los dos gestos recuerdan a los funerales.'],
        ['Sorber está bien', 'Sorber los fideos (ラーメン, そば) no es de mala educación: dice que están buenos y los enfría.'],
        ['Al empezar y al acabar', 'いただきます antes de comer y ごちそうさまでした después, con las manos juntas si quieres.'],
        ['Sirve a los demás', 'No te sirvas tu bebida: sirve a los demás, y ellos te servirán a ti.']],
    q: ['¿Qué no debes hacer con los palillos?', ['Clavarlos de pie en el arroz', 'Dejarlos en el reposapalillos', 'Coger sushi con ellos'], 'Clavarlos en el arroz recuerda a las ofrendas de los funerales.'] },
  tsuru: { id: 'u:tsuru', t: 'Las mil grullas de Hiroshima', min: 2, charm: 'Hiroshima',
    s: [['6 de agosto de 1945', 'La bomba atómica destruyó la ciudad. El Parque Conmemorativo de la Paz y la Cúpula de la Bomba Atómica recuerdan a las víctimas.'],
        ['Sadako y las grullas', 'Sadako Sasaki enfermó de leucemia por la radiación. Según la tradición, quien pliega mil grullas de papel (千羽鶴 せんばづる) puede pedir un deseo. Ella siguió plegando hasta el final.'],
        ['Un símbolo de paz', 'Cada año llegan millones de grullas de todo el mundo al Monumento a la Paz de los Niños.'],
        ['Una ciudad viva', 'Hoy Hiroshima es una ciudad alegre, famosa por su okonomiyaki con fideos y por la isla de Miyajima.']],
    q: ['¿Qué simbolizan las grullas de papel de Hiroshima?', ['La paz', 'La suerte en el juego', 'El Año Nuevo'], 'Desde la historia de Sadako, las mil grullas son un símbolo mundial de paz.'] },
  yatai: { id: 'u:yatai', t: 'Los yatai de Fukuoka', min: 2, charm: 'Fukuoka',
    s: [['Qué son', 'Puestos de comida sobre ruedas que se montan cada tarde junto al río, en Nakasu, y se desmontan de madrugada. Fukuoka tiene unos cien: más que ninguna otra ciudad.'],
        ['Cómo funcionan', 'Unos 8 o 10 asientos alrededor de la barra. Compartes sitio con desconocidos y charlas con el cocinero.'],
        ['Etiqueta', 'Pide al menos un plato y una bebida, no te quedes mucho si hay cola y lleva efectivo.'],
        ['Qué pedir', 'Ramen tonkotsu, yakitori (brochetas), oden (guiso) y gyoza.']],
    q: ['Hay cola en el yatai y ya has terminado. ¿Qué haces?', ['Pago y dejo el sitio', 'Pido otra bebida y me quedo una hora', 'Pido la cuenta dentro de un rato'], 'Los yatai son pequeños: se cede el sitio.'] },
  shogatsu: { id: 'u:shogatsu', t: 'Año Nuevo y festivales', min: 2, charm: 'Monte Fuji',
    s: [['お正月 おしょうがつ', 'El Año Nuevo es la fiesta más importante. Se visita un santuario (初詣 はつもうで) y se compran amuletos nuevos (お守り).'],
        ['初日の出', 'Ver el primer amanecer del año trae suerte. El más codiciado es el que se ve desde la cima del Fuji.'],
        ['Postales', 'Se envían postales de Año Nuevo (年賀状 ねんがじょう) y Correos las entrega todas el 1 de enero.'],
        ['Matsuri', 'En verano hay festivales (祭り まつり) con yukata, puestos de comida y fuegos artificiales (花火 はなび).']],
    q: ['¿Qué es el 初詣 (hatsumōde)?', ['La primera visita del año a un santuario', 'Una comida de verano', 'Un tipo de kimono'], 'Visitar un santuario los primeros días del año es la gran tradición de Año Nuevo.'] }
};

// ===== Tarjetas (todas juntas) =====
const CARDS = {};
for (const row of KANA_ROWS) for (const [r, h] of row.k) {
  CARDS['h:' + r] = { id: 'h:' + r, t: 'kana', s: 'h', ch: h, ro: r, tip: KANA_TIPS['h:' + r] || null, mn: MNEMO['h:' + r] || null, snd: SOUND[r] || null, ex: EXW.h[r] || null };
  CARDS['k:' + r] = { id: 'k:' + r, t: 'kana', s: 'k', ch: toKata(h), ro: r, tip: KANA_TIPS['k:' + r] || null, mn: MNEMO['k:' + r] || null, snd: SOUND[r] || null, ex: EXW.k[r] || null, pair: h };
}
for (const k in VOCAB) for (const v of VOCAB[k]) CARDS[v.id] = Object.assign({ t: 'vocab' }, v);
for (const x of KJ) CARDS[x.id] = Object.assign({ t: 'kanji' }, x);

// ===== Etapas =====
// items: lecciones nuevas (cards), píldoras (g), conversaciones (c), cultura (u)
// Vocabulario y kanji en tandas pequeñas: como mucho 6 palabras o 5 kanji por lección
const chunks = (a, max) => { const n = Math.ceil(a.length / max), sz = Math.ceil(a.length / n); return Array.from({ length: n }, (_, i) => a.slice(i * sz, (i + 1) * sz)); };
const vocabLesson = (key, title) => { const p = chunks(VOCAB[key].map(v => v.id), 6);
  return p.map((cards, i) => ({ id: 'L:' + key + (i ? '.' + (i + 1) : ''), type: 'vocab', title: title + (p.length > 1 ? ` (${i + 1}/${p.length})` : ''), cards })); };
const kanjiLesson = (key, title, chars) => { const p = chunks(kj(chars), 5);
  return p.map((cards, i) => ({ id: 'K:' + key + (i ? '.' + (i + 1) : ''), type: 'kanji', title: title + (p.length > 1 ? ` (${i + 1}/${p.length})` : ''), cards })); };
const logic = id => ({ id: 'x:' + id, type: 'logic', title: LOGIC[id].t });
// Camino de kana: ['a','i','u'] = lección de 2–3 kana · {read} = leer palabras · {rev} = repaso de todo lo aprendido
function kanaPath(sc, seq) {
  const name = sc === 'h' ? 'Hiragana' : 'Katakana', seen = [];
  return seq.map(x => {
    if (Array.isArray(x)) { const cards = x.map(r => sc + ':' + r); seen.push(...cards);
      return { id: 'kn:' + sc + ':' + x.join('-'), type: 'kana', title: name + ' · ' + cards.map(c => CARDS[c].ch).join(' '), cards }; }
    if (x.read) return { id: 'rd:' + sc + ':' + x.read, type: 'read', title: 'Lee palabras: ' + READS[sc][x.read].slice(0, 2).map(w => w[0]).join(', ') + '…', words: READS[sc][x.read] };
    if (x.rev) return { id: 'rv:' + sc + ':' + x.rev, type: 'krev', title: 'Repaso: los ' + seen.length + ' ' + name.toLowerCase() + ' que ya sabes', pool: seen.slice() };
    return x;
  });
}
const gram = id => ({ id, type: 'gram', title: GRAMMAR[id].t });
const conv = id => ({ id: 'c:' + id, type: 'conv', title: CONVS[id].t });
const cult = id => ({ id: 'u:' + id, type: 'cult', title: CULTURE[id].t });

const STAGES = [
  { id: 'tokio', city: 'Tokio', jp: '東京', topic: 'Hiragana, paso a paso', rank: 1, boss: 'El kappa del río Sumida',
    items: kanaPath('h', [
      logic('escritura'), logic('memoria'), logic('sonidos'),
      ['a', 'i'], ['u', 'e'], ['o'], { read: 'a' }, logic('tabla'),
      ['ka', 'ki'], ['ku', 'ke'], ['ko'], { read: 'ka' }, { rev: 1 },
      ['sa', 'shi'], ['su', 'se'], ['so'], { read: 'sa' },
      ['ta', 'chi', 'tsu'], ['te', 'to'], { read: 'ta' }, { rev: 2 },
      cult('ojigi'),
      ['na', 'ni', 'nu'], ['ne', 'no'], { read: 'na' },
      ['ha', 'hi', 'fu'], ['he', 'ho'], { read: 'ha' }, { rev: 3 },
      ['ma', 'mi', 'mu'], ['me', 'mo'], { read: 'ma' },
      ['ya', 'yu', 'yo'], { read: 'ya' },
      ['ra', 'ri', 'ru'], ['re', 'ro'], { read: 'ra' },
      ['wa', 'wo', 'n'], { read: 'wa' }, { rev: 4 },
      ...vocabLesson('t1', 'Primeras palabras: saludos'),
      logic('tenten'),
      ['ga', 'gi', 'gu', 'ge', 'go'], ['za', 'ji', 'zu', 'ze', 'zo'], ['da', 'de', 'do'], ['ba', 'bi', 'bu', 'be', 'bo'], ['pa', 'pi', 'pu', 'pe', 'po'], { read: 'ga' }, { rev: 5 },
      conv('saludos'),
      logic('yoon'),
      ['kya', 'kyu', 'kyo', 'sha', 'shu', 'sho'], ['cha', 'chu', 'cho', 'nya', 'nyu', 'nyo'], ['hya', 'hyu', 'hyo', 'mya', 'myu', 'myo'],
      ['rya', 'ryu', 'ryo', 'gya', 'gyu', 'gyo'], ['ja', 'ju', 'jo', 'bya', 'byu', 'byo', 'pya', 'pyu', 'pyo'], { read: 'kya' }, { rev: 6 },
      ...vocabLesson('t2', 'Palabras en hiragana')]) },
  { id: 'kamakura', city: 'Kamakura', jp: '鎌倉', topic: 'Katakana, paso a paso', rank: 2, boss: 'El Oni de Kamakura',
    items: kanaPath('k', [
      logic('katakana'),
      ['a', 'i', 'u'], ['e', 'o'], ['ka', 'ki', 'ku'], ['ke', 'ko'], { read: 'ka' }, { rev: 1 },
      ['sa', 'shi', 'su'], ['se', 'so'], ['ta', 'chi', 'tsu'], ['te', 'to'], { read: 'ta' }, { rev: 2 },
      ['na', 'ni', 'nu'], ['ne', 'no'], ['ha', 'hi', 'fu'], ['he', 'ho'], { read: 'na' }, { rev: 3 },
      cult('templo'),
      ['ma', 'mi', 'mu'], ['me', 'mo'], ['ya', 'yu', 'yo'], { read: 'ma' },
      ['ra', 'ri', 'ru'], ['re', 'ro'], ['wa', 'wo', 'n'], { read: 'ra' }, { rev: 4 },
      ['ga', 'gi', 'gu', 'ge', 'go'], ['za', 'ji', 'zu', 'ze', 'zo'], ['da', 'de', 'do'], ['ba', 'bi', 'bu', 'be', 'bo'], ['pa', 'pi', 'pu', 'pe', 'po'], { read: 'ga' },
      ['kya', 'kyu', 'kyo', 'sha', 'shu', 'sho', 'cha', 'chu', 'cho'], ['nya', 'nyu', 'nyo', 'hya', 'hyu', 'hyo', 'mya', 'myu', 'myo'],
      ['rya', 'ryu', 'ryo', 'gya', 'gyu', 'gyo', 'ja', 'ju', 'jo'], ['bya', 'byu', 'byo', 'pya', 'pyu', 'pyo'], { read: 'kya' }, { rev: 5 },
      ...vocabLesson('k1', 'Comida y bebida en katakana'), conv('cafe'),
      ...vocabLesson('k2', 'Cosas y lugares en katakana'), conv('conbini')]) },
  { id: 'hakone', city: 'Hakone', jp: '箱根', topic: 'Presentarte: です, は, の', rank: 3, boss: 'El tengu de la montaña',
    items: [
      logic('frase'), ...vocabLesson('h1', 'Yo, tú y los países'), gram('g:wa'), gram('g:desu'), ...kanjiLesson('hk1', 'Kanji: persona, día, libro…', '人日本語名学'),
      ...vocabLesson('h2', 'Profesiones y familia'), gram('g:ka'), conv('presentar'), gram('g:no'), ...kanjiLesson('hk2', 'Kanji: vida, niño, mujer…', '生先子女男何友'),
      ...vocabLesson('h3', 'Cosas del ryokan'), gram('g:mo'), gram('g:kosoa'), cult('onsen'), conv('ryokan')] },
  { id: 'nagoya', city: 'Nagoya', jp: '名古屋', topic: 'Números, hora y precios', rank: 4, boss: 'El kitsune del mercado',
    items: [
      ...vocabLesson('n1', 'Los números'), ...kanjiLesson('nk1', 'Kanji: del uno al diez', '一二三四五六七八九十'), gram('g:num'),
      ...vocabLesson('n2', 'De compras'), ...kanjiLesson('nk2', 'Kanji: cien, mil, yen…', '百千万円'), gram('g:ikura'), gram('g:kudasai'), cult('dinero'), conv('precio'),
      ...vocabLesson('n3', 'La hora'), ...kanjiLesson('nk3', 'Kanji: hora, mitad, ahora', '時半今午'), gram('g:ji'), conv('hora')] },
  { id: 'kioto', city: 'Kioto', jp: '京都', topic: 'Verbos en ます', rank: 5, boss: 'El nue del palacio imperial',
    items: [
      ...vocabLesson('k5a', 'Verbos del día a día'), gram('g:masu'), ...kanjiLesson('kk1', 'Kanji: ir, venir, ver, comer…', '行来見食飲聞読'), gram('g:wo'),
      ...vocabLesson('k5b', 'Verbos de acción'), conv('planes'), ...kanjiLesson('kk2', 'Kanji: escribir, hablar, comprar…', '書話買休出入'),
      ...vocabLesson('k5c', 'Templos y rutinas'), gram('g:freq'), gram('g:mashou'), cult('kimono'), conv('kimono')] },
  { id: 'nara', city: 'Nara', jp: '奈良', topic: 'Lugares: に, で, あります', rank: 6, boss: 'El gran ciervo dorado',
    items: [
      ...vocabLesson('n6a', 'Lugares de la ciudad'), gram('g:ni'), ...kanjiLesson('rk1', 'Kanji: arriba, abajo, dentro…', '上下中外右左前'), gram('g:de'),
      ...vocabLesson('n6b', 'Dónde está: posiciones'), conv('camino'), ...kanjiLesson('rk2', 'Kanji: detrás y puntos cardinales', '後東西南北間'),
      ...vocabLesson('n6c', 'Nara: ciervos y Buda'), gram('g:aru'), gram('g:doko'), cult('shika'), conv('shika')] },
  { id: 'osaka', city: 'Osaka', jp: '大阪', topic: 'Adjetivos い y な', rank: 7, boss: 'El tanuki glotón de Dōtonbori',
    items: [
      ...vocabLesson('o7a', 'Adjetivos い'), gram('g:iadj'), ...kanjiLesson('ok1', 'Kanji: grande, pequeño, alto…', '大小高安新'), gram('g:adjn'),
      ...vocabLesson('o7b', 'Adjetivos な y gustos'), gram('g:naadj'), conv('gustos'), ...kanjiLesson('ok2', 'Kanji: viejo, largo, blanco…', '古長白多少'),
      ...vocabLesson('o7c', 'Comida de Osaka'), gram('g:suki'), cult('hashi'), conv('okonomi')] },
  { id: 'hiroshima', city: 'Hiroshima', jp: '広島', topic: 'Forma て y peticiones', rank: 8, boss: 'El dragón del mar interior',
    items: [
      ...vocabLesson('h8a', 'Familia y tiempo'), gram('g:te'), ...kanjiLesson('hk3', 'Kanji: padre, madre, cielo, lluvia', '父母気天雨'), gram('g:kudasai2'),
      ...vocabLesson('h8b', 'Transportes'), conv('shinkansen'), ...kanjiLesson('hk4', 'Kanji: tren, reunirse, tienda, estación', '電車会店駅'),
      ...vocabLesson('h8c', 'Pedir cosas'), gram('g:teiru'), gram('g:temo'), cult('tsuru'), conv('foto')] },
  { id: 'fukuoka', city: 'Fukuoka', jp: '福岡', topic: 'Pasado y deseos', rank: 9, boss: 'El nekomata del puerto de Hakata',
    items: [
      ...vocabLesson('f9a', 'Los días de la semana'), gram('g:mashita'), ...kanjiLesson('fk1', 'Kanji: luna, fuego, agua…', '月火水木金土'), gram('g:made'),
      ...vocabLesson('f9b', 'Ayer, esta semana, el año que viene'), gram('g:katta'), conv('weekend'), ...kanjiLesson('fk2', 'Kanji: semana, cada, año', '曜毎週年'),
      ...vocabLesson('f9c', 'Noche de yatai'), gram('g:tai'), cult('yatai'), conv('yatai')] },
  { id: 'fuji', city: 'Monte Fuji', jp: '富士山', topic: 'Repaso y simulacro N5', rank: 10, boss: 'El Rey Oni del Fuji', final: true,
    items: [
      ...vocabLesson('z10a', 'Naturaleza'), gram('g:count'), ...vocabLesson('z10b', 'Contar cosas y personas'), ...kanjiLesson('zk1', 'Kanji: montaña, río, país…', '山川国校社'),
      gram('g:ga'), conv('cabana'), ...vocabLesson('z10c', 'Palabras de examen'), gram('g:kara'), gram('g:dou'), cult('shogatsu'), conv('final')] }
];

// Rangos: índice = etapas superadas
const RANKS = [
  { n: '10.º kyu', jp: '十級', belt: 'blanco', col: '#FFFFFF' }, { n: '9.º kyu', jp: '九級', belt: 'blanco', col: '#FFFFFF' },
  { n: '8.º kyu', jp: '八級', belt: 'amarillo', col: '#E8C547' }, { n: '7.º kyu', jp: '七級', belt: 'amarillo', col: '#E8C547' },
  { n: '6.º kyu', jp: '六級', belt: 'naranja', col: '#E08A3C' }, { n: '5.º kyu', jp: '五級', belt: 'naranja', col: '#E08A3C' },
  { n: '4.º kyu', jp: '四級', belt: 'verde', col: '#4F8F5A' }, { n: '3.er kyu', jp: '三級', belt: 'verde', col: '#4F8F5A' },
  { n: '2.º kyu', jp: '二級', belt: 'azul', col: '#2C4770' }, { n: '1.er kyu', jp: '一級', belt: 'marrón', col: '#7A5236' },
  { n: '1.er dan', jp: '初段', belt: 'negro', col: '#1E1B18' }
];

// ===== Índice de tarjetas =====

const JP = { KANA_ROWS, LOGIC, KNOTE, VOCAB, KJ, KJ_BY, GRAMMAR, CONVS, CULTURE, STAGES, RANKS, CARDS, toKata };
if (typeof module !== 'undefined' && module.exports) module.exports = JP; else root.JP = JP;
})(typeof self !== 'undefined' ? self : this);
