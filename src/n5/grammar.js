// Original practice sentences. Every item includes a plain explanation and three choices.
const grammarGroups={
'Meeting people':`です|polite noun predicate|私は学生＿。|です|ます|を|私は学生です。 — I am a student.
ではありません|polite negative noun|私は先生＿。|ではありません|ません|くないです|I am not a teacher.
でした|polite past noun|昨日は日曜日＿。|でした|です|ません|Yesterday was Sunday.
ではありませんでした|polite past negative noun|昨日は休み＿。|ではありませんでした|ではありません|ではないです|It was not a holiday.
か|question marker|学生です＿。|か|を|へ|か turns a statement into a question.
は|topic marker|私＿ミナです。|は|を|に|は is pronounced wa here and marks the topic.
も|also|私も学生です。田中さん＿学生です。|も|を|で|も means also or too.
の|possession|これは私＿本です。|の|に|を|の links the owner and the possessed noun.
の|category|これは日本語＿本です。|の|を|で|A book about Japanese.
ね|shared agreement|いい天気です＿。|ね|を|へ|ね seeks agreement or shared recognition.`,
'Things & places':`これ|this thing|手に持っている物を指して：＿はペンです。|これ|この|ここ|これ stands alone for a thing close to the speaker.
それ|that thing|あなたの手にある物：＿は何ですか。|それ|その|そこ|それ refers to an object near the listener.
あれ|that thing over there|遠くの建物を指して：＿は学校です。|あれ|あの|あそこ|あれ refers to a thing far from both.
この|this + noun|＿本は私のです。|この|これ|ここ|この must modify a noun.
その|that + noun|＿傘はあなたのです。|その|それ|そこ|その modifies the following noun.
あの|distant + noun|遠くを指して：＿山は高いです。|あの|あれ|あそこ|あの modifies a distant noun.
どの|which + noun|＿本が好きですか。|どの|どれ|どこ|どの asks which among nouns.
ここ|here|＿は教室です。|ここ|この|これ|ここ refers to a place.
どこ|where|駅は＿ですか。|どこ|どの|どれ|どこ asks about location.
あります|nonliving existence|机の上に本が＿。|あります|います|です|Use あります for inanimate things.
います|living existence|庭に猫が＿。|います|あります|なります|Use います for people and animals.
に|location of existence|椅子の下＿猫がいます。|に|を|で|に locates existing things.`,
'Actions & time':`を|direct object|水＿飲みます。|を|で|に|を marks the object of drinking.
で|place of action|図書館＿勉強します。|で|を|の|で marks where an action occurs.
に|specific time|七時＿起きます。|に|を|で|に marks a specific time.
へ|direction|東京＿行きます。|へ|を|で|へ indicates direction and is pronounced e.
から|starting point|九時＿勉強します。|から|まで|より|から means starting at.
まで|end point|五時＿働きます。|まで|から|より|まで means until.
と|with somebody|友達＿行きます。|と|を|で|と indicates a companion.
で|means of transport|バス＿学校に行きます。|で|を|の|で indicates the means used.
ません|polite present negative|今日は学校に行き＿。（I will not go.）|ません|でした|ます|行きません means do not go.
ました|polite past verb|昨日、映画を見＿。|ました|ます|ません|見ました is the polite past.
ませんでした|polite past negative verb|昨日、本を読み＿。|ませんでした|ません|ませんです|Did not read.
毎日|frequency without に|＿日本語を勉強します。|毎日|毎日に|毎日を|Relative time expressions like 毎日 normally do not take に.`,
'Descriptions':`い-adjective + noun|attributive い-adjective|＿本を買います。|新しい|新しく|新しいな|新しい directly modifies 本.
な-adjective + noun|attributive な-adjective|＿町です。|静かな|静かい|静かの|静か takes な before a noun.
くない|negative い-adjective|今日の水は冷た＿です。|くない|いない|ではない|冷たくない means not cold.
かった|past い-adjective|昨日は寒＿です。|かった|くて|くない|寒かった means was cold.
くなかった|past negative い-adjective|昨日は暑＿です。|くなかった|くない|いでした|暑くなかった means was not hot.
よくない|negative of いい|天気はあまり＿です。|よくない|いくない|いいない|いい uses よくない in the negative.
よかった|past of いい|昨日の天気は＿です。|よかった|いかった|いいでした|いい becomes よかった.
な-adjective negative|negative description|この町は静か＿。|ではありません|くないです|ません|静かではありません is polite negative.
な-adjective past|past description|昔、町は静か＿。|でした|かった|ました|静かでした means was quiet.
な-adjective past negative|past negative description|昨日は暇＿。|ではありませんでした|くなかった|ませんでした|A polite past negative.
が好き|likes|私は音楽＿好きです。|が|を|へ|が marks the thing liked.
が上手|skill|姉は料理＿上手です。|が|を|で|が marks the skill.`,
'Verb forms':`て (ichidan)|食べる to て-form|食べる → ＿|食べて|食べって|食べった|Drop る and add て.
て (う・つ・る)|待つ to て-form|待つ → ＿|待って|待ちて|待いて|う・つ・る godan verbs take って.
て (む・ぶ・ぬ)|読む to て-form|読む → ＿|読んで|読みて|読って|む・ぶ・ぬ take んで.
て (く)|書く to て-form|書く → ＿|書いて|書って|書んで|Most く verbs become いて.
て (ぐ)|泳ぐ to て-form|泳ぐ → ＿|泳いで|泳いて|泳んで|ぐ becomes いで.
て (す)|話す to て-form|話す → ＿|話して|話すて|話って|す becomes して.
行って|exception|行く → ＿|行って|行いて|行きて|行く is exceptional.
して|irregular する|する → ＿|して|すって|すて|する becomes して.
来て|irregular 来る|来る → ＿|来て|来って|来れて|来て is read きて.
ない (godan)|negative form|書く → ＿|書かない|書きない|書くない|Godan negative changes final sound to a row.
ない (ichidan)|negative form|見る → ＿|見ない|見らない|見りない|Drop る, add ない.
しない|negative of する|する → ＿|しない|すない|せない|する has an irregular negative.
来ない|negative of 来る|来る → ＿|来ない|来らない|来きない|来ない is read こない.
た (ichidan)|plain past|食べる → ＿|食べた|食べった|食べました|Drop る and add た for the plain form.
た (godan)|plain past|買う → ＿|買った|買いた|買うた|う becomes った.
た (む)|plain past|飲む → ＿|飲んだ|飲いた|飲んた|む becomes んだ.
なかった|plain past negative|食べない → ＿|食べなかった|食べないた|食べなくた|ない inflects like an い-adjective.`,
'Requests & plans':`てください|polite request|ここに名前を書い＿。|てください|たください|ますください|Please write your name here.
ないでください|negative request|ここで写真を撮ら＿。|ないでください|なくください|ないください|Please do not take photos here.
てもいい|permission|ここに座っ＿ですか。|てもいい|てはいけない|ている|May I sit here?
てはいけない|prohibition|ここでタバコを吸っ＿。|てはいけません|てもいいです|てください|You must not smoke here.
ましょう|suggestion|一緒に帰り＿。|ましょう|ませんでした|ました|Let's go home together.
ませんか|invitation|お茶を飲み＿。|ませんか|ませんでした|ませんです|Would you like to drink tea?
ましょうか|offer|荷物を持ち＿。|ましょうか|ましたか|ませんでした|Shall I carry your luggage?
たい|want to do|日本へ行き＿です。|たい|ほしい|たが|I want to go to Japan.
たくない|not want to do|今日は出かけ＿です。|たくない|たいない|たくないた|I do not want to go out today.
たいもの|desire with object|何＿食べたいですか。|を|で|へ|を marks what is wanted to eat; が is also possible.
が欲しい|want an object|新しい車＿欲しいです。|が|へ|で|が marks the desired object.
に行く|purpose of movement|映画を見＿行きます。|に|を|で|Verb stem + に行く expresses purpose.
つもり|intention|明日、勉強する＿です。|つもり|たい|ました|Dictionary form + つもり expresses an intention.`,
'Connecting ideas':`と|complete noun list|りんご＿バナナを買いました。|と|に|を|と joins a complete noun list.
や|non-exhaustive list|本＿ノートなどがあります。|や|を|に|や lists examples, often with など.
など|and so on|本や雑誌＿を読みます。|など|だけ|しか|など means and the like.
て|sequence|朝起き＿、ご飯を食べます。|て|ます|ました|て links a sequence of actions.
くて|link い-adjectives|この部屋は広＿明るいです。|くて|いで|くので|くて joins い-adjectives.
で|link nouns or な-adjectives|町は静か＿きれいです。|で|くて|なて|で links な-adjectives.
から|because|寒いです＿、窓を閉めます。|から|まで|より|から gives a reason.
ので|because|雨が降っている＿、行きません。|ので|まで|より|ので introduces a reason.
でも|but (sentence connector)|日本語は難しいです。＿、楽しいです。|でも|そして|だから|でも introduces contrast.
が|but (clause connector)|高いです＿、買います。|が|から|まで|が connects contrasting clauses.
そして|and then|朝ご飯を食べました。＿、学校へ行きました。|そして|しかし|だから|そして adds an event.
それから|after that|本を読みました。＿、寝ました。|それから|でも|それだけ|それから shows subsequent action.`,
'Time & frequency':`前に|before|寝る＿、歯を磨きます。|前に|後で|ながら|Dictionary form + 前に.
た後で|after|ご飯を食べた＿、勉強します。|後で|前に|ながら|た form + 後で.
てから|after doing|宿題をし＿、遊びます。|てから|たまで|ても|てから = after completing.
とき|when|日本に行く＿、切符を買います。|とき|ほど|だけ|とき means when.
もう|already|＿昼ご飯を食べました。|もう|まだ|あまり|もう + past indicates already.
まだ|not yet|＿宿題をしていません。|まだ|もう|とても|まだ + negative means not yet.
よく|often|私は＿図書館に行きます。|よく|あまり|全然|よく means often or well.
あまり|not much|私は＿テレビを見ません。|あまり|とても|よく|あまり is normally paired with a negative.
全然|not at all|フランス語が＿分かりません。|全然|いつも|たくさん|全然 + negative means not at all.
ごろ|approximate time|七時＿起きます。|ごろ|ぐらい|ほど|ごろ marks approximate clock time.
ぐらい|approximate quantity|一時間＿勉強します。|ぐらい|ごろ|から|ぐらい approximates a quantity.
に一回|frequency per period|週＿映画を見ます。|に一回|を一回|で一回|に marks a period for frequency.`,
'Comparisons & questions':`より|comparison|電車はバス＿速いです。|より|ほど|まで|A は B より adjective.
のほうが|more of two|猫と犬では、猫＿好きです。|のほうが|よりも|までが|のほうが indicates preference.
どちら|which of two|コーヒーと紅茶と、＿が好きですか。|どちら|どこ|どの|どちら asks which of two.
一番|superlative|果物の中で、何が＿好きですか。|一番|もっと|少し|一番 marks the most.
よりも|comparison emphasis|昨日＿今日は暑いです。|よりも|までに|だけ|よりも introduces the compared point.
ほど〜ない|not as...as|東京は北海道＿寒くないです。|ほど|から|まで|ほど + negative means not as much.
何|what|＿を買いますか。|何|誰|どこ|何 asks what.
誰|who|＿と行きますか。|誰|何|どこ|誰 asks who.
いくつ|quantity|りんごは＿ありますか。|いくつ|いつ|いくら|いくつ asks number of objects.
いくら|price|この靴は＿ですか。|いくら|いつ|どこ|いくら asks a price.
どう|how|日本の生活は＿ですか。|どう|どの|どれ|どう asks about condition.
どうして|why|＿遅れましたか。|どうして|どちら|いくつ|どうして asks a reason.`,
'Everyday patterns':`ている (action)|ongoing action|今、本を読ん＿。|でいます|だいます|であります|読んでいます = currently reading.
ている (state)|continuing state|田中さんは結婚し＿。|ています|ましたです|てあります|結婚しています describes a state.
ている (habit)|habitual activity|毎日、新聞を読ん＿。|でいます|だいます|でください|ている can express a habit.
なる|change with い-adjective|暖か＿なりました。|く|に|い|い-adjective stem + くなる.
になる|change with noun|先生＿なりたいです。|に|を|が|Noun + になる.
になる (な-adj)|change of state|町が静か＿なりました。|に|く|な|な-adjective + に なる.
ながら|simultaneous action|音楽を聞き＿勉強します。|ながら|まで|から|Verb stem + ながら.
だけ|only|水＿飲みます。|だけ|など|ほど|だけ limits the amount.
しか〜ない|only (negative)|百円＿ありません。|しか|だけが|など|しか pairs with negative.
たり〜たり|example actions|日曜日に本を読ん＿、映画を見たりします。|だり|で|だ|たり lists example actions.
ことができる|ability|日本語を話す＿できます。|ことが|ものが|のを|Dictionary form + ことができる.
のが好き|liking activity|歌う＿好きです。|のが|のを|のに|の nominalizes the verb.
と思う|thought|明日は雨だ＿思います。|と|を|で|と quotes a thought.
と言う|quotation|先生は「おはよう」＿言いました。|と|が|を|と marks quoted speech.
なくてもいい|not necessary|明日は学校へ行か＿です。|なくてもいい|ないでいいません|ないていい|You don't have to go tomorrow.
なければならない|obligation|宿題をし＿。|なければなりません|ないでください|なくてもいいです|You must do homework.
までに|deadline|五時＿帰ってください。|までに|まで|から|までに expresses a deadline.`
};
export const GRAMMAR=Object.entries(grammarGroups).flatMap(([topic,raw],g)=>raw.split('\n').map((line,i)=>{const [jp,en,sentence,correct,b,c,why]=line.split('|');return {id:'g'+g+'-'+i,type:'grammar',topic,jp,en,kana:'',sentence,choices:[correct,b,c],correct,why}}));
export const GRAMMAR_TOPICS=Object.keys(grammarGroups);
const kanjiRaw=`一/いち・ひと/one/1;二/に・ふた/two/2;三/さん・みっ/three/3;四/し・よん/four/5;五/ご・いつ/five/4;六/ろく・むっ/six/4;七/しち・なな/seven/2;八/はち・やっ/eight/2;九/きゅう・ここの/nine/2;十/じゅう・とお/ten/2;百/ひゃく/hundred/6;千/せん/thousand/3;万/まん/ten thousand/3;円/えん/yen/4;日/にち・ひ/day, sun/4;月/げつ・つき/month, moon/4;火/か・ひ/fire/4;水/すい・みず/water/4;木/もく・き/tree/4;金/きん・かね/gold, money/8;土/ど・つち/earth/3;曜/よう/weekday/18;年/ねん・とし/year/6;時/じ・とき/time/10;分/ぶん・ふん/minute, part/4;半/はん/half/5;今/こん・いま/now/4;毎/まい/every/6;午/ご/noon/4;前/ぜん・まえ/before, front/9;後/ご・あと/after, behind/9;先/せん・さき/ahead, previous/6;週/しゅう/week/11;人/じん・ひと/person/2;男/だん・おとこ/man/7;女/じょ・おんな/woman/3;子/し・こ/child/3;父/ふ・ちち/father/4;母/ぼ・はは/mother/5;友/ゆう・とも/friend/4;名/めい・な/name/6;学/がく・まな/study/8;校/こう/school/10;生/せい・い/life, birth/5;本/ほん・もと/book, origin/5;語/ご・かた/language/14;文/ぶん・ふみ/sentence/4;字/じ/character/6;読/どく・よ/read/14;書/しょ・か/write/10;聞/ぶん・き/hear/14;話/わ・はな/talk/13;見/けん・み/see/7;言/げん・い/say/7;行/こう・い/go/6;来/らい・く/come/7;出/しゅつ・で/exit/5;入/にゅう・はい/enter/2;食/しょく・た/eat/9;飲/いん・の/drink/12;買/ばい・か/buy/12;休/きゅう・やす/rest/6;会/かい・あ/meet/6;社/しゃ・やしろ/company, shrine/7;電/でん/electricity/13;車/しゃ・くるま/car/7;駅/えき/station/14;道/どう・みち/road/12;国/こく・くに/country/8;山/さん・やま/mountain/3;川/せん・かわ/river/3;田/でん・た/rice field/5;空/くう・そら/sky, empty/8;雨/う・あめ/rain/8;天/てん/sky, heaven/4;気/き/spirit, air/6;花/か・はな/flower/7;魚/ぎょ・さかな/fish/11;大/だい・おお/big/3;小/しょう・ちい/small/3;中/ちゅう・なか/inside, middle/4;上/じょう・うえ/up/3;下/か・した/down/3;左/さ・ひだり/left/5;右/う・みぎ/right/5;外/がい・そと/outside/5;東/とう・ひがし/east/8;西/せい・にし/west/6;南/なん・みなみ/south/9;北/ほく・きた/north/5;高/こう・たか/high, expensive/10;安/あん・やす/cheap, peace/6;新/しん・あたら/new/13;古/こ・ふる/old/5;長/ちょう・なが/long/8;多/た・おお/many/6;少/しょう・すく/few/4;白/はく・しろ/white/5;赤/せき・あか/red/7;青/せい・あお/blue/8;目/もく・め/eye/5;口/こう・くち/mouth/3;耳/じ・みみ/ear/6;手/しゅ・て/hand/4;足/そく・あし/foot/7;立/りつ・た/stand/5;店/てん・みせ/shop/8;何/か・なに/what/7;間/かん・あいだ/interval/12;百/ひゃく/hundred/6;明/めい・あか/bright/8;黒/こく・くろ/black/11;力/りょく・ちから/power/2;犬/けん・いぬ/dog/4;正/せい・ただ/correct/5;王/おう/king/4;玉/ぎょく・たま/jewel/5`;
export const KANJI=kanjiRaw.split(';').filter((s,i,a)=>a.findIndex(x=>x.split('/')[0]===s.split('/')[0])===i).map((s,i)=>{const [jp,kana,en,strokes]=s.split('/');return {id:'k'+i,type:'kanji',topic:'Kanji foundations',jp,kana,en,strokes:+strokes}});
