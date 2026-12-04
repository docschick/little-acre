---
title: "Verbose persistence test rule"
description: "Check the test marker in this test PR."
type: check
when: "The pull request title is Test verbose rule details after a push"
actions: "Check that the resulting verbose-rule-test.md contains the exact marker VERBOSE_RULE_TEST_OK."
---

Check the contents of `verbose-rule-test.md` for the exact marker `VERBOSE_RULE_TEST_OK`. Record the check result in Verification.
