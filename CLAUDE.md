# Working in this repo

- Node 24, TypeScript run directly by Node (no build step). Code lives in `src/`.
- Before you finish, run `npm run check` (lint, typecheck, tests). It must pass.
- Every exported function has a doc comment and tests in a `*.test.ts` file next to it.
- Import local files with the `.ts` extension.
- Don't edit `.github/workflows/`; CI is owned by the repo owner.
