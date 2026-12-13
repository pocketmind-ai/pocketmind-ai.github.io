---
title: "How to Brief a Manager During an Incident"
description: "A spoken incident update for a manager that reports observations and leaves impact open."
tags: [soc, productivity, practice]
slug: brief-a-manager-during-an-incident
author: Muhammad Nouman Shakeel
type: practice
primary_query: "how to brief a manager during an incident"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How to Brief a Manager During an Incident

**Short answer:** Say what you observed, what you changed, what you do not know, and what decision you need. Leave impact unstated until a check supports it. A spoken update is a selection from the timeline, delivered in under a minute, with room for the manager to choose the next call. It is not a theory of the incident.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The dialogue is a script for a hospital IT on-call. I have not run a hospital incident. The point of the script is the sentences it refuses to say.*

## What can you say before you know the impact?

You can say the observations and the boundary of those observations. Impact is a conclusion. Before the checks are done, the accurate sentence is that impact is unknown.

A hospital IT team of two learns, at 14:06, that a scheduling account has a new mailbox rule. They do not yet know whether the rule forwarded mail, how many messages exist, or whether any clinical system is involved. They can say all of that. They cannot say that patients are affected, and they cannot say that patients are unaffected. Both of those sentences invent a finding.

What is fair to say at 14:20, after they have disabled interactive sign-in:

- When you noticed, and the source of that notice.
- The one change you made, who made it, and when.
- The checks you have not done.
- The decision you need from the manager, with a time you will know more.

What is not available yet, and so should not be in your mouth:

- A count of messages.
- A statement about clinical operations.
- A name for the incident that implies a crime, a breach, or a motive.
- A promise that it is contained, unless "contained" is defined as the one change you made, and you say the definition out loud.

If your timeline already separates observed rows from guesses, you are reading the observed rows and the gap list. That table is [how to write a security incident timeline](/blog/security-incident-timeline/). The briefing is the spoken subset. If the timeline and the briefing disagree, stop talking and fix the timeline first. Managers repeat what they hear. A guessed time, once spoken, becomes the time the organization believes.

## What does the update sound like out loud?

It sounds plain, and it fits in a minute. Here is a script the on-call tech can actually say to the IT manager. The labels are roles.

**Manager:** Are we down? Are patient records exposed?

**On-call:** I do not know the clinical impact, and I do not know whether records were exposed. I am not going to answer those with a guess. Here is what I have.

**On-call:** At 14:06 the identity console showed a new mailbox rule on a scheduling account. Source is the console, seen by me. At 14:18 I disabled interactive sign-in for that account. I have not counted messages. I have not checked whether the rule forwarded mail outside the hospital. I have not looked at clinical systems.

**Manager:** So it is contained?

**On-call:** Sign-in for that account is disabled. That is the change. I have not shown that the rule was harmless, and I have not shown that it was the only change on the account.

**On-call:** I need a decision. I can call the privacy officer now, or I can call at 15:00, when I will know whether the rule forwarded anything. If I have not finished by 15:00, I will call anyway and say I have not finished.

**Manager:** Call at 15:00 unless you find a forward before then. Call me first if you do.

**On-call:** Understood. Next update at 15:00, earlier if I see a forward. I will not expand the impact statement beyond the checks.

Answer the frightening question first, with the boundary, then give the clock times. One decision per update. Repeat the next update time at the end. If a second person is on the team, one person speaks and the other keeps the timeline.

## Which lines invent an impact?

Any line that fills an unknown with a softener, a superlative, or a clean ending. Compare these. The left column is the invention. The right column is something you could say if it matched the checks. If the right column is not yet true, say neither, and say you have not checked.

| Easy to say | What it smuggles in | Say this instead, if true |
|---|---|---|
| "It's probably nothing." | A benign impact | "I have not assessed impact." |
| "No patients were affected." | A completed negative search | "I have not checked clinical systems." |
| "We contained it." | An ending | "I disabled sign-in on this account at 14:18." |
| "The attacker is still in." | Presence, motive, and a person | "I have not looked for other changes yet." |
| "This is a breach." | A legal conclusion | "I do not know. That is why I am asking when to call the privacy officer." |
| "The whole scheduling board is down." | Scope you did not measure | "I have not checked whether scheduling can still send mail." |

The right-hand column is allowed only when it is true. "We've been compromised" names a conclusion. "There is a mailbox rule I did not create, on an account I can name" reports an observation. When your sentence comes back larger, correct it on the next update.

A draft from a model will often pick the left column, because the left column sounds finished. Delete those lines unless an observed row supports them. Invented indicators are a related failure, in [how to stop an AI inventing indicators](/blog/stop-ai-inventing-indicators/). A briefing that adds a hostile address you never saw fills the same kind of hole as "no patients were affected."

## What decision are you asking the manager to make?

You are asking for a choice you cannot make from the console, with the time by which you will speak again.

Good decisions to put in their hands:

- Whether to notify an internal officer now or at a stated time.
- Whether to pause a patient-facing workflow you do not control. You may recommend. They own that operational call if that is how the hospital is set up.
- Whether to bring in a vendor, and which one, especially where the contract requires a certified party.

Bad decisions to push upward:

- Whether the log line exists. That is your check.
- Whether to invent a calmer status so a meeting can start. That is a request for you to lie, and the script's answer is the boundary sentence again.

Hospital systems that touch patient care often require a vendor who meets a certification the contract names. PocketMind does not have SOC 2 or HIPAA certification. If the manager asks whether this app is that vendor, the answer is no. Limits are on the [security page](/security/). The script above uses times and an account name. It does not need the mailbox contents.

Write the decision on the timeline as an observed row: "14:22, manager directed privacy-officer call at 15:00 unless a forward is found sooner." Call at the time you named even when the update is that you have not finished. Put the next call time in the handover so it survives a shift change. That note is in [SOC shift handover](/blog/soc-shift-handover/).

## FAQ

### How often should I call?

At the time you promised, and sooner when a check changes the boundary of what you know. A forward you confirmed is a sooner call. Another hour of the same unknown is the promised call, not a reason to go quiet.

### What if the manager demands a yes or no on impact?

Repeat the boundary and the time you will know more. Offer the decision they can make without the yes or no, such as when to notify. A forced yes is an invented impact with an audience.

### Can I read from the timeline out loud?

Yes. Reading two observed rows and one gap is a good update. Paraphrasing them into a story is where the inventions creep in. If you lose your place, read.

### What if I already said "we're fine" and then found a forward?

Correct it as the first sentence of the next update. "Earlier I said I thought this was fine. That was ahead of the checks. I have now seen a forward on the rule. Here is what I know." The correction is part of the incident record. Do not hope the first version fades.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
