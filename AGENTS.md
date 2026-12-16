## Working Rules

- **Verify against the docs before writing code.** Consult the official Astro / Tailwind
  docs (linked under Documentation below) so syntax and APIs are real — do not rely on
  memory or invent APIs.
- **Ask before assuming.** If a requirement is ambiguous, ask a clarifying question
  rather than guessing and building the wrong thing.
- **Use multiple agents when the work warrants it** — parallelizable, multi-part, or
  broad search/refactor tasks. Keep single, well-scoped tasks in the main thread.
- **Use the relevant skill for the job** when a skill matches the task (for agents too).

## Package Manager

Use **pnpm** for all package management commands (install, add, remove, etc.).

## Git

Do not add a `Co-Authored-By` line to commit messages.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
