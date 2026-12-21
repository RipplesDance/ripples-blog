---
title: "How websites should store your password"
description: "A good website never knows your password. Here is how hashing, salting and slow algorithms make that possible."
category:
  - Security
  - Fundamentals
creationMode: AI generated
---

## The worst way: storing the password itself

The simplest way for a website to check your login is to save your password in its database and compare it with what you type. It is also the worst way. If the database leaks, and databases do leak, the attacker gets every password in readable form. And because many people reuse passwords, the damage spreads to other websites too.

## Hashing: a one-way fingerprint

A **hash function** takes any input and produces a fixed-size fingerprint. It has some useful properties:

- The same input always gives the same output.
- A tiny change in the input completely changes the output.
- You can't realistically go backwards from the output to the input.

For example, SHA-256 turns these two inputs into very different results:

```text
hello  ->  2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
Hello  ->  185f8db32271fe25f561a6fc938b2e264306ec304eda518007d1764826381969
```

So the website stores only the hash. When you log in, it hashes what you typed and compares the two fingerprints. The site never needs to know your actual password.

## Why plain hashing is not enough

An attacker who steals the hashes can't reverse them, but they can **guess**. They hash millions of common passwords and look for matches. Two things make this easy:

- Many users choose the same popular passwords, so one guess can match many accounts.
- Ordinary hash functions like SHA-256 are designed to be fast, so a modern graphics card can try billions of guesses per second. Attackers also use huge pre-computed lists of hashes (rainbow tables).

## Salt: making every hash unique

A **salt** is a random value generated for each user and stored next to the hash. The site hashes the password together with the salt. Now two users with the same password have completely different hashes, and pre-computed tables become useless, because the attacker would need a separate table for every salt.

A salt is not secret. Its job is to force the attacker to attack each account separately.

## Slow on purpose

The second fix is to use a hash function that is deliberately slow and expensive. Algorithms made for passwords, such as **Argon2**, **bcrypt** and **scrypt**, can be tuned so that one check takes a fraction of a second. That is nothing for a real user logging in once, but it multiplies the cost for an attacker who needs billions of guesses. Argon2 and scrypt also need a lot of memory, which makes cheap specialised hardware less useful.

> Fast hashes such as MD5 and SHA-1 should never be used for passwords.

## What you can do

- **Use a unique password for every site**, so one leak doesn't open other doors.
- **Use a password manager** to create and remember long random passwords.
- **Prefer length over cleverness.** A long passphrase of several random words is stronger than a short password with a few symbols.
- **Be suspicious if a site emails you your old password.** It means the site stored it in a readable form.
- **Turn on two-factor authentication** wherever it is offered.

## Summary

A well-built website doesn't know your password. It stores a salted, slow hash, so that even after a data breach the attacker still has a lot of work to do. Your part is to make sure that work is as hard as possible.
