'use strict';
// Pure, deterministic selection. No network, no inference about intelligence.
const LE11=(()=>{
 const DAY=86400000, durations=[.5,1,2,5,10,20], moods=['mix','memory','discover','challenge'];
 const cost={quiz:35,recall:30,explain:55,match:55,word:35};
 const key=q=>q.key||q.id;
 function retention(events,now){const sorted=events.filter(e=>Number.isFinite(e.at)&&e.at<=now&&typeof e.ok==='boolean').sort((a,b)=>a.at-b.at);const last=sorted.at(-1);if(!last?.ok)return 0;const gap=now-last.at;return gap>=30*DAY?30:gap>=7*DAY?7:0;}
 function build({pool,records={},cards={},events=[],alerts=[],prefs={},now=Date.now(),limit=null,delayed=false}){
  const duration=durations.includes(prefs.minutes)?prefs.minutes:5,mood=moods.includes(prefs.mood)?prefs.mood:'mix',budget=duration*60; const alert=new Set(alerts), byKey=new Map(), history=new Map();
  for(const q of pool)byKey.set(q.id,key(q));for(const e of events){const k=byKey.get(e.qid);if(!k)continue;const a=history.get(k)||[];a.push(e);history.set(k,a);}
  const rows=pool.map(q=>{const r=records[q.id],c=cards[q.id],h=history.get(key(q))||[],last=h.reduce((a,b)=>a.at>b.at?a:b,{at:0}),gap=retention(h,now),known=!!r||!!c||h.length>0,fail=alert.has(q.id)||r?.last===false||last.ok===false,ratio=r?.attempts?r.correct/r.attempts:null,rank=alert.has(q.id)?-3:fail?-2:gap?-1:c&&c.due<=now?0:!known?1:2;return {q,r,gap,known,fail,ratio,rank,at:last.at||r?.updated||0};});
  const priority=x=>delayed?-x.gap:mood==='discover'?(!x.known?-4:x.rank+4):mood==='memory'?(x.known?x.rank:x.rank+5):mood==='challenge'?(x.fail?-5:x.known?0:2):x.rank;
  rows.sort((a,b)=>priority(a)-priority(b)||a.at-b.at||a.q.id.localeCompare(b.q.id));
  const out=[],used=new Set(),concepts=new Set();let seconds=0,lastModule='',lastFormat='';
  const available=()=>rows.filter(x=>!used.has(x.q.id)&&!concepts.has(key(x.q))&&(!delayed||x.gap));
  while(out.length<(limit||40)){
   const eligible=available();if(!eligible.length)break;const best=eligible[0];const a=eligible.find(x=>x.q.module!==lastModule&&priority(x)<=priority(best)+1)||best;
   const q=a.q;let format='quiz',pair=null;
   if(q.type==='W')format='word';else if(!delayed&&!a.gap&&duration>.5&&a.known&&!a.fail&&mood!=='challenge'&&out.length%4===2&&lastFormat!=='explain')format='explain';
   else if(!delayed&&!a.gap&&duration>.5&&a.known&&!a.fail&&lastFormat!=='recall'&&out.length%3===1&&q.type==='S')format='recall';
   else if(!delayed&&!a.gap&&duration>=2&&out.length%4===3&&q.type==='S'&&!a.fail&&lastFormat!=='match'){
    pair=eligible.find(x=>x.q.id!==q.id&&x.q.type==='S'&&key(x.q)!==key(q)&&!x.gap&&!x.fail&&x.q.answer!==q.answer&&x.q.module===q.module);if(pair)format='match';
   }
   if(!delayed&&!a.gap&&duration>.5&&format==='quiz'&&lastFormat==='quiz'&&q.type==='S'&&!a.fail&&out.length%2===1&&mood!=='challenge')format='recall';
   // First item always fits even at 30 seconds; times are indicative, not a deadline.
   if(out.length&&seconds+cost[format]>budget)break;
   const ids=[q.id,...(pair?[pair.q.id]:[])];for(const x of [a,...(pair?[pair]:[])]){used.add(x.q.id);concepts.add(key(x.q));}
   out.push({ids,format,delay:a.gap||0,known:a.known,fail:a.fail,reason:a.fail?'erreur':a.gap?'test différé':!a.known?'découverte':a.rank===0?'à réactiver':'consolidation'});seconds+=cost[format];lastModule=q.module;lastFormat=format;
  }
  return {steps:out,seconds};
 }
 function metrics(events){const result={7:{total:0,correct:0},30:{total:0,correct:0}};for(const e of events){if(e&&[7,30].includes(e.delay11)&&typeof e.ok==='boolean'){result[e.delay11].total++;result[e.delay11].correct+=+e.ok;}}return result;}
 function adapt(next,results,questionType){
  if(!next||next.delay||next.ids.length!==1||questionType!=='S')return next;
  const recent=results.filter(x=>!x.self).flatMap(x=>x.outcomes||[]).slice(-3);
  if(recent.length>=2&&recent.slice(-2).every(x=>!x)&&['recall','explain'].includes(next.format))return {...next,format:'quiz',reason:'aide : retour aux propositions'};
  if(recent.length>=2&&recent.slice(-2).every(Boolean)&&next.known&&!next.fail&&next.format==='quiz')return {...next,format:'recall',reason:'progression : rappel sans indices'};
  return next;
 }
 return {build,retention,metrics,adapt,durations,moods};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LE11;
