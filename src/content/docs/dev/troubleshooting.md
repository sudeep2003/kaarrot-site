---
title: Troubleshooting
description: Where Kaarrot keeps its logs on Windows and what to include when you report a problem.
group: Help
order: 7
---

## Logs

Kaarrot writes its logs to:

```text
%LOCALAPPDATA%\Kaarrot\logs\
```

Attach `kaarrot.log` when you report a problem.

## The browser warns about the certificate

See [how HTTPS works](/docs/dev/projects-and-https/#how-https-works). Firefox needs a restart after Kaarrot changes its certificate setting.

## A project shows the wrong PHP version

Check whether the project pins its own version with `--project`. A project pin always wins over the global version. See [PHP versions](/docs/dev/php-versions/).
