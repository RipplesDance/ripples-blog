---
title: "Logging in with SSH keys instead of passwords"
description: "SSH keys are safer and more convenient than passwords. Here is how to create one, install it and lock down your server."
category:
  - Linux
  - Security
creationMode: AI generated
---

## Why use keys

Any server on the public internet is constantly tested by bots that try common usernames and passwords. A password can be guessed. A key pair is practically impossible to guess.

An SSH key pair has two parts:

- A **private key**, which stays on your computer and is never shared.
- A **public key**, which you place on the server.

When you connect, the server challenges you, and your computer proves that it holds the private key without ever sending it.

## Step 1: generate a key pair

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Accept the default location (`~/.ssh/id_ed25519`) and choose a passphrase. This creates two files: `id_ed25519` (private) and `id_ed25519.pub` (public). Ed25519 is a modern algorithm with short keys and good security.

## Step 2: install the public key on the server

```bash
ssh-copy-id user@203.0.113.10
```

This appends your public key to `~/.ssh/authorized_keys` on the server. If `ssh-copy-id` is not available, for example on Windows, you can paste the contents of the `.pub` file into that file by hand.

## Step 3: log in

```bash
ssh user@203.0.113.10
```

You are now asked for the passphrase of your key, not for the server password.

## Step 4: save a shortcut

Create or edit `~/.ssh/config`:

```text
Host myserver
    HostName 203.0.113.10
    User deploy
    IdentityFile ~/.ssh/id_ed25519
```

Now `ssh myserver` is enough.

## Step 5: turn off password login

Once keys work, you can stop the server from accepting passwords at all. **Keep your current session open** while you do this, so that you can undo a mistake.

1. Edit `/etc/ssh/sshd_config` and set `PasswordAuthentication no`.
2. Check the files in `/etc/ssh/sshd_config.d/` too, because they can override the main file.
3. Reload the service: `sudo systemctl reload ssh` (the service is called `sshd` on some distributions).
4. Open a **new** terminal and confirm that you can still log in before closing the old one.

## Stay safe

- **Never share the private key.** Its permissions should be `600`, and SSH will refuse to use a key that other users can read.
- **Use a passphrase.** A tool called `ssh-agent` can remember it while you work, so you don't have to type it each time.
- **Use a separate key for each device.** If a laptop is lost, remove just that one public key from `authorized_keys`.

## Summary

Generate a key, copy the public half to the server, and switch off passwords. It takes five minutes, and it removes the most common way into a server.
