---
title: "Python虚拟环境入门"
description: "为什么每个Python项目都应该有自己的环境，以及使用它所需要的几条命令。"
category:
  - Python
  - 编程
creationMode: AI generated
---

## 为什么需要虚拟环境

想象有两个项目：一个需要某个库的第1版，另一个需要第2版。如果把包都装在全局，只有其中一个项目能正常运行。

**虚拟环境**是一个独立的文件夹，拥有自己的Python解释器入口和自己安装的一套包。每个项目保留各自的依赖，互相不会破坏。它还能让系统自带的Python保持干净。在许多较新的Linux发行版上，直接往系统Python里安装包会被阻止，你会看到 `externally-managed-environment` 错误。

## 创建

进入项目文件夹，运行：

```bash
python3 -m venv .venv
```

在Windows上用 `python` 代替 `python3`。这会创建一个名为 `.venv` 的文件夹。

## 激活

```bash
# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1

# Windows 命令提示符
.venv\Scripts\activate.bat
```

激活之后，命令行提示符前面通常会出现 `(.venv)`。你可以运行 `which python`（Windows上用 `where python`）来确认它指向 `.venv` 里面。

如果PowerShell拒绝运行激活脚本，你可能需要用 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` 为当前用户允许运行本地脚本。

## 安装包

```bash
pip install requests
pip list
```

包只会安装在这个环境里，全局的Python不受影响。

## 保存并分享依赖

```bash
pip freeze > requirements.txt
pip install -r requirements.txt
```

第一条命令会把你已安装的包及其确切版本写进一个文件，第二条命令可以在另一台机器上重建同样的环境。注意，`pip freeze` 也会列出间接依赖。对于较大的项目，可以使用pip-tools、Poetry或uv等工具，更有条理地管理依赖。

## 退出与删除

```bash
deactivate
```

虚拟环境是可以随时丢弃的。如果出了问题，删除 `.venv` 文件夹，再根据 `requirements.txt` 重新创建即可。

## 好习惯

- **每个项目一个环境**，并且到处使用同一个名字，比如 `.venv`。
- **不要提交它。**把 `.venv/` 加进 `.gitignore`，提交 `requirements.txt` 即可。
- **永远不要用 `sudo pip install`。**它会修改系统的Python，可能让依赖它的工具出问题。
- 让编辑器使用 `.venv` 里的解释器，这样它才能找到你安装的包。

## 总结

创建虚拟环境只需要一条命令，却能帮你避开许多“在我电脑上明明能跑”的问题。把它作为每个新Python项目的第一步吧。
