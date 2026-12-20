import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "publishing.publish": "admin",
 "progress.enroll": "operator",
 "assessment.save": "operator",
 "assessment.submit": "operator",
 "progress.complete": "operator",
 "progress.revoke": "admin",
 "progress.upgrade": "operator",
 "progress.verify": "operator"
}
const cols={
 "publishing": [
  "courses"
 ],
 "assessment": [
  "keys",
  "attempts"
 ],
 "progress": [
  "catalog",
  "enrollments",
  "certificates"
 ]
}
import {requireValue} from '../core/access.js'
const owners={complete:['enrollments','student'],upgrade:['enrollments','student'],verify:['certificates','student'],save:['attempts','student'],submit:['attempts','student']}
export function bind(cmd,user){
 if(user.demo)return
 for(const field of ['student'])if(Object.hasOwn(cmd.args,field))cmd.args[field]=user.name
 if(cmd.op==='read')cmd.args.user=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='progress'){own('enrollments','student');own('certificates','student')}
 if(service==='assessment')own('attempts','student')
 return data
}

const sharedOperations=new Set([
 "progress.enroll"
])
