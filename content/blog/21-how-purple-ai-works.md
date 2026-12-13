---
title: "How Purple AI Works, From SentinelOne's Page (2026)"
description: "How Purple AI works in the SentinelOne description: questions, Auto-Triage, notebooks, training limits, and an unlisted separate price."
tags: [security, ai, comparison]
slug: how-purple-ai-works
author: Muhammad Nouman Shakeel
type: how-it-works
primary_query: "how does purple ai work"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# How Purple AI Works, From SentinelOne's Page (2026)

**Short answer:** SentinelOne describes Purple AI as an agentic security analyst in Singularity. You ask a question and get activity, impact, and a next step, with Auto-Triage and Investigation Notebooks. The page says customer data is never used to train models, and that automated actions run only within pre-approved policies. A separate public price is not listed, as of Dec 2026.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am not a SOC analyst and I have no affiliation with SentinelOne. This is the product page’s own description, read in December 2026. It is not a customer quote and not a comparison scorecard.*

## What does SentinelOne say happens to customer data?

The page says customer data is never used to train models. As of Dec 2026, that sentence is on the [Purple AI page](https://www.sentinelone.com/platform/purple/). I am repeating it as SentinelOne’s statement, not as an audit I performed. The same page says Purple works with OCSF-normalized data, both native and third-party. OCSF is the schema name SentinelOne uses there. I am not listing which third-party products qualify in your hospital, because the page does not give me that inventory.

A hospital IT group that needs a certified vendor should write this training sentence into the security review packet and then ask SentinelOne for the data-processing terms that sit under it. The product page is not the whole contract. A general discussion of pasting security logs into models, which is a different problem from Singularity’s own analyst, is in [is it safe to use LLMs on security logs](/blog/is-it-safe-to-use-llms-on-security-logs/).

## What do you get back when you ask a question?

You get activity, impact, and a next step. That is the page’s description of the exchange: ask a question, and Purple returns those three. For a hospital service desk, a useful question sounds like “what touched this imaging workstation after the vendor login,” asked inside Singularity, where the data is already normalized. The answer is meant to name activity, say something about impact, and offer a next step. I would still want a person to check that next step against the hospital’s change window before anyone isolates a machine that a clinic is using for patients this afternoon.

The page also describes Verdict Justification. I read that as SentinelOne’s name for showing why a verdict was reached. I am not claiming a particular layout, because the page I am using does not include a screenshot transcript I can quote line by line.

How CrowdStrike describes the default on its own assistant, which is a different product, is in [how Charlotte AI works](/blog/how-charlotte-ai-works/). The older comparison note is [Charlotte AI vs Purple AI](/blog/charlotte-ai-vs-purple-ai-and-alternatives/).

## Where do Auto-Triage and Investigation Notebooks fit?

Auto-Triage and Investigation Notebooks are both named on the page, and they are different objects. Auto-Triage is the prioritization side. Investigation Notebooks are where the work gets written down. A hospital with a small IT staff and a rotating on-call doctor who is not an analyst needs that split to be visible. Triage decides which workstation story gets a human tonight. The notebook is what the morning shift reads so they do not re-interview the same vendor login from scratch.

I would ask SentinelOne, in a pilot, to show one notebook created from a real triage decision with patient identifiers removed. The page says the notebooks exist. It does not, in the sentences I am using, promise a template that matches a hospital’s downtime procedure. That match is something the hospital writes.

## What limits automated steps on the published page?

Automated actions run only within pre-approved policies. That is the boundary SentinelOne states. Read it narrowly. A policy the hospital has already approved is the fence. I am not adding a claim about a per-click prompt on top of that sentence, and I am not widening it into a promise about steps that sit outside those policies.

For hospital IT, the pre-approved list should be boring and specific: who may isolate a clinical workstation, which networks are out of bounds during a procedure, and which account actions require the identity team. Purple’s page says automation stays inside policies you pre-approve. The content of those policies is the hospital’s work. FedRAMP High support is stated on the same page. That statement belongs in the review packet. It is not, by itself, a finding that the hospital’s other obligations are met. I am not a compliance officer, and I am not translating FedRAMP High into a different framework the page does not name.

## What price is public?

A separate public price is not listed on the Purple AI page, as of Dec 2026. Budget the conversation with SentinelOne, not a number from this note. If a reseller quote arrives, compare it with the page’s description of what you are buying: questions that return activity, impact, and a next step; Auto-Triage; Investigation Notebooks; Verdict Justification; the training statement; policy-bounded automation; and the FedRAMP High line. Anything in the quote that the page does not describe should be asked about in writing.

If the hospital’s immediate need is a desktop assistant over its own procedures and uploaded files, PocketMind is an early-access hybrid AI SOC assistant for small teams. It is a Windows desktop app. Deletes and commands wait for your OK: it asks before it deletes or runs a command, and it shows a warning line about plans that came from log text. There is no public pricing. It does not have SOC 2 or HIPAA certification. Details are on the [security page](/security/). It is not Purple AI and it is not a Singularity feature.

## What would I want to see before a hospital pilot?

I would want the training statement tied to the contract, one question answered with activity, impact, and a next step, a notebook the morning shift can open, and the policy screen that bounds automation. I would also want the FedRAMP High statement handed to the hospital’s own reviewers without me paraphrasing it into a broader certification. Price stays “not publicly listed” until SentinelOne or the reseller writes a number.

## FAQ

### Does Purple AI train on customer data?

SentinelOne’s page says customer data is never used to train models. Keep that sentence attached to the page, and ask for the agreement that covers your tenant.

### What is OCSF doing in this description?

The page says native and third-party data are OCSF-normalized. That is a statement about schema, not a list of every product your hospital runs.

### What is Auto-Triage for?

The page presents Auto-Triage alongside Investigation Notebooks. Use triage to decide what gets a human, and the notebook to record the investigation. Confirm both in a pilot.

### Are automated steps unbounded?

The page says automated actions run only within pre-approved policies. The hospital still has to write policies that match clinical operations.

### Is FedRAMP High the same thing as a price?

FedRAMP High support is stated on the page. A separate public price is not listed there, as of Dec 2026.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. Product pages change. Use the SentinelOne link.*
