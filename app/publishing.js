import {check,find,qty} from '../core/db.js'
export default {seed:{courses:[]},actions:{
 publish(s,a,e){
  const {answer,...course}=a
  const questions=(a.question||'Question').split('|')
  check(questions.length<=25&&questions.length===answer.split('|').length&&[...questions,...answer.split('|')].every(x=>x.trim()),'Separate matching questions and answers with |')
  const row={...course,id:String(s.courses.length+1),lessons:[...new Set(a.lessons.split(',').map(x=>x.trim()).filter(Boolean))]}
  check(row.lessons.length)
  s.courses.push(row);e('assessment','freeze',{id:row.id,answer});e('progress','register',row)
 }
}}
