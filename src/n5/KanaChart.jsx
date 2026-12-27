import React,{useEffect,useState} from 'react';
import {Check,CheckCircle2,Eye,EyeOff,Play,Volume2,X} from 'lucide-react';
import {kanaChart,kanaCards,kanaLearned,markKana,fullKanaLesson} from './beginner-data.js';

// Position the shorter Y and W rows in the familiar five-vowel grid.
const gridCards=(row,i)=>i===7?[row.cards[0],null,row.cards[1],null,row.cards[2]]:i===9?[row.cards[0],null,null,null,row.cards[1]]:row.cards;
function Tile({card,lessonId,script,save,romaji,selected,onSelect}){
 if(!card)return <span className="kana-blank" aria-hidden="true"/>;
 const c={...card,lessonId},learned=kanaLearned(save,script,c);
 return <div className="kana-tile-wrap"><button type="button" className={'kana-tile '+(learned?'learned ':'')+(selected?.jp===c.jp?'selected':'')} onClick={()=>onSelect(c)} aria-label={romaji?'Hear '+c.jp+', '+c.reading:'Hear '+c.jp} aria-pressed={selected?.jp===c.jp}><span lang="ja">{c.jp}</span>{romaji&&<small>{c.reading}</small>}{learned&&<CheckCircle2 className="kana-check" size={13} aria-label="Learned"/>}</button><div className="kana-tooltip" aria-hidden="true"><b lang="ja">{c.jp}</b> · {c.reading}<small>{c.note}</small></div></div>;
}
export default function KanaChart({script,save,setSave,speak,onNotice,onPractice}){
 const [romaji,setRomaji]=useState(()=>{try{return localStorage.getItem('kushina-kana-romaji')!=='off'}catch{return true}}),[selected,setSelected]=useState(null);
 useEffect(()=>{setSelected(null)},[script]);
 const chart=kanaChart(script),cards=kanaCards(script),basic=chart.base.flatMap(l=>l.cards.map(c=>({...c,lessonId:l.id}))),learned=basic.filter(c=>kanaLearned(save,script,c)).length;
 const select=c=>{setSelected(c);speak(c.jp,onNotice)};
 const toggle=()=>setRomaji(v=>{try{localStorage.setItem('kushina-kana-romaji',v?'off':'on')}catch{}return !v});
 const tile=(card,lessonId,key)=> <Tile key={key} card={card} lessonId={lessonId} script={script} save={save} romaji={romaji} selected={selected} onSelect={select}/>;
 const isKnown=selected&&kanaLearned(save,script,selected);
 const sections=[{title:'Dakuten & handakuten',desc:'Two strokes or a circle transform the sound of familiar characters.',rows:chart.voiced},{title:'Combined sounds',desc:'A smaller ya, yu or yo joins the previous character.',rows:chart.combined},{title:'Long vowels & small tsu',desc:'Learn to read an extra beat or doubled consonant.',rows:chart.rhythm}];
 return <div className="kana-chart">
 <section className="n5-panel kana-intro"><div><span className="n5-eyebrow">SOUND CHART</span><h2>{script==='hiragana'?'Hiragana':'Katakana'}</h2><p>All 46 basic sounds at a glance. Tap any character to hear it; hover or focus to see its reading and example.</p><div className="kana-progress"><span><b>{learned}/46</b> learned</span><div className="n5-bar"><span style={{width:learned/46*100+'%'}}/></div></div></div><div className="kana-controls"><button className="n5-btn secondary" onClick={toggle} aria-pressed={romaji}>{romaji?<Eye size={17}/>:<EyeOff size={17}/>} Romaji {romaji?'on':'off'}</button><button className="n5-btn" onClick={()=>onPractice(fullKanaLesson(script),true)}><Play size={16}/> Practice all 46</button></div></section>
 <section className="n5-panel kana-table" aria-label={'Full '+script+' chart'}><div className="kana-table-heading"><h3>Basic characters</h3><span>46 sounds</span></div><div className="kana-row kana-header" aria-hidden="true"><span/><div className="kana-five">{['a','i','u','e','o'].map(v=><b key={v}>{v}</b>)}</div><span/></div>
 {chart.base.map((row,i)=><div className="kana-row" key={row.id}><span className="kana-row-name">{row.title}</span><div className="kana-five">{gridCards(row,i).map((c,j)=>tile(c,row.id,j))}{i===9&&<>{tile(row.cards[2],row.id,'n')}<span/><span/><span/><span/></>}</div><button className="kana-practice" onClick={()=>onPractice(row,true)} aria-label={'Practice '+row.title}><Play size={13}/><span>Practice</span></button></div>)}</section>
 {sections.map(section=><section className="n5-panel kana-table kana-extended" key={section.title}><div className="kana-table-heading"><div><h3>{section.title}</h3><p>{section.desc}</p></div></div>{section.rows.map(row=><div className="kana-row" key={row.id}><span className="kana-row-name">{row.title}</span><div className="kana-five">{row.cards.map((c,i)=>tile(c,row.id,i))}</div><button className="kana-practice" onClick={()=>onPractice(row,true)} aria-label={'Practice '+row.title}><Play size={13}/><span>Practice</span></button></div>)}</section>)}
 {selected&&<aside className="kana-selection n5-panel" aria-label="Selected character"><button className="kana-play" onClick={()=>speak(selected.jp,onNotice)} aria-label={'Hear '+selected.jp+' again'}><span lang="ja">{selected.jp}</span><Volume2 size={18}/></button><div className="kana-selection-info" aria-live="polite"><strong>{selected.reading}</strong><p>{selected.note}</p></div><button className={'n5-btn '+(isKnown?'secondary':'')} aria-pressed={!!isKnown} onClick={()=>setSave(s=>markKana(s,script,selected.jp,!kanaLearned(s,script,selected)))}>{isKnown?<CheckCircle2 size={17}/>:<Check size={17}/>} {isKnown?'Learned · undo':'Mark learned'}</button><button className="n5-icon-btn" onClick={()=>setSelected(null)} aria-label="Dismiss character details"><X size={18}/></button></aside>}</div>;
}
