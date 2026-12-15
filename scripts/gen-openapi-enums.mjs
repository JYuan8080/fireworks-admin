#!/usr/bin/env node
/**
 * 从 OpenAPI 文档的 x-enum-varnames / x-enum-descriptions 生成可复用的枚举常量。
 *
 * 背景：
 *   @umijs/max-plugin-openapi 只会输出 `type LoginType = 10 | 20` 这类字面量联合，
 *   既不读取后端注入的扩展键，也无法通过 config 打开具名枚举（插件 schema 未暴露 enumStyle，
 *   且底层 @umijs/openapi 的 enumStyle: 'enum' 对数字枚举会生成 `{10="10"}` 非法语法）。
 *   于是业务侧只能手写魔数，后端改名/改值前端无感。
 *
 * 本脚本在 `max openapi` 之后运行，直接读取 spec 的扩展键，生成：
 *   export const LoginType = { PHONE_CODE: 10, PASSWORD: 20 } as const;
 *   export type LoginType = (typeof LoginType)[keyof typeof LoginType];
 *   export const LoginTypeLabels: Record<LoginType, string> = { ... };
 *
 * 用法：
 *   npm run openapi          # 已串联在 max openapi 之后
 *   node scripts/gen-openapi-enums.mjs   # 单独重新生成
 *
 * 文档地址默认与 config/config.ts 的 openAPI.schemaPath 一致，可用 OPENAPI_SCHEMA_PATH 覆盖。
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_FILE = resolve(projectRoot, 'src/constants/enums.gen.ts');
const SCHEMA_PATH =
  process.env.OPENAPI_SCHEMA_PATH || 'http://localhost:8080/v3/api-docs';

async function loadSchema(source) {
  if (/^https?:\/\//i.test(source)) {
    const response = await fetch(source);
    if (!response.ok) {
      throw new Error(
        `拉取 OpenAPI 失败：${response.status} ${response.statusText}`,
      );
    }
    return response.json();
  }
  return JSON.parse(await readFile(resolve(projectRoot, source), 'utf8'));
}

const IDENTIFIER_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

function toIdentifier(value, index) {
  if (typeof value === 'string' && IDENTIFIER_RE.test(value)) {
    return value;
  }
  const sanitized = String(value).replace(/[^A-Za-z0-9_$]/g, '_');
  return IDENTIFIER_RE.test(sanitized) ? sanitized : `V_${index}`;
}

function toLiteral(value) {
  if (typeof value === 'string') {
    return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  }
  return String(value);
}

function renderEnum(name, schema) {
  const values = schema.enum;
  const varnames = schema['x-enum-varnames'];
  const descriptions = schema['x-enum-descriptions'];

  if (!Array.isArray(varnames) || varnames.length !== values.length) {
    console.warn(`[enums] 跳过 ${name}：缺少等长的 x-enum-varnames`);
    return null;
  }

  const keys = values.map((_, index) => toIdentifier(varnames[index], index));
  const lines = [];

  if (Array.isArray(descriptions) && descriptions.length === values.length) {
    lines.push(`/** ${descriptions.join(' / ')} */`);
  } else {
    lines.push(`/** ${name} 枚举 */`);
  }

  lines.push(`export const ${name} = {`);
  values.forEach((value, index) => {
    const description = Array.isArray(descriptions)
      ? descriptions[index]
      : undefined;
    if (description) {
      lines.push(`  /** ${description} */`);
    }
    lines.push(`  ${keys[index]}: ${toLiteral(value)},`);
  });
  lines.push('} as const;');
  lines.push(`export type ${name} = (typeof ${name})[keyof typeof ${name}];`);

  if (Array.isArray(descriptions) && descriptions.length === values.length) {
    lines.push('');
    lines.push(`export const ${name}Labels: Record<${name}, string> = {`);
    values.forEach((_value, index) => {
      lines.push(
        `  [${name}.${keys[index]}]: ${toLiteral(descriptions[index])},`,
      );
    });
    lines.push('};');
  }

  return lines.join('\n');
}

async function main() {
  const schema = await loadSchema(SCHEMA_PATH);
  const schemas = schema?.components?.schemas ?? {};

  const blocks = Object.entries(schemas)
    .filter(([, item]) => Array.isArray(item?.enum) && item.enum.length > 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, item]) => renderEnum(name, item))
    .filter(Boolean);

  const header = [
    '// 此文件由 scripts/gen-openapi-enums.mjs 自动生成，请勿手动修改。',
    '// 重新生成：npm run openapi',
    `// 数据来源：${SCHEMA_PATH}`,
    '/* eslint-disable */',
    '/* tslint:disable */',
    '',
  ].join('\n');

  await mkdir(dirname(OUTPUT_FILE), { recursive: true });
  await writeFile(OUTPUT_FILE, `${header}\n${blocks.join('\n\n')}\n`, 'utf8');

  console.log(`[enums] 已生成 ${blocks.length} 个枚举 -> ${OUTPUT_FILE}`);
}

main().catch((error) => {
  console.error('[enums] 生成失败：', error);
  process.exitCode = 1;
});
