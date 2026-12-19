# 仰望星空：最小游戏起步项目

建议默认 Godot 4.7 稳定版标准编辑器、2D、GDScript。没有 .NET 依赖，不需要先学习 Java。

1. 解压整个文件夹，打开 Godot 项目管理器，点击 Import/导入，选择 project.godot。
2. 按 F6 运行 Main.tscn，或按 F5 运行项目。Enter/空格开始，方向键移动圆形，碰到下落的矩形即失败，Enter/空格重开。
3. Main.tscn 只有一个 Main（Node2D）根节点，挂载 Main.gd。画面由 _draw 绘制，不包含额外的 Player、HUD 或素材文件。课程需要其它节点时，按该课说明自行创建。
4. 先找到 start_game、_process、_draw 各自负责什么。变量保存状态；函数组织步骤；缩进表示代码属于哪个函数或条件。enum 给 TITLE、PLAYING、OVER 三种状态起名。
5. 先把 SPEED 从 220 改成 180，运行对比，再恢复。每次只改一处。方向由 Input.get_vector 得到；这里是 Node2D 手动位移，距离=速度×delta。后续 CharacterBody2D 的 velocity 不再乘 delta。
6. 不认识的绘制、字体和引擎回调可暂时保留。这份项目是可阅读的完整示例；第四步迁移题仍需要你手写已经教过的逻辑，不要求背出尚未教的绘制框架。

## 首次自查（需要本人在 Godot 中实际完成）

- 打开无错误，开始前人物不移动、计时不增加；开始后可以移动且不越界。
- 主动碰一次矩形，确认显示失败、计时停止；重开至少三次，计时从0开始且旧障碍消失。
- 比较方向键水平与斜向移动，确认斜向不会明显加速。测试按键松开后停止。
- 修改一个已知值，保留修改前后的实际结果与版本号。没有实际运行时不要填写“通过”。

碰撞使用矩形扩大后包含圆心的简单近似，边缘会偏宽；后续课程再使用物理碰撞节点。本示例只演示短小游戏，没有音效、存档、复杂关卡或10分钟完整内容，这些由课程逐步完成。

## 与 AI 分工

可以请 AI 解释调用顺序、提出测试边界或评审小范围 diff。自己说明状态变化、修改核心逻辑、运行验证并提交小步修改。不要把 AI 的“看起来正确”当作执行证据。

## 验证范围与授权

随包示例已在 Godot 4.7.2 实测启动、方向输入、界限、碰撞和连续重开。网页练习记录的是你的自查，改完代码后请回到引擎复测；发布时按目标平台另做导出和验收。

代码、场景、几何图形为本课程原创，按 MIT 许可使用，许可见 LICENSE.txt。没有第三方贴图、字体文件或音频；运行时默认字体由 Godot 提供，发布时还须保留 Godot 及其第三方许可信息（见官方 complying_with_licenses 文档）。

官方参考：
https://docs.godotengine.org/en/stable/tutorials/2d/custom_drawing_in_2d.html
https://docs.godotengine.org/en/stable/classes/class_input.html
https://docs.godotengine.org/en/stable/tutorials/legal/complying_with_licenses.html
