---
title: "What is an API? The waiter of the software world"
description: "APIs let programs talk to each other. Here is what they are, how they look, and why you use them every day."
category:
  - Programming
  - Fundamentals
creationMode: AI generated
---

## The restaurant analogy

Imagine you are in a restaurant. You don't walk into the kitchen and cook your own food. You tell the waiter what you want, the waiter passes your order to the kitchen, and later brings back the result.

An **API** (Application Programming Interface) is that waiter. It is a defined way for one piece of software to ask another piece of software to do something, without knowing how the other one works inside.

## Where you meet APIs

Every time a weather widget shows the forecast, a shop website takes your card payment, or an app lets you "Log in with Google", an API is working behind the scenes. The app doesn't contain a weather station or a bank. It asks a service that does.

## What a web API looks like

Most web APIs work over HTTP, the same protocol as websites. A program sends a **request** and gets a **response**.

```text
GET https://api.example.com/books/42
```

The server might answer with data in JSON, a text format that both people and programs can read:

```json
{
  "id": 42,
  "title": "The Pragmatic Programmer",
  "authors": ["Andrew Hunt", "David Thomas"]
}
```

## The common request types

| Method | Meaning | Example |
| --- | --- | --- |
| GET | Read data | Get the details of a book |
| POST | Create something new | Add a new book |
| PUT / PATCH | Update something | Change a book's title |
| DELETE | Remove something | Delete a book |

## Status codes

The response also contains a number that tells you how it went:

- **200**: OK
- **201**: Created
- **400**: Bad request, you asked in the wrong way
- **401 / 403**: You are not logged in, or not allowed
- **404**: Not found
- **429**: Too many requests
- **500**: The server had a problem

## Keys, limits and contracts

Many APIs ask for an **API key**, a secret code that identifies who is calling. This allows the provider to track usage, block abuse and charge money if needed. They also apply **rate limits**, a maximum number of requests per minute or day, so that no one can overload the service.

An API is also a **contract**. As long as the provider keeps the contract, the program using it keeps working, even if the provider completely rebuilds everything behind the scenes. That is why changes to APIs are usually announced early and published as new versions.

## REST and other styles

You will often hear the word **REST**. It is a popular style for designing web APIs, where each thing (a book, a user, an order) has its own address, and the HTTP methods describe the action. Other styles exist, such as GraphQL, where the client asks for exactly the fields it needs.

## APIs are not only for the web

The functions that a programming language library offers are an API too. The idea is the same: a clear surface to use, and the details hidden behind it.

## Summary

An API is a menu of what a piece of software can do for you, and a set of rules for how to ask. It is one of the main reasons that modern software can be built by combining services instead of starting from nothing.
