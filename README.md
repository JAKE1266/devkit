# devkit

> 零依赖开发者工具箱 —— **一个入口**，覆盖日常文本、配置、文档、日志处理。
>
> 全部项目索引（可按主题筛选、搜索）：<https://jake1266.github.io/portfolio-site/>

> **English quick start** — Zero-dependency Node.js (≥18) CLI bundling 9 everyday developer tools into one entry point:
> `devkit <command>` — `norm` (encoding/line-endings), `diff` (text/JSON diff), `config` (YAML/TOML/JSON/.env/INI validator & cross-format diff), `links` (Markdown broken-link checker), `audit` (pre-push repo audit), `changelog` (Conventional Commits release notes), `log` (log filter/highlight), `csv` (CSV stats), `sub` (SRT/VTT/LRC subtitle tools).
>
> ```bash
> git clone https://github.com/JAKE1266/devkit.git && cd devkit
> node cli.js --list                 # list all 9 subcommands
> node cli.js config check config.yaml
> ```
>
> 305 unit tests, MIT license. Full project index (searchable): https://jake1266.github.io/portfolio-site/

原本分散在各个独立仓库里的小工具，归并成一个命令：`devkit <子命令>`。

## 为什么归并

82 个单命令仓库，平均每个不到 200 行——数量稀释了注意力。
`devkit` 把它们收进一个入口，对外只呈现一个项目。

## 子命令

| 子命令 | 来源仓库 | 说明 |
|---|---|---|
| `devkit norm` | [text-norm](https://github.com/JAKE1266/text-norm) | 文本编码/换行符规范化(BOM、CRLF/LF、行尾空白) |
| `devkit diff` | [diff-lab](https://github.com/JAKE1266/diff-lab) | 文本/JSON 差异对比(unified/并排/JSON 路径) |
| `devkit config` | [conf-check](https://github.com/JAKE1266/conf-check) | 多格式配置检查(YAML/TOML/JSON/.env/INI) |
| `devkit links` | [md-linkcheck](https://github.com/JAKE1266/md-linkcheck) | Markdown 链接检查(死链/锚点/引用) |
| `devkit audit` | [repo-audit](https://github.com/JAKE1266/repo-audit) | 发布前仓库体检(README/密钥/大文件/路径) |
| `devkit changelog` | [git-changelog](https://github.com/JAKE1266/git-changelog) | Conventional Commits 变更日志 |
| `devkit log` | [log-sift](https://github.com/JAKE1266/log-sift) | 日志过滤/高亮(流式、级别/正则/时间窗) |
| `devkit csv` | [csv-lens](https://github.com/JAKE1266/csv-lens) | CSV 分析(类型推断/列统计) |
| `devkit sub` | [subtitle-toolkit](https://github.com/JAKE1266/subtitle-toolkit) | 字幕处理(SRT/VTT/LRC 解析互转、平移/缩放/校验) |

## 快速开始

```bash
git clone https://github.com/JAKE1266/devkit.git
cd devkit
node cli.js --list
node cli.js config check config.yaml
node cli.js audit .
```

## 用法

```bash
devkit <子命令> [参数...]
devkit --list            # 列出所有子命令
devkit <子命令> --help   # 子命令自己的帮助(参数完全透传)
```

每个子命令保持原工具的全部参数与退出码。

## 文件结构

```
devkit/
├── cli.js              统一入口(分发子命令)
├── commands/           各子命令的 CLI
│   ├── norm.js  diff.js  config.js  links.js  audit.js
│   ├── changelog.js  log.js  csv.js
├── lib/                子命令共用的实现
└── test/
```

## 测试

```bash
npm test
```

9 个子命令的测试全部随原仓库迁移，共 20 个测试文件、305 项测试。

## License

MIT
