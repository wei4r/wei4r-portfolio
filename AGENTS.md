# Agent notes

For any UI work, read the project skills first:

- `.claude/skills/frontend-design/SKILL.md`
- `.claude/skills/emil-design-eng/SKILL.md`, plus the other Emil Kowalski skills in `.claude/skills/` when the task matches them
- `.claude/skills/impeccable/SKILL.md`

Cursor also discovers the same skills through `.cursor/skills/`, which points at those folders.

Before opening or updating a pull request that changes UI, run an Impeccable-style critique and polish pass on the affected screens. Fix what that pass finds, or say why a finding was left alone.

## UI change checklist

Every agent must finish this before calling a UI change done:

1. Run `npm run test:ui` against a local production server, or use the `ui-screenshots` artifact from the UI checks workflow.
2. Look at the 390px and 1280px screenshots in both light and dark. Do not skip this because the tests passed.
3. Check spacing around dividers and tag pills, stray borders or lines (including page-bottom lines), and how long Chinese titles wrap.
4. Check hover and focus contrast, mobile outlines, and that clickable cards are clickable across the whole card, not only the title.
5. Attach those screenshots to the pull request description.

## Blog writing

Post syntax, including `==highlight==` and `<Callout>`, is in `content/blog/README`. The Search Console verification env var is documented there too.
