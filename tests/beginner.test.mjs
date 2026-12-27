import test from 'node:test';
import assert from 'node:assert/strict';
import {BEGINNER_LESSONS,BEGINNER_GROUPS,beginnerQuestions,beginnerCount,nextBeginner,recordBeginner,kanaReading} from '../src/n5/beginner-data.js';
import {blank} from '../src/n5/engine.js';
import {normalizeSave,resolveLoad} from '../src/cloud/sync.js';
test('beginner path contains the 46 basic kana in each script plus extended sounds and everyday phrases',()=>{
 assert.equal(BEGINNER_LESSONS.length,48);assert.equal(new Set(BEGINNER_LESSONS.map(l=>l.id)).size,48);
 for(const script of ['hiragana','katakana']){const base=BEGINNER_LESSONS.filter(l=>new RegExp('^'+script+'-[0-9]+$').test(l.id)).flatMap(l=>l.cards);assert.equal(base.length,46);assert.equal(new Set(base.map(c=>c.jp)).size,46)}
 assert.equal(BEGINNER_GROUPS.length,3);
});
test('all beginner questions have unique options, one correct answer, and two prompts per card',()=>{
 for(const l of BEGINNER_LESSONS){const questions=beginnerQuestions(l,()=>.42);assert.equal(questions.length,l.cards.length*2);for(const q of questions){assert.ok(q.options.length>=3,l.id);assert.equal(q.options.filter(v=>v===q.correct).length,1,l.id);assert.equal(new Set(q.options).size,q.options.length,l.id)}}
});
test('only complete accuracy earns a seal; replay cannot farm seal XP; cloud save retains progress',()=>{
 const l=BEGINNER_LESSONS[0],date='2026-12-27',total=l.cards.length*2;
 let s=recordBeginner(blank,l.id,total-1,total,date);assert.equal(beginnerCount(s),0);assert.equal(nextBeginner(s).id,l.id);
 s=recordBeginner(s,l.id,total,total,date);assert.equal(beginnerCount(s),1);assert.equal(s.xp,25);assert.notEqual(nextBeginner(s).id,l.id);
 s=recordBeginner(s,l.id,total,total,date);assert.equal(s.xp,25);assert.equal(s.beginner[l.id].attempts,3);assert.equal(s.days[date],total*3);
 assert.deepEqual(normalizeSave(s).beginner,s.beginner);assert.deepEqual(resolveLoad(null,{snapshot:s,revision:1}).snapshot.beginner,s.beginner);assert.deepEqual(normalizeSave({xp:5}).beginner,{});
});
test('kana reading supports combined sounds, doubled consonants, long vowels and refuses unknown kanji',()=>{
 for(const [jp,r] of [['あいうえお','aiueo'],['カタカナ','katakana'],['きょう','kyou'],['がっこう','gakkou'],['コーヒー','koohii'],['きって','kitte'],['ちょっと','chotto'],['日本語','']])assert.equal(kanaReading(jp),r,jp);
});

import {kanaChart,kanaCards,kanaLearned,markKana,fullKanaLesson,recordKanaPractice} from '../src/n5/beginner-data.js';
test('reference charts expose every basic kana in its original row, all extended groups, and reject invalid scripts',()=>{
 for(const script of ['hiragana','katakana']){
  const c=kanaChart(script);assert.equal(c.base.length,10);assert.deepEqual(c.base.map(l=>l.cards.length),[5,5,5,5,5,5,5,3,5,3]);
  assert.equal(c.base.flatMap(l=>l.cards).length,46);assert.equal(c.voiced.length,5);assert.equal(c.combined.length,5);assert.equal(c.rhythm.length,1);
  const all=kanaCards(script);assert.equal(new Set(all.map(c=>c.jp)).size,all.length);
  const full=fullKanaLesson(script),qs=beginnerQuestions(full,()=>.36);
  assert.equal(qs.length,92);for(const q of qs){assert.equal(q.options.length,4);assert.equal(q.options.filter(v=>v===q.correct).length,1)}
 }
 assert.equal(kanaChart('unknown'),null);assert.deepEqual(kanaCards('unknown'),[]);
});
test('manual kana marks are independent per script, respect cleared lessons, and survive old and cloud snapshots',()=>{
 const h=kanaCards('hiragana')[0],k=kanaCards('katakana')[0];
 assert.equal(kanaLearned(blank,'hiragana',h),false);
 let s=markKana(blank,'hiragana',h.jp,true);assert.equal(kanaLearned(s,'hiragana',h),true);assert.equal(kanaLearned(s,'katakana',k),false);
 s=markKana(s,'hiragana',h.jp,false);assert.equal(kanaLearned(s,'hiragana',h),false);
 const completed={...blank,beginner:{[h.lessonId]:{passed:true}}};assert.equal(kanaLearned(completed,'hiragana',h),true);
 assert.equal(kanaLearned(markKana(completed,'hiragana',h.jp,false),'hiragana',h),false);
 assert.deepEqual(normalizeSave(s).kanaLearned,s.kanaLearned);assert.deepEqual(normalizeSave({xp:5}).kanaLearned,{});
 assert.equal(markKana(s,'hiragana','not a kana',true),s);
});
test('full chart practice marks only correct basic sounds and counts practice but does not grant guided seals or XP',()=>{
 const date='2026-12-27',script='katakana',full=fullKanaLesson(script);
 const s=recordKanaPractice(blank,script,[full.cards[0].jp,full.cards[1].jp,'bad'],92,date);
 assert.equal(kanaLearned(s,script,kanaCards(script)[0]),true);assert.equal(kanaLearned(s,script,kanaCards(script)[2]),false);
 assert.equal(s.days[date],92);assert.equal(s.xp,0);assert.equal(beginnerCount(s),0);
 assert.equal(recordKanaPractice(s,script,[],5,date),s);
});
