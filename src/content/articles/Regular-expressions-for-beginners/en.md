---
title: "Regular expressions for beginners: a practical introduction"
description: "Regular expressions look like line noise at first. Learn the dozen symbols that cover most everyday use."
category:
  - Programming
  - JavaScript
creationMode: AI generated
---

## What is a regular expression

A regular expression (regex) is a pattern that describes a piece of text. You can use it to search for text, check that it has the right shape, pull parts out of it, or replace parts of it. Almost every programming language and many editors support regexes.

## The building blocks

| Symbol | Meaning | Example |
| --- | --- | --- |
| `.` | Any single character except a newline | `c.t` matches `cat` and `cut` |
| `\d` | A digit | `\d\d` matches `42` |
| `\w` | A letter, digit or underscore | `\w+` matches `hello_1` |
| `\s` | A whitespace character | `a\sb` matches `a b` |
| `[abc]` | One of the listed characters | `[aeiou]` matches any vowel |
| `[a-z]` | One character from a range | `[0-9]` matches one digit |
| `[^abc]` | Any character except those listed | `[^0-9]` matches a non-digit |
| `*` | Zero or more of the previous item | `ab*` matches `a`, `ab`, `abbb` |
| `+` | One or more | `\d+` matches `7` and `2026` |
| `?` | Zero or one (optional) | `colou?r` matches both spellings |
| `{n}` / `{n,m}` | Exactly n / between n and m | `\d{4}` matches `2026` |
| `^` and `$` | Start and end of the text | `^\d+$` matches only whole numbers |
| `( )` | A group, which can be captured | `(ab)+` matches `abab` |
| `\|` | Either / or | `cat\|dog` |
| `\b` | A word boundary | `\bcat\b` doesn't match `concatenate` |

## Examples in JavaScript

```js
const text = "Order 4821 shipped on 2026-12-19.";

// Find the first number
text.match(/\d+/)[0];                       // "4821"

// Capture the parts of a date
const m = text.match(/(\d{4})-(\d{2})-(\d{2})/);
// m[1] = "2026", m[2] = "12", m[3] = "19"

// Replace
text.replace(/\d{4}-\d{2}-\d{2}/, "<date>"); // "Order 4821 shipped on <date>."

// Test whether a whole string is made of digits
/^\d+$/.test("12345");                      // true
/^\d+$/.test("123a5");                      // false
```

Named groups make captures easier to read: `/(?<year>\d{4})-(?<month>\d{2})/`.

## Greedy and lazy matching

By default, quantifiers are **greedy**: they match as much as possible. Compare these on the text `<b>bold</b>`:

- `<.+>` matches the whole string `<b>bold</b>`.
- `<.+?>` matches only `<b>`, because the `?` makes it **lazy**.

## Tips

- **Build the pattern step by step**, and test it in an online tester such as regex101, which explains each part.
- **Escape special characters** with a backslash when you want them literally. To match a dot, write `\.`.
- **Don't use regexes to parse HTML**, and don't try to validate every possible email address with one. Use a proper parser or library.
- **Beware of catastrophic backtracking.** Nested quantifiers such as `(a+)+` can make some inputs take forever. Be careful when matching untrusted input.
- **Add a comment** when a pattern is complicated. You will not remember it next month.

## Summary

You don't need to memorise everything. Learn the handful of symbols in the table above, keep a tester open, and build patterns in small steps. That covers most of what you will ever need.
