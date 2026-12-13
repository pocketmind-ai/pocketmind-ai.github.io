---
title: "Stop an AI from Inventing Indicators"
description: "Ask for the log lines behind an AI verdict before anyone blocks an address."
tags: [soc, ai, practice]
slug: stop-ai-inventing-indicators
author: Muhammad Nouman Shakeel
type: practice
primary_query: "ai invented indicators of compromise"
date_written: 2026-12-13
last_reviewed: 2026-12-13
canonical_url: ""
---

# Stop an AI from Inventing Indicators

**Short answer:** Before anyone blocks an address, require the log lines that mention it and read them. If the address is not in the file, it is not an indicator from this file. If the address is in the file, the lines decide what it did, not the verb in the summary. A verdict without those lines is a draft you send back.

*By Muhammad Nouman Shakeel, a BSAI student at NUST SEECS in Pakistan, building PocketMind. I am a student, not a SOC analyst. The night shift below is an example with documentation addresses, so the story does not point at a real network. I did not respond to this incident. I wrote it to show the check.*

## What did the summary add that the file did not contain?

It added an address that never appears, and it added a verb the lines do not support.

Picture a regional food distributor. Two people cover IT. Overnight, a warehouse PC phones its software vendor for an update. In the morning an assistant summarizes the exported log and recommends a block. The summary says two things:

- Block `203.0.113.77`, described as a beaconing host.
- Block `198.51.100.23`, described as beaconing on a regular schedule.

Both ranges are documentation ranges, used here so neither address is someone's real server. The night analyst searches the export before touching the firewall.

`203.0.113.77` is nowhere in the file. The summary invented it. The analyst writes "not in file" next to that recommendation and stops.

`198.51.100.23` is in the file once: a successful check to the vendor's update host, from the warehouse PC that is supposed to update, inside the vendor's published window. "Beaconing" is not in the line. The analyst does not block the update host. They write that one line into the ticket and note the allow list.

A hostile instruction inside a log field is a different failure, walked through in [prompt injection in security logs](/blog/prompt-injection-in-security-logs/). This article is the case where the model asserts an indicator the log does not contain. Do both checks.

## What do you demand before a block?

You demand a small packet that a second person can re-read in a few minutes. No packet, no block. The packet has four parts:

1. The address, spelled as it appears in the file, or an explicit statement that a search of the file found no match.
2. The lines. Not a paraphrase. The lines, with enough around them to see the host, the time, and the result.
3. A count you actually made. "One matching line" or "I did not finish counting." An uncounted "many" is how a single update becomes a fleet.
4. The proposed change, separated from the lines. "Block" is a proposal. It is not a column in the log.

If part 1 is "no match," parts 2 through 4 collapse to "do not block based on this file." The summary can still be kept in the ticket as a draft that failed the check, so the next person sees the trap. Deleting the draft hides the invention. Keeping it, marked "address not in file," teaches the next shift what the tool did this morning.

If the lines exist, read them for the verb. A successful update check is a successful update check. It becomes a block only if a procedure you already trust says that this result, on this host, is a block. The procedure is the authority. The summary's verb is a suggestion. Where a person sits before a command runs is in [human in the loop for security automation](/blog/human-in-the-loop-security-automation/). A block is one of those changes. The packet above is how you decide whether the suggestion even refers to your network.

If the summary names a malware family, a hash, or a path, those strings have to be in the lines too. A name that appears only in the summary does not go on a block list. Two people can refuse that block the same morning. A block is cheap to type and expensive when the scanners cannot reach the update host.

## How do you use the lines behind a verdict?

You use them as the only support the verdict is allowed to have, and you check that support yourself.

A practical read, in order:

- Find the address in the lines with your own search. Do not accept the tool's highlight as a substitute for the search, the first few times you use a tool, and any time the block is painful to undo. The search box and the summary can disagree. Believe the search.
- Read the result field. Success, failure, reset, timeout. The result is often the whole story, and summaries drop it because it is dull.
- Read the host that made the connection. The warehouse PC that is supposed to update is different from a finance PC that has never updated anything.
- Compare the time to a change window you already know. A check inside the vendor's published window is context from your side. The model may not have that window. You do.
- Then read the verdict sentence again. Any sentence you cannot point at in the lines gets deleted from the ticket note, or moved into a "model said, unsupported" aside.

PocketMind sums up the logs and shows the lines behind its verdict. Read the verdict, then read those lines, then search the file for the address yourself when a block is on the table. Exports are Markdown, PDF, or JSON. Details are on the [features page](/features/#logs). Early access, no public pricing. Keep "model said, unsupported" visibly separate, so the invention does not get polished into the incident note.

When the lines do support a block, the packet still goes in the ticket, and a person still makes the change. The lines earn the proposal. The approver makes the change.

## Who is allowed to block the address?

A person the distributor has already named, after the packet is in the ticket, using the procedure for firewall changes. The model is not on that list. The summary is not on that list.

For this team the named person is the IT lead. If the lines show one successful vendor update, the after-hours rule should not say to block that vendor. "When the summary sounds sure" is not a rule.

Write the non-block as carefully as the block. "Did not block `198.51.100.23`. One successful update line at 02:14. Host is the warehouse PC. Vendor update window. Recommendation to block was unsupported for `203.0.113.77` (not in file) and unsupported for `198.51.100.23` (one expected success)." That note saves the afternoon person from redoing the scare, and it saves the lead from thinking the night shift ignored a beacon.

A later file that really contains the address is a new packet. The old invention does not become supported because a different log mentioned the address on a different day. Mark it on the timeline as a hypothesis that failed. How observed times and guesses stay apart is in [how to write a security incident timeline](/blog/security-incident-timeline/). "Model named an address at 08:05, search found no match" is a fact about the summary. It is not a fact about a connection.

## FAQ

### What if the summary cites a line, and the line is real, but the verdict is stronger than the line?

Keep the line, cut the extra verb, and write the ticket at the strength of the line. A real citation can be attached to a conclusion the line does not carry. The check is whether the conclusion follows, not whether a footnote exists.

### Can we block first and verify after, if the address looks strange?

Not on a strange summary. Block first only when your existing procedure already says this pattern is a block, and you have seen the pattern in the lines. "Looks strange" is the summary's tone. Tone is not a pattern.

### How do I tell invention apart from a hostile string in the log?

Search for the words. If the dramatic instruction is inside a log field, you are in the prompt-injection case: the field is untrusted input. If the dramatic claim is only in the summary, and the fields do not say it, you are in the invention case. Quote whichever place you found the words, so the next person can repeat the search.

### Should we stop using summaries?

Use them as drafts that have to survive the packet. A summary that shows you the lines, and a person who reads the lines before a block, is a reasonable morning routine. A summary that is pasted into the firewall request with no lines attached is how the update host gets blocked.

PocketMind is in early access. DM us to try it, or ask for a 15-minute demo, on [LinkedIn](https://www.linkedin.com/company/135146995/) or [X](https://x.com/noumanshakeil).

*Last reviewed: 13 December 2026.*
