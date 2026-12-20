import publishing from './publishing.js'
import assessment from './assessment.js'
import progress from './progress.js'
export default {title:"Course studio",services:{publishing,assessment,progress},tools:[
  [
    "progress",
    "upgrade",
    "Opt into newer revision",
    {
      "id": "1",
      "revision": "2"
    }
  ],
  [
    "progress",
    "verify",
    "Verify certificate",
    {
      "id": "1"
    }
  ]
],forms:[
  [
    "publishing",
    "publish",
    "Publish revision",
    {
      "title": "Web basics",
      "lessons": "HTML,CSS,JavaScript",
      "question": "Which language styles pages?",
      "answer": "CSS"
    }
  ],
  [
    "progress",
    "enroll",
    "Enroll learner",
    {
      "revision": "1",
      "student": "Ari"
    }
  ],
  [
    "assessment",
    "save",
    "Save answer",
    {
      "id": "1",
      "answer": "CSS",
      "version": "1"
    }
  ],
  [
    "assessment",
    "submit",
    "Submit quiz",
    {
      "id": "1"
    }
  ],
  [
    "progress",
    "complete",
    "Finish lesson",
    {
      "id": "1",
      "lesson": "HTML"
    }
  ],
  [
    "progress",
    "revoke",
    "Revoke certificate",
    {
      "id": "1"
    }
  ]
]}
