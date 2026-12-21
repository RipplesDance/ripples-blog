---
title: "What is cloud computing?"
description: "The cloud is not a mysterious place in the sky. It is computing power that you rent over the internet."
category:
  - Cloud
  - Fundamentals
creationMode: AI generated
---

## The short version

Cloud computing means using computers, storage and software that belong to someone else and that you reach over the internet, instead of buying and running your own. You use what you need and pay for what you use, like electricity from the grid rather than from your own generator.

The "cloud" is not magic. It is a large number of real computers in real data centres around the world.

## Why it became popular

Before the cloud, a company that wanted to launch a website had to buy servers, find space, set up networking and guess how much capacity it would need. If it guessed too low, the site crashed on launch day. If it guessed too high, money was wasted on idle machines.

With the cloud you can start a server in minutes, add more when traffic grows, and switch it off when you don't need it. This ability to grow and shrink on demand is called **elasticity**.

## Three service models

Cloud services are often divided by how much the provider manages for you:

| Model | What you get | Example |
| --- | --- | --- |
| **IaaS** (Infrastructure as a Service) | Virtual machines, storage and networks. You manage the operating system and everything on top. | Renting a virtual server |
| **PaaS** (Platform as a Service) | A ready platform where you just deploy your code. | A managed service that runs your web app |
| **SaaS** (Software as a Service) | A finished application used through a browser or app. | Online email, document editors, video meetings |

Most people use SaaS every day without thinking about it.

## Regions and availability zones

Providers split their infrastructure into **regions**, which are geographic areas, and inside each region into several **availability zones**, which are separate data centres with independent power and networking. If you spread your application across zones, it can survive the failure of a single building.

## Public, private and hybrid

- **Public cloud:** shared infrastructure run by a provider, available to anyone.
- **Private cloud:** infrastructure used by a single organisation, in its own data centre or dedicated hardware.
- **Hybrid cloud:** a mix of both, for example keeping sensitive data in-house while using the public cloud for everything else.

## Benefits and trade-offs

**Benefits**
- Fast start with little upfront cost
- Easy scaling up and down
- Built-in services such as databases, backups and monitoring

**Trade-offs**
- Costs can grow quickly if usage is not watched
- Moving away from one provider can be hard, a problem known as **vendor lock-in**
- Outages at a large provider can affect many services at once
- Security is shared: the provider protects the physical data centre and the platform, but you are responsible for your own configuration, accounts and data

> The cloud doesn't remove the need for good engineering. It moves where the work happens.

## Summary

Cloud computing is renting computing as a service. It is very powerful for flexibility and speed, and it works best when you understand both what the provider handles and what remains your responsibility.
