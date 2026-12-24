import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const matrix = JSON.parse(readFileSync(new URL('./matrix.json', import.meta.url), 'utf8'));
const reportPath = process.argv[2];
assert.ok(reportPath, 'usage: node tests/css/assert-discovery.mjs <Playwright JSON report> [new receipt path]');
const raw = readFileSync(reportPath);
const report = JSON.parse(raw);
assert.deepEqual(report.errors, [], 'discovery/setup errors block acceptance');
const cases = [];
function visit(suite) {
    for (const spec of suite.specs || [])
        for (const entry of spec.tests || []) {
            assert.ok(spec.title.includes(matrix.filter), 'every selected case has the frozen label');
            assert.equal(entry.expectedStatus, 'passed', 'required cases cannot be marked skipped or expected failure');
            assert.ok(
                !entry.annotations.some((item) => item.type === 'skip' || item.type === 'fixme'),
                'required cases are executable'
            );
            cases.push({ project: entry.projectName, title: spec.title, file: spec.file.split('/').at(-1) });
        }
    for (const child of suite.suites || []) visit(child);
}
for (const suite of report.suites) visit(suite);
assert.equal(
    new Set(cases.map((item) => item.project + '/' + item.title)).size,
    cases.length,
    'project/title identity is unique'
);
assert.deepEqual([...new Set(cases.map((item) => item.project))].sort(), [...matrix.projects].sort());
const counts = {};
for (const project of matrix.projects) {
    const selected = cases.filter((item) => item.project === project);
    assert.equal(selected.length, matrix.expectedPerProject);
    const files = {};
    for (const item of selected) files[item.file] = (files[item.file] || 0) + 1;
    assert.deepEqual(files, matrix.expectedBySpec);
    counts[project] = selected.length;
}
const result = {
    reportPath,
    reportSha256: createHash('sha256').update(raw).digest('hex'),
    counts,
    total: cases.length,
    cases
};
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(result, null, 2), { flag: 'wx' });
console.log(JSON.stringify({ counts, total: cases.length }));
