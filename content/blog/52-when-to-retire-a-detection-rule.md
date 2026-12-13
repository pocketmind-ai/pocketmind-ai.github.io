---
title: "When to Retire a Detection Rule"
description: "Write a decision before you turn a detection rule off, including what you will miss."
tags: [soc, cybersecurity, practice]
slug: when-to-retire-a-detection-rule
author: Muhammad Nouman Shakeel
type: practice
primary_query: "when to retire a detection rule"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# When to Retire a Detection Rule

**Short answer:** Turn a detection rule off only after a short written decision: what the rule was for, why it is being retired, what you will no longer see, who agreed, and what would make you turn it back on. Tuning keeps a rule and changes its conditions. Retirement removes its voice. Those are different papers, and retirement is the one this article is for.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. I am not walking through a tuning program. That program already exists in [how to reduce SOC alert fatigue](/blog/how-to-reduce-soc-alert-fatigue/). This is the page you write when the decision in front of you is to turn the rule off.*

## What do you write before the rule is turned off?

You write a decision the next hire can read without asking you. A small SaaS company, two engineers who also watch the alerts, can keep it to one screen. Fill it before anyone clicks the control that disables the rule.

```
Rule:
  Name in the console, plus one sentence on what it claims to catch.
Why retire:
  One of: the asset is gone, the condition cannot occur, a better rule
  covers the same condition, or every firing in a named period was the
  same known-good activity and we are choosing silence.
What we will miss:
  The honest version. "We will not see this pattern at all."
Period you looked at:
  Dates, and where the count came from (our queue, not a slide).
Who agrees:
  Both names, if two people will be on call.
Turn back on if:
  A concrete condition. "If the backup job's account changes."
Date turned off:
  Filled in when you do it, not before.
```

The "what we will miss" field is the one people soften. Softening is the failure. If the rule was the only way you would see a new country on an admin login, write that. If you are comfortable missing it because the admin accounts are gone, write that the accounts are gone. A future engineer should be able to disagree with your comfort. They cannot disagree with a blank.

"The firings we closed were the backup job" needs a period and a source in your own queue. If you did not look, you cannot fill the field. Skipping the look is how a rule dies because it was annoying on a Friday.

Keep the text of the rule, or an export of its logic, attached to the decision. A name with no logic cannot be turned back on faithfully. You would be recreating from memory, which is a new rule that happens to share a title.

## Who agrees, and what are they agreeing to?

Both people who can be woken by this system agree, when the company is that small. They are agreeing to stop receiving this signal, and to accept the miss they just wrote down.

Agreement is a name and a date on the decision page, not a mood in a meeting. If one person is out, the rule stays on until they have read the "what we will miss" sentence. A rule that only annoys the person who is in the room today may be the rule the other person uses as a backstop. You will not discover that by disabling it while they are on a flight.

The decision names one rule. A second rule needs a second page. If a content pack supplied the rule, note the pack and version, and note that you departed from its default, so a later update does not turn the rule back on with no story. If the two of you disagree, leave the rule on until the miss field is one both can accept.

## How is retirement different from tuning?

Tuning keeps the rule in service and changes when it speaks. Retirement turns the voice off. If you still want the rule to speak for some hosts, some accounts, or some hours, you are tuning, and the decision page in this article is the wrong tool.

The fatigue article covers the work of tuning: thresholds, exceptions for known-good systems, and a record of who approved the change. I am pointing at it so this page does not become a second, worse copy. Use it when the backup job should be quiet and a similar job on an unexpected host should still page someone. That is an exception inside a living rule. Write the exception where your console records exceptions, and keep the rule.

Use retirement when one of these is true:

- The system the rule watches has been removed. A rule about a datacenter you left will only ever see leftovers and parser mistakes.
- Another rule now covers the same condition, and you can say so by naming it. "Covered by" requires the other rule's name on the page. A hope that "the new platform sees this" is not coverage.
- The condition cannot happen anymore because you removed the protocol, the account type, or the integration. Say what you removed.
- You have decided the signal is not worth the miss, with your eyes open, for a period you named. This is the dangerous one, and it is allowed when the miss field is specific and both names are on the page.

A string of benign true positives is not automatically a retirement. The rule may be right about the condition and the activity may be allowed. The words for that distinction are in [what a false positive is](/blog/what-is-a-false-positive-in-a-soc/). Retiring a rule because allowed activity looks like the condition will also hide unallowed activity that looks the same. That trade is exactly what the miss field is for. If you cannot write the trade, you are not ready to turn the rule off.

Volume alone is a reason to tune, using the fatigue article. Come back here when the remaining honest choice is silence.

## What do you keep so the rule can be turned back on?

Keep the decision page, the rule text, and a reminder that will actually be seen.

Put a line in the on-call doc: "Rule X is off. Decision page: link. Turn back on if: the condition you wrote." A reminder that lives only in the closed ticket will not be found. How a page should look if a model will retrieve it is in [how to write a playbook](/blog/how-to-write-an-incident-response-playbook/) and [playbooks with retrieval](/blog/playbooks-with-ai-rag-safely/).

Once a quarter, the owner reads the "turn back on if" line and asks whether the condition has come true. If it has, turn the rule back on or write a new decision to keep it off, with a new date. A retirement with no re-read is a forgotten hole. The quarterly read is short because the page is short.

Prefer a disable that leaves the logic in the console. If the only control deletes it, the saved text is the rule, stored with the decision.

PocketMind does not turn rules off. If the decision page is in your knowledge base, an answer about why rule X is quiet can cite that page, and you still open the page. That behavior is on the [features page](/features/#knowledge). The click that disables the rule remains yours. Add one handover line the same day, so the other shift does not treat the silence as a broken collector.

## FAQ

### Can we turn a rule off for the weekend and decide later?

You can disable it for a named window if the page says when it returns, and someone is responsible for the return. A weekend disable with no return date is a retirement that did not want to use the word. Write the end time.

### What if the rule is from a vendor content pack?

You still write the page. Note the pack and version, and note that you departed from the default. After the next pack update, check that your disable survived. Updates are a common way a retired rule returns unnamed.

### Is a high false-positive count enough reason?

It is a reason to start the fatigue article's tuning work, and a reason to fill the miss field if tuning cannot separate the known-good from the condition you still care about. The count, from your own queue, belongs in the period field. The count is not the decision. The miss is the decision.

### Who can turn it back on?

The same roles that agreed to turn it off. If the "turn back on if" condition has occurred, either on-call person restores it, tells the other, and dates the page. Leave the old tickets in place. They are the queue behind the period field.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
