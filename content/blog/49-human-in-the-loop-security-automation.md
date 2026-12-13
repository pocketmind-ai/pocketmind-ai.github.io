---
title: "Human in the Loop for Security Automation"
description: "Suggestion, approval, and exception: where a person sits in security automation."
tags: [soc, ai, practice]
slug: human-in-the-loop-security-automation
author: Muhammad Nouman Shakeel
type: practice
primary_query: "human in the loop security automation"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# Human in the Loop for Security Automation

**Short answer:** Put a person in three places: where a suggestion is made, where a change is approved, and where a written exception replaces the usual approval. A suggestion may draft, rank, and point at a host. An approval is a person who can see the plant and the procedure, agreeing to a named change. An exception is a rule you wrote down before the hurry, with an end time.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The factory shift below is a worked example, not a deployment I ran.*

## How does one factory alert pass suggestion, approval, and exception?

It passes them in that order, and it can stop at any one of them. Walk a packaging line. Between batches, a maintenance account on `pack-pc-04` starts a remote tool the day shift did not expect. A model, or a script, reads the alert and produces a suggestion: isolate `pack-pc-04`. Nothing on the network has changed because a sentence was produced. The suggestion is words, plus the host name, plus the lines the tool shows for them. The plant is unchanged at that moment. A sentence is not an isolate.

The supervisor looks at the line. The batch has ended. The procedure page says this PC may be isolated between batches, and the supervisor is the named approver. The supervisor approves that isolate. If the tool is going to run the isolate as a command, the approval is the OK on that command. The change happens after that OK, and the ticket records who gave it and when.

Now move the same alert ten minutes earlier, while a batch is live. The procedure says `pack-pc-04` stays up during a live batch unless the safety lead says otherwise. That sentence is the exception. The suggestion can still say isolate. The approval the supervisor would normally give is replaced by the exception: they do not isolate, they watch, they record the account, and they wait for the batch or for the safety lead. The exception was written on a quiet day. The shift did not invent it while the line was moving.

Three stops, one alert, two possible endings. The rest of this article is what each stop is allowed to do.

## What may a suggestion change on the network?

A suggestion changes the draft in front of a person. It does not change the plant.

A suggestion may:

- Name the host, the account, and the time the alert was created.
- Rank this alert above another one, as a reading of the queue, which a person may ignore.
- Draft the ticket note, including a proposed next step, in words.
- Point at the procedure passage it used, if the tool cites one. You still open the passage, the way [playbooks with retrieval](/blog/playbooks-with-ai-rag-safely/) describes.

A suggestion may not, by itself:

- Isolate a PC, disable an account, delete a file, or push a block.
- Close the ticket.
- Declare the activity expected because a string in the log said so. Log text can carry instructions. That failure has its own walkthrough in [prompt injection in security logs](/blog/prompt-injection-in-security-logs/).

If you cannot tell whether the tool only drafted the isolate or also sent it, you do not have a suggestion. You have an action with a narrator. Fix the tool's permissions until a draft is observably a draft: the PC is still on the network after the sentence appears.

Keep the suggestion in the ticket when you decline it. The next shift needs the proposal and the reason it stopped.

## What has to be true before an approval is real?

An approval is real when a named person, looking at this host and this procedure, agrees to this change, and the agreement is recorded.

For the packaging PC, all of these are part of the approval:

- The person is the approver the procedure names. A model is not the approver. A passerby from the office is not the approver.
- The change is specific. "Isolate `pack-pc-04` now" is specific. "Do what it says" is not.
- The person can tell whether a batch is live. If they cannot see the line, they are approving blind, and the procedure should send them to someone who can see it.
- The procedure passage they are relying on is the current page, opened and read, not a summary of the page.
- The ticket gets the name and the time. If the tool runs a command, the OK and the command are the same moment, and both are in the record.

PocketMind's agent follows that pattern for two kinds of change. Deletes and commands wait for your OK. It asks before it deletes or runs a command. The rest of what the app does is on the [agent section of the features page](/features/#agent). An OK on a command is the approval stop for that command. It does not approve the next command, and it does not rewrite the factory's exception for a live batch. You still bring the procedure.

Prefer a change the same shift can reverse. If you are both the person who produced the suggestion and the named approver, say so on the ticket. One person wearing both hats is normal on a small team.

## When does an exception replace the usual approval?

An exception replaces the usual approval when a written rule says this situation takes a different path, and the situation in front of you matches that rule.

A usable exception has four fields:

- The situation. "Live batch on line 2" is a situation. "When it feels risky" is not.
- The different path. "Do not isolate `pack-pc-04`. Record the account. Call the safety lead if the tool is still running when the batch ends."
- The owner. The safety lead, or whoever may lift the exception.
- The end. A time, or a condition such as "batch complete." An exception with no end becomes the new normal, and the original approval path quietly dies.

The supervisor in the live-batch version is not ignoring the suggestion. They are following a rule that outranks it. They write "exception: live batch, isolate deferred, safety lead paged" on the ticket. The suggestion remains visible above that sentence.

Exceptions are edited on a quiet day. If the live batch reveals that the rule is wrong, the supervisor follows the rule they have, keeps the line safe, and files a change for tomorrow. Mid-incident invention, even by a senior person, should be labeled as a one-time decision with a name on it, not slipped into the exception list as if it had always been there. Tomorrow's edit is a calm sentence. Tonight's decision stays marked as tonight's.

Retiring a detection that cries wolf is a different paper. It is not an exception, and it should not be done by declining the same suggestion every day until everyone stops reading. That paper is [when to retire a detection rule](/blog/when-to-retire-a-detection-rule/).

## FAQ

### Can a suggestion skip ahead to the change if the confidence is high?

Confidence is a property of the draft. The change still needs the approval stop, unless an exception you already wrote says this specific change may proceed. High confidence is a reason to read carefully. It is not a different stop.

### Is a chat reply an approval?

A chat reply is an approval only when it comes from the named approver, names the change, and is copied onto the ticket. A thumbs-up on a different host is not an approval for this host. If your tool can run a command, the OK has to be the OK that tool asked for, on that command.

### What if the procedure and the suggestion disagree?

Follow the procedure. Then fix whichever of the two is stale, on a workday. Disagreement is a documentation event. It is not a reason to let the draft win because it is newer.

### Who writes the exception list?

The person who owns the process being protected, together with the person who will be on call. At the factory, that is the safety lead and the on-call tech. Both names are on the page. One person typing it alone is a draft.

### Does human in the loop mean a person watches every alert?

It means a person sits at the three stops above for changes to systems. Lots of alerts can be grouped, queued, or left for the morning. The loop is about the change, not about proving that a human glanced at every row.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
