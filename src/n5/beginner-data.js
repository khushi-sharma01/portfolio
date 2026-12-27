import {decks} from '../data.js';
const rows=[['Vowels',5],['K sounds',5],['S sounds',5],['T sounds',5],['N sounds',5],['H sounds',5],['M sounds',5],['Y sounds',3],['R sounds',5],['W sounds & ん',3]];
const voiced=[['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po']];
const combos=[['きゃ きゅ きょ ぎゃ ぎゅ ぎょ','kya kyu kyo gya gyu gyo'],['しゃ しゅ しょ じゃ じゅ じょ','sha shu sho ja ju jo'],['ちゃ ちゅ ちょ にゃ にゅ にょ','cha chu cho nya nyu nyo'],['ひゃ ひゅ ひょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ','hya hyu hyo bya byu byo pya pyu pyo'],['みゃ みゅ みょ りゃ りゅ りょ','mya myu myo rya ryu ryo']];
const toKata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));
const toHira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const make=(jp,reading,note)=>({jp,reading,note});
const phonetic=(jp,reading,note)=>make(jp,reading,note);
const lessons=[];
const add=(id,group,title,story,tip,cards,type='kana')=>lessons.push({id,group,title,story,tip,cards,type});
for(const script of ['hiragana','katakana']){
 const hira=script==='hiragana',group=hira?'Hiragana forest':'Katakana city',convert=hira?s=>s:toKata;
 const base=decks[script].cards;
 let start=0;
 rows.forEach(([name,count],i)=>{
  const groupCards=base.slice(start,start+count).map(([jp,reading,note])=>phonetic(jp,reading,note)); start+=count;
  const tips=['The five vowel sounds are the foundation. Say each sound before you look at its romanization.',
  'Each character represents a sound, not an English letter. Look carefully at its shape.',
  'Notice shi rather than si. Read each character aloud.',
  'Notice chi and tsu. They are different from English t sounds.',
  'Read each character, then find it in the example word.',
  'Notice fu rather than an English f or h. は can sound like wa when used as a topic particle.',
  'Notice that me and mo are different. Try saying each character before looking.',
  'Japanese has ya, yu and yo. There are no basic yi or ye characters.',
  'The Japanese r is a light tap, not the usual English r.',
  'ん / ン is a standalone nasal sound. を is normally pronounced o as an object particle.'];
  add(script+'-'+i,group,name,hira?'A lantern on the forest trail lights up as you learn these sounds.':'Decode a sign in the lantern-lit market to earn your next seal.',tips[i],groupCards);
 });
 voiced.forEach(([chars,readings],i)=>add(script+'-voiced-'+i,group,['G sounds','Z sounds','D sounds','B sounds','P sounds'][i],'The next gate hides a familiar shape with a new sound.',i===4?'A small circle (handakuten) changes the H row to P sounds.':'Two small marks (dakuten) change the original sound. ぢ and づ are uncommon and sound like じ and ず in standard Japanese.',[...chars].map((jp,n)=>phonetic(convert(jp),readings.split(' ')[n],'Compare with the unmarked character.'))));
 combos.forEach(([chars,readings],i)=>add(script+'-combo-'+i,group,['K & G combinations','SH & J combinations','CH & N combinations','H, B & P combinations','M & R combinations'][i],'Combine two symbols to unlock a new gate.','A small ゃ, ゅ or ょ combines with the preceding kana into one sound unit. Keep the second character small.',chars.split(' ').map((jp,n)=>phonetic(convert(jp),readings.split(' ')[n],'Read both characters as one combined sound.'))));
 const specials=hira?[['きって','kitte','stamp'],['がっこう','gakkou','school'],['おばあさん','obaasan','grandmother'],['おじいさん','ojiisan','grandfather'],['きょう','kyou','today']]:[['ケーキ','keeki','cake'],['コーヒー','koohii','coffee'],['タクシー','takushii','taxi'],['カップ','kappu','cup'],['ベッド','beddo','bed']];
 add(script+'-rhythm',group,'Long vowels & small tsu','Read a message before the lantern goes out.','Small っ / ッ doubles the following consonant; a long vowel lasts an extra beat. Katakana often uses ー.',specials.map(a=>make(...a)));
}
const phraseSets=[
 ['greetings','First greetings','Meet the gatekeeper.','こんにちは uses は pronounced wa in this greeting.',[['こんにちは','konnichiwa','Hello (daytime)'],['おはようございます','ohayou gozaimasu','Good morning (polite)'],['こんばんは','konbanwa','Good evening'],['ありがとう','arigatou','Thank you'],['すみません','sumimasen','Excuse me / sorry']]],
 ['numbers','Count supplies','Collect supplies for the market.','Start with common number readings; Japanese has several alternative readings.',[['いち','ichi','one'],['に','ni','two'],['さん','san','three'],['よん','yon','four'],['ご','go','five'],['ろく','roku','six'],['なな','nana','seven'],['はち','hachi','eight'],['きゅう','kyuu','nine'],['じゅう','juu','ten']]],
 ['introduce','Introduce yourself','Meet a fellow apprentice.','です makes a simple polite statement. は marks the topic and is pronounced wa.',[['はじめまして','hajimemashite','Nice to meet you'],['わたしはがくせいです','watashi wa gakusei desu','I am a student'],['なまえはなんですか','namae wa nan desu ka','What is your name?'],['よろしくおねがいします','yoroshiku onegaishimasu','Pleased to meet you'],['げんきです','genki desu','I am well']]],
 ['market','At the market','Order something from a village vendor.','を marks an object and is pronounced o. ください politely requests something.',[['みず','mizu','water'],['おちゃ','ocha','tea'],['パン','pan','bread'],['これをください','kore o kudasai','This, please'],['いくらですか','ikura desu ka','How much is it?']]],
 ['directions','Find your way','Ask the way to the academy.','どこ means where; か makes a polite question.',[['えき','eki','station'],['がっこう','gakkou','school'],['ここ','koko','here'],['そこ','soko','there'],['えきはどこですか','eki wa doko desu ka','Where is the station?']]],
 ['sentences','Your first sentences','Deliver a short message to the academy.','Polite verbs often end in ます. に can mark a destination, and で a place of action.',[['みずをのみます','mizu o nomimasu','I drink water'],['パンをたべます','pan o tabemasu','I eat bread'],['がっこうにいきます','gakkou ni ikimasu','I go to school'],['いえでべんきょうします','ie de benkyou shimasu','I study at home'],['にほんごがすきです','nihongo ga suki desu','I like Japanese']]]
];
for(const [id,title,story,tip,cards] of phraseSets)add('phrase-'+id,'First conversations',title,story,tip,cards.map(a=>make(...a)),'phrase');
export const BEGINNER_LESSONS=lessons;
export const BEGINNER_GROUPS=[...new Set(lessons.map(l=>l.group))];
export const beginnerCount=save=>lessons.filter(l=>save?.beginner?.[l.id]?.passed===true).length;
export const nextBeginner=save=>lessons.find(l=>save?.beginner?.[l.id]?.passed!==true);
export function recordBeginner(save,id,score,total,date){
 const lesson=lessons.find(l=>l.id===id);
 if(!lesson||!Number.isInteger(score)||!Number.isInteger(total)||total!==lesson.cards.length*2||score<0||score>total)return save;
 const old=save.beginner?.[id]||{},passed=score===total,first=passed&&!old.passed;
 return {...save,beginner:{...save.beginner,[id]:{passed:!!old.passed||passed,best:Math.max(Number(old.best)||0,Math.round(score/total*100)),attempts:(Number(old.attempts)||0)+1}},xp:save.xp+(first?25:0),days:{...save.days,[date]:(save.days?.[date]||0)+total}};
}
function shuffled(a,random=Math.random){const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
export function beginnerQuestions(lesson,random=Math.random){
 return shuffled(lesson.cards.flatMap(card=>[0,1].map(mode=>{
  const phrase=lesson.type==='phrase',field=mode?'jp':phrase?'note':'reading',prompt=mode?(phrase?card.note:card.reading):card.jp;
  const others=[...new Set(lesson.cards.map(c=>c[field]).filter(x=>x!==card[field]))];
  // The D-row has homophones; ask this reverse question using the full reading plus original sound label.
  const ambiguous=mode&&lesson.cards.filter(c=>(phrase?c.note:c.reading)===prompt).length>1;
  const f=ambiguous?'reading':field,p=ambiguous?card.jp:prompt;
  const pool=ambiguous?[...new Set(lesson.cards.map(c=>c.reading))].filter(v=>v!==card.reading):others;
  return {prompt:p,label:mode&&!ambiguous?(phrase?'Choose the Japanese phrase':'Choose the character'):(phrase?'Choose the meaning':'Choose the reading'),correct:card[f],options:shuffled([card[f],...shuffled(pool,random).slice(0,3)],random),card};
 })),random);
}
const readingMap=new Map([...decks.hiragana.cards.map(([j,r])=>[j,r]),...voiced.flatMap(([cs,rs])=>[...cs].map((c,i)=>[c,rs.split(' ')[i]])),...combos.flatMap(([cs,rs])=>cs.split(' ').map((c,i)=>[c,rs.split(' ')[i]]))]);
export function kanaReading(text){
 if(typeof text!=='string'||!text.trim()||/[^ぁ-ゖァ-ヶー\s・、。！？「」!?.,]/u.test(text))return '';
 const s=toHira(text);let out='',double=false;
 for(let i=0;i<s.length;i++){let c=s[i];if(c==='っ'){double=true;continue}if(c==='ー'){const v=out.match(/[aeiou]$/)?.[0];if(!v)return '';out+=v;continue}
 const pair=readingMap.get(s.slice(i,i+2)),r=pair||readingMap.get(c);if(pair)i++;
 if(r){if(double){out+=r.startsWith('ch')?'t':r[0];double=false}out+=r==='wo'?'o':r}else if(/[\s・、。！？「」!?.,]/u.test(c)){out+=c}else return '';
 }return double?'':out;
}
