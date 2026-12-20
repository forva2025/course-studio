# Course studio

Start with the [repository README](../README.md).

Publish the sample three-lesson course, enroll Ari, save CSS and submit. Finish HTML, CSS and JavaScript individually. The certificate appears after both requirements are met. Each revision has one short-answer quiz with one attempt per enrollment. Assessment keeps keys out of API reads.

## Service commands

- **publishing** · `publish` — Publish revision title, lessons, question, answer
- **progress** · `enroll` — Enroll learner revision, student
- **assessment** · `save` — Save answer id, answer, version
- **assessment** · `submit` — Submit quiz id
- **progress** · `complete` — Finish lesson id, lesson
- **progress** · `revoke` — Revoke certificate id

## Verification

Run `npm test` from this repository.


## Extended workflow

Enter up to 25 questions in a pipe-separated list. Supply the same number of answers and save the response in that order. Matching ignores case and outer whitespace. Check scores and use Verify after revocation. Upgrade creates a fresh enrollment with no carryover. The catalog assumes revisions of one course.

### Opt into newer revision

POST /v1/progress/upgrade

    {"id":"1","revision":"2"}

### Verify certificate

POST /v1/progress/verify

    {"id":"1"}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Submit four correct answers out of five. Verify the pass, upgrade and confirm the old record remains valid. Revoke only that certificate and check the lookup again.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Add autosave, lesson editing, individual learner access and limited public certificate verification.
