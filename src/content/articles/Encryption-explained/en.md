---
title: "Encryption explained: from Caesar to end-to-end"
description: "How can two people share a secret over a network that everyone can listen to? The answer is one of the cleverest ideas in computing."
category:
  - Security
  - Fundamentals
creationMode: AI generated
---

## What encryption is

Encryption scrambles information with a **key**, so that only someone with the right key can turn it back into something readable. The original message is called **plaintext**, and the scrambled version is called **ciphertext**.

## An old idea: the Caesar cipher

Julius Caesar is said to have protected military messages by shifting each letter three places along the alphabet. With a shift of 3, `HELLO` becomes `KHOOR`. The shift number is the key.

It is easy to break today. There are only 25 possible shifts, and a computer can try them all instantly. Modern encryption follows the same basic idea, but with mathematics that makes guessing the key practically impossible.

## Symmetric encryption: one shared key

In **symmetric** encryption, the same key locks and unlocks the data. Algorithms such as **AES** are very fast and are used to protect almost everything: files on your phone, Wi-Fi traffic and data inside HTTPS connections.

The weakness is the **key distribution problem**: how do you give the key to your friend without an eavesdropper getting it too?

## Asymmetric encryption: a pair of keys

The breakthrough came in the 1970s with **public-key cryptography**. Each person has a pair of mathematically linked keys:

- A **public key**, which you can share with the whole world.
- A **private key**, which you never share.

Something locked with your public key can only be unlocked with your private key. So anyone can send you a secret message, using your public key, and only you can read it. Well-known systems include **RSA** and those based on elliptic curves.

### Digital signatures

The idea also works the other way around. If you **sign** a message with your private key, anyone can check the signature with your public key. This proves that the message came from you and was not altered. Digital signatures protect software updates, certificates and documents.

## Using both together

Asymmetric encryption is slower, so real systems combine both: they use public-key methods to safely agree on a temporary secret key, then use fast symmetric encryption for the actual data. This is exactly how HTTPS works.

## Encryption in different places

- **In transit:** data is protected while it moves, for example over HTTPS.
- **At rest:** data is protected while it is stored, for example full-disk encryption on a laptop.
- **End-to-end:** only the sender and the receiver hold the keys. Even the service that carries the message can't read it. Many messaging apps work this way.

## What encryption can't do

- It usually doesn't hide **metadata**, such as who talks to whom and when.
- It doesn't help if your device is already compromised, because the attacker can read the data before it is encrypted or after it is decrypted.
- It depends on **good key management**. A strong lock is useless if the key is left under the doormat.

> A golden rule in cryptography: never invent your own algorithm. Use well-tested, public ones and well-reviewed libraries.

## Summary

Encryption turns the problem of keeping data secret into the problem of keeping a small key secret. Symmetric keys give speed, public keys solve sharing, and together they protect most of what you do online.
