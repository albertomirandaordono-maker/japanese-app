// Dojo · contenido: kana, vocabulario, kanji, gramática, conversaciones y cultura.
// Las etapas 1–4 están completas; las 5–10 tienen sus kanji y llegarán en próximas versiones.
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
    q: [['Las 4:00',['よじ','しじ','よんじ'],'Las cuatro es よじ.'], ['Las 9:30',['くじはん','きゅうじはん','くじはんぶん'],'Nueve en punto = くじ; y media = はん.']] }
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
  ], 'Los trenes japoneses salen a su hora exacta: un retraso de un minuto se anuncia con disculpas.')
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
    q: ['El camarero ha sido amabilísimo. ¿Le dejas propina?', ['No, se agradece con ありがとうございます', 'Sí, un 10 %'], 'La propina no existe en Japón: puede incluso incomodar.'] }
};

// ===== Etapas =====
// items: lecciones nuevas (cards), píldoras (g), conversaciones (c), cultura (u)
const kanaLesson = (script, row) => ({ id: script + ':' + row.id, type: 'kana', title: (script === 'h' ? 'Hiragana · ' : 'Katakana · ') + row.name,
  cards: row.k.map(([r]) => script + ':' + r) });
const vocabLesson = (key, title) => ({ id: 'L:' + key, type: 'vocab', title, cards: VOCAB[key].map(v => v.id) });
const kanjiLesson = (key, title, chars) => ({ id: 'K:' + key, type: 'kanji', title, cards: kj(chars) });
const gram = id => ({ id, type: 'gram', title: GRAMMAR[id].t });
const conv = id => ({ id: 'c:' + id, type: 'conv', title: CONVS[id].t });
const cult = id => ({ id: 'u:' + id, type: 'cult', title: CULTURE[id].t });

const STAGES = [
  { id: 'tokio', city: 'Tokio', jp: '東京', topic: 'Hiragana', rank: 1, boss: 'El kappa del río Sumida',
    items: [
      ...KANA_ROWS.slice(0, 4).map(r => kanaLesson('h', r)), vocabLesson('t1', 'Primeras palabras: saludos'),
      cult('ojigi'), ...KANA_ROWS.slice(4, 8).map(r => kanaLesson('h', r)), conv('saludos'),
      ...KANA_ROWS.slice(8).map(r => kanaLesson('h', r)), vocabLesson('t2', 'Palabras en hiragana')] },
  { id: 'kamakura', city: 'Kamakura', jp: '鎌倉', topic: 'Katakana', rank: 2, boss: 'El Oni de Kamakura',
    items: [
      ...KANA_ROWS.slice(0, 4).map(r => kanaLesson('k', r)), vocabLesson('k1', 'Comida y bebida en katakana'), conv('cafe'),
      ...KANA_ROWS.slice(4, 8).map(r => kanaLesson('k', r)), cult('templo'),
      ...KANA_ROWS.slice(8).map(r => kanaLesson('k', r)), vocabLesson('k2', 'Cosas y lugares en katakana'), conv('conbini')] },
  { id: 'hakone', city: 'Hakone', jp: '箱根', topic: 'Presentarte: です, は, の', rank: 3, boss: 'El tengu de la montaña',
    items: [
      vocabLesson('h1', 'Yo, tú y los países'), gram('g:wa'), gram('g:desu'), kanjiLesson('hk1', 'Kanji: persona, día, libro…', '人日本語名学'),
      vocabLesson('h2', 'Profesiones y familia'), gram('g:ka'), conv('presentar'), gram('g:no'), kanjiLesson('hk2', 'Kanji: vida, niño, mujer…', '生先子女男何友'),
      vocabLesson('h3', 'Cosas del ryokan'), gram('g:mo'), gram('g:kosoa'), cult('onsen'), conv('ryokan')] },
  { id: 'nagoya', city: 'Nagoya', jp: '名古屋', topic: 'Números, hora y precios', rank: 4, boss: 'El kitsune del mercado',
    items: [
      vocabLesson('n1', 'Los números'), kanjiLesson('nk1', 'Kanji: del uno al diez', '一二三四五六七八九十'), gram('g:num'),
      vocabLesson('n2', 'De compras'), kanjiLesson('nk2', 'Kanji: cien, mil, yen…', '百千万円'), gram('g:ikura'), gram('g:kudasai'), cult('dinero'), conv('precio'),
      vocabLesson('n3', 'La hora'), kanjiLesson('nk3', 'Kanji: hora, mitad, ahora', '時半今午'), gram('g:ji'), conv('hora')] },
  { id: 'kioto', city: 'Kioto', jp: '京都', topic: 'Verbos en ます', rank: 5, soon: true, kanji: '行来見食飲聞読書話買休出入' },
  { id: 'nara', city: 'Nara', jp: '奈良', topic: 'Partículas を, に, で, へ', rank: 6, soon: true, kanji: '上下中外右左前後東西南北間' },
  { id: 'osaka', city: 'Osaka', jp: '大阪', topic: 'Adjetivos い y な', rank: 7, soon: true, kanji: '大小高安新古長白多少' },
  { id: 'hiroshima', city: 'Hiroshima', jp: '広島', topic: 'Forma て y peticiones', rank: 8, soon: true, kanji: '父母気天雨電車会店駅' },
  { id: 'fukuoka', city: 'Fukuoka', jp: '福岡', topic: 'Pasado, planes y deseos', rank: 9, soon: true, kanji: '月火水木金土曜毎週年' },
  { id: 'fuji', city: 'Monte Fuji', jp: '富士山', topic: 'Simulacro N5', rank: 10, soon: true, kanji: '山川国校社' }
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
const CARDS = {};
for (const row of KANA_ROWS) for (const [r, h] of row.k) {
  CARDS['h:' + r] = { id: 'h:' + r, t: 'kana', s: 'h', ch: h, ro: r, tip: KANA_TIPS['h:' + r] || null };
  CARDS['k:' + r] = { id: 'k:' + r, t: 'kana', s: 'k', ch: toKata(h), ro: r, tip: KANA_TIPS['k:' + r] || null };
}
for (const k in VOCAB) for (const v of VOCAB[k]) CARDS[v.id] = Object.assign({ t: 'vocab' }, v);
for (const x of KJ) CARDS[x.id] = Object.assign({ t: 'kanji' }, x);

const JP = { KANA_ROWS, VOCAB, KJ, KJ_BY, GRAMMAR, CONVS, CULTURE, STAGES, RANKS, CARDS, toKata };
if (typeof module !== 'undefined' && module.exports) module.exports = JP; else root.JP = JP;
})(typeof self !== 'undefined' ? self : this);
