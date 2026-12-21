---
title: "What the padlock in your browser really means"
description: "HTTPS protects the road between you and a website, but it says nothing about whether the website is honest."
category:
  - Security
  - Web
creationMode: AI generated
---

## HTTP and HTTPS

HTTP is the language that browsers and websites use to talk to each other. Plain HTTP sends everything as readable text. Anyone sitting on the path between you and the website, such as the owner of a café Wi-Fi network or an attacker on the same network, could read or even change what you send.

HTTPS is HTTP wrapped inside a protocol called **TLS** (Transport Layer Security). It gives you three things:

- **Confidentiality:** outsiders can't read the data.
- **Integrity:** outsiders can't change the data without being noticed.
- **Authentication:** you are talking to the real owner of the domain, not an impostor.

## What happens when you connect

Here is a simplified version of what your browser and the server do in the first fraction of a second:

1. **Hello.** The browser tells the server which versions of TLS and which encryption methods it supports.
2. **Certificate.** The server sends a digital certificate. It contains the server's public key and the domain name it belongs to, and it is signed by a Certificate Authority (CA).
3. **Verification.** The browser checks that the certificate was signed by a CA it trusts, that the domain name matches, and that the certificate has not expired.
4. **Key agreement.** Both sides use asymmetric cryptography to agree on a shared secret key. The clever part is that the key is never sent over the network.
5. **Encrypted conversation.** From now on, everything is encrypted with that shared key.

With TLS 1.3, the current version, this setup needs only one round trip between browser and server.

### Why two kinds of encryption?

Asymmetric cryptography (public and private keys) solves the problem of agreeing on a secret with a stranger, but it is slow. Symmetric cryptography (one shared key, with algorithms such as AES or ChaCha20) is very fast, but both sides must already have the key. HTTPS uses the first to create the key and the second to protect the actual data.

### Forward secrecy

Modern TLS creates a fresh temporary key for every session. Even if someone records your encrypted traffic today and steals the server's private key next year, they still can't decrypt the old recordings.

## What the padlock does not tell you

The padlock only says two things: the connection is encrypted, and the certificate matches the domain name in the address bar. It does **not** say that the website is trustworthy.

Certificates are cheap or even free, so criminals use them too. A phishing site at a look-alike domain can have a perfectly valid padlock. This is the reason why some browsers have replaced the padlock with a neutral icon, because many people read it as "this site is safe".

> HTTPS answers "Is this conversation private?" It does not answer "Is the other side honest?"

## What HTTPS can't hide

- The website itself still sees everything you send to it.
- The domain you connect to is usually still visible to your network, because it is needed to find the server.
- The rough amount of data you transfer can still be observed.

## Summary

HTTPS makes the road safe, but it doesn't check the destination. Look at the domain name in the address bar, not just at the padlock.
