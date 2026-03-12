# Huarun-Pre · 999抗病毒口服液 广州推广方案（网页版 PPT）

基于网页的演示文稿，支持键盘翻页与演讲逐字稿，便于后续在 **Huarun** 文件夹内直接修改与扩展。

## 项目结构

```
Huarun/
├── index.html          # 入口页，含全部幻灯片结构
├── css/
│   └── main.css        # 幻灯片样式与动画
├── js/
│   └── app.js          # 翻页逻辑与逐字稿数据
├── assets/
│   └── images/         # 实证截图（见下方说明）
│       └── README.md
└── README.md           # 本说明
```

## 使用方式

1. 用浏览器直接打开 `index.html` 即可演示。
2. **翻页**：底部按钮、键盘 `←` / `→` 或空格。
3. **演讲逐字稿**：点击底部「显示演讲逐字稿」可展开/收起。

## 图片资源

将以下三张图放到 `assets/images/` 下即可（文件名保持一致）：

- `f87149963d92b2f07432dc1e4b09491e.jpg` — 江南西 O2O 截图
- `d004a9a0f138c373a9fbf47b5d3f946f.jpg` — 天猫底价截图
- `cb40fa2325f272ba1fbd6424246e7a04.jpg` — 淘宝差评截图

缺图时会自动显示占位图，不影响演示。

## 后续修改建议

- **改文案/幻灯片**：编辑 `index.html` 中对应 `slide` 的 HTML。
- **改样式**：编辑 `css/main.css` 或 HTML 中的 Tailwind 类。
- **改逐字稿**：编辑 `js/app.js` 里的 `scripts` 对象。
- **增删页**：在 `index.html` 增删 `.slide`，并在 `js/app.js` 中同步修改 `totalSlides` 与 `scripts`。

所有内容均在 **Huarun** 文件夹内，无需依赖其他目录。
