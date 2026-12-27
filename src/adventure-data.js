export const villages=[
 {id:'academy',name:'Red Maple Academy',jp:'紅葉道場',npc:'Aki-sensei',role:'Your guide',icon:'学',color:'#f4af68',x:480,y:160,level:'N5',desc:'Begin your training with greetings and particles.',questions:[
 {jp:'おはようございます！',en:'Good morning!',p:'Greet your teacher in the morning.',a:['おはようございます。','おやすみなさい。','さようなら。'],correct:0,why:'おはようございます is the polite morning greeting.'},
 {jp:'あなたは学生ですか。',en:'Are you a student?',p:'Say “Yes, I am a student.”',a:['はい、学生です。','いいえ、学生ではありません。','水をください。'],correct:0,why:'はい means yes; 学生 (がくせい) means student.'},
 {jp:'わたし＿日本語を勉強します。',en:'I study Japanese.',p:'Choose the topic particle.',a:['を','は','で'],correct:1,why:'は marks the topic; it is pronounced wa here.'}]},
 {id:'ramen',name:'Ember Ramen',jp:'灯ラーメン',npc:'Chef Ren',role:'Ramen master',icon:'食',color:'#f09a64',x:200,y:290,level:'N5',desc:'Order lunch, ask prices and thank the chef.',questions:[
 {jp:'いらっしゃいませ。何にしますか。',en:'Welcome. What would you like?',p:'Order ramen politely.',a:['駅はどこですか。','ラーメンをください。','おやすみなさい。'],correct:1,why:'〜をください politely requests an item.'},
 {jp:'お飲み物は何にしますか。',en:'What would you like to drink?',p:'Ask for water.',a:['水をください。','本をください。','牛肉をください。'],correct:0,why:'水 (みず) means water.'},
 {jp:'ラーメンは八百円です。',en:'The ramen is 800 yen.',p:'How much does it cost?',a:['80 yen','800 yen','8,000 yen'],correct:1,why:'八百 (はっぴゃく) is eight hundred.'}]},
 {id:'station',name:'Moonbridge Station',jp:'月橋駅',npc:'Haru',role:'Station attendant',icon:'駅',color:'#7ecad0',x:735,y:295,level:'N5',desc:'Find a train, ask directions and read times.',questions:[
 {jp:'どこへ行きますか。',en:'Where are you going?',p:'Say “I am going to Tokyo.”',a:['東京へ行きます。','東京で食べます。','東京は駅です。'],correct:0,why:'へ (pronounced e as a particle) indicates direction.'},
 {jp:'電車は三時に来ます。',en:'The train comes at three.',p:'When is the train coming?',a:['At 1','At 3','At 7'],correct:1,why:'三時 (さんじ) means three o’clock.'},
 {jp:'切符を買いたいです。',en:'I want to buy a ticket.',p:'What does 切符 mean?',a:['Map','Ticket','Train'],correct:1,why:'切符 (きっぷ) means ticket.'}]},
 {id:'shop',name:'Lantern Market',jp:'灯市場',npc:'Mika',role:'Shopkeeper',icon:'店',color:'#eabd75',x:280,y:420,level:'N5',desc:'Shop for supplies and practise numbers.',questions:[
 {jp:'これはいくらですか。',en:'How much is this?',p:'What is the shopper asking about?',a:['Price','Color','Location'],correct:0,why:'いくら is how much (price).'},
 {jp:'りんごを二つください。',en:'Two apples, please.',p:'How many apples?',a:['One','Three','Two'],correct:2,why:'二つ (ふたつ) is two items.'},
 {jp:'どうもありがとうございます。',en:'Thank you very much.',p:'Choose an appropriate reply.',a:['どういたしまして。','いただきます。','はじめまして。'],correct:0,why:'どういたしまして means you are welcome.'}]},
 {id:'library',name:'Whispering Archive',jp:'文庫',npc:'Sora',role:'Archivist',icon:'文',color:'#c3a6e7',x:118,y:132,level:'N5',desc:'Read a short story and recover a lost scroll.',questions:[
 {jp:'毎朝、ユキさんは公園を散歩します。',en:'Every morning Yuki takes a walk in the park.',p:'When does Yuki walk?',a:['Every morning','Every evening','Every weekend'],correct:0,why:'毎朝 (まいあさ) means every morning.'},
 {jp:'昨日、ユキさんは本を読みました。',en:'Yesterday Yuki read a book.',p:'What did Yuki do yesterday?',a:['Wrote a book','Read a book','Bought a book'],correct:1,why:'読みました is the polite past of 読む (to read).'},
 {jp:'今日は雨が降っています。',en:'It is raining today.',p:'What is the weather?',a:['Sunny','Snowing','Raining'],correct:2,why:'雨 (あめ) is rain; 降っています describes ongoing falling rain.'}]},
 {id:'office',name:'The Guild Hall',jp:'仕事場',npc:'Nao',role:'Guild coordinator',icon:'仕',color:'#a8c993',x:825,y:145,level:'N4+',desc:'Practise polite Japanese for a workday.',questions:[
 {jp:'はじめまして。よろしくお願いします。',en:'Nice to meet you. I look forward to working with you.',p:'Choose a polite introduction response.',a:['こちらこそ、よろしくお願いします。','お腹がすきました。','また明日。'],correct:0,why:'こちらこそ politely returns the sentiment.'},
 {jp:'明日の会議は何時からですか。',en:'What time does tomorrow’s meeting start?',p:'Say it starts at ten.',a:['十時までです。','十時からです。','十人です。'],correct:1,why:'から means from or starting at; まで means until.'},
 {jp:'少々お待ちください。',en:'Please wait a moment.',p:'What should you do?',a:['Leave now','Call tomorrow','Wait a little'],correct:2,why:'お待ちください is a polite request to wait.'}]},
 {id:'shrine',name:'Crimson Gate Trial',jp:'朱門の試練',npc:'The Paper Guardian',role:'Final trial',icon:'試',color:'#f4bf59',x:510,y:418,level:'N5',desc:'Face the guardian using the Japanese you learned.',questions:[
 {jp:'この本は誰のですか。',en:'Whose book is this?',p:'Say it is mine.',a:['わたしのです。','わたしです。','わたしにです。'],correct:0,why:'の indicates possession.'},
 {jp:'学校＿行きます。',en:'I will go to school.',p:'Select a destination particle.',a:['を','に','で'],correct:1,why:'に marks a destination with 行く.'},
 {jp:'食べる',en:'To eat (dictionary form)',p:'Choose the て-form.',a:['食べた','食べない','食べて'],correct:2,why:'For 食べる, remove る and add て.'}]}
];
export const drills={
 sentence:{title:'Sentence dojo',jp:'文',desc:'Arrange the words in the correct order.',items:[
 {p:'I drink water.',tokens:['水','は','飲みます','を','私'],correct:[4,1,0,3,2],why:'私は水を飲みます。 — Topic は, object を, then verb.'},
 {p:'I go to school.',tokens:['行きます','学校','私','に','は'],correct:[2,4,1,3,0],why:'私は学校に行きます。 — に marks the destination.'},
 {p:'This is my book.',tokens:['本','これ','です','の','私','は'],correct:[1,5,4,3,0,2],why:'これは私の本です。 — の shows possession.'}]},
 verbs:{title:'Transformation jutsu',jp:'術',desc:'Master dictionary, polite, negative and te forms.',items:[
 {jp:'食べる',p:'Choose the polite (ます) form.',a:['食べます','食べません','食べて'],correct:0,why:'Ichidan verbs: replace る with ます.'},
 {jp:'飲む',p:'Choose the て-form.',a:['飲みます','飲んで','飲まない'],correct:1,why:'Godan verbs ending in む form て as んで.'},
 {jp:'行く',p:'Choose the past (た) form.',a:['行いた','行きます','行った'],correct:2,why:'行く is an exception: 行った / 行って.'},
 {jp:'する',p:'Choose the plain negative form.',a:['しない','すない','しません'],correct:0,why:'する is irregular: しない.'},
 {jp:'来る',p:'Choose the polite form.',a:['来ない','来ます','来て'],correct:1,why:'来ます is read きます; 来る is irregular.'}]},
 detective:{title:'Grammar detective',jp:'探',desc:'Spot the mistake and recover the secret scroll.',items:[
 {jp:'学校で行きます。',p:'Fix the destination particle.',a:['学校に行きます。','学校を行きます。','学校の行きます。'],correct:0,why:'に marks a destination. で marks a place of action.'},
 {jp:'水は飲みます。',p:'Choose the neutral sentence “I drink water.”',a:['水が飲みます。','水を飲みます。','水に飲みます。'],correct:1,why:'を marks the direct object in a neutral sentence; は can be contrastive.'},
 {jp:'私は学生をです。',p:'Correct this introduction.',a:['私は学生にです。','私が学生をです。','私は学生です。'],correct:2,why:'A noun followed by です does not need を.'}]},
 listening:{title:'Listening dojo',jp:'聞',desc:'Listen first, then identify the meaning.',items:[
 {jp:'明日、友達に会います。',p:'What will the speaker do tomorrow?',a:['Meet a friend','Read a book','Go home'],correct:0,why:'明日、友達に会います。 — I will meet a friend tomorrow.'},
 {jp:'コーヒーを二つください。',p:'What does the speaker order?',a:['Two teas','Two coffees','One coffee'],correct:1,why:'コーヒーを二つください。 — Two coffees, please.'},
 {jp:'駅はどこですか。',p:'What is the speaker asking?',a:['The train time','The ticket price','Where the station is'],correct:2,why:'駅はどこですか。 — Where is the station?'}]},
 reading:{title:'Reading scroll',jp:'読',desc:'Read short passages and recall key details.',items:[
 {jp:'土曜日に、ミナさんは友達と映画を見ます。そのあと、レストランで晩ごはんを食べます。',p:'What will Mina do after the movie?',a:['Eat dinner at a restaurant','Go to school','Buy a ticket'],correct:0,why:'そのあと means after that; 晩ごはん is dinner.'},
 {jp:'ケンさんは毎朝七時に起きます。八時に学校へ行きます。',p:'When does Ken wake up?',a:['Eight','Seven','Nine'],correct:1,why:'七時 (しちじ) means seven o’clock.'},
 {jp:'今日は日曜日です。天気がいいので、公園で散歩します。',p:'Why is the speaker going for a walk?',a:['It is raining','They are going to school','The weather is good'],correct:2,why:'天気がいいので means because the weather is good.'}]},
 shadow:{title:'Shadowing practice',jp:'声',desc:'Listen and repeat at your own pace.',items:[{jp:'おはようございます。',why:'Good morning.'},{jp:'はじめまして。よろしくお願いします。',why:'Nice to meet you.'},{jp:'日本語を勉強しています。',why:'I am studying Japanese.'},{jp:'もう一度お願いします。',why:'One more time, please.'}]}
};
export const kanjiPractice=[{jp:'一',meaning:'one',reading:'いち',strokes:1},{jp:'二',meaning:'two',reading:'に',strokes:2},{jp:'三',meaning:'three',reading:'さん',strokes:3},{jp:'十',meaning:'ten',reading:'じゅう',strokes:2},{jp:'人',meaning:'person',reading:'ひと',strokes:2},{jp:'山',meaning:'mountain',reading:'やま',strokes:3},{jp:'日',meaning:'sun / day',reading:'ひ・にち',strokes:4},{jp:'木',meaning:'tree',reading:'き',strokes:4}];
