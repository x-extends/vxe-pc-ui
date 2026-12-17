# 项目编写规范

本文件用于约束所有 AI 编码助手在本项目中的行为。执行任务时，先阅读本文件，再阅读目标位置附近的同类实现；现有代码与本文件存在差异时，先确认，不要擅自重构。

## 1. 项目概述

本项目是 Vxe UI 组件的官方源码仓库，基于 Vue 3 + TypeScript，核心能力依赖 `@vxe-ui/core`；构建产出 ESM（`es/`）、CJS（`lib/`）与 UMD（`dist/`、`lib/index.umd.js`）多套产物。

约定：

- `packages/` 下的组件库源码全部为 `.ts`，使用 render 函数实现，不含 `.vue`/`.tsx`；`.vue` 仅用于 `examples/` 本地调试。
- 组件共享能力沉淀在 `packages/ui/src/`（`comp`、`dom`、`utils`、`vn`、`log` 等），组件实现不要重复造轮子。

其他重要目录：

- `scripts/`：根目录构建、打包、清理相关的脚本；`build-config.js` 维护组件列表与构建开关，`build-modules.js` 为构建入口。
- 目录 dist、es、lib 为构建后自动生成的产物，不能修改和提交
- `packages_temp/` 为构建时的临时工作目录，由构建脚本自动创建与清理，不能手改、不能提交
- 依赖安装使用 `npm install --legacy-peer-deps`（对应 `npm run update`），避免 peer 依赖冲突
- 语言包以 `packages/language/zh-CN.ts` 为基准，其他语言通过 `npm run sync:i18n` 同步结构

## 2. 工作原则与改动边界

- 不确定需求、支持范围或 API 用法时先提问、先查证，不要臆测或编造。
- 改动前先说明将修改哪些文件、涉及哪些应用以及原因，再动手。
- 优先参考同组件、同功能或相邻目录的实现，保持目录、命名和代码风格一致。
- 只修改任务需要的文件，不做未要求的重构、升级、格式化或代码清理。
- 不删除、不重写与任务无关的代码，不顺手修复无关问题。
- 避免无必要地修改公开路由名称和路径；必须调整时评估旧链接兼容性，并按现有方式保留重定向。
- 不轻易改动公开 API 名称、组件名、全局配置键及语言包键名；确需调整时先评估向后兼容性。
- 新增或调整对外 API（props / emits / slots / methods / events）时，同步更新 `types/` 中的类型声明与注释；废弃项用 `@deprecated` 标注并保留兼容，不直接删除。
- 不把临时调试代码、`console` 输出或未完成的实验性改动带进 `packages/`。
- 生成代码后，简要说明改动内容、验证结果和潜在影响；未验证的项目要明确说明。

## 依赖约束

适用于 `packages/` 下的组件库源码：

- 仅允许引入以下第三方依赖：`vue`、`@vxe-ui/core`、`xe-utils`、`dom-zindex`。
- `xe-utils`、`dom-zindex` 属于 `@vxe-ui/core` 的依赖线，可按需直接引入；除此之外禁止引入任何其他第三方依赖。
- 禁止为组件库新增第三方依赖，也不要在 `package.json` 的 `dependencies` 中增加其他包；即使该包已在 `devDependencies` 中安装，也不能在 `packages/` 中引入。
- 需要新能力时优先使用原生 API、Vue API 或 `@vxe-ui/core` 已提供的方法；项目内复用使用相对路径引入 `packages/ui/src/` 下的共享工具。
- 确有引入新依赖的必要，先向维护者确认，不要自行安装或提交依赖变更。
- 以上约束仅针对 `packages/`；`examples/` 与 `scripts/` 可按需使用现有 devDependencies 中的包。

## 目录结构约定

```text
examples
  views 用于本地测试组件，每个组件一个目录用于本地调试（<Name>Test.vue）
  router 本地示例路由（/component/<name>）
packages
  tree 每个组件对应一个目录
    src
      tree.ts 当前组件实现（defineVxeComponent + render 函数）
      util.ts 如有，当前组件内部复用的函数或变量
      ...  如有，其他的子组件等
    index.ts 组件安装入口（install / dynamicApp.use / VxeUI.component）
  upload
  ...
  components.ts 全局组件注册与安装入口
  ui 全局配置与全局 API（setConfig 默认值、共享工具在 ui/src/）
  dynamics 动态组件应用
  language 各语言包（zh-CN 为基准）
styles
  components 组件的样式文件，每个组件对应一个样式文件
  all.scss 全量样式汇总入口
  base.scss / cssvar.scss / variable.scss 全局基础样式与变量
  helpers 样式复用工具（mixin、主题状态、定位等）
types
  components 组件的类型文件，每个组件对应一个类型文件
  ui 全局的一些类型定义（global-config 等）
  all.d.ts 全局类型汇总出口
scripts 存放组件库打包脚本
  build-config.js 组件列表与构建开关
  build-modules.js 构建入口
```

