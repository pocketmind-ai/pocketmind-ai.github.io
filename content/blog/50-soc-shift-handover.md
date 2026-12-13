---
title: "SOC Shift Handover: The First Five Minutes"
description: "What the next SOC shift needs in five minutes, with a handover note a small team can copy."
tags: [soc, productivity, practice]
slug: soc-shift-handover
author: Muhammad Nouman Shakeel
type: practice
primary_query: "soc shift handover template"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# SOC Shift Handover: The First Five Minutes

**Short answer:** The next person needs the open tickets, the owner of each, the next action and its time, and anything already changed on a system. They need that in the first five minutes, in one note, in the same place every day. A story of the shift can wait. The open decisions cannot.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The note below is a template for a small game studio. The names are roles I made up so the fields have something to sit on.*

## What does the next person need in the first five minutes?

They need to know what can still hurt the studio before they finish their coffee, and what they must not undo.

Five items, in this order:

1. Open tickets, each with an owner after the handover. "Owner: incoming" is a real owner. "Someone should look" is not.
2. The next action on each open ticket, and the clock time it is due. A next action without a time slides into the next shift as well.
3. Changes already made: accounts disabled, machines isolated, rules turned off for the day. The incoming person must not "clean up" a change they did not know about.
4. What is quiet on purpose. Closed items the outgoing person expects the next person to leave closed, with the reason in one line.
5. Who is reachable. The producer, the build engineer, the person who can approve a disable if the due time passes.

If a full incident timeline exists, the note links to it. The note does not retell it. How that timeline keeps observed times separate from guesses is in [how to write a security incident timeline](/blog/security-incident-timeline/). The handover carries decisions. The timeline carries history.

Five minutes is literal. If the incoming person cannot find these five items in five minutes, the note is too long, in the wrong channel, or both. Chat scroll is the wrong channel. A ticket comment, or a single daily note linked from the queue, is the channel. The studio picks one and stops using the other for decisions.

## What does a handover note look like when the shift was busy?

Copy this shape. The studio in the example has a day shift and an evening shift, two people total, and a build server that publishers can reach.

```
Handover: 13 Dec 2026, day shift to evening shift
Outgoing: day. Incoming owner of anything still open: evening.

OPEN
- Ticket 441. Host build-02. Account ci-publisher.
  Observed: 07:12, login from the studio VPN pool. Source: VPN console.
  Waiting on: the producer, to say whether a publisher push was scheduled.
  Next action: if the producer has not confirmed by 17:00, disable ci-publisher.
  Who may approve that disable: the build engineer, phone on the contact card.
  Already changed: nothing. The account is still active.

LEAVE CLOSED
- Ticket 438. Artist VPN from a trip the producer already confirmed.
  Closed as a benign true positive. Reopen only if a new host appears.

IN PROGRESS ELSEWHERE
- No isolates. No accounts disabled. No detection rules turned off today.

REACHABLE
- Producer until 18:00. Build engineer all evening.
```

The incoming person reads OPEN first and touches ticket 441 before they read the studio chat. LEAVE CLOSED is there so they do not spend the first hour re-investigating a trip that was already confirmed. IN PROGRESS ELSEWHERE is there so they do not reverse a disable that is not in this example today, and so they notice on a future day when it is not empty. REACHABLE is there so the 17:00 action has a person attached.

Pair "observed" with a source. If you have no source, the line is a question, not a fact. The timeline article is the long version of that rule. Type "already changed: nothing" when it is true. An empty section gets misunderstood. One next action per ticket. The evening person needs 17:00, not a paragraph about how hectic the day felt.

A manager update is a different script, and it refuses to invent impact. That script is in [how to brief a manager during an incident](/blog/brief-a-manager-during-an-incident/). Do not load speculation into the handover to cover a boss.

## What do you leave out of the note on purpose?

Leave out anything that will tempt the next person to treat a guess as a task.

- Theories about who "must have" shared the publisher password. If you did not observe it, it is not a next action.
- A ranked essay on every alert that fired and was closed as noise. Point at the queue's saved view if they want volume. The vocabulary for those closures is in [what a false positive is in a SOC](/blog/what-is-a-false-positive-in-a-soc/), and it does not need to be re-argued at handover.
- Jokes and frustration from chat. They feel like context. They read like conclusions.
- Copies of raw logs. Link the search or attach the export. A handover that pastes a thousand lines hides the 17:00.
- Promises the outgoing person cannot keep. "I'll stay online" belongs in REACHABLE with an end time, or it does not belong.

Leave a second version out of chat. One line is enough: "Handover is on ticket 441." Two versions diverge, and the incoming person will follow the worse one.

PocketMind can sit beside this, not inside it. It is an early-access Windows desktop app. You can upload logs and get a report per file plus a combined report, and you might attach that report to the ticket. The handover still has to name the owner and the next action in the note itself. A report does not know that the producer has until 17:00. What the report includes is on the [features page](/features/#logs).

## How do you hand over a quiet shift without inventing work?

You hand over the same five headings, with OPEN empty and the emptiness written down.

```
Handover: 14 Dec 2026, evening shift to day shift
OPEN
- None.

LEAVE CLOSED
- 441 disabled at 17:06 after no producer confirmation. Build engineer approved.
  Account is still disabled. Day shift talks to the producer before enabling.

IN PROGRESS ELSEWHERE
- ci-publisher disabled. Nothing isolated.

REACHABLE
- Build engineer from 09:00.
```

A quiet shift is not a missing note. A missing note looks the same as a lost note. The incoming person cannot tell "nothing happened" from "the handover was forgotten," and they will spend the five minutes reconstructing your shift from chat. The empty OPEN section is the reconstruction, already done.

If you watched something and decided not to ticket it, say so in one line under LEAVE CLOSED or under a WATCHED heading: what you saw, the source, and why you left it. "Watched a failed login on the art share at 21:10, single failure, no ticket" gives the next person a thread if the same account fails again. Silence about it forces them to discover it as if it were new.

Write the note before the outgoing person stands up. The five minutes belong to the incoming person, so the writing belongs at the end of the outgoing shift. Keep the headings. Fill the lines.

## FAQ

### Where should the note live?

In the same ticket system as the cases, as a comment on a standing handover ticket or as the top comment on the most urgent open ticket, with links to the others. Pick one place. Chat can announce that the note exists.

### What if the incoming person is late?

The note still gets written at the end of the outgoing shift. Lateness changes when it is read. It does not change the due time on the next action. If a due time will pass while nobody is present, the outgoing person either completes the action, with the approver, or writes that it will pass unattended.

### How detailed should "already changed" be?

One line per change: what, which system, who approved, whether it is still in effect. The timeline can hold the longer history. The handover holds the warning not to undo it.

### Can an assistant write the handover?

It can draft from the tickets and the logs you give it. The outgoing person checks the next action, the due time, and the "already changed" lines before the note is the note. Those three are decisions. A draft that invents a due time is worse than a late template.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
