---
title: "How Microsoft Sentinel and Security Copilot Fit (2026)"
description: "How Microsoft Sentinel and Security Copilot fit: preview plugins, incident summary limits, and SCU prices Microsoft calls estimates that may vary."
tags: [security, soc, ai]
slug: microsoft-sentinel-and-security-copilot
author: Muhammad Nouman Shakeel
type: how-it-works
primary_query: "microsoft sentinel copilot"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How Microsoft Sentinel and Security Copilot Fit (2026)

**Short answer:** Microsoft Sentinel holds the incident data. Security Copilot is the generative assistant you provision, in security compute units, and then use with Sentinel in the standalone portal or the Defender portal. The Sentinel plugin and natural language to KQL are marked Preview on Microsoft’s Sentinel page. Incident summary is also a preview, for incidents with up to 100 alerts, and only if Security Copilot is provisioned. Dollar figures on the pricing page are estimates and may vary, as of Dec 2026.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am not a SOC analyst and I have no affiliation with Microsoft. This note is how the two Microsoft pieces fit. It is a reading of Microsoft Learn and the pricing page, checked in December 2026.*

## What does a law firm already have in Sentinel before Copilot exists?

It has the workspace, the incidents, and whatever connectors the firm already pays to run. Picture a mid-size law firm with one Azure tenant, a Sentinel workspace the IT manager checks in the morning, and a matter that must not leak into a personal chatbot. I am using the firm as a picture of the fit, not as a client. Security Copilot is not required for Sentinel to store an incident. The assistant is an addition you provision.

That order matters for the firm’s change ticket. Turning on a summary feature is not the same decision as sending logs to Sentinel in the first place. The pages below assume Sentinel data is there, then describe how Copilot reads it.

## What can an incident summary include while the feature is in preview?

It can include a timeline, assets, and indicators, for an incident with up to 100 alerts, and only when Security Copilot is provisioned. As of Dec 2026, Microsoft’s [incident summary page](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-security-copilot-incident-summary) marks the capability as preview. If a noisy morning produces an incident with more than 100 alerts, this page does not say the summary still covers it. The firm should split or narrow that incident, or accept that this preview’s stated cap has been passed, and then ask Microsoft what the current build does. I will not guess past the cap.

The summary is a reading aid for the lawyer and the IT manager. It is not, on this page, a filing the firm can hand a client without a person checking the timeline against the incident. Write the check into the matter procedure: open the summary, then open the alerts it names.

## Which Sentinel plugins are marked Preview, and where do they run?

The Microsoft Sentinel plugin and natural language to KQL are both marked Preview on the integration page, and they can be used in the standalone Security Copilot portal and in the Defender portal. As of Dec 2026, [Use Microsoft Sentinel with Security Copilot](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-security-copilot) is the page that says Sentinel data works with Copilot in those two portals. It also describes a default workspace setting. The firm should set that default to the workspace that actually holds client-matter incidents, and should write down which portal the on-call person is supposed to open. Two portals with the same plugin name are a training problem if nobody agrees on one.

Preview means the firm should treat the control as something Microsoft can still change. I would not write a client-facing runbook that depends on an unmarked general-availability promise these pages do not make. A KQL question in natural language is useful for the IT manager who does not write KQL every day. The page marks that translation as Preview, so the manager should still read the query that comes back before treating the result as the matter record.

The pricing page also describes agents in Defender, Entra, Intune, and Purview. Those are other embedded places Copilot shows up. They are not the Sentinel incident summary. Keep the names apart in the firm’s notes so a license conversation about Entra does not get recorded as “Sentinel AI is done.”

## How should the firm read the SCU prices?

