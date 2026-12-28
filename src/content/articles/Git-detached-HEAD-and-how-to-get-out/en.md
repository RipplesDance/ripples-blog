---
title: "Git 'detached HEAD': what it means and how to get out"
description: "Seeing 'You are in detached HEAD state' can feel scary. It is normal, and getting out of it takes one command."
category:
  - Git
  - Debugging
creationMode: AI generated
---

## What HEAD is

`HEAD` is Git's pointer to "where you are right now". Normally it points to a branch such as `main`, and the branch points to the latest commit. When you make a new commit, the branch moves forward and `HEAD` follows it.

```text
HEAD -> main -> commit C
```

## What "detached" means

If you check out a specific commit, a tag, or a remote branch, `HEAD` points directly at that commit instead of at a branch:

```bash
git checkout 3f2a9c1
# or, more explicitly:
git switch --detach 3f2a9c1
```

```text
HEAD -> commit 3f2a9c1
```

Git then shows a long message that begins with "You are in 'detached HEAD' state". It isn't an error. It is a warning: any commit you make now doesn't belong to a branch.

## What to do

### Case 1: you were just looking around

Nothing to save. Go back to your branch:

```bash
git switch main
```

(`git switch -` takes you back to wherever you were before.)

### Case 2: you made commits and want to keep them

Create a branch right where you are:

```bash
git switch -c my-fix
```

The commits are now safe on the branch `my-fix`, and you can merge it or push it like any other branch.

### Case 3: you already switched away and the commits seem lost

They are usually not lost. Git keeps a log of where `HEAD` has been, and commits that were reachable only from a detached `HEAD` remain recoverable for a while.

```bash
git reflog
```

Find the line for your last commit, copy its hash, and attach a branch to it:

```bash
git branch rescue 3f2a9c1
```

Do this soon, because Git eventually cleans up unreachable commits.

## Why it happens

- You checked out a tag (`git checkout v1.2.0`) or a commit hash.
- You checked out a remote branch directly (`git checkout origin/main`) instead of creating a local branch that tracks it.
- You are in the middle of a rebase or a `git bisect`, where Git detaches `HEAD` on purpose.
- You are inside a Git submodule, which is usually checked out at a specific commit.

## How to avoid surprises

Prefer `git switch` to `git checkout` for changing branches. It was added in Git 2.23, and it refuses to detach `HEAD` unless you explicitly ask for it with `--detach`.

## Summary

Detached `HEAD` just means that you are not on a branch. To keep your work, give it a branch with `git switch -c <name>`. To discard the visit, switch back to a branch.
