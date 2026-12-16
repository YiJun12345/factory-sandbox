# factory-sandbox

A small TypeScript library of trading statistics. It exists so the
[software factory](https://github.com/YiJun12345/kanban-agents) has a safe repo
to practise on: agents open pull requests here, CI checks them, and nothing
important can break.

```sh
npm ci
npm run check   # lint, typecheck and tests
```

Branches follow Gitflow: `master` is released code, `develop` is the
integration branch, and work arrives through `feature/*` pull requests into
`develop`.
