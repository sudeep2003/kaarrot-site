---
title: "How to switch PHP versions on Windows"
description: "Run PHP 8.1, 8.3 and 8.4 side by side on Windows: the manual way with PATH, and the faster way with per-project versions."
pubDate: 2026-12-03
---

Client work rarely lines up on one PHP version. An older Laravel app might need PHP 8.1 while a new project wants 8.4. On Windows there is no built-in version manager, so here are two ways to handle it.

## The manual way

### 1. Download the builds

Official Windows builds are on [windows.php.net](https://windows.php.net/download/). Each version comes in two flavours:

- **Non Thread Safe (NTS):** use this with Nginx or any server that runs PHP over FastCGI.
- **Thread Safe (TS):** needed only when PHP runs as an Apache module.

Unzip each version into its own folder, for example `C:\php\8.1` and `C:\php\8.4`.

### 2. Create a php.ini for each version

Every folder ships with `php.ini-development`. Copy it to `php.ini` and enable the extensions you need, such as `pdo_mysql`, `mbstring`, `openssl` and `curl`. Each version keeps its own file, so changes to one don't affect another.

### 3. Point PATH at the version you want

The `php` command runs whichever folder appears first in your `PATH`. To switch, edit **System Properties → Environment Variables → Path**, move the folder you want to the top, and open a new terminal:

```powershell
php -v
```

### The catch

PATH is global. Switching it for one project switches it for all of them, and your web server needs its own config change too. Doing this several times a day gets tiring fast.

## The faster way: per-project versions

A local environment manager can keep several versions installed and pick the right one per project. With [Kaarrot](/docs/dev/php-versions/) it looks like this:

```powershell
kaarrot php use 8.4                 # global default
kaarrot site update shop --php 8.2  # only this site
```

The site's `.test` address uses its own version, while everything else keeps the global one. Kaarrot installs PHP 8.2 through 8.5, so for an 8.1 project you still need the manual way. To run Composer with a site's version, use `kaarrot run shop composer install`.

## Quick checklist

- Use NTS builds with Nginx and FastCGI.
- Keep one folder and one `php.ini` per version.
- Run `php -v` and `php --ini` after switching to confirm which binary and config are active.
