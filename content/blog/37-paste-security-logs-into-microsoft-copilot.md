---
title: "Is It Safe to Paste Security Logs into Microsoft Copilot?"
description: "Consumer Copilot, Microsoft 365 Copilot, and Security Copilot follow different published rules for pasted logs."
tags: [llm, security, data]
slug: paste-security-logs-into-microsoft-copilot
author: Muhammad Nouman Shakeel
type: data-handling
primary_query: "is it safe to paste logs into microsoft copilot"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# Is It Safe to Paste Security Logs into Microsoft Copilot?

**Short answer:** "Copilot" is three products on a city network, and they do not share one published rule for a pasted log. As of Dec 2026, consumer Microsoft Copilot uses prompts to provide and improve services, including relevant advertising, and history is managed in the privacy dashboard. Microsoft 365 Copilot's privacy page says prompts, responses, and Graph data are not used to train foundation models. Security Copilot treats prompts as Customer Data, an admin setting controls data sharing for human review with defaults that differ for Microsoft 365 E5 and E7, and Customer Data is not used to train Azure OpenAI foundation models. Read the title bar before you paste.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst, and I am not a lawyer. Microsoft sentences are from the pages linked below, as of Dec 2026. I have no affiliation with Microsoft. The log line is hypothetical. Copilot Health is a different product and is not part of this example.*

## Which of the three windows is open?

A city IT analyst has one after-hours line and three icons that all say Copilot.

> 2026-09-03T22:11:02Z host=`city-dc-02` account=`svc-backup` process=`powershell.exe` cmdline=`<redacted>` outcome=`allowed` src=`<internal-address>`

Window one is the consumer Copilot website or app, signed in with a personal account the analyst uses at home. Window two is Microsoft 365 Copilot inside Word or Teams on the city's tenant. Window three is Security Copilot in the Defender portal or the standalone Security Copilot portal, if the city has provisioned it.

The line is the same in all three pastes. `city-dc-02` is a domain controller name. `svc-backup` is a privileged service account. `powershell.exe` with a redacted command line says a script ran and was allowed. `<internal-address>` is city address space. Pasting that into the wrong window applies the wrong page. The rest of this note assigns one page to each window. It does not average them.

A comparison of these surfaces with ChatGPT, focused on the boundary rather than on answer quality, is in [Microsoft Copilot vs ChatGPT for security teams](/blog/microsoft-copilot-vs-chatgpt-for-security-teams/). How Security Copilot attaches to Sentinel is in [Microsoft Sentinel and Security Copilot](/blog/microsoft-sentinel-and-security-copilot/). Gemini Apps, which people also nickname into one product, gets the same kind of split in [pasting logs into Gemini](/blog/paste-security-logs-into-gemini/).

## What does the consumer privacy statement say about that prompt?

As of Dec 2026, the [Microsoft privacy statement](https://privacy.microsoft.com/en-us/privacystatement) describes consumer Microsoft Copilot on the website and in the app. Prompts are used to provide and improve the services, including relevant advertising. History can be managed in the privacy dashboard. The statement describes enterprise Copilot separately.

`city-dc-02` and `svc-backup` in that window are prompts under the consumer description, including relevant advertising. I am not claiming the hostname will appear in an ad. I am not stating a retention period. The sentence I have is that history can be managed in the privacy dashboard. Do not quote that advertising sentence for Microsoft 365 Copilot or Security Copilot, and do not quote the enterprise pages for the personal site. The account is the guide.

Copilot Health is a different product. Microsoft's materials say it is not used to train generative models. This city example does not use it. Do not glue that sentence to `svc-backup`.

## What does Microsoft 365 Copilot's privacy page say?

As of Dec 2026, [Microsoft 365 Copilot privacy](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) says prompts, responses, and Graph data are not used to train foundation large language models.

In the city's tenant, the paste is a prompt and the reply is a response. If Copilot pulls mail or files, that is Graph data, covered by the same training sentence. I will not invent a retention period. The checkable claim is the training claim.

A domain-controller name is still a poor prompt in a Word window that also holds unrelated files. Close those files so Graph does not mix them with `svc-backup`. A personal Microsoft 365 subscription is not the city tenant. If the license on the screen is not the city's, use the consumer section instead.

## What does Security Copilot's privacy page say?

As of Dec 2026, [Security Copilot privacy and data security](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security) says prompts are Customer Data. Data sharing for human review is an admin setting. The page says the defaults differ for Microsoft 365 E5 and E7. I am not stating which default is on. The analyst has to read the current page and the city's admin setting. Guessing "E5 means off" is how a questionnaire gets a wrong answer.

The [Security Copilot data FAQ](https://learn.microsoft.com/en-us/copilot/security/faq-data-compliance) says Customer Data is not used to train Azure OpenAI foundation models. Quote that page for this portal, not the consumer statement and not the Microsoft 365 Graph sentence.

Security Copilot is a product the city provisions. If the icon is missing, do not substitute consumer Copilot. The Sentinel article linked above is the how-it-works note for plugins and incident summary. If human-review sharing is on, a reviewer can see `city-dc-02`. Know the setting before the paste.

## What mistake does the shared name cause on a city ticket?

The ticket often says "ran it through Copilot." That sentence cannot be audited. Replace it with one of these:

| What you write in the ticket | Which page you are claiming |
|---|---|
| Consumer Copilot, personal account, history managed in the privacy dashboard | Microsoft privacy statement, consumer Copilot |
| Microsoft 365 Copilot in the city tenant | Microsoft 365 Copilot privacy page |
| Security Copilot, human-review sharing setting checked on this date | Security Copilot privacy page and FAQ |

If nobody knows which window was used, say that. You cannot attach a training sentence you did not identify. For the next event: domain-controller names go to Security Copilot only when it is provisioned and the human-review setting is known; they go to Microsoft 365 Copilot only for a tenant-content question after that privacy page is read; they do not go to consumer Copilot.

PocketMind is not any of these products. It is an early-access Windows desktop app with local, hybrid, and cloud modes. Hybrid is the default. Cloud mode sends text to the provider you configured. See [modes](/features/#modes). There is no public pricing, and there is no SOC 2 or HIPAA certification. I am not describing a Microsoft integration.

## FAQ

### Is it safe to paste a domain-controller log into Copilot?

Name the product first. Consumer Copilot, Microsoft 365 Copilot, and Security Copilot publish different rules. A paste that is acceptable under one page can fall under advertising and service-improvement language on the consumer privacy statement.

### Does Microsoft 365 Copilot train foundation models on prompts?

The Microsoft 365 Copilot privacy page says prompts, responses, and Graph data are not used to train foundation large language models. That page is not the consumer privacy statement.

### Is human review on by default in Security Copilot?

The privacy page says data sharing for human review is an admin setting and that defaults differ for Microsoft 365 E5 and E7. I am not stating which default is which. Read the page and your tenant setting.

### Does Security Copilot use Customer Data to train Azure OpenAI models?

The Security Copilot FAQ says Customer Data is not used to train Azure OpenAI foundation models. Prompts are Customer Data under the privacy page.

### What about Copilot Health?

Copilot Health is a different product. It is not the tool in this city example. Do not use its training statement as the rule for security logs.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. Use the linked Microsoft pages for the window you actually opened.*
