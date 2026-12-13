# dsh-theme-xuanzhi（宋律 · 宣纸）

DeepSeek Harness **0.3** 的浅色主题，两层：一层 `--dsw-alias-*` 调色板覆盖，一层注入的样式。

- **颜色**：宣纸暖白 / 汝窑天青 / 朱砂（浅色）；深色不改，取宿主原值。
- **排版**：正文与标题用宋体（Noto Serif SC）。
- **尺度**：素石 4pt 间距梯子、两档圆角、四档行高、动效曲线、焦点环（`--sg-*`）。
- **语义**：引用块的窑铜左边框、加粗/斜体/列表标记的赭石、删除线朱砂、标题三档色。
- **微调**：正文宽度 900px、侧栏行高收紧、行内代码与表头黛青灰、代码框标题栏固定底色。
- **开关**：所有样式挂在 `html[data-songgrid-theme="on"]` 下，插件停用即全部失效。

## 相对 0.2 那版改了什么

0.3 提供了 `ctx.theme.overrideTokens()`：主题可以当成"叠在当前主题上的一层纸"，不需要被选中，也不需要记住选中状态。于是旧版里只为了"选一个主题"而存在的东西全部删掉了：

- 设置命名空间与 `Config`（宿主侧那半个插件）
- 设置页里的主题选择行（React 组件 + store）
- localStorage 与 settings 双写、明暗方案抢写防护
- 注册主题与 `setTheme` 切换

剩下的就是一句话：叠色 + 挂样式。`lib/index.js` 因此只剩一个空 `apply`。

0.3 的选择器适配只动了两处：

- markdown 根类从 `<hash>_markdown_…` 变成 `<hash>_markdown`，`[class*="_markdown_"]` 全部改为 `[class*="_markdown"]`；
- `.dshRemoteSidebarEntry` / `.dshRemoteAccountFooter` 在 0.3 已不存在，相关规则删除。

侧栏那几个哈希前缀（`wtg9ga_`、`wnFoaW_`、`GAkraW_`）在 0.3 与 0.2 完全一致，原选择器继续可用。

## 结构

```
lib/client.js      调色板覆盖表 + 五段样式（排版 / 尺度 / 图标 / 语义 / 微调）
lib/index.js       宿主侧空壳
cordis.patch.yml   把客户端层挂进 profile 树
```

## 安装

桌面版：插件页 →「添加插件」→「安装第三方插件」，指向本目录（或填包名 / 仓库地址）。

命令行：`dsh plugin --profile <name> add <path-or-package>`。

本地目录安装后 profile 里记的是 link/junction，因此**改完文件要在插件页把插件关掉再打开**（约 15–20 秒）才会重新加载客户端 bundle。

## 改颜色

只改 `lib/client.js` 里的 `TOKENS`。每项必须写成 `{ light, dark }` 两套值 —— 只给一个值时宿主会直接拒绝。深色想跟浅色一样就重复同一个值。

## 图标套件

样式里保留了 46 个 `.sg-icon-*` 工具类（mask + currentColor）。它们只在使用了这套 class 的自定义组件里显示，宿主界面不引用，属于备用件；不需要可以删掉 `ICON_CSS` 那一段。

## 上游与许可

- 上游：**dsh-theme-songgrid** v0.1.7 — https://github.com/yefengliu1/dsh-theme-songgrid，作者 yefengliu1，MIT
- 本仓库：个人定制版（宣纸浅色，去掉了夜墨深色变体），继续沿用 MIT，见 `LICENSE`（保留上游与本仓库两行版权）
