---
title: Projects, .test domains and HTTPS
description: How Kaarrot serves each project on its own .test domain with a locally trusted HTTPS certificate on Windows.
group: Guides
order: 2
---

Every project gets a `.test` address. Kaarrot adds it to your Windows `hosts` file, so Windows asks for administrator approval when you add or remove a site.

## Project settings

| Setting | What it does |
|---|---|
| Document root | Set when you create the project: `public\` for a new Laravel app, or the folder itself for WordPress and plain PHP. |
| PHP version | Chosen when you add the project. You can change it later. See [PHP versions](/docs/dev/php-versions/). |
| HTTPS | Turn it on per project. The certificate is signed by Kaarrot's local authority. |
| Domains | Extra addresses, such as `admin.my-shop.test`, that open the same project. |

## How HTTPS works

Kaarrot creates a certificate authority on your computer and signs a certificate for each project with it. Trust it once, and `https://` sites open without a warning:

```powershell
kaarrot ssl trust
```

Windows asks you to approve the change. Restart your browser afterwards.

### Firefox

If Firefox still shows a warning, open `about:config`, set `security.enterprise_roots.enabled` to `true` and restart it. Firefox then uses the certificates Windows trusts.

Uninstalling Kaarrot also removes that trust.
