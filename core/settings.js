export const portDefault=4130
export const project={
  "id": "course_studio",
  "race": 1,
  "collection": "enrollments",
  "base": 0,
  "denial": [
    "progress",
    "complete",
    {
      "id": "1",
      "lesson": "HTML"
    }
  ],
  "services": [
    "publishing",
    "assessment",
    "progress"
  ],
  "delay": 500
}
export const edges={
  "assessment": [
    "progress.pass"
  ],
  "progress": [
    "assessment.begin"
  ],
  "publishing": [
    "assessment.freeze",
    "progress.register"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
