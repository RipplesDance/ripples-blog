---
title: "Understanding and fixing CORS errors"
description: "'Blocked by CORS policy' is one of the most confusing errors in the browser. Here is what it means and how to fix it properly."
category:
  - Web
  - Debugging
creationMode: AI generated
---

## The error

You build a front end on `http://localhost:3000` that calls an API on another address. In the browser console you see something like this:

```text
Access to fetch at 'https://api.example.com/data' from origin
'http://localhost:3000' has been blocked by CORS policy: No
'Access-Control-Allow-Origin' header is present on the requested resource.
```

The request often works fine in `curl` or Postman, which makes it even more confusing.

## Why it happens: the same-origin policy

An **origin** is the combination of scheme, host and port. So `http://localhost:3000` and `http://localhost:8000` are different origins, and so are `http://example.com` and `https://example.com`.

By default, browsers don't let JavaScript on one origin read responses from another. Otherwise, a malicious page could use your logged-in session to read your data from other websites.

**CORS** (Cross-Origin Resource Sharing) is the mechanism that lets a *server* say which other origins are allowed to read its responses. The important point is that the rule is enforced by the **browser**, and the permission must come from the **server**.

## How it works

For a simple request, the browser adds an `Origin` header. If the server answers with a matching header, the browser lets your code read the response:

```text
Origin: http://localhost:3000
...
Access-Control-Allow-Origin: http://localhost:3000
```

For requests that are not simple, such as ones with a `Content-Type: application/json` header, an `Authorization` header, or methods like `PUT` and `DELETE`, the browser first sends a **preflight** request with the `OPTIONS` method, asking whether the real request is allowed. The server must answer with success and with headers like these:

```text
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

## The fix: change the server

An Express example using the `cors` package:

```js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
```

If you need cookies, the client must send `credentials: "include"`, and the server must also send `Access-Control-Allow-Credentials: true`. In that case the allowed origin cannot be `*`. It has to be a specific origin.

## Common mistakes

- **Trying to fix it in the front end.** `mode: "no-cors"` doesn't give you access. It gives you an opaque response that you can't read.
- **Forgetting the `OPTIONS` request.** If your server returns 404 or 405 for it, the real request never happens.
- **Missing headers on error responses.** If your server crashes and returns a 500 without CORS headers, the browser reports a CORS error and hides the real problem. Look at the **Network** tab to see the actual status.
- **Using `*` with credentials.** The browser rejects it.
- **Disabling browser security** with flags or extensions. This is fine for a quick test, but it is not a fix, because your users won't do it.

## A handy trick for development

Use your dev server's proxy, for example the `server.proxy` option in Vite. The browser then talks only to your own origin, and the dev server forwards the requests to the API, so CORS doesn't come into play.

## Summary

CORS protects users, not servers. Tools like `curl` are not affected because they aren't browsers. When you see the error, check the server's response headers first, then the `OPTIONS` request, and only then the client code.
