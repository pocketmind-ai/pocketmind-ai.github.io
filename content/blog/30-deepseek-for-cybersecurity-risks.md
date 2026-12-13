---
title: "DeepSeek for Cybersecurity: What Its Privacy Policy Says (2026)"
description: "DeepSeek privacy policy facts for security work: a China controller, PRC storage, training use, an opt-out control, and a limit on sensitive data."
tags: [llm, security, data]
slug: deepseek-for-cybersecurity-risks
author: Muhammad Nouman Shakeel
type: data-handling
primary_query: "deepseek cybersecurity risks"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# DeepSeek for Cybersecurity: What Its Privacy Policy Says (2026)

**Short answer:** DeepSeek’s privacy policy, updated 10 February 2026, names Hangzhou DeepSeek Artificial Intelligence Co., Ltd. in China as the controller. It says the service collects prompts, files, and chat history, uses data to train and improve models, and stores personal data in the People’s Republic of China. It says the services are not designed for sensitive personal data and that you should not provide it. The terms describe an opt-out through “Improve the model for everyone.” As of Dec 2026, that is the policy. This note does not add stories from anywhere else.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am not a SOC analyst and not a lawyer. I have no affiliation with DeepSeek. Everything below is from DeepSeek’s own privacy policy and terms. I am not describing an event that happened to a customer.*

## Who does the privacy policy name as the controller?

The controller is Hangzhou DeepSeek Artificial Intelligence Co., Ltd., in China. As of Dec 2026, that is the opening identity on DeepSeek’s [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html), which shows an update date of 10 February 2026. A regional credit union reading the policy for a security workflow should copy that legal name into the review memo. “The chatbot company” is not a controller. The named company in China is.

I am using the credit union as an illustration of a team that handles member data. I do not work there, and I am not reporting something that went wrong. The question is what the policy tells that team before anyone pastes.

## Where does the policy say personal data is stored?

Personal data is stored in the People’s Republic of China. That is the storage sentence in the policy. The credit union’s own vendors may already have contractual limits on where member data may sit. This sentence is how a reviewer checks a DeepSeek paste against those limits. I am not interpreting a credit-union contract I have not seen. I am quoting the location the policy states, so the reviewer can do that comparison with counsel.

A paste that includes a member name, an account number, or a government identifier is personal data in the ordinary sense a credit-union policy office already uses. The DeepSeek policy’s storage sentence is the one to put next to that paste in the review. Public, non-member questions are a different category, and the policy still says what it collects, which is the next section.

## What does the policy say it collects, and what does it do with that data?

It collects prompts, files, and chat history, and it uses data to train and improve models. A security workflow that uploads a file of alerts is, on that wording, handing over a file. A workflow that only types a question is still handing over a prompt, and the chat history is in the collection list as well. Training and improvement are named uses, not an extra purpose I am inferring.

The right to opt out of training is also in the policy. Opt-out is a control the policy describes. It sits beside the training use, and it does not erase the collection sentence or the storage sentence. A credit union that opts out still has a policy in front of it that says prompts, files, and chat history are collected and that personal data is stored in the People’s Republic of China. Read the opt-out as the training control it is. Read the other sentences as still there.

The general habit of pasting logs into a model, for any vendor, is discussed in [is it safe to use LLMs on security logs](/blog/is-it-safe-to-use-llms-on-security-logs/). One log line, read against this same policy, is in [paste security logs into DeepSeek](/blog/paste-security-logs-into-deepseek/). Local and cloud choices as a data-class decision are in [local vs cloud AI for security teams](/blog/local-vs-cloud-ai-for-security-teams/).

## What does the sensitive-data sentence require before a security paste?

The policy says the services are not designed for sensitive personal data, and it tells you not to provide that data. A credit-union alert about a member login often contains exactly the kind of data a financial institution treats as sensitive: the member’s name, an account identifier, sometimes a phone number, sometimes a government number inside a scan a branch attached. The policy’s instruction is to not provide it. The workflow that matches the policy is to keep those fields in the credit union’s own case system and, if a question is still worth asking, to ask it without those fields.

I would write the forbidden slice on the credit union’s one-page note in the credit union’s own words, with counsel, using the categories the institution already protects. Then I would write DeepSeek’s sentence under it: services are not designed for sensitive personal data; do not provide it. The policy is the source of the second line. The institution’s data inventory is the source of the first. I am not publishing an inventory for them.

Files are part of what the policy says is collected. Uploading an unredacted case export is a file. The sensitive-data sentence applies to that path as well as to typed prompts.

## How do the terms say someone opts out?

The terms point to a control labeled “Improve the model for everyone.” As of Dec 2026, that label is how the [terms of use](https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html) describe opting out, alongside the privacy policy’s statement of a right to opt out of training. The credit union’s admin should find that control in the account the staff would actually use, turn it to the opted-out position if that is the institution’s decision, and record the date. An opt-out that exists only in a policy PDF, and not in the account, is not the control the terms are describing.

After that click, the rest of the policy remains the rest of the policy. Collection of prompts, files, and chat history is still written down. Storage of personal data in the People’s Republic of China is still written down. The sensitive-data instruction is still written down. Opt-out is the training choice. It is the piece to configure on purpose, and it is one piece.

## What should the credit union decide before the first prompt?

Decide whether the prompt contains sensitive personal data. If it does, follow the policy and do not provide it. If the question can be asked with public technique language and no member data, the policy’s other sentences still apply: the controller in China, collection of the prompt and the history, training use unless the opt-out is in effect, and storage of personal data in the People’s Republic of China. Put the decision in the ticket in one line, with the policy date 10 February 2026, and review it when DeepSeek updates the page.

A credit union that wants questions answered from its own procedures, on a Windows desktop, can look at PocketMind separately. It is an early-access hybrid AI SOC assistant for small teams. Modes are local, hybrid, and cloud, with hybrid as the default. The local model server is bound to 127.0.0.1, and Credential Manager is used with the last 4 characters visible for the key material the app stores that way. There is no public pricing. It does not have SOC 2 or HIPAA certification. Those points are on the [security page](/security/). DeepSeek’s policy remains the document for anyone who opens DeepSeek.

## FAQ

### Who is the controller named in the policy?

Hangzhou DeepSeek Artificial Intelligence Co., Ltd., in China, on the privacy policy updated 10 February 2026.

### Where is personal data stored, according to the policy?

In the People’s Republic of China.

### Does the policy describe training?

Yes. It says data is used to train and improve models, and it describes a right to opt out of training. The terms refer to the control “Improve the model for everyone.”

### What does the policy say about sensitive personal data?

The services are not designed for sensitive personal data, and the policy tells you not to provide it. Prompts, files, and chat history are among what the policy says is collected.

### Does opt-out remove the storage sentence?

The opt-out described in the policy and terms is about training. The storage sentence for personal data, and the collection of prompts, files, and chat history, are separate statements in the policy.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. Use DeepSeek’s linked policy and terms. This article adds no other source.*
