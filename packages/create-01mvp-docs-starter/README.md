# create-01mvp-docs-starter

Scaffold a new docs site from the 01MVP Docs Starter template.

Template source: https://github.com/01mvp/01mvp-docs-starter

## Usage

```bash
npm create 01mvp-docs-starter@latest my-docs
# or
pnpm create 01mvp-docs-starter@latest my-docs
# or
yarn create 01mvp-docs-starter my-docs
# or
bunx create-01mvp-docs-starter@latest my-docs
```

## Mirror fallback

If GitHub is unreachable, the CLI retries with https://cnb.cool/01mvp/01mvp-docs-starter.

## Options

- `-f, --force` overwrite the target directory if it is not empty
- `-y, --yes` use defaults and skip prompts

## Publish (maintainers)

```bash
cd packages/create-01mvp-docs-starter
npm login
npm publish
```

Version bump:

```bash
npm version patch
npm publish
```
