# dsh-background

[English](README.md) | [中文](README.zh-CN.md)

DeepSeek Harness plugin: Background plugin. Supports local or online images/videos, and allows adjusting the opacity.

![Global](./image1.png)
![Demo](./image.png)
<video src="./1.mp4" controls width="100%"></video>

**Settings UI**
![Settings](./image2.png)

## Install

From the Web 插件 (Plugins) settings surface, search this repository and click
install, or from the CLI:

```sh
dsh plugin --profile <name> add github:cjz-wr/background-plugin
```

Replace `<name>` with your own profile, usually `web`, for example:

```sh
dsh plugin --profile web add github:cjz-wr/background-plugin
```


A newly installed bundle layer composes on the next process boot.

> **Build output is committed on purpose.** Git installs pull the repository as
> it is — nothing runs your `build` script. `lib/` is therefore committed so
> git/npm/tarball installs all work with zero build authorization; there is no
> `prepare` script. Rebuild locally with `npm run build` and commit the new
> `lib/` whenever `src/` changes.

> ⚠️ **Conflict only with builds that already compose this row.** The official DeepSeek Harness does NOT ship it — this bundle is a standalone add-on and installs cleanly into any profile. The one exception: this package was extracted from a repo whose `packages/bundle/web-app/cordis.patch.yml` already composes a row with the id `ui-background`. Mounting this bundle on top of such a build fails at boot with `duplicate loader entry id: ui-background`; install it into a profile that does not include that built-in row instead.

## Contents

- `src/` — TypeScript sources (Host gateway + client settings face).
- `cordis.patch.yml` — the `dsh.bundle` patch layer (one loader row).
- `lib/` — build output, committed (see note above).
- `node_modules/` — local SDK junction links, git-ignored (not needed by users).

## Build

```sh
npm run build
```

Requires the harness toolchain (typescript + tsdown) resolvable at build time;
the extracted folder links the SDK packages it peers on.
