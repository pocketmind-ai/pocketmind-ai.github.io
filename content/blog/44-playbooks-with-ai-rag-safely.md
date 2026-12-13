---
title: "How to Use SOC Playbooks with Retrieval Safely"
description: "What to put in a SOC playbook knowledge base, how to check a citation, and what to leave out."
tags: [soc, ai, practice]
slug: playbooks-with-ai-rag-safely
author: Muhammad Nouman Shakeel
type: practice
primary_query: "rag for soc playbooks"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How to Use SOC Playbooks with Retrieval Safely

**Short answer:** Put finished, owned, dated procedures in the knowledge base, and leave raw logs, secrets, and unapproved drafts out. When an answer cites a passage, open that passage and see whether it actually authorizes the action. A citation is a pointer. The page it points at is the procedure.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. Retrieval here means the assistant searches documents you supplied and shows you which passage it used. I am describing that habit, not a claim that any model has read a whole library.*

## Which fields belong on a playbook page you will retrieve?

A page is ready to retrieve when a new person can act from it without a meeting. For a school district, the page I would want on a Sunday night is the staff-account lockout procedure. It earns a place in the corpus when these fields are filled:

| Field | What the Sunday caller needs |
|---|---|
| Title | The alert or request this page is for, in the words the ticket uses |
| Owner | A living role, such as district IT on-call, not a person who left in June |
| Updated | A date in the last year, or an explicit statement that the page was re-read |
| Condition | What must be true before any change: who is calling, which account, which system |
| Checks | The two or three lookups that confirm the condition |
| Action | The change you may make, and the change you may not make |
| Done | The sentence that closes the ticket |
| Escalate | Who to wake, and the condition that wakes them |

The lockout page, written to those fields, might say: the caller is a staff member, the callback uses the number on the staff contact card, the on-call tech may clear a lock after that callback, and the on-call tech may not reset a password because a voicemail asked for it. "Done" means the account can sign in and the ticket names the callback time. "Escalate" means a principal's account, or any account that can change payroll, waits for the identity owner.

Short pages beat a binder. A one-page procedure the district will actually open is the whole goal of [how to write an incident response playbook](/blog/how-to-write-an-incident-response-playbook/). If the fields above are empty, leave the file out until someone fills them. Write the action as a permitted change: "clear the lock after a callback to the contact card." "Use judgment" is not a field the on-call person can follow.

## How do you check a citation before you follow it?

Open the cited passage before you change an account. The model's sentence is a claim about the page. The page is the thing you follow.

Use this check, in order:

1. Open the passage the answer names. Read it yourself. A citation that you cannot open is a citation you cannot use.
2. Read the owner and the updated date. A page with no owner is a draft that slipped in. A page last touched three years ago is a history note.
3. Mark what the passage does. A condition ("confirm the caller") is different from an action ("clear the lock"). A description of an attack is different from permission to disable an account.
4. Compare the proposed action to the action field only. If the action is not in the passage, the answer is unsupported, however tidy the sentence is.
5. If two passages disagree, follow the one with the later date and a named owner, and fix the older page on the next workday. Do not average them.

Here is the failure I would expect on that lockout page. The answer says "reset the password and close the ticket," and it cites the paragraph that says "confirm the caller using the contact card." The citation is real. The paragraph does not say to reset a password. The check stops the reset. You clear a lock only if that is the action field, and only after the callback the condition field requires.

Treat a missing passage as a stop. If the tool cannot show the page, use the document the district already keeps. Retrieval also sits next to untrusted text. A playbook search does not wash instructions that arrived inside a log. That problem has its own walkthrough in [prompt injection in security logs](/blog/prompt-injection-in-security-logs/). The citation check still applies: a procedure page and a log line are different sources, and only the procedure page can authorize a change.

## What should stay out of the knowledge base?

Leave out anything you would not want quoted back into a ticket six months from now.

- Raw logs and alert exports. Those are evidence for a case. They are not a procedure. Searching them is a different job, covered in general terms in [whether it is safe to use LLMs on security logs](/blog/is-it-safe-to-use-llms-on-security-logs/).
- Passwords, recovery codes, tokens, and private keys. A procedure can say where a secret is stored. It should not contain the secret.
- Student names, student identifiers, and health notes. A staff lockout page can live in the corpus. A page that names a student should not.
- Unapproved drafts, meeting notes, and arguments. If the district has not adopted the page, retrieval will still adopt it for you the moment someone asks.
- Copies of another organization's procedures with the letterhead stripped. If you use an external description, label it as external and keep your own action field.
- Old incident narratives. They contain host names, staff names, and guesses. A lessons note belongs only after someone has removed those and written a procedure with the fields above.

Keep one canonical file. When you replace a page, remove the old file from the corpus the same day, or retrieval will quote the stale copy.

If you are unsure, apply one question: would a new hire be right to act on this text at 22:00? If the answer is "only with more context," the text is a source for a procedure, not a procedure yet.

## What does a school district do with a lockout page on a Sunday?

The on-call tech asks the assistant what to do with a locked staff account. The answer comes back with a citation to the lockout page. The tech opens the passage, checks the date, and sees that the action is "clear the lock after callback," not "reset the password." They call the number on the contact card, clear the lock, and write the callback time in the ticket. The escalate field says a payroll account waits. This account is a library clerk, so they do not wake anyone. The ticket's done sentence matches the page's done sentence.

That is the success condition. The assistant shortened the search for the page. The page still set the action. The person still placed the call. On Monday, if the page was ambiguous, fix the action field. The next retrieval will quote whatever you leave there.

PocketMind is built for that shape of question. It is an early-access Windows desktop app, and it answers from the company's own knowledge base — policies, playbooks, and response procedures — with citations. You still open the passage. Scope and limits are on the [knowledge section of the features page](/features/#knowledge). There is no public pricing, and it does not have SOC 2 or HIPAA certification.

## FAQ

### Is a shared drive already a knowledge base?

It is a pile of files. It becomes a corpus when every file in the retrieval set has an owner, a date, and an action a person is allowed to take. Move drafts to a folder the assistant is not pointed at.

### What if the cited page is missing the action we need?

Do the human escalation the page already names, or do nothing until the owner writes the action. An answer that invents the missing step is unsupported. Unsupported is a reason to edit the page on a workday, not a reason to improvise at night.

### Can we retrieve last year's incident report?

Only after it has been turned into a procedure with the fields above, and after names and host details you would not repeat have been removed. The raw report stays in the case folder.

### Does retrieval mean the model agrees with our policy?

It means the model was pointed at pages you supplied and showed you a passage. Agreement is your check: the passage contains the action, the page is current, and the page is one you intended to supply.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
