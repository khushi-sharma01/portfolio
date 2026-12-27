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
