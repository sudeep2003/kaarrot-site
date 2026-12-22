---
title: Databases and services
description: Run Apache, Nginx, MySQL and other services locally on Windows with Kaarrot, with default database credentials and backups.
group: Guides
order: 4
---

Kaarrot runs Apache on ports 80 and 443 and Nginx on 8080 and 8443, side by side. It also runs MySQL, MariaDB, Redis and the Mailpit mail catcher. PostgreSQL is in preview.

Each service is downloaded when you first install it, so the base install stays small.

```powershell
kaarrot status
kaarrot start-all
kaarrot stop-all
```

## Database credentials

The **Database** screen lists your databases and lets you create and drop them. The default login for MySQL and MariaDB is:

```ini
DB_HOST=127.0.0.1
DB_USERNAME=root
DB_PASSWORD=
```

The password is empty by default. The **Database** screen shows each server's port.

## Bring data from another tool

Changing the settings only connects your project to Kaarrot's database. Data that lives in another tool's MySQL stays there. Export it from that tool, create a database in Kaarrot and load the export into it.

## Backups

Start a backup from the **Database** screen. Unless you choose another folder, backups are saved to:

```text
%LOCALAPPDATA%\com.kaarrot.app\backups\
```
