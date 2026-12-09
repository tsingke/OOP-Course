<div align="center">

# 面向对象程序设计 · 课程学习平台

**课程讲义、思维导图、复习总结、源代码、在线题库、题目解析、自查自测**

[![在线访问](https://img.shields.io/badge/在线访问-tsingke.github.io%2FOOP--Course-155EEF?style=flat-square&logo=github&logoColor=white)](https://tsingke.github.io/OOP-Course/)
[![题库](https://img.shields.io/badge/题库-321%20道-0EA5E9?style=flat-square)](https://tsingke.github.io/OOP-Course/#practice)
[![课件](https://img.shields.io/badge/课件-6%20章%20·%20499%20页-10B981?style=flat-square)](https://tsingke.github.io/OOP-Course/#library)
[![Release](https://img.shields.io/github/v/release/tsingke/OOP-Course?style=flat-square&label=Release&color=2EA44F)](https://github.com/tsingke/OOP-Course/releases)
[![授权](https://img.shields.io/badge/授权-课程学习使用-8B5CF6?style=flat-square)](#版权与致谢)

<img src="assets/screens/show-home.jpg?v=202612168" alt="面向对象程序设计课程学习平台首页" width="92%">

<sub>固定导航 · 单页切换 · 纯静态部署</sub>

</div>

## 这个平台解决什么问题

本平台将课程的课程讲义、思维导图、复习总结、源代码、在线题库进行了有机融合和梳理。平台就是一个课程世界！**打开浏览器就可以学习知识，答题演练**，不需要注册账号，也不需要安装其他任何软件。

面向对象程序设计课程学习平台包括：课程 6 章 499 页课件、321 道自测题、两版教材（第2版和第3版）源码与学习统计整合为一个纯静态单页应用。首页、课程资料、答题练习、学习统计、联系我们五个模块在同一文档内切换，顶部导航固定不重建。学习记录保存在本机浏览器，可随时导出备份。

## 核心特色

- **单页应用，零刷新切换**：品牌、导航与操作区固定，内容区原地切换；hash 路由直达任一模块，刷新后仍停留在原位置。
- **内置 PDF 阅读器**：桌面端左侧缩略图、移动端侧滑抽屉，连续滚动时按视口上下预加载；支持缩放、页码跳转、全屏演示与激光笔。线上 PDF 经线性化处理，按需分块（Range）流式加载，手机无需等整本课件下载完即可阅读首页。
- **完整的答题闭环**：单选点选即判、填空逐空校验、判断双按钮作答；答对自动跳题、答错停留解析。未作答锁定解析，作答后展示正确答案、知识点与拓展。
- **程序设计题深度呈现**：思路提示、参考实现、C++ 语法高亮、行号与复制下载，32 道含代码的题目附运行结果截图，点击可放大。
- **程序阅读专项**：23 道程序阅读题覆盖语言基础、函数、类与对象、运算符重载、继承、多态和动态内存；先读程序写结果，再核对参考输出与逐条解析。
- **统一六章顺序**：所有题型均按“第 1 章 面向对象及 C++ 概述 → 第 2 章 C++ 对 C 的改进和扩展 → 第 3 章 类和对象 → 第 4 章 类中数据的共享和保护 → 第 5 章 继承性 → 第 6 章 多态性”排列；章内按思维导图知识点先后排序，运算符重载、虚函数、纯虚函数与抽象类统一归入第 6 章。
- **专业分级解析**：选择题逐项分析 A/B/C/D，指出每个干扰项的具体错因；填空与判断题给出规则依据与易错点；程序设计题给出解题思路、关键实现、边界与复杂度；每题附具体使用示例或注意事项。
- **学习统计与专业导出**：完成度、正确率、连续学习天数、题型与难度分布；一键导出 JSON / CSV / Markdown，CSV 使用中文表头与 ✅ / ❌ 状态，Excel 打开不乱码。
- **十四套代码配色**：深色含深海、暗夜、北境、复古、东京夜、摩卡、石墨、森语、神奈川九套；浅色含浅色、纸张、日光、素雅、Xcode 五套。练习页代码块与教材源码共用，选择自动记忆。
- **五款浅色冷主题 × 深浅模式**：青衿 · 雾蓝、苍葭 · 薄荷、紫宸 · 藕荷、晴岚 · 天青、远山 · 青灰，与深浅色独立组合并自动记忆。
- **公式与 Markdown**：题干、选项、解析支持 `$…$`、`$$…$$` 公式与 Markdown 排版，由自托管 KaTeX 与 marked + DOMPurify 渲染。
- **全部资源自托管**：PDF.js、Prism、KaTeX、marked、DOMPurify 均放在仓库内，不依赖外部 CDN，校内网络与离线环境同样可用。

## 配色与主题

平台内置五款浅色冷主题与独立深色模式，切换后自动记忆。页面主色会同步驱动首页水泡、卡片色板、统计图、按钮与侧栏激活态；深色模式下自动切换为主题色玻璃质感。

<img src="assets/screens/show-themes.jpg?v=202612168" alt="五款页面主题与深色模式" width="100%">

| 主题 | 主色 | 气质 |
| :--- | :--- | :--- |
| 青衿 · 雾蓝 | `#3B6FD4` | 学术蓝，冷静克制 |
| 苍葭 · 薄荷 | `#1F9D8B` | 青碧绿，清爽 |
| 紫宸 · 藕荷 | `#7B5CC7` | 藕荷紫，典雅 |
| 晴岚 · 天青 | `#2F8FAE` | 天青蓝，通透 |
| 远山 · 青灰 | `#4F7F9E` | 远山灰蓝，低调 |

代码高亮另设 14 套主题，练习页代码块与教材源码工作台共用；随页面深浅模式自动切换，也可在「配色」菜单中手动选择，深浅两套偏好分别记忆。

<img src="assets/screens/show-code-themes.jpg?v=202612168" alt="代码主题示例：深海、暗夜、森语、浅色、纸张、Xcode" width="100%">

| 类型 | 主题 |
| :--- | :--- |
| 深色 9 套 | 深海、暗夜、北境、复古、东京夜、摩卡、石墨、森语、神奈川 |
| 浅色 5 套 | 浅色、纸张、日光、素雅、Xcode |

## 界面预览

<table>
  <tr>
    <td width="50%"><img src="assets/screens/show-home.jpg?v=202612168" alt="课程首页水泡与数据看板" width="100%"></td>
    <td width="50%"><img src="assets/screens/show-library.jpg?v=202612168" alt="课程资料库" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>课程首页</b> · 课程水泡与数据看板</sub></td>
    <td align="center"><sub><b>课程资料库</b> · 课件、导图、复习与源码</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="assets/screens/show-viewer.jpg?v=202612168" alt="PDF 阅读器" width="100%"></td>
    <td width="50%"><img src="assets/screens/show-present.jpg?v=202612168" alt="全屏演示模式" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>PDF 阅读器</b> · 缩略图（移动端侧滑）+ 连续滚动 + 视口懒加载</sub></td>
    <td align="center"><sub><b>全屏演示</b> · 单页适屏、键盘翻页、激光笔</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="assets/screens/show-practice.jpg?v=202612168" alt="选择题练习与答案解析" width="100%"></td>
    <td width="50%"><img src="assets/screens/show-program.jpg?v=202612168" alt="程序设计题参考代码与运行结果" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>选择题练习</b> · 即时判分与逐项解析</sub></td>
    <td align="center"><sub><b>程序设计题</b> · 参考代码与运行结果</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="assets/screens/show-stats.jpg?v=202612168" alt="学习统计" width="100%"></td>
    <td width="50%"><img src="assets/screens/show-contact.jpg?v=202612168" alt="联系我们" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>学习统计</b> · 完成度、正确率与题型分布</sub></td>
    <td align="center"><sub><b>联系我们</b> · 课程咨询、勘误与平台建议</sub></td>
  </tr>
</table>

**教材源码工作台**：全屏固定视口，章节与文件双栏导航可折叠；支持文件搜索、C++ 高亮、行号、文件行数与编码信息、复制、单文件下载与整包 ZIP。移动端目录改为侧滑抽屉，代码区始终占满屏幕。

<img src="assets/screens/show-code.jpg?v=202612168" alt="教材源码全屏工作台" width="100%">

## 题库与资料

| 题型 | 数量 | 呈现方式 |
| :--- | ---: | :--- |
| 单选题 | 131 | 题干可内嵌代码，选项即时判分 |
| 填空题 | 56 | 逐空校验，聚焦关键词与术语 |
| 判断题 | 78 | 易混概念辨析，答错进入错题本 |
| 程序阅读题 | 23 | 阅读完整程序，写出输出并核对逐条解析 |
| 程序设计题 | 33 | 思路提示、参考实现、32 张运行结果截图 |
| **合计** | **321** | 覆盖概念、语法、程序阅读与综合设计 |

课程资料共 12 项：

- 课件讲义 6 章，共 499 页
- 思维导图总结 1 份
- 期末复习综合指导 1 份
- 推荐阅读 2 项（教材封面、C++ 之父签名）
- 教材源码 2 套（第 2 版 9 章 141 文件、第 3 版 7 章 195 文件）

## 配套习题集

平台与《面向对象程序设计综合辅导与练习》配套：321 道题按六章与知识点编排，提供「答案解析版」与「学生练习版」两个 PDF——前者含完整解答与运行截图，后者隐藏解答，适合课堂练习与自测。

<table>
  <tr>
    <td width="50%"><img src="assets/screens/show-book-answer.jpg?v=202612168" alt="答案解析版封面" width="100%"></td>
    <td width="50%"><img src="assets/screens/show-book-student.jpg?v=202612168" alt="学生练习版封面" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>答案解析版</b> · 84 页，含完整解答与运行截图</sub></td>
    <td align="center"><sub><b>学生练习版</b> · 44 页，隐藏解答，适合课堂与自测</sub></td>
  </tr>
</table>

## 技术实现

| 能力 | 方案 | 实现要点 |
| :--- | :--- | :--- |
| 页面架构 | 原生 HTML / CSS / JavaScript | 单页视图切换、hash 路由、无框架无构建 |
| PDF 阅读 | 自托管 PDF.js | 线性化 PDF、Range 分块加载、视口懒加载、移动端缩略图抽屉 |
| 代码高亮 | 自托管 Prism | C++ 语法、行号、14 套代码配色、复制与下载 |
| 数学公式 | 自托管 KaTeX | 行内与独立公式，字体随仓库分发 |
| Markdown | marked + DOMPurify | 先解析再净化，代码块中的 `$` 与反斜杠不误解析 |
| 数据存储 | localStorage | 作答、收藏、主题与进度均在本机，可导出迁移 |
| 部署 | 静态托管 | GitHub Pages / 任意静态服务器 |

## 快速开始

仓库根目录即站点根目录，克隆后启动任意静态服务器即可：

```bash
git clone https://github.com/tsingke/OOP-Course.git
cd OOP-Course
python3 -m http.server 8080
```

浏览器打开 <http://localhost:8080>。无需 Node、无需构建、无需数据库。

也可以直接把仓库部署到任意静态托管平台，所有资源均使用相对路径。

## 部署

**GitHub Pages（当前线上）**

<https://tsingke.github.io/OOP-Course/>

推送 `main` 分支后自动发布，仓库根目录即站点根目录。

**Gitee 仓库（镜像）**

<https://gitee.com/tsingke/oop-course>

Gitee Pages 服务已全平台下线，暂无恢复时间；Gitee 仓库作为源码与内容镜像，线上站点仍以 GitHub Pages 为准。

**班级同步版（可选，非公开）**

带账号登录、跨设备同步与班级统计的版本由课程负责人私有部署；学生名单与数据库不进入本仓库。

## 目录结构

```text
.
├── index.html               # 单页应用入口：首页 / 资料 / 练习 / 统计 / 联系
├── assets/
│   ├── app.js               # 答题、统计、导出与公式渲染
│   ├── library.js           # 资料库、PDF 阅读器、源码浏览器
│   ├── styles.css           # 应用样式、深浅色与响应式
│   ├── nav.css / shell.js   # 固定导航与 hash 路由
│   ├── code.css / code-theme.js  # 代码高亮与 14 套代码主题
│   ├── katex/ marked/ purify/    # 自托管公式与 Markdown
│   ├── pdfjs/ prism/        # 自托管 PDF.js 与代码高亮
│   └── screens/             # README 与页面使用的界面截图
├── data/questions.json      # 321 题结构化题库
├── library/                 # 课件 PDF、导图、复习资料与源码
└── README.md
```

## 兼容性与性能

- 面向桌面端 Chrome、Edge、Safari、Firefox 设计，窄屏自动收起侧栏，保留核心阅读与答题能力。
- PDF 线性化后首屏只渲染当前窗口约 3 页，长文档滚动时按需补渲染。
- 题库、代码与公式资源全部本地化，不依赖外部 CDN；校内网络或断网环境下的本地部署同样可用。
- 作答记录写入 `localStorage`，不向任何第三方服务发送。

## 路线图

- [x] 单页应用、课程资料库、PDF 阅读器与全屏演示
- [x] 321 题题库、即时判分、错题本、收藏与学习统计
- [x] 按思维导图六章重排全部题型，统一知识点顺序
- [x] 五款配色、深浅模式、公式与 Markdown 渲染
- [x] JSON / CSV / Markdown 学习记录导出
- [x] Gitee 仓库镜像（Gitee Pages 服务已下线）
- [ ] 解析内容按知识点持续人工润色
- [ ] 班级同步版（私有部署）功能完善

## 参与与反馈

- 发现题干、选项、答案或解析有误，欢迎提交 [Issue](https://github.com/tsingke/OOP-Course/issues)，请注明题型、题号与判断依据。
- 课程咨询、教学合作与平台建议，可发送邮件至 <tsingke@sdnu.edu.cn>。
- 如果这个项目对你的课程学习或教学有帮助，欢迎点一个 ⭐ Star。

## 作者

**张庆科（Qingke Zhang）**

山东师范大学 · 计算机与人工智能学院

课程建设 · 平台设计 · 题库整理

[Email](mailto:tsingke@sdnu.edu.cn) · [GitHub](https://github.com/tsingke)

## 版权与致谢

本平台及开发的配套《面向对象程序设计综合辅导与练习》资料仅供课程学习使用。未经作者书面许可，不得用于商业出版、复制、发行或网络传播。

**版权所有 © 2026 张庆科 保留所有权利。**

特别感谢开源社区提供的 PDF.js、Prism、KaTeX、marked 与 DOMPurify。

欢迎大家star点赞，fork转发，非常感谢！🙏