Read them as Microsoft’s example rates, with Microsoft’s caveat on the same page. As of Dec 2026, the [Security Copilot pricing page](https://www.microsoft.com/en-us/security/pricing/microsoft-security-copilot) describes a generative assistant, standalone or embedded, with capacity in security compute units. The minimum is 1 provisioned SCU. Provisioned capacity is billed hourly. Overage is billed on usage. The page’s example uses $4 per provisioned SCU and $6 per overage SCU, and it says prices are estimates in US dollars and may vary.

I am not turning that example into a monthly invoice. Any real bill can differ because Microsoft says the prices may vary. The firm’s procurement note should quote the caveat in the same sentence as the dollars.

The same page describes a Microsoft 365 E5 and E7 benefit: 400 SCUs per month per 1,000 user licenses, up to 10,000 SCUs per month, with a phased rollout. Whether this firm’s licenses qualify is a question for the agreement, not for me. If the firm does not have those licenses, the benefit line is not a discount I can apply.

Data boundaries across consumer Copilot, Microsoft 365 Copilot, and Security Copilot are a different note, [Microsoft Copilot vs ChatGPT for security teams](/blog/microsoft-copilot-vs-chatgpt-for-security-teams/). How another vendor’s pages attach AI, compared with Sentinel, is in [Rapid7 Incident Command vs Microsoft Sentinel](/blog/rapid7-incident-command-vs-microsoft-sentinel/). Other products people shop are listed in [Microsoft Security Copilot alternatives](/blog/microsoft-security-copilot-alternatives-small-soc-teams/), which is a separate article from this fit.

## What does Microsoft say about training on Security Copilot data?

Microsoft says prompts in Security Copilot are Customer Data, and that Customer Data is not used to train Azure OpenAI foundation models. As of Dec 2026, the [privacy and data security page](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security) says prompts are Customer Data. Data sharing for human review is an admin setting, and that page says the defaults differ for Microsoft 365 E5 and E7. I am not stating which default is on, because the page says they differ and the firm’s admin should read the current control. The [data and compliance FAQ](https://learn.microsoft.com/en-us/copilot/security/faq-data-compliance) says Customer Data is not used to train Azure OpenAI foundation models.

For the law firm, the practical version is short. A prompt about a matter, asked in Security Copilot against the Sentinel workspace, is in the Customer Data bucket Microsoft describes, and the training exclusion above is the one to cite. A prompt pasted into a personal Copilot window is a different product with a different privacy statement. Do not mix the two in one procedure.

PocketMind is not part of this Microsoft fit. It is an early-access hybrid AI SOC assistant for small teams, a Windows desktop app, with modes local, hybrid, and cloud. Hybrid is the default. There is no public pricing, and it does not have SOC 2 or HIPAA certification. It does not provision SCUs or write KQL into Sentinel. Mode details are on the [features page](/features/#modes).

## What should the firm click before calling this enabled?

Provision Security Copilot with at least the minimum of 1 SCU, set the default Sentinel workspace, and open one real incident that has fewer than 100 alerts. Read the preview labels on the Sentinel plugin, on natural language to KQL, and on incident summary. Then have a person compare the summary’s timeline with the alerts. Record the admin choice for human-review data sharing. Put Microsoft’s “estimates, may vary” line next to any dollar figure in the business case.

## FAQ

### Does Sentinel incident summary work with Security Copilot turned off?

Microsoft’s incident summary page says the summary is available if Security Copilot is provisioned. Provision it first, with at least 1 SCU.

### How many alerts can the summary cover?

The page says incidents with up to 100 alerts. The feature is marked preview.

### Are the Sentinel plugin and KQL translation generally available on that page?

Both are marked Preview on the Sentinel integration page, as of Dec 2026. They are described for the standalone portal and the Defender portal, with a default workspace setting.

### What do the example SCU prices mean?

The pricing page example uses $4 per provisioned SCU, billed hourly, and $6 per overage SCU, billed on usage. Microsoft says those prices are estimates in US dollars and may vary.

### Is Security Copilot customer data used to train foundation models?

Microsoft’s compliance FAQ says Customer Data is not used to train Azure OpenAI foundation models. Prompts are described as Customer Data. Human-review sharing is an admin setting, and the privacy page says defaults differ for Microsoft 365 E5 and E7.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. Microsoft Learn pages change. Use the links, and keep the estimate caveat next to any SCU dollar figure.*
