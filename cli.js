#!/usr/bin/env node
/**
 * devkit — 一个入口,覆盖日常文本处理。
 *
 * 子命令从独立工具归并而来,各自保留完整实现与测试。本文件只做分发。
 *
 *   devkit norm     文本编码/换行符规范化(原 text-norm)
 *   devkit codec    编解码 base64/hex/url(原 codec)
 *   ...
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const VERSION = '0.1.0';

const COMMANDS = {
  norm: { script: 'commands/norm.js', desc: '文本编码/换行符规范化' },
  diff: { script: 'commands/diff.js', desc: '文本/JSON 差异对比(unified/并排/JSON 路径)' },
  config: { script: 'commands/config.js', desc: '多格式配置检查(YAML/TOML/JSON/.env/INI)' },
  links: { script: 'commands/links.js', desc: 'Markdown 链接检查(死链/锚点/引用)' },
  audit: { script: 'commands/audit.js', desc: '发布前仓库体检(README/密钥/大文件/路径)' },
  changelog: { script: 'commands/changelog.js', desc: 'Conventional Commits 变更日志生成' },
  log: { script: 'commands/log.js', desc: '日志过滤/高亮(流式、级别/正则/时间窗)' },
  csv: { script: 'commands/csv.js', desc: 'CSV 分析(类型推断/列统计)' },
  sub: { script: 'commands/sub.js', desc: '字幕处理(SRT/VTT/LRC 解析互转、平移/缩放/校验)' },
};

const HELP = `devkit ${VERSION} — 零依赖开发者工具箱

用法:
  devkit <子命令> [参数...]
  devkit --list
  devkit <子命令> --help

子命令:
${Object.entries(COMMANDS).map(([k, v]) => `  ${k.padEnd(10)} ${v.desc}`).join('\n')}

每个子命令保持原工具的全部参数,直接透传。`;

function main(argv) {
  if (argv.length === 0 || argv[0] === '-h' || argv[0] === '--help') {
    console.log(HELP);
    return 0;
  }
  if (argv[0] === '--list') {
    for (const [k, v] of Object.entries(COMMANDS)) console.log(`${k}\t${v.desc}`);
    return 0;
  }
  if (argv[0] === '--version' || argv[0] === '-v') {
    console.log(VERSION);
    return 0;
  }
  const [cmd, ...rest] = argv;
  const entry = COMMANDS[cmd];
  if (!entry) {
    console.error(`未知子命令: ${cmd}\n\n${HELP}`);
    return 2;
  }
  const script = path.join(HERE, entry.script);
  const r = spawnSync(process.execPath, [script, ...rest], { stdio: 'inherit' });
  return r.status ?? 1;
}

process.exitCode = main(process.argv.slice(2));
