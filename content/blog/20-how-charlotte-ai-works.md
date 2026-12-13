---
title: "How Charlotte AI Works, From CrowdStrike's FAQ (2026)"
description: "How Charlotte AI works on the CrowdStrike FAQ: informational defaults, role-based actions, and 50 monthly credits for qualifying access."
tags: [security, ai, comparison]
slug: how-charlotte-ai-works
author: Muhammad Nouman Shakeel
type: how-it-works
primary_query: "how does charlotte ai work"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How Charlotte AI Works, From CrowdStrike's FAQ (2026)

**Short answer:** CrowdStrike describes Charlotte AI as an agentic analyst on Falcon. On the FAQ, as of Dec 2026, it does not take automated response actions by default. Prebuilt agents stay on information, summaries, and recommendations unless an authorized person configures actions. Qualifying customers can open it in the Falcon console at no cost with 50 AI credits that renew each month. A price beyond that is not publicly listed.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am not a SOC analyst and I have no affiliation with CrowdStrike. The mechanics below are CrowdStrike’s own FAQ wording, checked in December 2026. A side-by-side with another vendor is a different article.*

## What is Charlotte AI attached to?

It is attached to Falcon, as an agentic analyst on that platform. As of Dec 2026, CrowdStrike’s [Charlotte AI page](https://www.crowdstrike.com/en-us/platform/charlotte-ai/) is the source for this note. I am describing the FAQ on that page, not a lab build of my own. If your studio does not have Falcon, the behavior below is not a portable chat window you can point at an unrelated file.

A comparison with SentinelOne’s assistant, and with other options, already exists in [Charlotte AI vs Purple AI](/blog/charlotte-ai-vs-purple-ai-and-alternatives/). How Purple AI’s own page describes data handling is in [how Purple AI works](/blog/how-purple-ai-works/). This page stays inside Charlotte’s FAQ.

## What do prebuilt agents return before anyone configures actions?

They return information, summaries, and recommendations. CrowdStrike’s FAQ says prebuilt agents are limited to information, summaries, and recommendations unless an authorized person configures actions. The same FAQ says Charlotte AI does not take automated response actions by default.

Picture a game studio with one live title, a player-support mailbox, and a producer who also holds the Falcon admin role. A cheat-tool report comes in overnight. On the default the FAQ describes, Charlotte can help that producer read what Falcon already knows and can recommend a next step. It does not, by that default, carry the report through to a response action on its own. That distinction is the one I would write on the studio’s internal wiki before anyone treats the console as an unattended responder.

The page also names AgentWorks for no-code agents and Agentic SOAR. I am not expanding those names into steps the FAQ does not spell out in the sentences I am using. Ask CrowdStrike to show the screen where an authorized person would configure an action, using the studio’s own roles.

## How are answers tied to source data, and whose permissions apply?

Answers are logged and traceable to source data, and actions follow role-based permissions. Those are FAQ statements, as of Dec 2026. For the producer, “traceable” means a later argument about what the assistant said should point back at Falcon data, not at a chat scroll that vanished. “Role-based” means the assistant is not a second identity with its own authority. It follows permissions the studio already has a way to assign.

You configure what is automated versus what is gated. That configuration is part of the product description, not a detail I am adding. A studio that wants recommendations only should leave the default in place and confirm, in the console, that no authorized person has configured response actions. A studio that wants a specific action to run has to have someone with the right role configure it. I would keep a written list of which actions are gated and which are allowed to proceed, because the FAQ puts that choice with the customer.

CrowdStrike’s FAQ also claims ISO/IEC 42001:2023. I am reporting that claim, not certifying it. The phrase for the job title people search, and how products use it, is discussed in [what is an AI SOC analyst](/blog/what-is-an-ai-soc-analyst/).

## What do 50 monthly credits cover for qualifying customers?

Qualifying customers can access Charlotte AI at no cost in the Falcon console, with 50 AI credits that renew each month. That is the access line on the FAQ, as of Dec 2026. Further price is not publicly listed. The FAQ text I am using does not define, in a way I can repeat as a number of questions or a number of agents, what one credit consumes. Treat “50” as the published credit count, and ask CrowdStrike what a credit spends in your tenant before you plan a month of use around it.

For the game studio, the practical reading is narrow. If the studio qualifies, the console access described above is the starting allotment, and it renews monthly. If the studio does not qualify, or if usage goes past that allotment, the next price is a sales conversation. I will not invent a per-credit dollar figure.

## What should the studio keep outside the Falcon console?

Keep the studio’s own response write-up when the evidence is a support ticket that never entered Falcon. The FAQ describes Charlotte inside Falcon. A player email forwarded as a screenshot, or a note from an external anti-cheat vendor that never landed in the platform, is a different pile of text. Someone still has to decide whether that pile belongs in Falcon at all.

PocketMind is an early-access Windows desktop app, a hybrid AI SOC assistant for small teams, for the case where the work is the studio’s own procedures plus uploaded files. Modes are local, hybrid, and cloud, with hybrid as the default. Upload logs and you get a report per file plus a combined report. It sums up the logs and shows the lines behind its verdict. Exports are Markdown, PDF, and JSON. There is no public pricing, and it is not a Falcon feature. I am not claiming it configures Charlotte or spends AI credits. What the desktop agent is allowed to do is on the [features page](/features/#agent).

## What would I verify in a thirty-minute console session?

I would verify the default, the trace, the role, and the credit counter, because those are the FAQ claims a studio can look at without a slide. Open Charlotte as a user who should not configure actions and confirm the session stays on information, summaries, and recommendations. Open it as the authorized admin and find the control that gates or allows an action. Ask where an answer’s source data is logged. Ask what the credit balance shows and what happens when the monthly 50 renew. Write down any price that is still not on the public page.

## FAQ

### Does Charlotte AI respond automatically out of the box?

CrowdStrike’s FAQ says it does not take automated response actions by default. Prebuilt agents are limited to information, summaries, and recommendations unless an authorized person configures actions.

### Do actions ignore Falcon roles?

The FAQ says actions follow role-based permissions, and that you configure what is automated versus gated.

### Are answers traceable?

The FAQ says answers are logged and traceable to source data.

### Is Charlotte AI free?

Qualifying customers can access it at no cost in the Falcon console with 50 AI credits that renew each month. A price beyond that allotment is not publicly listed, as of Dec 2026.

### What is AgentWorks?

CrowdStrike’s page describes AgentWorks for no-code agents, and it describes Agentic SOAR. I am not adding behavior past those names. Ask for a demo of the control you would actually use.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. The FAQ can change. Read the linked CrowdStrike page.*
