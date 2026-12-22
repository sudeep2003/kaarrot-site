---
title: Getting started
description: Install Kaarrot on Windows, start the services and open your first project on a .test domain with HTTPS.
group: Get started
order: 1
---

Kaarrot takes you from download to a running `.test` site with HTTPS in a few minutes.

## Requirements

- Windows 10 (version 1903 or later) or Windows 11
- 64-bit
- About 400 MB of free disk space

## Install

Download the installer from the [Releases page](https://github.com/sudeep2003/kaarrot/releases) and run it. Windows asks for administrator approval, because Kaarrot installs for the whole computer. The main installer includes the desktop app and the `kaarrot` command.

Early releases are not code-signed yet, so Windows SmartScreen may warn about an unknown publisher.

PHP, databases and the other tools are downloaded when you first need them. They are kept, with your settings, in:

```text
%LOCALAPPDATA%\com.kaarrot.app\
```

## Quick start

1. **Install what you need.** Pick a PHP version, a web server and a database.
2. **Create a project.** Go to **Projects → New project** and choose Laravel, WordPress or plain PHP.
3. **Open it.** The project name becomes the address, so `my-shop` is served at `my-shop.test`.

The same steps from a terminal:

```powershell
kaarrot binary install php-8.4
kaarrot binary install apache
kaarrot binary install mysql
kaarrot start-all
kaarrot site add my-shop --type laravel --php 8.4 --ssl
```

If something looks wrong, run `kaarrot doctor`. It checks the setup and tells you what to run next.

## Use a project you already have

Your files stay in their folder. Add the site and point it there:

```powershell
kaarrot site add shop --php 8.4 --ssl --path D:\work\shop
```

For Laravel, point to the project's `public` folder, for example `--path D:\work\shop\public`.

Then update the database settings in your project. See [Databases and services](/docs/dev/services/).

## Next steps

- [Set a PHP version per project](/docs/dev/php-versions/)
- [Databases and services](/docs/dev/services/)
- [Catch outgoing mail](/docs/dev/mail/)
