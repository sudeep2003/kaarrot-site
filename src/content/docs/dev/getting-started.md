---
title: Getting started
description: Install Kaarrot on Windows, start the stack and open your first project on a .test domain with HTTPS.
group: Get started
order: 1
---

Kaarrot takes you from download to a running `.test` site with HTTPS in a few minutes.

## Requirements

- Windows 10 (version 1903 or later) or Windows 11
- 64-bit
- About 400 MB of free disk space

## Install

Run the installer. No admin rights are needed, because Kaarrot installs per user:

```text
%LOCALAPPDATA%\Kaarrot\
```

PHP builds and services live under `bin\` inside that folder.

> On first launch, Windows asks you to trust Kaarrot's local root certificate and to allow ports 80 and 443 through the firewall. Both prompts come from Windows itself.

## Quick start

1. **Start the stack.** Open Kaarrot and click **Start all**. Nginx, PHP and MySQL come up and the tray icon turns green.
2. **Add a project.** Go to **Projects → New project** and pick a folder. Kaarrot detects Laravel, Symfony, WordPress and plain PHP and sets the document root for you.
3. **Open it.** The folder name becomes the host, so `my-shop` is served at `https://my-shop.test`.

The same steps from a terminal:

```powershell
kaarrot start
kaarrot link C:\dev\my-shop
# ✓ https://my-shop.test → C:\dev\my-shop\public
```

## Next steps

- [Pin a PHP version per project](/docs/dev/php-versions/)
- [Databases and services](/docs/dev/services/)
- [Catch outgoing mail](/docs/dev/mail/)
