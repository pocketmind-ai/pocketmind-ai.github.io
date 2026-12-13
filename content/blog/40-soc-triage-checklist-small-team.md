---
title: "A SOC Triage Checklist for a Small Team"
description: "A per-alert triage checklist for a small team. The alert-fatigue program lives in a separate article."
tags: [soc, cybersecurity, practice]
slug: soc-triage-checklist-small-team
author: Muhammad Nouman Shakeel
type: practice
primary_query: "soc triage checklist"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# A SOC Triage Checklist for a Small Team

**Short answer:** Triage is the first pass on the single alert in front of you. A small team needs a card they can finish before the next page arrives: clocks, asset, the rule's claim, two fields you opened, whether you have seen this pair today, a decision, and a reason. That card is not a program for shrinking the queue over a month. The program lives in a separate article. This one stays on one alert, using a community hospital's IT desk as the example.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst, and I am not a clinician. The alert below is hypothetical. It is not a patient record, and it is not a claim about any hospital's tools.*

## What is in front of you when the checklist starts?

Two people cover IT for a community hospital. One of them has the queue for the morning. The screen shows one alert, and the pager is already moving.

> 07:41 local. Rule: repeated failed logons. Asset: `vpn-gateway`. Account: `<clinician-id>`. Count: 12 failures, then no success in this alert. Source: `<external-address>`.

The checklist starts when that box is the only box you are allowed to think about. You do not retune the rule in this pass. You do not open a project to replace the VPN. You do not paste `<clinician-id>` into a personal chat to see what a model says. You fill the card. Then you either close, set a time to look again, or escalate.

Patient charts are not in this alert. If a later click would open a chart, stop and use the hospital's access process. This card is about the VPN event. A community hospital that must use a certified vendor for systems that hold health data should keep that requirement. I come back to it at the end, because an assistant does not erase it.

## What do you record before you decide?

Write these on the ticket, in this order. If a line is unknown, write "unknown." Do not leave it blank. Blank looks like you forgot. "Unknown" looks like you looked.

1. **Alert time and event time.** 07:41 is when the rule fired. The failures may have started earlier. Copy the earliest and latest failure times from the alert if it shows them. If it shows only 07:41, write "event times not in the alert." [Shift handover](/blog/soc-shift-handover/) is easier when those two clocks are separate.
2. **Asset and why it matters.** `vpn-gateway` is how clinicians reach internal systems. Say that in one line. A failed logon on a guest kiosk would get a different sentence. The sentence is the hospital's context, which the rule does not know.
3. **The rule's claim, copied.** "Repeated failed logons" is the claim. Do not upgrade it to "password spraying" in this box. Upgrades go in the conclusion, after evidence, and only if you mean them.
4. **Two fields you opened.** For this alert, a fair pair is the account name and the source address, each copied. If you cannot name two fields, the first pass has not started. Opening the alert title is not opening a field.
5. **Seen today.** Have you already closed this account, or this source, against this rule since midnight? If yes, link that ticket. Twelve failures might be the same phone on a bad password, already noted at 06:10. Linking is the work. A new essay is not.
6. **What you did not open.** One line. "Did not open the clinician's mailbox. Did not pull a full authentication report." That line stops the next person from assuming you did.

The card is done when those six lines exist. Feeling informed without the source address written down is how two people duplicate the same alert.

## What is a close, and what is an escalation?

Pick one of three outcomes. Write the word at the top of the note so the other person can scan.

**Close.** You can point at a reason the hospital already accepts. Example: the source is the clinician's known home range, the pattern matches a documented bad password, and a success from that source exists just outside this alert. Without that success event, you do not have this close. Use the words in [what a false positive is in a SOC](/blog/what-is-a-false-positive-in-a-soc/) on purpose. A real failed logon can still be benign.

**Look again.** Set a clock and a name. "If no success and no further failures by 09:00, escalate." An open ticket with no time is a close you were afraid to write.

**Escalate.** The source is unfamiliar, or you cannot explain the count on the VPN. Name the on-call lead or the identity owner, and include the six lines. Do not demand that `<clinician-id>` be disabled unless the hospital's rule already says who may do that. If the card does not name that person, escalate the question.

Pick a number of minutes your two people can keep, write it on the card, and stop the first pass when it rings. The outcome is close, look again, or escalate.

## How is this different from an alert-fatigue program?

[How to reduce SOC alert fatigue](/blog/how-to-reduce-soc-alert-fatigue/) is the separate program for the queue over weeks. This card does not repeat it. Do not retune "repeated failed logons" while the 07:41 alert is open. Write "rule felt noisy" for the lead to read later. If a one-page note already says how this hospital treats VPN failures, the close quotes it. If not, add "need a VPN-failure page" to that later list. Writing the page is [how to write an incident response playbook](/blog/how-to-write-an-incident-response-playbook/). A link to an earlier ticket counts only if that ticket has the six lines.

## What if the hospital needs a certified vendor?

Many hospitals require a vendor with a named certification before that vendor may hold health data. PocketMind does not have SOC 2 or HIPAA certification. If the hospital's rule is a certified vendor, PocketMind is not that vendor. The checklist in this article does not depend on it. The [security page](/security/#s-8) states the certification gap in one place so a buyer does not have to infer it.

An assistant still does not close the alert. The six lines stay in the ticket system. Health-record text does not go into a prompt. I am not describing a hospital deployment, and there is no public pricing.

## FAQ

### Is this checklist the same as an alert-fatigue plan?

No. This card is the first pass on one alert. The fatigue article is the separate program for reducing how many alerts need that pass. Use the card now. Use the program when you can change the rules.

### What if I only have thirty seconds?

Write the asset, the account, the source, and either "escalate" or "look again" with a time. A close needs the reason. If you cannot write the reason, you are not in a thirty-second close. You are in an escalation.

### Can I skip the checklist for alerts I have seen before?

You can link the earlier ticket if that ticket has the same asset, rule, and a written reason that still applies. The link is the checklist, shortened. A memory of yesterday is not a link.

### Who disables the account?

The person the hospital already named, under the rule it already wrote. If that name is missing, escalate the question. A triage card does not invent a new authority to cut off a clinician.

### Should I paste the alert into a chat to finish faster?

Not with `<clinician-id>` and not into a personal account. The card is fast because the fields are few, not because a model has them. If a tool is allowed, it still does not replace the six lines in the ticket.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
