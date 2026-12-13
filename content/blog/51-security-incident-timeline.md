---
title: "How to Write a Security Incident Timeline"
description: "Write a security incident timeline that marks each time as observed or guessed."
tags: [soc, cybersecurity, practice]
slug: security-incident-timeline
author: Muhammad Nouman Shakeel
type: practice
primary_query: "how to write a security incident timeline"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How to Write a Security Incident Timeline

**Short answer:** Write one row per event, and mark every row as observed or guessed. Observed means you can point at a log, a console, or a person's note made at the time. Guessed means someone inferred it. Keep guesses in their own list so they cannot migrate into the fact timeline. Split the fact rows into before, during, and after the response.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The retailer below is an example I built so the columns have rows. It is not a case I handled.*

## Which times in this timeline were observed?

The ones with a source you can open. Take a regional retailer, two people in IT, and a vendor account used for the point-of-sale support tunnel. Here is the fact table I would want on the ticket. Every time in it was observed. The guessed material is not in this table, on purpose.

| When | What | Source | Who | Phase |
|---|---|---|---|---|
| 02:11 | VPN accept for the vendor account | Firewall log | — | Before |
| 09:04 | Ticket opened, condition named | Ticket system | Day analyst | During |
| 09:27 | Vendor account disabled | Identity console | Day analyst | During |
| 09:40 | Support tunnel shows disconnected | Firewall log | Day analyst | During |
| 11:05 | Front-desk register completes a sale | Register check, noted by store lead | Store lead | After |

If a row has no source, it does not go in this table. "The attacker was inside since Monday" has no source. It is a guess, and it lives in the hypothesis list: one line, a name, and the fact that it is unconfirmed. The moment someone finds a Monday log, they add a new observed row. They do not edit the guess into the table and leave it sounding like it was always known.

The 02:11 accept is observed. Whether it was planned vendor work stays open until the vendor confirms it. You can write that question under the row. You cannot upgrade 02:11 into "intrusion began" without a new source.

This is also why the clock in a monthly mean needs a defined start. A detect time and a recover time are two of these rows, chosen in advance. How a two-person team picks them is in [MTTD and MTTR](/blog/soc-kpis-mttd-mttr/). The timeline holds all the rows. The mean uses the two you named.

## What goes in the before block?

The before block is activity that predates your response, and only the part you observed.

Before starts at the earliest suspicious event you can point at. If you did not search for earlier accepts, you do not write "this was their first time." An absence you did not check is a gap, and gaps go in the after block.

Include:

- The timestamp, copied from the log, with the timezone written once at the top of the page.
- The identifier you actually saw: account, source address, host. Use the spelling in the log.
- The source system, so a later reader can pull the same line.

Leave out:

- Motive, attribution, and "they must have."
- Impact on stores you have not called.
- A start time chosen because it makes the story neat.

A clean before block for this case is short. One accept at 02:11. A note that a wider search has not been done yet, if it has not. Short is a virtue. A long before block is usually a guess wearing a table.

Put the timezone in the header once, such as "times in local store time." An observed row with no zone can still be wrong by hours.

## What goes in the during block?

The during block is what your team did, each action with the person who did it and the time the console recorded.

For the retailer, during is the ticket at 09:04, the disable at 09:27, and the tunnel drop at 09:40. Those are different kinds of events, and the table should show that. Opening a ticket changes your records. Disabling an account changes the identity system. The tunnel drop is something you observed after the disable, and it may be the effect of that disable, which you can note as a link between rows. The link is still an inference. Phrase it as "09:40 disconnect observed after the 09:27 disable," which reports two observations and their order. Phrase it that way rather than "we kicked them out at 09:27" unless the console says the session ended then.

If a change required an approver, put their name on that row. A verbal yes remembered later is a recollection. Mark it as one, or paste the chat where the yes actually appears.

If nobody looked at the firewall until 09:15, write both facts: the accept at 02:11, and the team's knowledge at 09:15. Collapsing them claims you detected the accept while everyone was asleep. The handover carries the open rows. The note shape is in [SOC shift handover](/blog/soc-shift-handover/).

## What goes in the after block?

The after block is what you have checked since the change, what remains undone, and the guesses you are refusing to promote.

For the retailer:

- Checked: one register completed a sale at 11:05, source is the store lead's note. That is a check of one register, not a statement that all stores are fine.
- Unchecked: the other stores, the vendor's own log, and whether the account was used between 02:11 and 09:27. Each unchecked item is a gap with an owner and a next time.
- Hypothesis, parked: "the session was the vendor's planned patch." Status: unconfirmed. Owner: day analyst, waiting on the vendor's reply. This line is not a row in the fact table.

A timeline that ends at the disable, with no list of what you did not look at, reads as closure. The [brief to a manager](/blog/brief-a-manager-during-an-incident/) should be able to point at this block and say impact is still open. When a gap closes, add an observed row and leave the old gap visible, struck through. Deleting it makes the afternoon look as if you knew everything in the morning.

## How do you keep a guess from becoming a timestamp?

Give the guess a label it cannot lose, and make the fact table mechanically unable to hold it.

A workable pair of lists:

- Facts. Columns: when, what, source, who, phase. No row without a source.
- Hypotheses. Columns: statement, who suggested it, what observation would confirm it, status. No when column at all. A hypothesis list with a when column will be copied into the fact table by a tired person.

Before any external note, read each when-cell and ask what you would open to see it. If the answer is "the vendor will probably say so," move the row to the hypothesis list. A model summary can collapse the 02:11 accept and the Monday guess into one sentence. Split them again before a manager hears it.

PocketMind sums up logs you upload and shows the lines behind its verdict. Those lines are candidates for the source column. You still mark each time observed or guessed, and you still type the table. See the [features page](/features/#logs). No public pricing, and no SOC 2 or HIPAA certification.

## FAQ

### What if two logs disagree on the time?

Keep both rows, with both sources, and add a gap that says the clocks disagree. Do not average them into a third time you did not observe. Fixing the clocks is a follow-up. Hiding the disagreement is a bad timeline.

### Can I include a time a person remembers?

Yes, as a note of a recollection, marked as such, with the person named and the time they told you. It is weaker than a log. It can sit in the fact table only if you would be willing to say "Sam recalls" in the what-column. If you need it to look like a console timestamp, it is not ready.

### Where do containment and recovery sit?

In the during block if they are actions you took, and in the after block if they are checks that the action held. The disable is during. The register sale after the disable is after. The labels matter less than not mixing a check of one store with a claim about every store.

### Who is the audience?

Write the fact table for the next analyst first. A manager's spoken update is a selection from it, not a second timeline with upgraded adjectives. If the two diverge, the fact table wins, and the update gets corrected.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
