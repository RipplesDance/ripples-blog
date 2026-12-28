---
title: "读懂并解决CORS错误"
description: "“Blocked by CORS policy”是浏览器里最让人困惑的错误之一。这里讲讲它的含义，以及如何正确地解决它。"
category:
  - Web
  - 调试
creationMode: AI generated
---

## 错误现象

你在 `http://localhost:3000` 上开发前端，它会调用另一个地址上的API。在浏览器控制台里，你会看到类似这样的信息：

```text
Access to fetch at 'https://api.example.com/data' from origin
'http://localhost:3000' has been blocked by CORS policy: No
'Access-Control-Allow-Origin' header is present on the requested resource.
```

而同样的请求在 `curl` 或Postman里往往一切正常，这就更让人困惑了。

## 为什么会这样：同源策略

**源**（origin）由协议、主机和端口三者组合而成。所以 `http://localhost:3000` 和 `http://localhost:8000` 是不同的源，`http://example.com` 和 `https://example.com` 也是不同的源。

默认情况下，浏览器不允许一个源上的JavaScript读取另一个源的响应。否则，恶意网页就可能利用你已登录的会话，去读取你在其他网站上的数据。

**CORS**（Cross-Origin Resource Sharing，跨源资源共享）是一种机制，让*服务器*可以声明哪些其他的源可以读取它的响应。重点在于：这条规则由**浏览器**执行，而许可必须来自**服务器**。

## 它是如何工作的

对于简单请求，浏览器会加上一个 `Origin` 请求头。如果服务器回复了匹配的响应头，浏览器就会允许你的代码读取响应：

```text
Origin: http://localhost:3000
...
Access-Control-Allow-Origin: http://localhost:3000
```

对于不属于简单请求的情况，比如带有 `Content-Type: application/json` 头、`Authorization` 头，或者使用 `PUT`、`DELETE` 等方法，浏览器会先发送一个使用 `OPTIONS` 方法的**预检**请求，询问真正的请求是否被允许。服务器必须以成功状态码作答，并带上类似下面的响应头：

```text
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

## 解决办法：修改服务器

用Express和 `cors` 包的一个例子：

```js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
```

如果需要携带Cookie，客户端必须设置 `credentials: "include"`，服务器也必须返回 `Access-Control-Allow-Credentials: true`。这时允许的源不能是 `*`，必须是一个具体的源。

## 常见错误

- **试图在前端解决。**`mode: "no-cors"` 并不会让你获得访问权限，只会得到一个你读不了的不透明响应。
- **忘了处理 `OPTIONS` 请求。**如果服务器对它返回404或405，真正的请求就永远不会发出。
- **错误响应里缺少响应头。**如果服务器崩溃并返回了一个没有CORS头的500，浏览器会报告CORS错误，从而掩盖真正的问题。请到**网络**（Network）面板里查看实际的状态码。
- **在携带凭据时使用 `*`。**浏览器会拒绝。
- **通过启动参数或扩展关闭浏览器的安全功能。**临时测试可以，但这不是解决办法，因为你的用户不会这么做。

## 开发时的一个好办法

使用开发服务器的代理，比如Vite的 `server.proxy` 选项。这样浏览器只与你自己的源通信，由开发服务器把请求转发给API，CORS就不会起作用了。

## 总结

CORS保护的是用户，而不是服务器。`curl` 之类的工具不受影响，因为它们不是浏览器。遇到这个错误时，先检查服务器的响应头，再检查 `OPTIONS` 请求，最后才去看客户端代码。
