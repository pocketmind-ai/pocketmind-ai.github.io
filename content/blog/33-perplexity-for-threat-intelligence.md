---
title: "Perplexity for Threat Intelligence, Not for Your Logs"
description: "Perplexity fits cited public threat research. This note uses the API privacy page and skips consumer retention."
tags: [llm, security, data]
slug: perplexity-for-threat-intelligence
author: Muhammad Nouman Shakeel
type: data-handling
primary_query: "perplexity for threat intelligence"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# Perplexity for Threat Intelligence, Not for Your Logs

**Short answer:** Perplexity is useful when the question is about public web material and the answer comes back with citations you can open. It is the wrong box for a client's log line. As of Dec 2026, Perplexity's API privacy page says Customer Content is not used to train models by default, and zero data retention is not the default. Zero data retention is available to eligible accounts under a written agreement. The Embeddings API has zero data retention by default. Consumer-chat retention is a different document. I did not summarize it here, and I am not stating a retention period for the consumer product.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst, and I am not a lawyer. The Perplexity facts are from the API privacy page linked below, as of Dec 2026. I have no affiliation with Perplexity.*

## What question belongs in Perplexity?

A law firm associate is helping the security lead understand a public advisory before a client call. The good question looks like this:

> Summarize the vendor advisory at this public URL. List the product names it states, the versions it states, and the workaround it states. Cite the sentences.

That question is public web research. The value is the citation. The associate opens the cited page and checks that the version numbers were not smoothed into a cleaner story. If the citation does not open, the summary does not go into the client memo. This is the same discipline as refusing an indicator nobody can point at a line for, which is the point of [stopping invented indicators](/blog/stop-ai-inventing-indicators/).

Threat intelligence in a small firm is often this shape: a public CVE entry, a vendor PDF, a researcher’s write-up. A tool that fetches those pages and shows the links can save the hour you would spend on twenty tabs. The memo should still quote the advisory, with the URL, and name Perplexity as a finding aid if your matter notes require that. The advisory remains the source.

## What question does not belong there?

The same associate, an hour later, has a line from a client's file server investigation. Hypothetical, and already too specific:

> 2026-10-02T11:08:44Z matter=`<client-matter>` host=`<file-server>` account=`<staff-id>` process=`<sync-tool>` outcome=locked count=40

That line is not a public advisory. It ties a matter number to a host and a person. Putting it in a research product so the model can "explain the lockout" mixes a web search with client content. Perplexity's job in this note is the cited public page. The lockout belongs in the firm's ticket system and in whatever log handler the engagement letter allows.

You can still ask a public question beside the ticket: what does this vendor's documentation say a lockout event means, without the host name and without the matter id. Write the public question in one window. Keep the client line in the matter file. If you cannot separate them, you are not ready to ask.

Hunting with public technique notes, and the retention story of a different assistant, is covered in [Gemini for threat hunting](/blog/gemini-for-threat-hunting/). A provider whose own policy names storage in China is a different risk write-up: [DeepSeek for cybersecurity risks](/blog/deepseek-for-cybersecurity-risks/).

## What does the API privacy page say about training?

As of Dec 2026, Perplexity's [API privacy and security page](https://docs.perplexity.ai/docs/resources/privacy-security) says the API does not use Customer Content to train models by default.

"By default" means the training statement is the starting point for API Customer Content, not a description of every Perplexity surface. If the firm opts into something the page treats as optional, re-read the page. I am not listing opt-in programs beyond that.

The page also says usage metadata is collected. A matter id in the prompt is Customer Content. A public URL still produces whatever metadata the API records. I am not inventing the field list. Third-party model terms apply when the route is another provider's model. The Perplexity page is not a substitute for that provider's page.

The same page says Perplexity has a SOC 2 Type II report. That sentence is about Perplexity. PocketMind does not have SOC 2 certification. Do not paste Perplexity's report into a questionnaire about a different vendor.

## Is zero data retention the default on that API?

Zero data retention is not the default, on the API privacy page as of Dec 2026. It is available to eligible accounts under a written agreement. Eligibility and the agreement are doing the work. A credit card on file is not the agreement. If the firm needs zero data retention, ask Perplexity and keep the written answer with the engagement.

The Embeddings API is the exception stated on the page: it has zero data retention by default. Embeddings are not the chat completion you use to summarize an advisory. If someone says "Perplexity is zero retention," ask which API. The embeddings default does not move the other APIs onto that default.

Not every model supports zero data retention. An agreement that names one model does not cover a different model id. Put the model id in the matter note. None of this makes `<client-matter>` or `<file-server>` a good prompt. The control for those fields is not sending them.

## Why is the consumer chat product outside this note?

Perplexity also offers a consumer chat product. Its retention terms were a different document from the API privacy page. I did not summarize that document here. I am not stating a retention period for the consumer product, because I will not fill a gap with a number.

A browser chat on a personal login is not described by this API section. The API key is the API page. The chat box may be the other contract. Until the firm opens that document, use the API path this note describes, or use none of it for firm work. I will not guess that the consumer product is similar.

## How should a law firm keep the citation and drop the client name?

Use a two-column habit.

| In the Perplexity prompt | Left in the matter file |
|---|---|
| Public advisory URL | Client name and matter number |
| Product names as the advisory prints them | Host names, accounts, internal process paths |
| The question "what versions does this page list?" | The conclusion about this client's server |

When the answer returns, open each citation and copy the version string from the vendor page. The client sentence names the advisory URL. If a citation contradicts the vendor, quote both. Do not average them. Usage metadata still exists on a public-URL call. A matter id does not need to be in that call.

Internal playbooks are a different store. PocketMind is an early-access Windows desktop app that answers from policies, playbooks, and response procedures, with a citation to the passage. It is not a web crawler, and I am not claiming it searches the public internet. There is no public pricing. It does not have SOC 2 or HIPAA certification. When a cloud model is selected, text goes to that provider. The [security page](/security/#s-9) says to read those terms before you send logs.

## FAQ

### Can I paste a firewall log into Perplexity to explain an alert?

That is a log-analysis task. This note treats Perplexity as cited public web research. Keep host names, accounts, and matter ids in the matter file. Ask Perplexity about the public advisory, with the URL.

### Does the API train on what I send?

As of Dec 2026 the API privacy page says Customer Content is not used to train models by default. Check whether your account has opted into something else. Third-party model terms apply when the route is a third-party model.

### Is zero data retention automatic?

It is not the default. Eligible accounts can get it under a written agreement. The Embeddings API has zero data retention by default. Not every model supports zero data retention.

### What is the consumer chat retention period?

I am not stating one. Consumer chat was a different document, and it is not summarized here. Identify whether you are on the API or in consumer chat before you rely on this page.

### Perplexity has SOC 2. Does that cover my other tools?

The API privacy page's SOC 2 Type II statement is about Perplexity. It does not transfer to PocketMind or to any other product. PocketMind does not have SOC 2 certification.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026. The API privacy page is the source for the Perplexity sentences.*
