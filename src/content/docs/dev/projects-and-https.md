---
title: Projects, .test domains and HTTPS
description: How Kaarrot serves each project on its own .test domain with a locally trusted HTTPS certificate on Windows.
group: Guides
order: 2
---

Every folder you link gets a `.test` host. Kaarrot resolves these through a local DNS responder, so it never edits your Windows `hosts` file.

## Project settings

| Setting | What it does |
|---|---|
| Document root | Detected automatically (`public\`, `web\` or the folder itself). You can override it per project. |
| PHP version | Uses the global version unless the project pins its own. See [PHP versions](/docs/dev/php-versions/). |
| HTTPS | On by default, with a certificate signed by Kaarrot's local root. |
| Aliases | Extra hosts, such as `admin.my-shop.test`, that point at the same root. |

## How HTTPS works

On first run Kaarrot creates a local certificate authority and adds it to **Current User → Trusted Root** in the Windows certificate store. Each project then gets a certificate signed by that authority, so Chrome and Edge show a padlock with no warning.

### Firefox

Firefox keeps its own trust store. It uses the Windows store only when `security.enterprise_roots.enabled` is `true`. Kaarrot sets this for you, but Firefox needs a restart afterwards.

Removing Kaarrot also removes the root certificate.
