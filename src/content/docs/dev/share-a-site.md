---
title: Share a site
description: Put a local Kaarrot project on a public link through Cloudflare or ngrok, so a client or teammate can open it.
group: Guides
order: 6
---

Kaarrot can put a local project on a public link, so someone else can open it in their browser:

```powershell
kaarrot tunnel start shop
```

The link is printed once it is ready. The first time, Kaarrot also installs the tool it needs.

Cloudflare is the default and needs no account. To use ngrok, save your token first:

```powershell
kaarrot tunnel token YOUR_NGROK_TOKEN
kaarrot tunnel start shop --provider ngrok
```

## Stop sharing

```powershell
kaarrot tunnel stop shop
```

Anyone with the link can open the site while it is shared, so stop it when you are done.