## 组件实现约定

- 组件在 `packages/<name>/src/<name>.ts` 中用 `defineVxeComponent({ ... })` 定义并默认导出，组件名使用 `Vxe` + PascalCase（如 `VxeDateRangePicker`）。
- 样式类前缀为 `.vxe-<name>`，状态 / 尺寸 / 主题统一使用 `is--*`、`size--*`、`theme--*` 类名。
- 组件 `props` 写中文注释，类型用 `PropType` 引用 `types/` 中的声明（如 `../../../types` 统一出口或 `types/components/<name>.d.ts`）；带全局默认值的项通过 `getConfig()` 读取，与 `packages/ui/index.ts` 的 `setConfig` 保持一致。
- 跨组件复用的工具放到 `packages/ui/src/`；仅当前组件内部使用的辅助函数或变量放到 `src/util.ts`；不要复制粘贴后各改一份。
- 需要输出告警 / 错误日志时，使用 `createComponentLog('<name>')` 生成的 `warnLog` / `errLog`；文案使用语言包 `vxe.*` 键，不写死中文提示。

## 新增或调整组件时的同步清单

- `packages/<name>/index.ts`：按现有组件入口模板实现安装逻辑（`Object.assign` + `install(app)` + `dynamicApp.use` + `VxeUI.component`），并导出 `VxeXxx`、别名与 default。
- `packages/<name>/src/<name>.ts`：组件实现，遵循上面的组件实现约定。
- `packages/components.ts`：`import` 组件、加入 `components` 注册数组，并在文件末尾 `export * from './<name>'`。
- `packages/ui/index.ts` 与 `types/ui/global-config.d.ts`：如组件有全局配置项，同步补充 `setConfig` 默认值与配置类型。
- `types/components/<name>.d.ts`：补齐组件类型声明（`VxeXxxProps`、`VxeXxxPropTypes`、`VxeXxxMethods`、`VxeXxxInstance` 等）；并在 `types/all.d.ts` 中导入与 `export *`。
- `scripts/build-config.js` 的 `componentList`：登记组件名，用于样式编译与 `vxe-<name>` 别名入口生成。
- `styles/components/<name>.scss`：新增样式，并在 `styles/all.scss` 中按现有顺序 `@use`。
- `examples/views/<name>/`：如提供本地调试示例，新增 `<Name>Test.vue` 并在 `examples/router/index.ts` 注册 `/component/<name>`、命名 `<Name>Test`。
- 语言包改动：在 `packages/language/zh-CN.ts` 中新增或调整键，再执行 `npm run sync:i18n` 同步到其他语言文件（不逐个手改其他语言）。
- 涉及编辑器标签或属性提示时，按现有方式同步 `helper/vetur/tags.json` 与 `helper/vetur/attributes.json`。

## 编码风格约定

- 遵循 `.eslintrc.js`：`plugin:vue/vue3-essential` + `@vue/standard` + `@vue/typescript/recommended`。
- 使用单引号、不写行尾分号、2 空格缩进、不留行尾空格、文件末尾保留换行；与相邻文件保持一致。
- 目录与文件名使用 kebab-case（`packages/date-range-picker`），导出组件常量使用 `Vxe` + PascalCase，全局配置键使用 camelCase。
- 子组件按现有方式拆到组件 `src/` 下，与主组件文件同级组织。
- `/* eslint-disable ... */` 仅在确有必要时按最小范围使用，不全局关闭规则，也不通过修改 `.eslintrc.js` 规避报错。

## 样式约定

- 使用 `@use` 引入，不使用 `@import`；优先复用 `styles/helpers/` 下的 mixin 与主题状态定义。
- 颜色、字号、间距、圆角等使用 `--vxe-ui-*` CSS 变量，不在组件样式里硬编码具体色值或尺寸。
- 组件样式文件与组件目录同名（`styles/components/<name>.scss`），新增组件不要漏掉 `styles/all.scss` 汇总。

## 检查与构建

编码规范以 eslint 规则为准，代码改动后，在受影响应用目录按需执行：

单组件 / 目录检查（以 tree 为例）：

```bash
./node_modules/.bin/eslint ./packages/tree/**
```

全量检查

```bash
npm run lint:es
```

本地示例调试

```bash
npm run serve
```

构建验证

```bash
npm run lib
```

- 编码规范严格以 eslint 为准，不执行其他格式检查命令。
- 只修正本次引入的问题，不为了通过检查而批量修改无关代码。
- 如果存在历史遗留错误，应区分本次错误与原有错误并如实说明。
- `npm run esfix` 会批量改写文件，仅在确认影响范围后按需执行。
- 项目暂无自动化测试脚本，改动需通过 eslint、本地示例（`npm run serve`）与构建（`npm run lib`）验证；未验证的内容要明确说明。
