---
title: PHP versions
description: Install several PHP versions on Windows with Kaarrot, set a global default and choose a different version per project.
group: Guides
order: 3
---

Kaarrot keeps PHP 8.2 through 8.5 installed side by side. Each version has its own set of extensions.

## Global and per-project versions

- The **global** version is the default.
- A **per-project** version is used for that site's `.test` address.

```powershell
kaarrot php use 8.4                 # global
kaarrot site update shop --php 8.2  # this site only
```

This lets an older client site on PHP 8.2 and a new project on PHP 8.5 run at the same time on the same machine, without containers.

## Extensions and Xdebug

```powershell
kaarrot php ext on intl
kaarrot xdebug on
```

Xdebug is set up for port `9003`. Turn it off again with `kaarrot xdebug off`.

## Composer

Run Composer with the PHP version of a site:

```powershell
kaarrot run shop composer install
```
