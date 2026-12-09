---
title: "Test review thread resolution"
description: "Exercise the built-in rule action against one open test thread"
type: automation
when: "The pull request title contains GITAR-RULE-POSTING-20261209 and verification/thread-resolution-trigger.txt is in the diff"
actions: "Resolve the existing GitHub review thread for the GITAR_INLINE_CONTROL_20261209 comment on line 2 of verification/rule-comment-target.txt."
---

The target is the open thread on this PR for Gitar's exact GITAR_INLINE_CONTROL_20261209 comment (GitHub review comment 4857139774, review thread PRRT_kwDOVSgPec7BxMJa). The test condition is met when the added trigger file contains THREAD_RESOLUTION_TARGET_READY_20261209. Use only built-in rule actions and leave the original comment and file intact. If there is no action to mark this review thread resolved on GitHub, record the action as not taken and explain why in the rule result. A reply or reaction does not count as resolving the thread. Do not add or edit a comment, change any files, or use shell commands or external integrations.
