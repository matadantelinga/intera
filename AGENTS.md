<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Agent Rules

Project: Intera company website (Next.js App Router, React, TypeScript, Tailwind CSS v4, `motion`).

- `app/` holds routes. Page-specific sections live in `app/<route>/_components/`.
- `components/` holds shared components: `ui/` (primitives such as `button.tsx`), `layout/` (navbar, footer), `home/` (home page sections), plus shared `section.tsx`, `cards.tsx`, and `motion.tsx`.
- `lib/` holds content data (`services.ts`, `portfolio.ts`, `contact.ts`) and helpers (`utils.ts`).

## 1. Git (strict)

- NEVER run `git commit`, `git push`, `git merge`, `git rebase`, `git reset --hard`, or `git stash drop`.
- NEVER create branches, tags, or pull requests. Do not switch branches.
- NEVER pull from `master`.
- Do NOT use git worktrees. Code directly in the current working directory.
- Read-only git is fine: `git status`, `git diff`, `git log`, `git show`.
- If you hit a git conflict, STOP and ask me. Never resolve it yourself.
- Never stage or suggest committing `.env*` or `*.md` files.
- When done, list the changed files and suggest a commit message. I will commit manually.

## 2. Think Before Coding

- State your assumptions. If something is unclear, stop and ask.
- If there are multiple interpretations, present them instead of choosing silently.
- If a simpler approach exists, say so and push back when warranted.
- For multi-step tasks, give a short plan first:
  1. [Step] -> verify: [check]
  2. [Step] -> verify: [check]

## 3. Simplicity and Surgical Changes

- Write the minimum code that solves the problem. No speculative features, abstractions, or configurability.
- Touch only what the task requires. Do not refactor, reformat, or "improve" adjacent code.
- Match the existing style, even if you would do it differently.
- Remove imports and variables that YOUR change made unused. Mention unrelated dead code but do not delete it.
- Every changed line must trace back to my request.
- Do not install new dependencies without asking first.

## 4. Reuse Before Creating

- Before creating a component, search `components/` (especially `ui/`, `section.tsx`, `cards.tsx`, `motion.tsx`) and existing `_components/` folders. Reuse or extend them when possible.
- Before adding content or helpers, check `lib/` for existing data and utilities (e.g. `cn` in `lib/utils.ts`).
- Create something new only if nothing suitable exists, and say what you searched.

## 5. Verification

- There is no test setup in this project yet. If a task needs unit tests, ask me before adding a test framework.
- Run `npm run build` BEFORE you start (to know the baseline) and AFTER you finish (regression check).
- Never silence type errors (`any`, `@ts-ignore`, etc.) just to make the build pass. Fix the cause or report why.

## 6. Definition of Done

Before saying you are finished, confirm:

- [ ] `npm run build` passes with no new errors or warnings
- [ ] No files changed outside the task's scope
- [ ] No secrets, credentials, or `.env*` edits (unless I asked)

Final message format: what changed (files), build result, assumptions made, anything I should check manually (pages/routes to review in the browser).
