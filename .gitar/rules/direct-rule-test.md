---
title: "Direct rule fresh-run test"
description: "Verify evaluation of a Markdown rule committed directly in .gitar/rules."
type: check
when: "The pull request title is Test direct Gitar rule evaluation"
actions: "Check that the new gitar-rule-test.md file contains the marker DIRECT_RULE_FRESH_RUN_OK."
---

Check the contents of the added `gitar-rule-test.md` file for the exact marker `DIRECT_RULE_FRESH_RUN_OK`. Record the check result in Verification.
