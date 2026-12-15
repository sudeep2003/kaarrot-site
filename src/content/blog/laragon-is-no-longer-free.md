---
title: "Laragon is no longer free: what changed in version 7"
description: "Laragon 7 brought in paid licences for commercial use. Here is what the unlicensed version still does, what it costs to license, and your options."
pubDate: 2026-12-04
tag: News
---

For years, Laragon was the easy answer to “how do I run PHP on Windows?”. That changed with version 7. Laragon now needs a licence for commercial work.

## What the licence change means

Laragon's FAQ answers the question “Is Laragon free?” with a short “Not anymore”. In practice there are two ways to use it:

- **Unlicensed.** Allowed for non-commercial use only. Laragon shows a licence popup when it starts or when you start all services, and automatic updates are switched off.
- **Licensed.** Paid licences are priced per device. Non-commercial licences are one-off purchases. Commercial licences come as an annual or a lifetime option.

Prices change, so check the [official pricing page](https://laragon.org/pricing) before you buy.

## Who this affects

If you build sites for clients, work at an agency or use Laragon at your job, that is commercial use, and you need a paid licence. If you only use it to learn or for personal projects, the unlicensed version still works, popup included.

## Your options

1. **Buy a licence.** If Laragon fits how you work, paying for it is the simplest option.
2. **Stay on an old version.** Laragon 6 and older were free, but you miss newer PHP builds and fixes.
3. **Use Docker or WSL.** Powerful and cross-platform, but heavier, and slower on Windows file systems unless your code lives inside WSL.
4. **Switch to another native tool.** Several tools run PHP directly on Windows without containers.

## Where Kaarrot fits

We built Kaarrot as a free, open-source (Apache-2.0) PHP environment for Windows. It runs PHP, Nginx, databases and a mail catcher as native processes, gives every project a `.test` domain with trusted HTTPS, and lets each project pin its own PHP version. It comes as a desktop app, a CLI and a terminal UI.

See the full [Kaarrot vs Laragon comparison](/compare/laragon/).
