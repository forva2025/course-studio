import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.progress.enrollments
 const allowed=forms.some(f=>f[0]==="progress"&&f[1]==="complete")
 return <article className="focus">
  <h2>Continue studying</h2>
  {!records.length&&<p>Publish a course and enroll a learner.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.student+" · "+s.progress.catalog.find(x=>x.id===r.revision).title}</strong><div>{r.done.length+" lessons finished"}</div></div>
   {allowed&&(s.progress.catalog.find(c=>c.id===r.revision).lessons.length>r.done.length)&&<button onClick={()=>submit({to:'progress',op:'complete',args:{id:r.id,lesson:s.progress.catalog.find(c=>c.id===r.revision).lessons.find(x=>!r.done.includes(x))}})}>Complete next lesson</button>}
  </div>)}
 </article>
}
