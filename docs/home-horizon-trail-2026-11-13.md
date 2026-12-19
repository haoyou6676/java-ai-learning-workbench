# 首页「地平线与光轨」（2026-11-13）

## 决定

首页从「单栏居中、无插画」改为「地平线与光轨」夜景，日间为同构的晨光版本。标题采用用户选定的「仰望星空，开拓未抵之境」。用户否决的是 v1 原型的幼稚感与 v2 星图的原型感，不是星空主题本身；配色继续沿用《崩坏：星穹铁道》列车图的靛紫+金。

## 改动文件

- `dist/index.html`：重写首页结构。保留 `id="intent-form"`、`id="intent-goal"`、`id="intent-error"`、`id="intent-submit"`、`a.programming-entry.system-course-reference[href="/programming.html"]` 与 `content-prompts` 的 `data-learning-goal` 约定；`motion.css` 仍在首行，`landing.js`、`theme.js` 继续加载。移除 `explore.css`、`projects.css`、`home-night.css` 的引用。
- `dist/home.css`：新增。仅限首页，定义夜/日两套外观令牌、首屏、路线、账册、收束区与页脚；窄屏断点 980 / 760px。
- `dist/home-sky.js`：新增。WebGL2 天空着色器 + SVG 光轨覆盖层 + 指针跟随 + 外观过渡 + 减少动态效果处理 + 2D 兜底。文件顶部含纯函数自检，可直接 `node dist/home-sky.js`。
- `dist/assets/noto-serif-sc-home.woff2`：思源宋体子集，wght 380，按本页文案裁剪（335 字、662 字形、约 76KB），许可证 SIL OFL 见 `dist/assets/login-font-license.txt`。
- `PRODUCT.md`：品牌段落改记新首页与旧约束的撤销。
- `DESIGN.md`：新增「首页：地平线与光轨」一节，记色板、字体、布局与动效。

## 验证

- `node dist/home-sky.js`：灯与山脊、瞄准范围、光轨控制点、灯语通过。
- `node dist/theme.js`、`node dist/landing.js`：通过。
- `npm test`：全量通过（含编程入口顺序检查、54 节固定课、108 次本地执行）。
- 浏览器实测（Edge 无头，1440×900 / 1280×800 / 390×844，夜与日）：
  - 指针移动 700,800 → 1300,120 后，光轨终点从 (0.84, 0.16) 移到 (0.902, 0.126)；
  - 聚焦输入框后热度 0.55 → 0.995；
  - 示例按钮填入文案、提交后跳到 `explore.html` 并写入 `xingkong-learning-intent-v1`；
  - 首键盘焦点为「跳到主要内容」并显示焦点环。
- 截图：`output/home-v3/final-b-1440.png`、`final-1280.png`、`final-390.png`、`day-1440.png`。

## 已知限制

- 只在本机 Edge 与 RTX 5060 上验证；未在集显、低端安卓与 Safari 实测。无 WebGL2 时的 2D 兜底已写好但未在真实无 WebGL 浏览器中截图核对。
- 页面尚无自动化测试固化 DOM 约定以外的细节；若后续调整首屏结构，需同步 `programming.test.mjs` 的顺序断言与 `landing.js` 的 id。
- impeccable 检测器对 `Xingkong Serif Home` 报「字体不在 DESIGN.md」：README 已记录，检测器未读取到新增章节，属已知误报；其余为圆角、字号与色值的 advisory。
