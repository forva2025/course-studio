import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
function setup(){
 const l=lab(app);l.act('publishing','publish',{lessons:'A',answer:'X'})
 l.act('progress','enroll',{revision:'1'});l.act('assessment','save',{id:'1',version:1,answer:'X'});return l
}
test('pinned quiz across revisions',()=>{
 const {act,state}=setup();act('publishing','publish',{lessons:'B',answer:'Y'})
 act('assessment','submit',{id:'1'})
 assert.equal(state.assessment.attempts[0].score,100)
})
test('one certificate and locked submission',()=>{
 const {act,state}=setup();act('assessment','submit',{id:'1'})
 for(let i=0;i<2;i++)act('progress','complete',{id:'1',lesson:'A'})
 assert.equal(state.progress.certificates.length,1)
 assert.throws(()=>act('assessment','save',{id:'1',version:2,answer:'Z'}))
})

test('multi-question pass threshold and revision opt-in',()=>{
 const {act,state}=lab(app)
 for(let i=0;i<2;i++)act('publishing','publish',{lessons:'L',question:'1|2|3|4|5',answer:'A|B|C|D|E'})
 act('progress','enroll',{revision:'1',student:'Lee'})
 act('assessment','save',{id:'1',version:1,answer:'A|B|C|D|X'})
 act('assessment','submit',{id:'1'})
 act('progress','complete',{id:'1',lesson:'L'})
 assert.match(act('progress','verify',{id:'1'}),/Valid/)
 act('progress','upgrade',{id:'1',revision:'2'})
 assert.equal(state.assessment.attempts[0].score,80)
 assert.deepEqual(state.progress.enrollments[1].done,[])
 assert.throws(()=>act('progress','upgrade',{id:'1',revision:'2'}))
})
