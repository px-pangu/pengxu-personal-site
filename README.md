# 彭栩 · 个人网站

> 电气工程及其自动化大一在读，AI Agent 工作流 / 嵌入式软硬件方向。
> 一个**单文件 HTML + PWA** 的九页个人简历站，零构建、零框架，浏览器打开即用。
> 仅两处可选云服务：Supabase 公开留言板、Umami 访问统计；不配置时自动退回本地模式。

[![HTML](https://img.shields.io/badge/HTML-single%20file-0ea5e9?style=flat-square)](index.html)
[![PWA](https://img.shields.io/badge/PWA-offline%20ready-6366f1?style=flat-square)](sw.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

## 站点一览

| 页 | 内容 |
|---|---|
| 首页 | 星云封面、对联、主题罗盘、音效开关、打字机叙事、常用工具链 |
| 关于 | 简介、简历下载、文档资料、生活影像 |
| 亮点 | 六格总览条（全校前三 / 6 项竞赛 / 10 个应用 / 2 个 MIT 仓库 / 2 张认证 / 29 篇内容）+ 六张成果卡 + 19 项工具链 |
| 经历 | 十个分类切换（独立开发 / 校园工作 / 项目工作 / 内容创作 / 课程 / 认证 / 竞赛…），默认全部展开 |
| 开源项目 | 两个 MIT 仓库：学习目标管理台、文章转知识卡片 |
| 竞赛 | 瑞萨杯拓新奖、新生杯一等奖、iCAN 省级三等奖、I2C 扫描实验台 |
| 能力 | 技能矩阵、工具链、教育背景、获奖与证书 |
| 创作 | 长文、读站笔记、作品集、AI 工作流库、碎语、自媒体 / 认知 / 思想中心 |
| 互动 | 公开留言板（Supabase，全站可见，站主后台回复）、友链、申请表单 |

其他细节：27 枚关键词标签按真实宽度均分断行；页尾圆钮点开全站导航（与顶部导航共用 `NAV_TREE`）；深浅双主题、响应式三档断点；四档视口（1366 / 1024 / 820 / 390）无横向溢出。

## 本地运行

```bash
git clone https://github.com/px-pangu/pengxu-personal-site.git
cd pengxu-personal-site
python -m http.server 8899
# 浏览器打开 http://localhost:8899
```

不需要 `npm install`，不需要构建。直接双击 `index.html` 也能看，但 Service Worker 需要 http 环境才能注册。

## 目录结构

```
.
├── index.html              # 主站：数据 / 结构 / 样式 / 交互都在这一个文件里
├── site-map.html           # 站点解剖图 · 可缩放、可追踪路径的完整交互版
├── sw.js                   # PWA 缓存、离线回退与版本管理
├── manifest.webmanifest    # 安装到桌面的名称 / 图标 / 主题色
├── robots.txt / sitemap.xml
├── library/                # 站内独立文档页
│   ├── ai-video-flow.html      AI 视频 · 八目录流水线
│   ├── ai-music-flow.html      AI 音乐 · 结构大纲到风格词
│   ├── gamma-ppt-flow.html     Gamma PPT · 一页一论点
│   ├── video-subtitle-guide.html
│   ├── ai-trend-brief.html     AI 趋势情报简报 · 15 页 PPT 重排
│   ├── enterprise-agents-research.html  企业智能体落地调研
│   ├── annual-review-2026.html  2026 个人年终总结 · 10 页幻灯重排长文
│   ├── xiyou-cultural-reader.html  西游记 · 东方神话绘卷文化读本（12 页翻阅 + PDF 下载）
│   ├── tongxue-liangyisui-notes.html  同学两亿岁 · 观后手记（原版 PDF 内嵌在线阅读 + 下载）
│   ├── story-of-your-life-notes.html  你一生的故事 · 私人阅读与展板文案（原版 PDF 内嵌在线阅读 + 下载）
│   ├── yuluo-xilou-notes.html  雨落西楼 · 西楼别序听读与展示文案（原版 PDF 内嵌在线阅读 + 下载）
│   ├── eda-prompt-workflow.html  嘉立创EDA × AI 自动画板 · 万能工作流模板与避坑笔记
│   ├── ai-changelog-2026-11-25_2026-12-24.html  AI 行业可核验变更日志（30 天窗口 · 可筛选检索）
│   ├── obsidian-ai-memory.html  Obsidian AI 记忆库配置方案（四类记忆 / 命名标签 / 读写纪律 / 初始化清单）
│   ├── jingweita-blueprint.html 大学四年工作台「经纬台」· 产品蓝图与信息架构方案（可交互开工确认单）
│   └── ...
├── projects/haowu-ji/      # 可交互演示 + 脱敏客服数据
│   ├── index.html              好物集门店演示（云端不可用时显示兜底数据）
│   ├── faq.html                store.json 的可检索阅读页
│   ├── store.json              公开副本已移除后台口令 / API Key
│   └── assets/*.svg            兜底数据的本地线稿图
├── supabase/guestbook.sql   # 留言板建表脚本（表 / RLS / 列级权限 / 欢迎语）
├── projects/qingchuanghui/ # 青创汇活动报名小程序 · 单文件网页演示版
├── projects/zhixuetang/    # 智学堂 · 全栈学习平台静态演示（Hash 路由、可子路径访问）
├── assets/                 # 照片、证书、文档、海报（brand/px-namecard.png 页脚个人名片）
└── icon-* / favicon*       # PWA 图标
```

## 设计与技术要点

- **单文件数据驱动**：`resume` 对象集中放简历数据，改一处，九个页面同步更新。
- **hash 路由**：`PX_PAGES` 管顶级页，`SUB_OWNER` 把子锚点映射回所属页，切页时唤醒 reveal 动画。
- **量化断行**：关键词标签先量真实宽度、模拟自然折行，再把总宽均分到每行，避免“首行满、末行剩两个”。
- **PWA**：`sw.js` 里的 `CACHE` 版本号必须在每次改版时递增，否则用户会看到旧缓存。
- **可访问性**：导航按钮带 `aria-expanded` / `aria-controls`，Esc 与点击外部均可关闭面板；`prefers-reduced-motion` 与打印样式有单独降级。

## 可选云服务

- **留言板（Supabase）**：在 Supabase 建项目，到 SQL Editor 执行 `supabase/guestbook.sql`，把 Project URL 与 `sb_publishable_...` 公钥填进 `index.html` 的 `supabase-url` / `supabase-anon-key` 两个 meta 即可。权限设计：匿名只能读公开列（`contact` 联系方式列仅站主在 Table Editor 可见）、只能插入，不能改删；回复由站主在 Table Editor 填 `reply` 列。未配置时留言板退回 `localStorage` 本地模式。
- **访问统计（Umami）**：`index.html` 的 `umami-host` / `umami-website-id` 两个 meta，hash 切页会自动计数；不填则完全不加载统计脚本。

## 部署

纯静态站点，把本目录作为站点根目录发布即可（GitHub Pages、Netlify 或任意静态托管）。

部署检查清单：

1. `sw.js` 的 `CACHE` 版本是否已经递增；
2. `sitemap.xml` 中的域名是否替换成实际域名；
3. 图标路径保持相对路径，不要改成根目录绝对路径（子目录部署会断）。

## License

[MIT](LICENSE) © 2026 彭栩（Peng Xu）。

代码与工作流文档按 MIT 开源；仓库中的个人照片、证书扫描件与简历 PDF 仅用于本站展示。
