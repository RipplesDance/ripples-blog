---
title: "How large language models work, in plain English"
description: "Chatbots like ChatGPT and Claude are built on large language models. What are they, and why do they sometimes make things up?"
category:
  - AI
  - Fundamentals
creationMode: AI generated
---

## The core idea: predict the next piece of text

A large language model (LLM) is a program trained to do one thing very well: given some text, predict what comes next. Your phone's keyboard suggests the next word in a similar way, but an LLM does it with a vastly larger and more powerful model.

When you ask a question, the model doesn't look up an answer in a database. It writes a reply one small piece at a time, each time choosing a likely continuation of everything so far.

## Tokens

Models don't read letters or whole words. They read **tokens**, which are chunks of text. A common word may be a single token, while a rare word is split into several. As a rough guide for English, one token is about three quarters of a word.

## How a model learns

Training starts with an enormous amount of text from books, websites, code and other sources. The process is:

1. Show the model some text with the next token hidden.
2. Let it guess.
3. Compare the guess with the real answer and measure the error.
4. Adjust the model's **parameters** slightly, so the same guess would be a little better next time.

The parameters are billions of numbers that together make up the model. This is repeated an astronomical number of times. Nobody writes rules for grammar or facts. Useful abilities appear because predicting text well requires picking up patterns of language, facts and reasoning.

## The transformer and attention

Most modern LLMs use an architecture called the **transformer**, introduced in a 2017 research paper titled "Attention Is All You Need". Its key mechanism, **attention**, lets the model weigh which earlier words matter most for the word it is producing now. In the sentence "The trophy didn't fit in the suitcase because it was too big", attention helps the model work out what "it" refers to.

## From text predictor to assistant

A model trained only to continue text is not yet a good assistant. Developers add more training steps, using examples of good answers and feedback from humans, so the model learns to follow instructions, answer helpfully and refuse harmful requests.

## Why LLMs make things up

This is often called **hallucination**. The model is built to produce text that is *plausible*, not to check whether it is *true*. If it doesn't know something, it can still generate a confident-sounding answer that fits the pattern. Hallucinations are more likely with obscure facts, exact numbers, quotes and references.

> Treat an LLM like a very well-read colleague who sometimes speaks with confidence about things they are not sure of.

## Other limits worth knowing

- **Context window.** The model can only consider a limited amount of text at once. Anything outside it is not seen.
- **Knowledge cutoff.** Training data ends at some point, so the model doesn't know about later events unless it is given a search tool or other sources.
- **Randomness.** The model usually picks the next token with some controlled randomness, so the same question can produce different answers.

## What helps

Connecting the model to reliable sources, such as search or your own documents, makes answers more grounded. Asking it to show its reasoning and checking important facts yourself helps too.

## Summary

An LLM is a next-token predictor trained on a huge amount of text. That simple goal produces surprisingly capable behaviour, and also explains its main weakness. Use it as a powerful assistant, and verify what matters.
