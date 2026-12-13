---
title: "How to Write an Incident Response Playbook a Small Team Will Open"
description: "How a small team finishes a one-page incident response playbook and tests that people can open it."
tags: [soc, cybersecurity, practice]
slug: how-to-write-an-incident-response-playbook
author: Muhammad Nouman Shakeel
type: practice
primary_query: "how to write an incident response playbook"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How to Write an Incident Response Playbook a Small Team Will Open

**Short answer:** A small team finishes a playbook when one incident type fits on one page and two people can follow it without opening a second document. Pick one scenario, name who is in charge, write three checks, say what they may do before a second person agrees, and say where notes go. Then spend twenty minutes on a fake report. If they get stuck, the page is not finished. This article does not cite a standard's clause numbers. The page below is a structure you can finish this week at a clinic.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst, and I am not a lawyer. The clinic and the mailbox story are hypothetical. I did not open a standards document for this post, so I am not attaching clause numbers to the page.*

## What does finished look like for a three-person clinic?

Finished means the front-desk lead can hold the page during a bad morning and know the next check. It does not mean a binder, a wiki section with twelve tabs, or a diagram that names every system the clinic has ever bought.

A three-person clinic has a front-desk lead, a clinician-owner, and one person who manages the computers. Any of them might be out. The page has to work when the computer person is the one who is out, because that is when the mailbox incident arrives. If the page only makes sense to the person who wrote it, it is a diary.

The page has a date and a name. When a new sentence arrives, an old sentence leaves, or the new sentence belongs on a different page. One incident type per page. A general page that covers phishing, a lost laptop, and a downed phone system becomes vague on the morning you need it.

## Which incident gets the first page?

Choose the incident you can describe without inventing impact, and that someone on staff has already worried about out loud. For this clinic, the first page is: the front-desk mailbox sent a message the staff do not remember sending.

The trigger is a report, or a sent-folder message nobody claims. The page does not open by declaring a breach. The checks exist so you learn which facts you have. Start with the incident people will recognize in the first sentence.

If you already have a pile of alerts and no pages, the triage card for a single alert is a different tool, written up in the [SOC triage checklist for a small team](/blog/soc-triage-checklist-small-team/). The playbook is what you open when the alert has become this mailbox story, or when a person reports it with no alert at all.

## What is on the page?

Keep these blocks, in this order, and cut any block that runs past a few lines.

**Title.** "Front-desk mailbox sent mail we did not write." Not "email incident."

**How you know it started.** A person reports a strange message from the front-desk address, or the sent folder shows mail nobody remembers. Both are enough to open the page. A hunch without either one is not.

**Who is in charge for this hour.** Front-desk lead if they are in the building, otherwise the clinician-owner. The computer person is called. Write the phone numbers. A former employee's name means the page is unfinished.

**Three checks.** (1) Is the mailbox still sending? Use sent-folder times. (2) Are recipients outside the clinic? Copy domains, and do not forward bodies into a new tool. (3) Is there a new forwarding rule or delegate? The page needs the question, not a screenshot of every vendor.

**What you may do before a second person agrees.** The person in charge may sign the mailbox out of active sessions and write the time. They may not announce that records were exposed, and they may not delete the mailbox, until the clinician-owner and the computer person have both seen the three checks.

**Where notes go.** One ticket or one shared document the clinic already uses. Times, what the sent folder showed, and who signed out the session. How to keep observed time separate from a guess is [how to write a security incident timeline](/blog/security-incident-timeline/). The playbook points at that habit. It does not reprint a course on timelines.

**When the page is done for today.** Sending has stopped, the unexpected rule is removed by the person the page names, and the ticket has the times. A later review can still happen. "Done for today" means the clinic can see patients without the mailbox still sending. It does not mean the story is fully understood.

**Who speaks to patients.** One sentence, already approved by the clinician-owner, or the words "call the clinician-owner, do not improvise." If the approved sentence does not exist yet, the page says that, and you do not fill the gap during the incident with a model.

That is the whole page. If your draft has a glossary, a history of the clinic, or a list of every law someone mentioned in a meeting, move those elsewhere. They are how one page becomes a document people will not open.

## How do you know the page works?

Run a twenty-minute tabletop with two of the three people. The third can listen. The prompt is a fake report, spoken, not a slide.

"A patient texted the front-desk lead and said they got a strange message from the clinic address. The lead is at lunch. You have the page."

They should reach the three checks, name who is in charge, and refuse the patient announcement, using only the page. If they open a second document, put the missing line on the page and remove something else. Use no real patient name. Repeat the tabletop when the lead or the mail system changes. Add one line if it is missing: message body stays in the ticket.

What to store in a knowledge base later, and what not to retrieve into a model, is covered in [playbooks with care for retrieval](/blog/playbooks-with-ai-rag-safely/). Finish the paper page first. Retrieval of a page that does not exist yet is an empty search.

## Who signs a draft that a model helped write?

A model can propose sentences from the bullets above if you type the bullets and not a real patient's message. The person who will be in charge on a real morning edits the draft. Their name and the date go at the bottom. If they will not sign it, the page is not the clinic's page. It is a suggestion.

Delete invented deadlines and clause numbers nobody opened. If counsel later gives a sentence, date it and use that sentence.

PocketMind can answer from policies, playbooks, and response procedures, and it cites the passage. See [knowledge answers](/features/#knowledge). A person still signs the page. PocketMind is an early-access Windows desktop app with no public pricing and no SOC 2 or HIPAA certification. The page does not depend on the app.

## FAQ

### How long should an incident response playbook be?

For this kind of team, one page for one incident type. If it does not fit, you have two incident types, or you have background material that belongs in a different file.

### Do I need to cite a formal standard?

You need a page your people can follow. This article does not attach clause numbers to that page. If your counsel or your auditor requires a named standard, read that document with them and map their words onto the page. Do not invent the numbers.

### What is the first scenario we should write?

The one staff already worry about and can recognize in a sentence. At this clinic, that is the front-desk mailbox sending mail nobody remembers. Your first page should be yours, not a copy of theirs, if your real worry is different.

### How do we test it without a real incident?

A twenty-minute tabletop. One fake report, two people, only the page. Anything they had to ask from memory goes onto the page, and something else comes off.

### Can a model write the playbook?

It can draft from bullets you provide. A person who would run the page edits it and signs the date. Delete steps you cannot verify, including legal deadlines nobody on staff confirmed.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
