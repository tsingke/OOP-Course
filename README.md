<div align="center">

# 面向对象程序设计 · 课程学习平台

**课程资料 · 在线练习 · 学习统计 · 答疑反馈，一站式课程学习平台**

[![在线访问](https://img.shields.io/badge/在线访问-tsingke.github.io%2FOOP--Course-155eef)](https://tsingke.github.io/OOP-Course/)
[![题库](https://img.shields.io/badge/题库-223%20道-0ea5e9)](https://tsingke.github.io/OOP-Course/#practice)
[![课件](https://img.shields.io/badge/课件-6%20章%20%C2%B7%20499%20页-10b981)](https://tsingke.github.io/OOP-Course/#library)
[![资料](https://img.shields.io/badge/资料-12%20项-f59e0b)](https://tsingke.github.io/OOP-Course/#library)
[![主题](https://img.shields.io/badge/配色-4%20款%20%C2%B7%20深浅模式-8b5cf6)](https://tsingke.github.io/OOP-Course/)

**课程建设：张庆科（tsingke@sdnu.edu.cn）· 山东师范大学**

</div>

![课程首页](assets/screens/show-home.jpg)

## 目录

- [项目简介](#项目简介)
- [核心特色](#核心特色)
- [界面预览](#界面预览)
- [题库与资料](#题库与资料)
- [功能详情](#功能详情)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [部署](#部署)
- [目录结构](#目录结构)
- [数学公式与 Markdown](#数学公式与-markdown)
- [版权与联系](#版权与联系)

## 项目简介

面向对象程序设计课程学习平台，把课程讲义、思维导图、复习指导、教材源码与在线练习整合为一个纯静态站点。五个模块在同一页面内切换，顶部导航始终固定，不刷新、不跳页：

| 模块 | 内容 |
| --- | --- |
| **首页** | 课程介绍、章节目录、数据看板（雷达图 / 题型分布 / 章节篇幅） |
| **课程资料** | 课件讲义、思维导图、复习总结、范例代码、推荐阅读 |
| **答题练习** | 单选、填空、判断、程序设计四类题型，即时判分与解析 |
| **学习统计** | 完成度、正确率、连续学习、题型与难度分布 |
| **联系我们** | 课程咨询、习题勘误、平台建议与反馈表单 |

无需注册登录，打开浏览器即可使用；进度保存在本机浏览器，可随时导出备份。

## 核心特色

- **固定导航的单页应用**：品牌左、菜单居中、操作右；内容区原地切换，导航不重建。
- **课程资料库**：6 章课件（499 页）内置 PDF 阅读器——左侧页面缩略图、右侧连续滚动、按需渲染，支持全屏演示与激光笔。
- **真实的代码体验**：教材源码逐文件浏览，C++ 语法高亮、行号、深海 / 暗夜 / 浅色三套代码配色，复制与整包下载。
- **完整答题闭环**：答对自动跳题、答错停留解析；未作答锁定解析，作答后展示知识点、答案分析与范例拓展。
- **程序题深度呈现**：思路提示、参考实现高亮代码、32 道题运行结果截图，点击可放大。
- **四款配色主题**：青衿 · 学术蓝、苍葭 · 青碧、缃叶 · 秋金、紫宸 · 紫微，与深浅模式独立组合，选择自动记忆。
- **数学公式与 Markdown**：自托管 KaTeX + marked，题干、选项、解析支持 `$…$`、`$$…$$` 公式与 Markdown 排版。
- **专业导出**：学习记录一键导出 JSON / CSV / Markdown；CSV 中文表头与题型，Markdown 含概览、分题型统计与答题明细。
- **零依赖纯静态**：HTML / CSS / JavaScript，无构建步骤、无第三方运行时，可直接托管在 GitHub Pages、Gitee Pages 或任意静态服务器。

## 界面预览

| 课程首页 | 课程资料库 |
| --- | --- |
| ![课程首页](assets/screens/show-home.jpg) | ![课程资料库](assets/screens/show-library.jpg) |

| PDF 阅读器（缩略图 + 连续滚动） | 全屏演示与激光笔 |
| --- | --- |
| ![PDF 阅读器](assets/screens/show-viewer.jpg) | ![全屏演示](assets/screens/show-present.jpg) |

| 选择题练习 | 程序设计题（代码 + 运行结果） |
| --- | --- |
| ![选择题练习](assets/screens/show-practice.jpg) | ![程序设计题](assets/screens/show-program.jpg) |

| 学习统计 | 联系我们 |
| --- | --- |
| ![学习统计](assets/screens/show-stats.jpg) | ![联系我们](assets/screens/show-contact.jpg) |

**教材源码浏览器**：章节与文件双栏导航，支持文件搜索、行号、复制与单文件下载。

![源码浏览器](assets/screens/show-code.jpg)

## 题库与资料

| 题型 | 数量 | 说明 |
| --- | --- | --- |
| 单选题 | 100 | 概念、语法与程序阅读，题干内嵌代码高亮展示 |
| 填空题 | 30 | 逐空校验，聚焦关键词与术语 |
| 判断题 | 60 | 易混概念辨析，答错自动进入错题本 |
| 程序设计题 | 33 | 思路提示、参考实现、32 张运行结果截图 |
| **合计** | **223** | |

课程资料共 12 项：

- 课件讲义 6 章，共 499 页
- 思维导图总结 1 份
- 期末复习综合指导 1 份
- 推荐阅读 2 项（教材封面、C++ 之父签名）
- 教材源码 2 套（第 2 版 9 章 141 文件、第 3 版 7 章 195 文件）

## 功能详情

**答题**

- 单选点选即判、填空逐空校验、判断双按钮作答；答对约 1 秒后自动进入下一题，答错停留本页。
- 未作答时解析按钮禁用；作答后自动展开答案、知识点、解析与拓展。
- 题号导航按作答状态着色，点击直达；支持搜索、难度筛选、随机 20 题、错题本与收藏。
- 键盘：`←` `→` `↑` `↓` 切题，`Enter` 下一题，`A–D` 选择，`F` 收藏。

**资料阅读**

- PDF 阅读器：左侧缩略图、右侧连续滚动、滚动停止后按需渲染当前页；支持缩放、页码跳转、全屏演示与激光笔（快捷键 `L`）。
- 全屏演示：单页适屏、方向键 / 空格翻页、工具栏自动隐藏。
- 图片资料：工具栏含缩放、下载与说明，点击空白关闭。
- 源码浏览器：章节 + 文件列表、文件搜索、C++ 高亮、行号、复制、单文件下载与整包 ZIP。

**统计与导出**

- 完成度环、正确率、连续学习天数、题型 / 难度分布、最近作答。
- 导出 JSON / CSV / Markdown；CSV 使用中文表头与题型，结果列带 ✅ / ❌ 状态，Excel 打开不乱码。

## 技术栈

| 能力 | 实现 |
| --- | --- |
| 页面架构 | 原生 HTML / CSS / JavaScript，单页视图切换与 hash 路由 |
| PDF 阅读 | 自托管 PDF.js，线性化 PDF + Range 流式加载 + 按需渲染 |
| 代码高亮 | 自托管 Prism（C++），三套代码配色 |
| 数学公式 | 自托管 KaTeX（含字体），支持行内与独立公式 |
| Markdown | marked + DOMPurify 安全净化 |
| 数据存储 | localStorage（作答、收藏、主题、导出） |
| 部署 | GitHub Pages / Gitee Pages / Docker（NAS 完整版） |

所有第三方库均自托管于 `assets/`，不依赖外部 CDN，离线与校内网络环境同样可用。

## 快速开始

```bash
# 仅预览静态站点
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

- `index.html`：平台入口（首页、资料库、练习、统计、联系单页切换）
- `library.html`、`practice.html`、`contact.html`、`home.html`：内容模块源文件（构建时合并进 `index.html`）

重新生成发布目录：

```bash
./scripts/build_pages.sh
```

脚本会同步页面与资源到 `docs/`、生成 PDF 缩略图与知识库清单、线性化 PDF，并写入站点。

## 部署

**GitHub Pages（已上线）**

<https://tsingke.github.io/OOP-Course/>

- 仓库根目录即站点根目录，所有资源使用相对路径。
- 更新后推送 `docs/` 所在仓库的 `main` 分支。

**Gitee Pages（镜像）**

- 计划部署地址：`https://tsingke.gitee.io/oop-course/`
- 部署步骤见 [GITEE部署说明.md](GITEE部署说明.md)。

**NAS 完整版**

带账号登录、作答跨设备同步与班级统计的完整版部署在校内 NAS，由课程负责人管理；公开仓库仅包含静态站点，不含学生名单与数据库。

## 目录结构

```
.
├── index.html               # 平台入口（单页应用）
├── assets/
│   ├── styles.css           # 应用样式与深浅色
│   ├── app.js               # 答题、统计、导出、公式渲染
│   ├── library.js           # 资料库、PDF 阅读器、代码浏览器
│   ├── landing.css          # 首页与知识库视觉
│   ├── nav.css / shell.js   # 全站固定导航与路由
│   ├── code.css / code-theme.js  # 代码高亮与三套配色
│   ├── katex/ marked/ purify/    # 自托管公式与 Markdown
│   ├── pdfjs/ prism/        # 自托管 PDF.js 与代码高亮
│   └── screens/             # 界面截图
├── data/questions.json      # 223 题结构化题库
├── library/                 # 课件、导图、复习、源码等源资料
├── scripts/                 # 题库生成、资料构建、发布脚本
├── docs/                    # GitHub Pages 发布目录
└── README.md
```

## 数学公式与 Markdown

题干、选项、解析、拓展与资料说明支持：

- 行内公式：`$E=mc^2$`、`\(\frac{\pi}{4}\)`
- 独立公式：`$$\int_0^1 x^2\,dx$$`、`\[ ... \]`
- Markdown：标题、列表、粗体、表格、引用、代码块与链接

公式使用 KaTeX 渲染，Markdown 经 marked 解析并由 DOMPurify 净化；代码块内的 `$` 与反斜杠不会被误解析。

## 版权与联系

本平台及配套《面向对象程序设计综合辅导与练习》资料仅供课程学习使用。未经作者书面许可，不得用于商业出版、复制、发行或网络传播。

**版权所有 © 2026 张庆科 保留所有权利。**

- 课程建设：张庆科（tsingke@sdnu.edu.cn）· 山东师范大学
- 在线反馈：<https://tsingke.github.io/OOP-Course/#contact>

如果这个项目对课程学习有帮助，欢迎点一个 ⭐ Star。
