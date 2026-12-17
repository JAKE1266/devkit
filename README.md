# devkit

> 零依赖开发者工具箱 —— **一个入口**，覆盖日常文本处理。

原本分散在各个独立仓库里的小工具，归并成一个命令：`devkit <子命令>`。

## 为什么归并

82 个单命令仓库，平均每个不到 200 行——数量稀释了注意力，没人会在 80 个
「零依赖 XX 工具」里挑一个看。`devkit` 把它们收进一个入口，对外只呈现一个项目。

## 子命令

| 子命令 | 来源仓库 | 说明 |
|---|---|---|
| `devkit norm` | [text-norm](https://github.com/JAKE1266/text-norm) | 文本编码 / 换行符规范化：BOM、CRLF/LF、行尾空白、Tab |

更多子命令陆续归并（`codec`、`wordwrap`、`cjktable`、`emoji`、`hexview`、`checksum`…）。

## 快速开始

```bash
git clone https://github.com/JAKE1266/devkit.git
cd devkit
node cli.js --list
node cli.js norm inspect README.md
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
├── commands/
│   └── norm.js         text-norm 的 CLI
├── lib/                子命令共用的实现
└── test/
```

## 测试

```bash
npm test
```

44 项测试（5 分发 + 18 detect + 21 normalize）。

## License

MIT
