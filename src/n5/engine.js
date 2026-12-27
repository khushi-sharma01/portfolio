import {VOCAB,TOPICS} from './vocab.js';
import {GRAMMAR,KANJI} from './grammar.js';
import {READING,LISTENING} from './comprehension.js';
import {CHAPTERS,EPISODES} from './story.js';
export const BANK=[...VOCAB,...KANJI,...GRAMMAR,...READING,...LISTENING];
export const BY_ID=Object.fromEntries(BANK.map(i=>[i.id,i]));
export const SUBJECTS=[
 {id:'vocab',label:'Vocabulary',jp:'語',items:VOCAB,color:'#eda86c',desc:'20 themed word collections'},
 {id:'kanji',label:'Kanji',jp:'漢',items:KANJI,color:'#bdb0e9',desc:'Characters, readings and meanings'},
 {id:'grammar',label:'Grammar',jp:'文',items:GRAMMAR,color:'#8fc3a7',desc:'Patterns, particles and conjugation'},
 {id:'reading',label:'Reading',jp:'読',items:READING,color:'#80b8d4',desc:'Original notices and short passages'},
 {id:'listening',label:'Listening',jp:'聞',items:LISTENING,color:'#e4c17c',desc:'Original dialogues with Japanese speech'}
];
export const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
export const DAY=86400000;
export const seedOf=s=>[...String(s)].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619),2166136261)>>>0;
export function random(seed){let s=seedOf(seed);return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
export function shuffle(a,seed){const r=random(seed),b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
export const sample=(items,n,s)=>shuffle(items,s).slice(0,n);
export function makeQuestion(item,seed,mode='auto'){
 if(!item)throw Error('Missing item');
 let q;
 if(item.type==='vocab'||item.type==='kanji'){
  const field=mode==='reading'?'kana':mode==='meaning'?'en':seedOf(seed)%3===0?'kana':'en';
  const pool=item.type==='kanji'?KANJI:VOCAB.filter(v=>v.topic===item.topic);
  const alternatives=[...new Set(shuffle(pool.filter(i=>i.id!==item.id&&i.jp!==item.jp&&i[field]!==item[field]).map(i=>i[field]),seed+'d'))].slice(0,3);
  q={id:item.id,type:item.type,jp:item.jp,p:field==='kana'?'Choose the reading.':'Choose the meaning.',correct:item[field],choices:[item[field],...alternatives],why:item.jp+' · '+item.kana+' — '+item.en};
 }else if(item.type==='grammar'){q={id:item.id,type:item.type,jp:item.sentence,p:mode==='exam'?'（　）に入ることばはどれですか。 — '+item.en+'.':'Complete the sentence: '+item.en+'.',choices:item.choices,correct:item.correct,why:item.jp+' · '+item.en+' — '+item.why}}
 else if(item.type==='story'){q={id:item.id,type:'story',jp:item.jp,p:item.p,choices:item.choices,correct:item.correct,why:item.after}}
 else{q={id:item.id,type:item.type,jp:item.jp,p:mode==='exam'?item.jpPrompt:item.p,choices:mode==='exam'?item.jpChoices:item.choices,correct:mode==='exam'?item.jpCorrect:item.correct,why:item.why}}
 return {...q,options:shuffle(q.choices,seed+'opt')};
}
export const blank={xp:0,completed:{},choices:{},cards:{},history:[],days:{},examDate:'',dailyGoal:20,dailyDone:{},survivalBest:0,examRuns:{},journal:[],inventory:[],legacyXP:0,beginner:{},kanaLearned:{}};
export function loadSave(){try{const saved=JSON.parse(localStorage.getItem('kushina-n5-v2')||'null');const legacy=JSON.parse(localStorage.getItem('kushina-adventure-v1')||'{}');return {...blank,legacyXP:legacy.xp||0,...saved}}catch{return {...blank}}}
export function gradeCard(save,id,correct,now=Date.now()){
 if(!BY_ID[id])return save;
 const before=save.cards[id]||{seen:0,right:0,streak:0,due:0,lapses:0};
 const eligible=before.streak===0||now>=before.due;
 const streak=correct?before.streak+Number(eligible):0;
 const interval=correct?[0,1,3,7,14,30,60][Math.min(streak,6)]:0;
 const updated={seen:before.seen+1,right:before.right+Number(correct),streak,due:correct&&!eligible?before.due:now+(correct?interval*DAY:10*60000),lapses:before.lapses+Number(!correct),last:now};
 const date=today();return {...save,cards:{...save.cards,[id]:updated},days:{...save.days,[date]:(save.days[date]||0)+1},xp:save.xp+(correct?5:1)};
}
export const dueCards=(save,now=Date.now())=>BANK.filter(i=>save.cards[i.id]&&save.cards[i.id].due<=now).sort((a,b)=>save.cards[a.id].due-save.cards[b.id].due);
export const mastered=(save,items=BANK)=>items.filter(i=>(save.cards[i.id]?.streak||0)>=3).length;
export const studied=(save,items=BANK)=>items.filter(i=>save.cards[i.id]?.seen).length;
export const mistakes=save=>BANK.filter(i=>save.cards[i.id]?.lapses&&save.cards[i.id].streak<3).sort((a,b)=>save.cards[b.id].lapses-save.cards[a.id].lapses);
export function adaptive(save,items,n,seed){const due=items.filter(i=>save.cards[i.id]?.due<=Date.now());const weak=items.filter(i=>save.cards[i.id]?.lapses&&save.cards[i.id]?.streak<2&&!due.includes(i));const fresh=items.filter(i=>!save.cards[i.id]);const other=items.filter(i=>!due.includes(i)&&!weak.includes(i)&&!fresh.includes(i));return [...shuffle(due,seed+'1'),...shuffle(weak,seed+'2'),...shuffle(fresh,seed+'3'),...shuffle(other,seed+'4')].slice(0,n)}
export function campaignQuestions(mission,attempt){const chapter=CHAPTERS[mission.chapter],seed=mission.id+'-'+attempt;
 const vocab=VOCAB.filter(v=>chapter.topics.some(i=>TOPICS[i]===v.topic));const vocabItems=sample(vocab,2,seed+'v');
 const grammar=GRAMMAR.filter(g=>GRAMMAR.indexOf(g)%10===mission.chapter);
 const items=[{...mission,type:'story'},...vocabItems,...sample(grammar,1,seed+'g'),...sample(KANJI,1,seed+'k')];
 return items.map((i,n)=>makeQuestion(i,seed+n))}
export function dailyQuestions(save,date=today()){const seed='daily'+date;return adaptive(save,BANK,12,seed).map((i,n)=>makeQuestion(i,seed+n))}
export function mockPaper(number){const seed='n5-form-'+number;
 // Distinct vocabulary slices across the ten numbered practice forms. Original internal items; not official tests.
 const vocabOrder=shuffle(VOCAB,'mock-vocabulary'),kanjiOrder=shuffle(KANJI,'mock-kanji');
 const v=vocabOrder.slice((number-1)*16,number*16),k=kanjiOrder.slice((number-1)*4,number*4);
 const g=shuffle(GRAMMAR,'mock-grammar').slice(((number-1)*16)%110,((number-1)*16)%110+16);
 const r=sample(READING,6,seed+'r'),l=sample(LISTENING,18,seed+'l');
 return [{label:'Vocabulary',minutes:20,questions:[...v,...k].map((i,n)=>makeQuestion(i,seed+'v'+n,n%3===0?'reading':'meaning'))},{label:'Grammar & reading',minutes:40,questions:[...g,...r].map((i,n)=>makeQuestion(i,seed+'g'+n,'exam'))},{label:'Listening',minutes:30,questions:l.map((i,n)=>makeQuestion(i,seed+'l'+n,'exam'))}]
}
export function endMission(save,mission,score,total,choice){const passed=score>=Math.ceil(total*.6),first=passed&&!save.completed[mission.id]?.passed;const prior=save.completed[mission.id]||{};return {...save,xp:save.xp+(first?60:passed?10:0),completed:{...save.completed,[mission.id]:{attempts:(prior.attempts||0)+1,best:Math.max(prior.best||0,score),passed:passed||prior.passed||false}},choices:passed?{...save.choices,[mission.id]:choice}:save.choices,inventory:first?[...save.inventory,{id:mission.id,name:mission.loot}]:save.inventory}}
export function endingIndex(save){const values=Object.values(save.choices),open=values.filter(x=>x==='open').length,protect=values.filter(x=>x==='protect').length;return open-protect>6?0:protect-open>6?1:2}
export function streak(save){let n=0,d=new Date();if(!save.days[today()])d.setDate(d.getDate()-1);while(n<366){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!save.days[k])break;n++;d.setDate(d.getDate()-1)}return n}
