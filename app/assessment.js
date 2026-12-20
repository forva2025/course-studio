import {check,find,qty} from '../core/db.js'
export default {seed:{keys:[],attempts:[]},view:s=>({attempts:s.attempts}),actions:{
 freeze(s,a){s.keys.push(a)},
 begin(s,a){s.attempts.push({...a,version:1})},
 save(s,a){const r=find(s.attempts,a.id);check(!r.closed&&+a.version===r.version,'Stale or submitted');r.answer=a.answer;r.version++},
 submit(s,a,e){
  const r=find(s.attempts,a.id);check(!r.closed&&r.answer)
  r.closed=true;const parts=x=>x.toLowerCase().split('|').map(v=>v.trim())
  const key=parts(find(s.keys,r.revision).answer),given=parts(r.answer)
  r.score=given.length===key.length?Math.floor(100*key.filter((x,i)=>x===given[i]).length/key.length):0
  if(r.score>=80)e('progress','pass',{id:r.id})
 }
}}
