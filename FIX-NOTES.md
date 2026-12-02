# Vercel fix: TS2688 "Cannot find type definition file for 'node'"

Cause: `typescript@^7` (native compiler) was picked up by Vercel's build step and could not
resolve `@types/node`. The same code typechecks fine on TypeScript 6.0.

Changes
- `typescript` pinned to `~6.0.3` (latest stable JS-based compiler; Vercel handles it).
- `@types/node` moved to devDependencies (Vercel installs them for the build).
- `engines.node` = `22.x` (removes the "will auto-upgrade" warning).
- `package-lock.json` removed on purpose: regenerate it (steps below) so it matches.
- No `vercel.json` needed: Vercel auto-detects Express via `src/server.ts` (`export default app`).

Deploy steps
1. Copy these files over your repo (keep your `.git`). Delete old `node_modules`, `dist`, `package-lock.json`.
2. `npm install`            (creates a fresh package-lock.json)
3. `npm run build`          (must pass locally)
4. `git add -A && git commit -m "Fix Vercel build: pin TypeScript 6" && git push`
5. Vercel > Project > Settings > Environment Variables: add DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN.
6. Redeploy (tick "Clear build cache").

If it STILL fails (fallback)
- Settings > General > Framework Preset: "Express" (or Other), Build Command empty/default.
- Or switch the build to tsup: `npm i -D tsup`, add `"build": "tsup"` and the tsup.config.ts from your notes.
