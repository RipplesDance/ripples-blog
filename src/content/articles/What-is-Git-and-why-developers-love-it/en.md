---
title: "What is Git, and why do developers love it?"
description: "Git is the tool that lets thousands of people work on the same project without destroying each other's work."
category:
  - Programming
  - Git
creationMode: AI generated
---

## The problem Git solves

Anyone who has saved files as `report_final.docx`, `report_final_v2.docx` and `report_REAL_final.docx` has already felt the problem. Now imagine twenty people editing the same set of files at the same time.

**Version control** systems solve this by recording every change, so you can see who changed what and why, and go back to any earlier state. Git is by far the most widely used one.

## A short history

Git was created in 2005 by Linus Torvalds, the creator of Linux, to manage the development of the Linux kernel. He needed something fast, able to handle thousands of contributors, and not dependent on a single central server. That design is still the core of Git.

## The key ideas

### Snapshots, called commits

Every time you save your work into Git, you create a **commit**. It is a snapshot of your project at that moment, with a message explaining the change, the author and the time. Commits link to the ones before them, forming a history.

### Branches

A **branch** is an independent line of development. You can create a branch, try a new feature or a risky idea, and leave the main line untouched. Branches in Git are cheap and quick, so developers use them all the time.

### Merging

When the work on a branch is done, you **merge** it back. If two people changed the same lines in different ways, Git asks a human to resolve the **conflict**.

### Distributed

In Git, every copy of a project (a **clone**) contains the full history. You can commit, browse history and create branches with no internet connection, and every clone is also a complete backup.

## A first taste

```bash
git init                      # start tracking a folder
git add notes.txt             # choose what goes into the next snapshot
git commit -m "Add notes"     # save the snapshot
git switch -c new-idea        # create and move to a new branch
git log --oneline             # see the history
```

## Git is not GitHub

This is a very common confusion. **Git** is the tool that runs on your computer. **GitHub**, GitLab and Bitbucket are websites that host Git repositories and add features around them, such as code review, issue tracking and automation. You can use Git without any of them.

## Habits that help

- Make **small, focused commits**, each doing one thing.
- Write **clear messages** that explain why, not only what.
- **Pull** the latest changes before you start working, to reduce conflicts.
- Never commit passwords or secret keys. Once they are in the history, they are hard to remove completely.

## Not only for code

Git works best with text files, so writers, researchers and anyone who keeps documentation, notes or configuration files can benefit from it too. Binary files such as videos can be tracked but can't be compared line by line.

## Summary

Git records the history of a project as a chain of snapshots, makes branching and merging easy, and gives every contributor a full copy. Those ideas are why almost every software team uses it.
