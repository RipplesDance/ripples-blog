---
title: "写出更好的提交信息"
description: "好的提交信息是送给未来的自己的礼物。这里介绍一种简单的格式，让你的Git历史真正有用。"
category:
  - Git
  - 最佳实践
creationMode: AI generated
---

## 为什么这很重要

几个月之后，当某一行奇怪的代码让你困惑时，`git log` 和 `git blame` 会是你最先想到的工具。如果历史里全是“fix”“update”“stuff”这样的信息，什么也解释不了。而清晰的提交信息，就是自动写成的文档。

## 好的提交信息的结构

```text
Add retry logic to the payment webhook

The payment provider sometimes returns 503 for a few seconds.
Without retries, those orders stayed in "pending" forever.
Retry up to three times with exponential backoff.

Fixes #142
```

- **标题行：**简短的概括，大约50个字符以内，结尾不加句号。
- **空一行。**许多工具依靠它来区分标题和正文。
- **正文（可选）：**解释**改了什么，以及为什么改**。代码已经说明了*怎么改*。每行大约在72个字符处换行。
- **页脚（可选）：**引用信息，比如问题编号。

### 使用祈使语气

写“Add”“Fix”“Remove”，而不是“Added”或“Fixes”。一个简单的检验方法：你的标题应该能补全这句话：*“应用这次提交后，它会 ___。”*

## 差的写法与更好的写法

| 不要这样写 | 可以这样写 |
| --- | --- |
| `fix bug` | `Fix crash when the cart is empty` |
| `update` | `Update dependencies to patch a security issue` |
| `changes` | `Rename getUser to fetchUser for consistency` |
| `stuff` | `Validate email format on the signup form` |

## 一次提交，一个目的

如果你的提交信息里需要用到“并且”，这次提交可能做得太多了。把修复bug、重构和格式调整分成不同的提交。这样每一个都更容易审查、回退和理解。如果同一个文件里混着多种改动，`git add -p` 可以让你一块一块地暂存。

## 约定式提交（可选）

有些团队会在标题前加上前缀，比如 `feat:`、`fix:`、`docs:` 或 `refactor:`：

```text
feat(auth): add passkey login
fix(cart): handle empty cart on checkout
```

这种格式能帮助工具自动生成更新日志并决定版本号。当整个团队都同意遵循时，它很有用；如果只有你一个人这么做，价值就不大。

## 修改提交信息

- 修改**最近一次**提交的信息：`git commit --amend`。
- 修改**更早的**提交：运行 `git rebase -i`，并选择 `reword`。

只对你还没有分享出去的提交这样做。改写别人已经拥有的提交，会给他们带来麻烦。

## 总结

把标题写成一条命令，用正文解释原因，并让每次提交只做一件事。每次提交多花一分钟，之后查看历史时会省下多得多的时间。
