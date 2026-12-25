import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'yaml';
import { test } from 'node:test';

function validate(workflow, filename) {
    const job = Object.values(workflow.jobs).find((entry) =>
        entry.steps?.some((step) => step.run?.includes('yarn run build:prod'))
    );
    assert.ok(job, 'production build job exists');
    const steps = job.steps;
    const build = steps.findIndex((step) => step.run?.includes('yarn run build:prod'));
    const css = steps.findIndex((step) => step.run === 'yarn run validate:css');
    const contracts = steps.findIndex((step) => step.run?.includes('test:css:validator'));
    assert.ok(build >= 0 && css > build, 'strict CSS validation follows the production build');
    assert.ok(
        contracts > css && steps[contracts].run.includes('test:css:workflow'),
        'validator and workflow contracts execute'
    );
    assert.ok(!job['continue-on-error'], 'job failure is blocking');
    for (const index of [css, contracts]) {
        const step = steps[index];
        assert.ok(!step['continue-on-error'] && !step.if, 'validation cannot be bypassed');
        assert.doesNotMatch(step.run, /\|\|\s*(true|echo)|set\s+\+e/, 'commands cannot swallow failures');
    }
    const upload = steps.find((step) => step.uses?.startsWith('actions/upload-artifact@'));
    assert.match(upload.if, /steps\.css_validation\.outcome/, 'upload only runs after CSS validation actually ran');
    assert.match(upload.if, /'success'.*'failure'/, 'reports are retained on both success and failure');
    assert.doesNotMatch(upload.if, /always\(\)/, 'lint/build failures do not trigger misleading uploads');
    assert.ok(
        !steps.some((step) => /playwright|storybook:css/.test(step.run || '')),
        'strict validation does not install browsers or build test Storybook'
    );
    if (filename === 'on-pull.yml') {
        assert.ok(steps.findIndex((step) => step.run?.includes('yarn run size')) > css, 'size follows validation');
        assert.ok(
            workflow.jobs.test.steps.some((step) => step.run === 'yarn test'),
            'unit job runs compiled regressions'
        );
        assert.ok(
            !steps.some((step) => step.run?.includes('test:css:compiled')),
            'compiled tests are not repeated in the PR build job'
        );
    } else {
        const compiled = steps.findIndex((step) => step.run === 'yarn run test:css:compiled');
        assert.ok(compiled > css, 'release checks compiled regressions');
        for (const [index, step] of steps.entries())
            if (
                /create-github-app-token/.test(step.uses || '') ||
                /Configure push credentials/i.test(step.name || '') ||
                /\bgit push\b|\bnpm publish\b/.test(step.run || '')
            )
                assert.ok(index > compiled && index > contracts, 'credentials and publication follow validation');
    }
}
for (const filename of ['on-pull.yml', 'create-release.yml']) {
    const workflow = yaml.parse(readFileSync(new URL('../' + filename, import.meta.url), 'utf8'));
    test(filename + ' has blocking CSS gates before size or publication', () => validate(workflow, filename));
    test(filename + ' allows an unrelated step between build and validation', () => {
        const extended = structuredClone(workflow);
        const job = Object.values(extended.jobs).find((entry) =>
            entry.steps?.some((step) => step.run?.includes('yarn run build:prod'))
        );
        const build = job.steps.findIndex((step) => step.run?.includes('yarn run build:prod'));
        job.steps.splice(build + 1, 0, { name: 'Report build completion', run: 'echo Build complete' });
        validate(extended, filename);
    });
    for (const [name, mutate] of [
        [
            'validation before build',
            (steps) => {
                const index = steps.findIndex((step) => step.run === 'yarn run validate:css');
                steps.unshift(...steps.splice(index, 1));
            }
        ],
        [
            'missing validation',
            (steps) =>
                steps.splice(
                    steps.findIndex((step) => step.run === 'yarn run validate:css'),
                    1
                )
        ],
        [
            'ignored failure',
            (steps) => {
                steps.find((step) => step.run === 'yarn run validate:css')['continue-on-error'] = true;
            }
        ],
        [
            'conditional bypass',
            (steps) => {
                steps.find((step) => step.run === 'yarn run validate:css').if = 'false';
            }
        ],
        [
            'unconditional upload',
            (steps) => {
                steps.find((step) => step.uses?.startsWith('actions/upload-artifact@')).if = 'always()';
            }
        ]
    ])
        test(filename + ' rejects ' + name, () => {
            const broken = structuredClone(workflow);
            const job = Object.values(broken.jobs).find((entry) =>
                entry.steps?.some((step) => step.run?.includes('yarn run build:prod'))
            );
            mutate(job.steps);
            assert.throws(() => validate(broken, filename));
        });
}
test('source and artifact validation are chained without masking failure', () => {
    const pkg = JSON.parse(readFileSync(new URL('../../../package.json', import.meta.url), 'utf8'));
    assert.equal(
        pkg.scripts['validate:css'],
        'node scripts/validate-css.mjs --mode source && node scripts/validate-css.mjs --mode artifacts'
    );
    const vite = readFileSync(new URL('../../../vite.config.ts', import.meta.url), 'utf8');
    assert.equal(
        (vite.match(/scripts\/__tests__\/\*\*/g) || []).length,
        2,
        'Node contracts are excluded in normal and accessibility Vitest modes'
    );
});
