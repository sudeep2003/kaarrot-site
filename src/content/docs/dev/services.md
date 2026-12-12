---
title: Databases and services
description: Run Nginx, MySQL and other services locally on Windows with Kaarrot, with default database credentials and backups.
group: Guides
order: 4
---

Nginx, PHP and MySQL are installed by default. Other services install from the **Services** screen when you first start them, so the base install stays small.

Services run as background processes under your user account, not as Windows services, so they stop when you quit Kaarrot from the tray.

## Database credentials

The **Database** screen lists databases per engine, lets you create and drop them, and copies a connection string for your framework. The default credentials are the same for every engine:

```ini
DB_HOST=127.0.0.1
DB_USERNAME=root
DB_PASSWORD=
```

The password is empty by default.

## Backups

Backups use each engine's own dump tool (`mysqldump`, `pg_dump`, `mongodump`) and are saved to:

```text
%USERPROFILE%\Kaarrot\backups\
```
