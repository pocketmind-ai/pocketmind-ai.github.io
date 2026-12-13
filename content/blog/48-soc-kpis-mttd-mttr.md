---
title: "SOC KPIs: How a Two-Person Team Uses MTTD and MTTR"
description: "MTTD and MTTR for a two-person team: how to start the clock and when to stop it."
tags: [soc, cybersecurity, practice]
slug: soc-kpis-mttd-mttr
author: Muhammad Nouman Shakeel
type: practice
primary_query: "soc kpi mttd mttr"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# SOC KPIs: How a Two-Person Team Uses MTTD and MTTR

**Short answer:** MTTD is the mean time from a start event you define to the moment you call the condition detected. MTTR is the mean time from that same start, or from detection, to an end event you define. A two-person team picks those events in writing, stamps them on every ticket, and only then computes a mean. A number without the start rule is not a measurement.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. I am not giving you a figure from a survey to chase. Published means mix different start lines. Use one start line of your own, and compare this month with your last month.*

## What is MTTD when a two-person team defines it?

MTTD means mean time to detect. "Detect" has to be an event you can point at on a ticket, or the mean is a mood.

For a two-person city IT team — the people who also run the library network, the permit desk, and the VPN — I would define detect as the moment a person has a ticket that names the suspicious condition. The timestamp of that moment is `human_opened` if they write the ticket when they first read the alert, or `ticket_created` if the tool creates the ticket on its own. Pick one, write it on the ticket template, and use it every time.

Two other moments get confused with detect:

- The time the alert record was born, which may be hours before anyone was in the building.
- The time the activity "probably started," which is often a guess. Guesses belong in a hypothesis list. How to keep them off the fact timeline is in [how to write a security incident timeline](/blog/security-incident-timeline/).

Record the alert-born time as well. Call it `alert_created`. It is not your MTTD start unless you said it was. A city team that starts the clock at `alert_created` will carry every night and weekend when nobody was there. A city team that starts at `human_opened` will show a short detect time and hide the wait. Both are honest if the definition is on the page. Mixing them inside one month is how a council packet lies by accident.

"Mean" is the average of those durations across the tickets you included. Write the set next to the definition: everything you opened, or only what you later called an incident. Change the set only at a month boundary.

## What is MTTR, and which moment stops the clock?

MTTR is used in the wild for respond, repair, recover, and resolve. Those are different end events. A two-person team picks one and prints it under the acronym so nobody has to remember which expansion was in the slide.

For the city team, I would pick recover, and I would define the end event as a sentence a person wrote on the ticket: the agreed condition is true. Examples of a condition, chosen per case, not as a universal law:

- The VPN account is disabled, and the disable is confirmed in the identity console.
- The library catalog is reachable from the front desk again.
- The permit-desk PC is back on the network after an isolate, and the person who isolated it is the person who put it back.

The clock stops when that sentence is saved, not when the write-up looks polished. If you want "time until the report was sent," give it a separate field. Start MTTR at the same detect event you used for MTTD. One start, one stop, every ticket. If the condition is never met, the ticket stays open and stays out of the mean. Label the mean "closed tickets this month."

## How do you start the clock on a city IT ticket?

You start it by filling three stamps before you fill the narrative. Take a real shape of day. The VPN alert is timestamped 06:40. The two people start at 08:00. One of them opens the alert at 08:15 and creates the ticket.

On the ticket, before any theory:

- `alert_created`: 06:40, source = VPN console.
- `human_opened`: 08:15, source = the analyst's note.
- `detect_for_mean`: 08:15, because the template says detect means `human_opened` this year.
- `end_condition`: "VPN account disabled and confirmed," left blank until it is true.
- `end_at`: blank until the confirmation is on the ticket.

Suppose the account is disabled at 08:40 and the console confirmation is written at 08:47. `end_at` is 08:47. The duration for this ticket, under the team's rule, is 08:15 to 08:47. The wait from 06:40 to 08:15 is visible in the two earlier stamps. It is not inside the mean, because the template said so. If the council asks about nights, you answer with the gap between `alert_created` and `human_opened`, which you can list without pretending it is MTTD.

Write the source next to each stamp. "VPN console" is a source. "I think" is not. The first month is a list of these stamps. The mean is a second step, at the month boundary, over the closed tickets. A spreadsheet is enough.

## Which timestamps do you keep even before you compute a mean?

Keep the stamps that stop a later argument, even if this month's mean uses only two of them.

| Stamp | What it is | Used in the mean this year? |
|---|---|---|
| `alert_created` | When the alerting tool recorded the condition | No, recorded so the wait is visible |
| `human_opened` | When a person first read it | Yes, this is detect |
| `containment_started` | When a person began a change, such as a disable | Recorded, not in the mean |
| `end_at` | When the end-condition sentence was saved | Yes, this stops MTTR |
| `report_sent` | When a written update left the team | Its own list, not MTTR |

A handover between the two people should copy the open stamps, not retell them. What the next person needs in the first minutes is in [SOC shift handover](/blog/soc-shift-handover/). The stamps are the part of the ticket that must survive that handoff unchanged.

If you exclude a ticket, write the reason. "Duplicate of ticket 12" is a reason. The words for false alarm versus real condition are in [what a false positive is](/blog/what-is-a-false-positive-in-a-soc/). The label changes which set the ticket joins. It does not change the clock rule.

## What do you compare, once the definition is stable?

Compare this month's mean to last month's mean, under the same start, the same stop, and the same set rule. That is the comparison a two-person team can defend. If you change the definition in March, March starts a new series. Put both series on the page. Do not splice them into one line.

I am not offering a target from outside your city. A figure from a slide was computed on someone else's start line. Chasing it invites the team to move their own start line. Keep the start line put.

If the mean gets shorter, read the tickets. The cause may be easier alerts, faster work, or excluded hard tickets. The exclusion reasons tell those apart. If the mean gets longer, read the gap from `alert_created` to `human_opened`. A long gap is a coverage fact, and it belongs as a sentence in the monthly note.

PocketMind does not compute these stamps. A report on logs you upload is a reading aid, and the clock is still a field you type. What a report contains is on the [features page](/features/#logs).

## FAQ

### Is MTTD the time from the attacker's entry?

Only if you have an observed timestamp for that entry and you have chosen it as the start, on purpose, for every ticket. A suspected entry time is a guess. Leave it off the mean.

### Do we need a dashboard before we start?

No. A month of tickets with `human_opened` and `end_at` filled is the start. A dashboard that graphs an undefined duration will graph it with great confidence. Fill the stamps first.

### Should MTTR include the time to write the report?

Not if you defined the end as the condition being true. Keep `report_sent` as its own stamp if you want to see writing time. Mixing it into MTTR makes a slow editor look like a slow recovery.

### How many tickets make a mean worth showing?

Show the list from the first month. Show the mean when you can say the set rule was followed on every row you included. If you cannot say that, show the list and skip the mean. A short list with a stable rule is a better monthly note than a confident average over mixed stamps.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
