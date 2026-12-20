import React,{useState} from 'react'
function Dashboard({s,submit}){
return <><h2>Learning progress</h2><div className="grid">{s.progress.enrollments.map(r=>{
 const course=s.progress.catalog.find(c=>c.id===r.revision)
 return <article key={r.id}><small>{r.student} · version {r.revision}</small><h3>{course.title}</h3>
 <progress value={r.done.length} max={course.lessons.length}/> {r.done.length}/{course.lessons.length}
 {course.lessons.map(lesson=><p key={lesson}><button disabled={r.done.includes(lesson)} onClick={()=>submit({to:'progress',op:'complete',args:{id:r.id,lesson}})}>{r.done.includes(lesson)?'✓ ':'Finish '}{lesson}</button></p>)}
 {r.passed?'Passed':course.question}</article>})}</div></>
}

export default function View({s,submit}){return <><article><h2>Assessment library</h2><p>Separate questions and answers with |. An 80% score passes.</p>{s.publishing.courses.map(c=><details key={c.id}><summary>{c.title} · revision {c.id}</summary><ol>{c.question.split('|').map((q,i)=><li key={i}>{q}</li>)}</ol></details>)}</article><Dashboard s={s} submit={submit}/></>}
