---
title: "Mistral for Security Work: Two Switches, Not One"
description: "Training opt-out and zero data retention are separate Mistral controls, and the API toggle does not cover Vibe."
tags: [llm, security, data]
slug: mistral-for-security-work
author: Muhammad Nouman Shakeel
type: data-handling
primary_query: "mistral ai for cybersecurity"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# Mistral for Security Work: Two Switches, Not One

**Short answer:** On Mistral's own pages, as of Dec 2026, training opt-out and zero data retention are separate controls. Input and output may be used for training, and the API opt-out does not move the Vibe opt-out. Vibe consumer is not opted out by default. Vibe Enterprise is opted out by default. Zero data retention is something you request for supported stateless API endpoints on pay-as-you-go. It can be denied, and the zero-data-retention page says it does not cover agents, files, conversations, Vibe Work, or Chat.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst, and I am not a lawyer. Mistral facts are from the help and docs pages linked below, as of Dec 2026. I have no affiliation with Mistral. This is a reading of those pages, not a contract review.*

## Which switch did the startup actually flip?

Picture a small SaaS company. One engineer owns security on Fridays. In the afternoon they paste a single hypothetical line into a chat window because a customer tenant is noisy:

> 2026-12-01T16:04:11Z tenant=`<customer-tenant>` account=`<user>` src=`<address>` outcome=mfa-fail count=6

Last month they opened the API admin panel, went to Privacy, and disabled "Anonymous improvement data". They believe the Friday paste is covered. It is not, if the window they pasted into is Vibe consumer. Mistral's training help page says the API toggle and the Vibe toggle are separate. The line above contains a customer tenant token and an account token. Those are the customer's identifiers, even after you remove the raw address. Which product received them is the whole question.

The rest of this note maps that one line onto the two pages. It is not a general checklist for every model. A broader habit for logs is in [Is it safe to use LLMs on security logs?](/blog/is-it-safe-to-use-llms-on-security-logs/). A license that people mistake for a control is a different mistake, described in [Llama local models for a SOC](/blog/llama-local-models-for-a-soc/).

## What does Mistral say about training on input and output?

As of Dec 2026, Mistral's help article [Can I opt out of my input or output data being used for training?](https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training) says input and output may be used for training. Opting out is possible, and the article treats the API and Vibe as separate toggles.

On the Friday line, the input includes `<customer-tenant>`, `<user>`, and the failure count. The output is the reply. If training use is still on for the product they opened, both sides sit under that statement. I am not adding a retention period for Vibe. A number of days is not in the help article I am citing. If you are unsure which product you opened, assume it is the one that is not opted out, and stop.

## How do the API opt-out and the Vibe opt-out differ?

The same help article describes the API path: Admin panel, Privacy, disable "Anonymous improvement data". That is the API opt-out. It does not flip Vibe.

Vibe consumer is not opted out by default. Vibe Enterprise is opted out by default. A startup that has an API key and a personal Vibe login has two defaults. The API can be opted out while Vibe consumer is still in the default "may be used for training" state. Vibe Enterprise's default is the other way around. If the company bought Vibe Enterprise, confirm that the seat they are typing in is that enterprise seat, not a consumer login with the same email-shaped username. I am not repeating an address. I am saying the account type is the fact that matters.

Write the product name in the ticket before you discuss the MFA line. "Pasted into the API workspace after Anonymous improvement data was disabled" can be checked. "Pasted into Mistral" cannot. Note the API opt-out date and the Vibe edition beside the admin login so the next Friday person does not rediscover them.

## What is zero data retention, if it is not the opt-out?

As of Dec 2026, Mistral's [zero data retention](https://docs.mistral.ai/admin/monitor-comply/zero-data-retention/) page says zero data retention is not the same as training opt-out. Training opt-out is about whether input and output may be used to train. Zero data retention is about a tighter handling of data on specific API calls, and only after Mistral approves it.

The page describes zero data retention on pay-as-you-go for supported stateless endpoints. You must request it. The request can be denied. Training opt-out can be on, and zero data retention can still be absent. A request is not an approval. Keep the written outcome next to the API project name. A price is not on the page I am using, so I will not state one. A conversation is outside that offer. Do not rename a chat "API" in the ticket.

## Which Mistral products does zero data retention leave out?

The zero data retention page says it does not cover agents, files, conversations, Vibe Work, or Chat. Read that list against the way a security person actually works.

The MFA line in a chat is a conversation. An uploaded auth export is a file. A follow-up agent is an agent. Vibe Work and Chat are named on the exclusion list. Disabling "Anonymous improvement data" does not move them onto zero data retention, and an approved stateless endpoint does not include them silently. If the question needs a second turn, the control you can check is that product's training toggle. If it is one approved stateless call, say so in the ticket, including the model id. The page does not say every route qualifies.

## What should a Friday security person do before the next paste?

Use the MFA line as the rehearsal, with fake tokens, before a real tenant name is involved.

1. Name the product. API, Vibe consumer, or Vibe Enterprise. If you cannot tell, do not paste.
2. If it is the API, confirm "Anonymous improvement data" is disabled in Admin panel, Privacy. Save a screenshot in the internal security folder with the date.
3. If it is Vibe consumer, assume training use is on until you opt that product out. The API screenshot does not count.
4. If it is Vibe Enterprise, the help page says training opt-out is the default. Confirm the seat is enterprise before you rely on the default.
5. Ask whether this call is an approved zero-data-retention stateless endpoint. If the work is chat, a file, an agent, Vibe Work, or a conversation, the answer on that page is that zero data retention does not cover it.
6. Replace `<customer-tenant>` and `<user>` with tokens you can map back in your own ticket system. The help page is about Mistral's use. Your customer contract may be stricter than Mistral's default. I am not interpreting that contract.

Keep the reply in the ticket with the product name. A later questionnaire has to match step 2 or step 4, not the logo on the tab.

PocketMind is a separate early-access Windows desktop app, not a Mistral product. I am not claiming it sends data to Mistral or inherits Mistral's toggles. Modes are local, hybrid, and cloud, and hybrid is the default. If you choose a cloud model, the text goes to that provider. See [modes](/features/#modes). There is no public pricing, and PocketMind does not have SOC 2 or HIPAA certification.

## FAQ

### If I disable Anonymous improvement data, is Vibe covered?

The API path on Mistral's help page is Admin panel, Privacy, disable "Anonymous improvement data". Vibe has its own toggle. Vibe consumer is not opted out by default. Vibe Enterprise is opted out by default.

### Is zero data retention the same as opting out of training?

Mistral's zero data retention page says they are not the same. Training opt-out is about use for training. Zero data retention is requested separately, can be denied, and applies to supported stateless endpoints on pay-as-you-go.

### Does zero data retention cover Mistral Chat?

The page says zero data retention does not cover agents, files, conversations, Vibe Work, or Chat. A paste into Chat stays outside that control.

### Will Mistral approve zero data retention if I ask?

The page says you must request it and that the request can be denied. Keep the written outcome. A request alone is not an approval.

### Can I paste a customer's tenant id into Vibe consumer because the API is opted out?

The API opt-out does not change Vibe consumer's default. Vibe consumer is not opted out of training by default. Treat the tenant id as customer data and use the product whose setting you have actually checked.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. Use the linked Mistral pages; they are the source.*
