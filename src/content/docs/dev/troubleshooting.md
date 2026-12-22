---
title: Troubleshooting
description: Where Kaarrot keeps its logs on Windows and what to include when you report a problem.
group: Help
order: 7
---

## Logs

Start with `kaarrot doctor`. It checks ports, certificates, PHP, services and sites, and shows how to fix each problem.

Kaarrot writes its logs to:

```text
%LOCALAPPDATA%\com.kaarrot.app\logs\
```

Attach the newest log file when you report a problem.

## The browser warns about the certificate

See [how HTTPS works](/docs/dev/projects-and-https/#how-https-works). Restart your browser after you trust the certificate.

## A project shows the wrong PHP version

A site's own version always wins over the global one. Check it with `kaarrot site ls`. See [PHP versions](/docs/dev/php-versions/).
