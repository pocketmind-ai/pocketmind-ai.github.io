---
title: "What Is a False Positive in a SOC?"
description: "False positive, benign true positive, and noise mean different things in a SOC queue."
tags: [soc, cybersecurity, practice]
slug: what-is-a-false-positive-in-a-soc
author: Muhammad Nouman Shakeel
type: practice
primary_query: "what is a false positive in a soc"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# What Is a False Positive in a SOC?

**Short answer:** A false positive is an alert whose claimed condition is not true. A benign true positive is an alert whose claimed condition is true, and the activity is allowed. Noise is what happens to the queue when there are more alerts than the people on shift will actually inspect, whatever each alert's label would have been. Use the first two as labels on a ticket. Use the third as a description of the pile.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The campus cases below use one imaginary rule so the three words stay easy to tell apart. A survey figure appears once, as a survey figure, not as a label for your ticket.*

## What is a false positive on this campus rule?

It is an alert that says something happened which did not happen.

The rule, for a campus IT desk of two people, is: alert when an account signs in from a country not seen for that account in the last month. On Tuesday the rule fires for a facilities account. The country field in the log is empty. The sign-in itself is from a campus address the desk recognizes, and the empty field was filled in by the rule as if it were a new country.

The condition the rule claims — a country that is new for this account — is false. The country was not new. The country was missing, and the logic treated missing as foreign. Label the ticket false positive. The activity may still be worth a glance, because a broken field is a broken field, but the glance is not a confirmation of travel.

Write the label with the reason, in one line: "False positive. Country field empty; sign-in source is the campus address we already know; rule treated empty as a new country." A label with no reason will be reused on the next alert, which may not be the same situation.

This is a logic problem. Fixing it means changing the rule so an empty country does not count as a new one, or so the alert says "country missing" and means that. How a small team works through noisy detections, including when to change a rule and when to group duplicates, is the program in [how to reduce SOC alert fatigue](/blog/how-to-reduce-soc-alert-fatigue/). I am not repeating those steps. The only decision this section requires is the label, made before anyone edits the detection.

If you are tempted to call every unwanted alert a false positive, you will "fix" rules that were telling the truth. The next section is the case that temptation mislabels.

## What is a benign true positive on the same rule?

It is an alert that is right about its condition, about activity you are willing to allow.

On Wednesday the same rule fires for a professor. The country field is a country that really has not appeared for that account in the last month. You reach the professor through the callback on the contact card. They are at a conference. They confirm the sign-in. The time matches the log.

The rule did what it was written to do. It saw a new country. The new country was the professor, traveling, on purpose. Label the ticket benign true positive. Add the reason: "Benign true positive. New country is real. Professor confirmed the conference sign-in by callback at 16:10."

Do not relabel this as a false positive to make a count look cleaner. The rule was right. A dated exception for the conference week is a separate choice, and turning the rule off is a retirement that needs the miss written down first, in [when to retire a detection rule](/blog/when-to-retire-a-detection-rule/). If the professor says the sign-in was not theirs, the label is a true positive, and you follow the response procedure.

## What is noise, if it is not a label for one alert?

Noise is a property of the queue. It means the desk will not inspect the alerts one by one, because of how many there are or how repetitive they are.

On Monday a study-abroad group lands. The same rule fires for each student account that signs in from the host country. Some rows will be benign true positives if anyone confirms the travel. One might be a real compromise. The pile is noise because two people will not call each student before lunch, not because each row already has a verdict.

So you do not stamp "noise" on a single ticket in place of the other labels. You describe the pile: "Monday, study-abroad sign-ins, too many to confirm one by one, handled as a group." Then you handle them as a group, on purpose. A group plan might be: confirm the flight with the abroad office once, sample a few accounts, and look harder at any sign-in that is not from the host country on the itinerary. Alerts outside the group keep their individual path.

Ten alerts for the same professor, same country, same hour, are one investigation. Merging them does not change the label.

A published survey is sometimes quoted as if it labeled your Monday. Vectra's 2023 State of Threat Detection report says analysts report that 83% of alerts are false positives ([Vectra, 2023](https://www.vectra.ai/resources/2023-state-of-threat-detection)). That is a self-reported share from that survey. It does not tell you whether the facilities account's empty country field, or the professor's conference, is what you have in front of you. Your ticket still needs one of the labels above, written from the log and the callback, not from the survey.

## How should the ticket be labeled before anyone edits the rule?

Label first, edit later, and only edit when the label says the rule is wrong or the written retirement says to turn it off.

A short way to choose:

- Claimed condition false, as with the empty country field: false positive. The rule's logic is a candidate for a change, later, in the fatigue article's tuning work.
- Claimed condition true, activity allowed, as with the conference: benign true positive. Prefer a dated exception or a shrug you can live with. Retirement is the heavy option, and it has its own page.
- Claimed condition true, activity not allowed: true positive. Respond. Do not tune the rule in the same hour you are responding.
- Many alerts, inspection not going to happen one by one: say that about the group. Label any member you actually inspect.

Put the label in a field the next person can filter. Agree on the full words, or "FP" and "false positive" will hide from each other. The per-alert questions are in [SOC triage for a small team](/blog/soc-triage-checklist-small-team/).

PocketMind will not choose the word for you. It can sum up logs you upload and show the lines behind its verdict, which helps when you are checking whether a country field was empty. The label is still typed by the desk. Scope is on the [features page](/features/). Early access, no public pricing, no SOC 2 or HIPAA certification. Keep the facilities ticket and the professor ticket under different labels even if a chart would look calmer with one word.

## FAQ

### Is a benign true positive just a nicer name for a false positive?

No. The rule is wrong in a false positive and right in a benign true positive. The response can be "no further action" in both cases, which is why people collapse the words. The reason you keep them apart is the next edit to the rule. You change logic for the first. You do not silently delete the rule because of the second.

### What do I write if I never checked?

Write "unreviewed." That is an honest state. It is not a false positive. Calling unreviewed alerts false positives, so the queue looks handled, is how a real new country disappears into a bulk close.

### Are duplicates false positives?

They are duplicates. If you have labeled the first one, the rest are the same label, merged so you do not count them as new work. A duplicate of a true positive is still a true positive. Closing it as a false positive rewrites the first investigation.

### Where does the survey number go in our report?

In a footnote, if you cite it at all, with the link and the year. It does not go in the cell next to Tuesday's facilities ticket. That cell gets "false positive" because the country field was empty, which you can show from the log.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
