---
title: "Getting started with Python virtual environments"
description: "Why every Python project should have its own environment, and the few commands you need to use one."
category:
  - Python
  - Programming
creationMode: AI generated
---

## Why you need virtual environments

Imagine two projects. One needs version 1 of a library and the other needs version 2. If you install packages globally, only one of them can win.

A **virtual environment** is an isolated folder with its own Python interpreter link and its own set of installed packages. Each project keeps its own dependencies, and they can't break each other. It also keeps your system Python clean. On many recent Linux distributions, installing packages straight into the system Python is blocked, and you will see an `externally-managed-environment` error.

## Create one

Go to your project folder and run:

```bash
python3 -m venv .venv
```

On Windows, use `python` instead of `python3`. This creates a folder named `.venv`.

## Activate it

```bash
# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1

# Windows Command Prompt
.venv\Scripts\activate.bat
```

After activation, your prompt usually starts with `(.venv)`. You can run `which python` (or `where python` on Windows) to confirm that it points inside `.venv`.

If PowerShell refuses to run the activation script, you may need to allow local scripts for your user with `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Install packages

```bash
pip install requests
pip list
```

The packages are installed only inside this environment. Your global Python is untouched.

## Save and share your dependencies

```bash
pip freeze > requirements.txt
pip install -r requirements.txt
```

The first command writes the exact versions you have installed into a file. The second one recreates the same setup on another machine. Note that `pip freeze` also lists indirect dependencies. For larger projects, tools such as pip-tools, Poetry or uv can manage this in a more structured way.

## Leave and remove it

```bash
deactivate
```

A virtual environment is disposable. If something goes wrong, delete the `.venv` folder and recreate it from `requirements.txt`.

## Good habits

- Use **one environment per project**, and give it the same name everywhere, such as `.venv`.
- **Don't commit it.** Add `.venv/` to your `.gitignore`, and commit `requirements.txt` instead.
- **Never use `sudo pip install`.** It modifies your system Python and can break tools that depend on it.
- Make your editor use the interpreter inside `.venv`, so that it finds your packages.

## Summary

A virtual environment costs one command to create and saves you from a lot of "it works on my machine" problems. Make it the first thing you do in every new Python project.
