import {JP_READ,JP_LISTEN} from './japanese-questions.js';
// Original short passages/dialogues; no copied examination questions.
const reading=`日曜日、ミナさんは友達と映画を見ます。そのあと、カフェでお茶を飲みます。|What will Mina do after the movie?|Drink tea at a café|Go to school|Buy a ticket
私の家から駅まで歩いて十分です。駅から会社まで電車で二十分です。|How long is the train journey?|20 minutes|10 minutes|30 minutes
図書館は月曜日から金曜日まで開いています。土曜日と日曜日は休みです。|When is the library closed?|Saturday and Sunday|Monday and Tuesday|Friday and Saturday
アキさんは朝七時に起きます。八時に家を出ます。学校は九時からです。|When does school start?|At nine|At seven|At eight
今日は雨です。ジョンさんは傘を持っていません。家に帰ってから買い物に行きます。|Why might John get wet?|He has no umbrella|He has no shoes|He has no bag
この店ではパンが百円、卵が二百円です。水は無料です。|Which is free?|Water|Bread|Eggs
私は猫が二匹います。白い猫はミミ、黒い猫はクロです。|Which cat is black?|Kuro|Mimi|Both cats
田中さんは日本語が好きです。毎晩一時間勉強します。日曜日は二時間勉強します。|How long does Tanaka study on Sundays?|Two hours|One hour|Three hours
明日は友達の誕生日です。私は今日、花を買います。ケーキは友達のお母さんが作ります。|Who will make the cake?|The friend's mother|The writer|The friend
この部屋は広くて明るいですが、少し寒いです。窓は二つあります。|What is the room like?|Spacious and bright but a little cold|Small and hot|Dark with one window
お知らせ：木曜日の授業はありません。金曜日の午後二時に教室へ来てください。|When should students come?|Friday at 2 p.m.|Thursday at 2 p.m.|Friday at 2 a.m.
父は新聞を読みます。母は音楽を聞きます。私は弟とテレビを見ます。|Who watches television?|The writer and younger brother|The father|The mother
郵便局は銀行と本屋の間にあります。本屋の右には駅があります。|Where is the post office?|Between the bank and bookstore|Inside the station|To the right of the station
私は昨日、スーパーで牛乳とパンを買いました。卵は買いませんでした。|What did the writer not buy?|Eggs|Milk|Bread
バスは八時十分に駅を出ます。次のバスは八時四十分です。今は八時二十分です。|Which bus can you take next?|8:40|8:10|8:20
今朝は六時に起きました。朝ご飯を食べないで学校へ行きました。今、お腹がすいています。|Why is the person hungry?|They did not eat breakfast|They played tennis|They missed the train
ミカさんは青いシャツを買いたいです。でも店には白いシャツしかありません。|What color is available?|White|Blue|Black
今日は父が料理をします。私は母と買い物をします。夜、みんなでご飯を食べます。|Who cooks today?|The father|The mother|The writer
来月、日本へ旅行します。東京に三日、京都に二日います。|How many days in Kyoto?|Two|Three|Five
この公園は朝六時から夜九時までです。犬と一緒に入ってもいいです。|Can you bring a dog?|Yes|No|Only on Mondays
先週、山に行きました。天気はよかったですが、とても寒かったです。|How was the weather?|Good but very cold|Rainy and warm|Hot and cloudy
りょうさんは新しい自転車を買いました。前の自転車は弟にあげました。|Who received the old bicycle?|His younger brother|His father|His older sister
お昼は食堂で食べます。今日はカレーがありません。ラーメンとそばがあります。|Which dish is unavailable?|Curry|Ramen|Soba
来週の水曜日は忙しいです。木曜日は暇です。友達と会いたいです。|Which day is suitable to meet?|Thursday|Wednesday|Monday
部屋の中に机が二つ、椅子が四つあります。机の上に本が一冊あります。|How many chairs?|Four|Two|One
あの山は高いです。この山はあの山より低いですが、登りやすいです。|Which mountain is lower?|This mountain|That mountain|Both same height
電気を消してから、部屋を出てください。ドアも閉めてください。|What should you do before leaving?|Turn off the light|Turn on the light|Open the window
私は毎朝バスで学校へ行きますが、今日は自転車で行きました。|How did the writer go today?|By bicycle|By bus|On foot
この薬は朝と夜、ご飯の後で飲んでください。昼は飲まなくてもいいです。|When should the medicine be taken, according to this fictional label?|After breakfast and dinner|Only before lunch|Every hour
レストランは駅の近くです。駅を出て左へ曲がって、五分歩きます。|Which way from the station?|Turn left and walk five minutes|Turn right and walk ten minutes|Take a bus
今月は本を三冊読みました。来月はもっと読みたいです。|How many books were read this month?|Three|Five|Two
田中さんは毎週土曜日にテニスをします。雨の日は家で音楽を聞きます。今日は雨です。|What will Tanaka probably do today?|Listen to music at home|Play tennis outside|Go swimming
私の学校では、昼ご飯は十二時から一時までです。午後の授業は一時半から始まります。|When do afternoon classes start?|1:30 p.m.|12 noon|1 p.m.
ミナさんは財布を忘れました。友達がお金を貸してくれました。明日返します。|What will Mina do tomorrow?|Return the money|Buy a wallet|Lend her friend money
この町は昔は静かでした。今はレストランや店がたくさんあって、にぎやかです。|What is the town like now?|Lively|Quiet|Empty
金曜日のパーティーには飲み物を持って来てください。食べ物はみんなで作ります。|What should guests bring?|Drinks|Food|Chairs
明日は試験です。今日は遊ばないで勉強します。夜十一時に寝るつもりです。|What does the writer plan tonight?|Sleep at eleven|Play until eleven|Go to a party
私の兄は東京の会社で働いています。姉は学校の先生です。私は大学生です。|What is the writer’s older sister?|Teacher|Company worker|University student
公園には桜がたくさんあります。春は花を見に人が来ます。秋は静かです。|When do people come to see the flowers?|Spring|Autumn|Winter
駅の前で待っています。赤い帽子をかぶって、黒いかばんを持っています。|How can you identify the person?|Red hat and black bag|Black hat and red bag|White hat and blue bag`;
const listening=`女：すみません、駅はどこですか。男：この道をまっすぐ行って、右に曲がってください。|Which way at the turn?|Right|Left|Back
男：明日、何時に会いましょうか。女：十時はどうですか。男：いいですよ。|When will they meet?|10 o’clock|9 o’clock|11 o’clock
店員：何にしますか。客：コーヒーを一つと、ケーキを二つください。|What does the customer order?|One coffee and two cakes|Two coffees and one cake|Two teas
女：この本はいくらですか。男：七百円です。|How much is the book?|700 yen|70 yen|7,000 yen
男：今日は何曜日ですか。女：水曜日です。明日は休みです。|Which day is the holiday?|Thursday|Wednesday|Friday
女：ミカさんはどこにいますか。男：二階の教室にいます。|Where is Mika?|Second-floor classroom|First-floor classroom|Library
男：朝ご飯を食べましたか。女：いいえ、まだです。|Has she eaten breakfast?|Not yet|Yes|She ate lunch
女：サッカーとテニスと、どちらが好きですか。男：テニスのほうが好きです。|Which sport does the man prefer?|Tennis|Soccer|Baseball
男：このバスは空港へ行きますか。女：いいえ、駅へ行きます。|Where does the bus go?|Station|Airport|Hospital
女：図書館は何時までですか。男：午後六時までです。|When does it close?|6 p.m.|6 a.m.|7 p.m.
男：すみません、ペンを貸してください。女：はい、どうぞ。|What does he ask to borrow?|Pen|Book|Money
女：昨日、映画を見ましたか。男：いいえ。家で本を読みました。|What did he do?|Read at home|Watched a movie|Went shopping
男：何を飲みますか。女：お茶をください。砂糖はいりません。|What does she want?|Tea without sugar|Coffee with sugar|Milk
女：この箱をどこに置きますか。男：机の下に置いてください。|Where should the box go?|Under the desk|On the desk|Beside the door
男：何人で来ますか。女：友達と二人で行きます。|How many people?|Two|One|Three
女：来週の日曜日は何をしますか。男：母と買い物に行きます。|What will he do?|Shop with his mother|Meet a teacher|Play tennis
男：いらっしゃいませ。女：青いシャツを見せてください。|Which shirt?|Blue|Red|White
女：明日は雨ですか。男：いいえ、晴れると思います。|What weather does he expect?|Clear|Rain|Snow
男：山田さんの誕生日はいつですか。女：五月三日です。|Birthday?|May 3|March 5|May 13
女：これ、あなたの傘ですか。男：いいえ、私の傘は黒いです。|What color is his umbrella?|Black|White|Blue
男：ここで写真を撮ってもいいですか。女：すみません、ここではいけません。|Can he take a photo here?|No|Yes|Only at night
女：電車は何時に来ますか。男：九時十五分です。|When?|9:15|9:50|8:15
男：何を買いましたか。女：野菜と魚を買いました。肉は買いませんでした。|What did she not buy?|Meat|Vegetables|Fish
女：今日は忙しいですか。男：午前は忙しいですが、午後は暇です。|When is he free?|Afternoon|Morning|All day
男：この荷物は重いですか。女：いいえ、とても軽いです。|How is the luggage?|Very light|Very heavy|Very large
女：ここから病院までどのくらいですか。男：歩いて十分ぐらいです。|How long on foot?|About ten minutes|About one hour|About two minutes
男：木曜日に会いませんか。女：木曜日は忙しいので、金曜日はどうですか。|What day does she suggest?|Friday|Thursday|Saturday
女：何時に寝ますか。男：毎晩十一時に寝ます。|When does he sleep?|11 p.m.|10 p.m.|7 p.m.
男：お母さんは何をしていますか。女：台所で料理をしています。|What is mother doing?|Cooking|Reading|Cleaning the garden
女：あの人は誰ですか。男：私の兄です。|Who is that person?|His older brother|His younger brother|His father
男：水をもう一杯ください。女：はい、少々お待ちください。|What does he request?|Another glass of water|One more plate|A cup of coffee
女：明日、何で学校へ行きますか。男：自転車で行きます。|How will he go?|Bicycle|Bus|Train
男：すみません、この電車は東京に行きますか。女：いいえ、次の電車です。|Which train goes to Tokyo?|The next train|This train|Yesterday's train
女：何か食べたいですか。男：いいえ、何も食べたくありません。|What does he want to eat?|Nothing|Something sweet|Ramen
男：この部屋はどうですか。女：広いですが、少し暗いです。|How is the room?|Wide but a little dark|Small and bright|Cold and narrow
女：宿題をしましたか。男：はい、昨日の夜しました。|When did he do homework?|Last night|This morning|Tomorrow
男：この道は公園に行きますか。女：はい、橋を渡ると公園です。|What do you cross?|A bridge|A train station|A market
女：いくつりんごを買いますか。男：五つお願いします。|How many apples?|Five|Four|Six
男：一緒に昼ご飯を食べませんか。女：すみません、今日は用事があります。|Will she join lunch today?|No, she has an errand|Yes, at noon|Yes, tomorrow
女：今晩、何をしますか。男：友達に手紙を書いてから、寝ます。|What will he do before sleeping?|Write a letter to a friend|Read a newspaper|Call his mother`;
const parse=(raw,type)=>raw.split('\n').map((s,i)=>{const [jp,p,correct,b,c]=s.split('|');const [jpPrompt,jpCorrect,jpB,jpC,clue]=(type==='reading'?JP_READ:JP_LISTEN)[i];return {jpPrompt,jpChoices:[jpCorrect,jpB,jpC],jpCorrect,id:(type==='reading'?'r':'l')+i,type,topic:type==='reading'?'Reading comprehension':'Listening comprehension',jp,p,choices:[correct,b,c],correct,en:p,why:'Key phrase: '+clue+' — '+correct+'.'}});
export const READING=parse(reading,'reading'),LISTENING=parse(listening,'listening');
