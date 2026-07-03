# Learn eve by building an agent

A hands-on, 8-lesson course that teaches [eve](https://vercel.com/docs/eve) —
Vercel's framework for building AI agents — by building one for real. You start
with the smallest agent that runs and finish with a GitHub PR-review bot
("PR Pal") deployed on Vercel that comments on live pull requests.

Every lesson is a single self-contained HTML page you can open in a browser.
Nothing here is theoretical: each concept is introduced right before you use it,
and the running example grows one capability at a time.

## The lessons

Open `index.html` for the full index, or jump straight in:

1. **What is an eve agent** — the filesystem-first mental model.
2. **Scaffold and run** — `eve dev`, the session API, the agent loop.
3. **Give it a tool** — a typed action, and how the loop grows to think → act → observe → respond.
4. **Give it a skill** — a procedure loaded on demand.
5. **Mock to real** — swap a fake response for a real GitHub API call.
6. **Give it a connection** — an OpenAPI integration whose operations become tools.
7. **Give it a channel** — put the agent on GitHub via a GitHub App webhook.
8. **Deploy to Vercel** — ship it, wire the webhook, watch it review a real PR.

There's also a [glossary](reference/glossary.html) of eve's vocabulary and a
[resources](RESOURCES.md) list of the primary sources the course is grounded in.

## How it was made

I built this while learning eve myself, using [Matt Pocock's **teach**
skill](https://www.aihero.dev/learn-anything-with-my-teach-skill) inside a
coding agent. The skill interviews you about your goals, grounds itself in the
official docs so the material stays accurate, and builds the lessons from there.
The teach skill itself isn't included here (it's Matt's) — grab it from the link
above if you want to learn something the same way.

## A note on accuracy

eve launched in mid-2026 and is in public beta, so its APIs may change. The
lessons were written against a specific version (eve 0.18.2) and grounded in the
docs that ship inside the `eve` package (`node_modules/eve/docs`). If something
doesn't match your version, trust the current docs over these pages.

## Viewing the lessons online (optional)

Enable **GitHub Pages** on this repo (Settings → Pages → deploy from the
`main` branch) and the whole course becomes a browsable site, starting at
`index.html`.

## License

[MIT](LICENSE). Learn from it, fork it, remix it.
