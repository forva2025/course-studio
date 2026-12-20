import {check,find,qty} from '../core/db.js'
function issue(s,r){
 if(r.passed&&find(s.catalog,r.revision).lessons.every(l=>r.done.includes(l))&&!s.certificates.some(c=>c.id===r.id))
  s.certificates.push({id:r.id,student:r.student,revision:r.revision,valid:true})
}
export default {seed:{catalog:[],enrollments:[],certificates:[]},actions:{
 verify(s,a){const c=find(s.certificates,a.id);return c.valid?'Valid · revision '+c.revision:'Revoked'},
 upgrade(s,a,e){
  const old=find(s.enrollments,a.id)
  find(s.catalog,a.revision)
  check(+a.revision>+old.revision&&!s.enrollments.some(x=>x.student===old.student&&x.revision===a.revision),'Choose a newer, unenrolled revision')
  const r={id:String(s.enrollments.length+1),student:old.student,revision:a.revision,previous:old.id,done:[]}
  s.enrollments.push(r);e('assessment','begin',r)
 },
 register(s,a){s.catalog.push(a)},
 enroll(s,a,e){find(s.catalog,a.revision);const r={...a,id:String(s.enrollments.length+1),done:[]};s.enrollments.push(r);e('assessment','begin',r)},
 pass(s,a){const r=find(s.enrollments,a.id);r.passed=true;issue(s,r)},
 complete(s,a){const r=find(s.enrollments,a.id);check(find(s.catalog,r.revision).lessons.includes(a.lesson));if(!r.done.includes(a.lesson))r.done.push(a.lesson);issue(s,r)},
 revoke(s,a){find(s.certificates,a.id).valid=false}
}}
