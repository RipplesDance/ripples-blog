---
title: "How a message crosses the internet in a fraction of a second"
description: "Packets, addresses and routers: the simple ideas that let billions of devices talk to each other."
category:
  - Networking
  - Fundamentals
creationMode: AI generated
---

## The internet is a network of networks

The internet is not one giant machine. It is thousands of separate networks run by internet providers, universities, companies and governments, all agreeing to pass each other's traffic along. They can cooperate because they all follow the same rules, called **protocols**.

## Step 1: cut the message into packets

When you send a photo or load a web page, the data is not sent as one big block. It is cut into small pieces called **packets**, usually no more than around 1,500 bytes each. Every packet carries a header with the address it is going to, the address it came from, and some bookkeeping information.

Why packets? Because many people can share the same cables at the same time, and if one packet is lost, only that small piece has to be sent again.

## Step 2: addresses

Each device on the internet has an **IP address**. An IPv4 address looks like `203.0.113.25`. It uses 32 bits, which allows about 4.3 billion addresses. That turned out not to be enough, so a newer system, **IPv6**, uses 128 bits and has a practically unlimited number of addresses. Both are in use today.

## Step 3: routers pass the packets along

A **router** is a device that looks at the destination address of a packet and decides which neighbour should receive it next. No single router knows the whole path. Each one only makes a local decision, and the packet hops from router to router until it arrives. Packets from the same message can even take different routes.

You can watch this yourself. On macOS or Linux run `traceroute example.com`, and on Windows run `tracert example.com`. Each line is one hop.

## Step 4: making it reliable

The network itself makes no promises. Packets can be lost, duplicated or arrive in the wrong order. **TCP**, a protocol that runs on top of IP, fixes this. It numbers the packets, the receiver confirms what arrived, missing packets are sent again, and everything is put back in order before your application sees it. Some applications, such as video calls and online games, use **UDP** instead, which skips these guarantees in exchange for lower delay.

## Why it is so fast

Most long-distance traffic travels as pulses of light through optical fibre, including the undersea cables that connect continents. Light in glass travels at roughly two thirds of its speed in a vacuum, about 200,000 kilometres per second.

A rough example: the distance from Dublin to New York is about 5,000 km. At that speed the light needs around 25 milliseconds one way, so a round trip cannot be faster than about 50 ms, however good the equipment is. Real connections are slower, because cables don't run in straight lines and every router adds a little delay.

## Summary

Cut the data into packets, put an address on each one, let routers pass them along, and use TCP to repair whatever goes wrong. These few ideas are behind almost everything you do online.
