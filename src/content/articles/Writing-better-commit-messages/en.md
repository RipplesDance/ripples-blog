---
title: "Writing better commit messages"
description: "A good commit message is a gift to your future self. Here is a simple format that makes your Git history useful."
category:
  - Git
  - Best practices
creationMode: AI generated
---

## Why it matters

Months from now, when a strange line of code puzzles you, `git log` and `git blame` are the first tools you will reach for. A history full of messages like "fix", "update" and "stuff" explains nothing. A history with clear messages is documentation that writes itself.

## The anatomy of a good message

```text
Add retry logic to the payment webhook

The payment provider sometimes returns 503 for a few seconds.
Without retries, those orders stayed in "pending" forever.
Retry up to three times with exponential backoff.

Fixes #142
```

- **Subject line:** a short summary, about 50 characters, no full stop at the end.
- **A blank line** after it. Many tools rely on it to separate subject from body.
- **Body (optional):** explain **what changed and why**. The code already shows *how*. Wrap lines at around 72 characters.
- **Footer (optional):** references such as issue numbers.

### Use the imperative mood

Write "Add", "Fix", "Remove", not "Added" or "Fixes". A simple test: your subject should complete the sentence *"If applied, this commit will ___."*

## Bad and better

| Instead of | Write |
| --- | --- |
| `fix bug` | `Fix crash when the cart is empty` |
| `update` | `Update dependencies to patch a security issue` |
| `changes` | `Rename getUser to fetchUser for consistency` |
| `stuff` | `Validate email format on the signup form` |

## One commit, one purpose

If your message needs the word "and", the commit may be doing too much. Keep a bug fix, a refactor and a formatting change in separate commits. This makes each one easier to review, revert and understand. When you have mixed changes in one file, `git add -p` lets you stage them piece by piece.

## Conventional Commits (optional)

Some teams add a prefix to the subject, such as `feat:`, `fix:`, `docs:` or `refactor:`:

```text
feat(auth): add passkey login
fix(cart): handle empty cart on checkout
```

This format helps tools to generate changelogs and decide version numbers automatically. It is useful when the whole team agrees to follow it, and it is not worth much if only you do.

## Fixing a message

- To change the **last** commit message: `git commit --amend`.
- To change an **older** one: `git rebase -i` and choose `reword`.

Only do this for commits you haven't shared yet. Rewriting commits that others already have causes trouble for them.

## Summary

Write the subject as a command, use the body to explain why, and keep each commit to one purpose. It takes a minute more per commit and saves much more when you read the history later.
