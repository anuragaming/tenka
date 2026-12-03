'use strict';

/**
 * esm-transpiler.js
 * Chuyển đổi cú pháp ES Module chuẩn (import / export) của các file engine sang mã JS thường
 * để chạy cô lập trong từng vm.Context (Node.js) hoặc sandbox test trình duyệt mà không cần cờ experimental.
 */

function stripQuery(spec) {
    const q = spec.indexOf('?');
    return q >= 0 ? spec.slice(0, q) : spec;
}

function resolveModulePath(fromPath, spec) {
    const clean = stripQuery(spec);
    const baseParts = fromPath.split('/').slice(0, -1);
    for (const part of clean.split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') baseParts.pop();
        else baseParts.push(part);
    }
    return baseParts.join('/');
}

function transpileESM(source) {
    const exportedNames = [];
    const lines = source.split(/\r?\n/);
    const out = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        // import * as Foo from './bar.js'
        let m = line.match(/^\s*import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s+['"]([^'"]+)['"]\s*;?\s*$/);
        if (m) {
            out.push(`const ${m[1]} = __import(${JSON.stringify(m[2])});`);
            continue;
        }

        // import { a, b as c } from './bar.js'
        m = line.match(/^\s*import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]\s*;?\s*$/);
        if (m) {
            const bindings = m[1].split(',').map(s => s.trim()).filter(Boolean).map(item => {
                const asMatch = item.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/);
                return asMatch ? `${asMatch[1]}: ${asMatch[2]}` : item;
            }).join(', ');
            out.push(`const { ${bindings} } = __import(${JSON.stringify(m[2])});`);
            continue;
        }

        // export { a, b };
        m = line.match(/^\s*export\s+\{([^}]+)\}\s*;?\s*$/);
        if (m) {
            for (const item of m[1].split(',').map(s => s.trim()).filter(Boolean)) {
                const asMatch = item.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/);
                if (asMatch) exportedNames.push([asMatch[2], asMatch[1]]);
                else exportedNames.push([item, item]);
            }
            out.push('');
            continue;
        }

        // export async function foo(...) / export function foo(...) / export class Foo / export const|let|var foo
        m = line.match(/^(\s*)export\s+(async\s+function|function|class|const|let|var)\s+([A-Za-z_$][\w$]*)(.*)$/);
        if (m) {
            exportedNames.push([m[3], m[3]]);
            out.push(`${m[1]}${m[2]} ${m[3]}${m[4]}`);
            continue;
        }

        out.push(line);
    }

    for (const [expName, localName] of exportedNames) {
        out.push(`__exports[${JSON.stringify(expName)}] = ${localName};`);
    }
    return out.join('\n');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { stripQuery, resolveModulePath, transpileESM };
} else {
    globalThis.__EsmTranspiler = { stripQuery, resolveModulePath, transpileESM };
}
