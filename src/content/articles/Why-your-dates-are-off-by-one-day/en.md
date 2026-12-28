---
title: "Why your dates are off by one day"
description: "A date that appears one day early is almost always a time zone problem. Here is why it happens and how to avoid it."
category:
  - JavaScript
  - Debugging
creationMode: AI generated
---

## The symptom

You store the date `2026-12-19`. A user opens your page and it shows December 18. On your own computer, everything looks fine.

The reason it hides so well is that it depends on where the viewer is. If you test in Ireland or the UK in winter, your time zone is the same as UTC and you will never see it. A user in New York will.

## What actually happens

```js
const d = new Date("2026-12-19");
console.log(d.toString());
// In New York: Fri Dec 18 2026 19:00:00 GMT-0500 (Eastern Standard Time)
```

In JavaScript, a **date-only** ISO string such as `"2026-12-19"` is interpreted as **midnight UTC**. But `toString()` and most display methods show the time in the **local** time zone. Midnight UTC is 19:00 the previous evening in New York, so the date appears to go back by one day.

To make it worse, the rule is not the same for every format. A date-time string **without** an offset, such as `"2026-12-19T00:00"`, is interpreted as local time. Two strings that look almost identical behave differently.

## How to fix it

### 1. Treat calendar dates as plain dates

A birthday or a deadline has no time and no time zone. Keep it as a string like `"2026-12-19"`, or as separate year, month and day values, and avoid converting it to a `Date` unless you need to. If you must display a `Date` that came from a date-only string, format it in UTC:

```js
d.toLocaleDateString("en-GB", { timeZone: "UTC" }); // "19/12/2026"
```

### 2. Store moments in time in UTC

For a real instant, like "the meeting starts at 09:30 on 19 December", store a full ISO 8601 string with an offset, such as `2026-12-19T09:30:00Z`. Convert to the user's time zone only at the last moment, when you display it.

### 3. Be explicit about local time

When you really want local midnight, say so:

```js
new Date(2026, 11, 19);          // month is 0-based: 11 is December
new Date("2026-12-19T00:00");    // no offset: local time
```

### 4. Use the right database types

Use a `DATE` column for calendar dates and a timestamp type that is time zone aware for instants. Don't store a plain date in a timestamp column, because it will pick up a time zone on the way.

### 5. Don't add 24 hours to move a day

Because of daylight saving time, some days have 23 hours and some have 25. Use date-aware functions or a library to add days. The newer Temporal API, as it becomes available in the browsers you support, has separate types for dates, times and zoned moments, which avoids this whole category of bug.

## Test in other time zones

In Node.js on Linux or macOS, you can set the time zone for a single run:

```bash
TZ=America/New_York node test.js
TZ=Pacific/Auckland node test.js
```

Include one time zone west of UTC and one far to the east in your tests, and at least one date near midnight.

## Summary

A `Date` is a moment in time, not a calendar day. If you remember that, and keep calendar dates and instants separate, the "off by one" bug mostly disappears.
