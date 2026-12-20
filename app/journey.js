export const steps=[["publish",1050],["enroll",1050],["save",1050],["submit",1050],["complete",1050]]
export const verify=s=>s.progress.enrollments[0]?.passed&&s.progress.enrollments[0]?.done.length===1
