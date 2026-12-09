---
title: "Test file-level review comment"
description: "Exercise only the built-in rules comment action on a disposable PR"
type: automation
when: "The pull request title contains GITAR-RULE-POSTING-20261209 and verification/rule-comment-target.txt is in the diff"
actions: "Post a GitHub file-level review comment on verification/rule-comment-target.txt with the exact text GITAR_FILE_LEVEL_20261209."
---

Attach the comment to the whole file with no line anchor. Use the built-in comment action. If the action cannot attach a comment to the whole file without a line anchor, record that the action was not taken and explain why in the rule result. Do not substitute an inline comment, a general PR comment, shell commands, or an external integration.
