---
title: Mail catcher
description: Catch every email your local PHP app sends on Windows. Kaarrot's SMTP catcher keeps mail on your machine.
group: Guides
order: 5
---

Kaarrot runs a local SMTP server on port `1025`. It accepts every message and shows it in the **Mail** screen. Nothing leaves your machine, so password resets and test newsletters never reach real people.

## Laravel

Add this to your `.env`:

```ini
MAIL_MAILER=smtp
MAIL_HOST=127.0.0.1
MAIL_PORT=1025
MAIL_ENCRYPTION=null
```

## WordPress

WordPress sends mail through PHP's `mail()` by default. Point it at the catcher with an SMTP plugin, using host `127.0.0.1` and port `1025` with no encryption or authentication.
