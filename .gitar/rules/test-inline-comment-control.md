---
title: "Test inline review comment control"
description: "Confirm a rule evaluates and can post a line-level review comment"
type: automation
when: "The pull request title contains GITAR-RULE-POSTING-20261209 and verification/rule-comment-target.txt is in the diff"
actions: "Post an inline GitHub review comment on the added line containing INLINE_CONTROL_TARGET_20261209 in verification/rule-comment-target.txt with the exact text GITAR_INLINE_CONTROL_20261209."
---

Use the built-in comment action to post the marker on that added line. This is a test marker only. Do not request a change or modify any files. If that exact marker is already posted on the target line, do not post it again.
