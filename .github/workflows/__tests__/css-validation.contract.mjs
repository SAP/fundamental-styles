import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'yaml';
import test from 'node:test';

const selection =
    'yarn playwright test --config playwright.css.config.ts --project chromium --project firefox --project webkit --grep css-validation';
for (const filename of ['on-pull.yml', 'create-release.yml']) {
    test(filename + ' blocks post-build progress on CSS and browser validation', () => {
        const workflow = yaml.parse(readFileSync(new URL('../' + filename, import.meta.url), 'utf8'));
        const job = Object.values(workflow.jobs).find((entry) =>
            entry.steps?.some((step) => step.run?.includes('yarn run build:prod'))
        );
        assert.ok(job, 'workflow has a production build job');
        const steps = job.steps;
        const build = steps.findIndex((step) => step.run?.includes('yarn run build:prod'));
        const validation = steps.findIndex((step) => step.run?.includes('yarn run validate:css'));
        assert.ok(validation > build, 'CSS validation must follow build:prod in the same blocking job');
        assert.equal(validation, build + 1, 'CSS validation immediately follows the production build');
        const size = steps.findIndex((step) => step.run?.includes('yarn run size'));
        if (filename === 'on-pull.yml') assert.ok(size > validation, 'size follows CSS validation');
        const discovery = steps.findIndex((step) => step.run?.includes(selection + ' --list'));
        const execution = steps.findIndex((step) => step.run?.split('\n').some((line) => line.trim() === selection));
        assert.ok(
            discovery > build && execution > discovery,
            'identical three-engine selection is discovered then executed'
        );
        assert.ok(
            steps.some((step) => /playwright install.*chromium.*firefox.*webkit/.test(step.run || '')),
            'all engines installed'
        );
        assert.ok(
            steps.some((step) => step.run?.includes('storybook:css')),
            'owned test Storybook built'
        );
        assert.ok(
            steps.some((step) => /assert.*(?:count|discovery)|check.*(?:count|discovery)/i.test(step.run || '')),
            'frozen nonzero counts are asserted'
        );
        for (const index of [validation, discovery, execution]) {
            const step = steps[index];
            assert.ok(!step['continue-on-error'], 'gate cannot continue on error');
            assert.ok(
                !step.if || /^\$?\{?\{?\s*success\(\)\s*\}?\}?$/.test(step.if),
                'gate cannot be conditionally bypassed'
            );
            assert.doesNotMatch(step.run, /\|\|\s*(?:true|echo)|set\s+\+e/);
        }
        assert.ok(!job['continue-on-error'], 'job must propagate failure');
        const commands = steps.map((step) => step.run || '').join('\n');
        assert.match(commands, /css-findings\.test\.ts/, 'compiled regressions execute');
        assert.match(commands, /validate-css\.test\.mjs/, 'validator behavior contracts execute');
        assert.match(commands, /css-validation\.contract\.mjs/, 'workflow contracts execute');
        for (const [index, step] of steps.entries()) {
            if (
                /create-github-app-token/.test(step.uses || '') ||
                /Configure push credentials/i.test(step.name || '')
            ) {
                assert.ok(index > validation && index > execution, 'push credential setup follows both gates');
            }
            if (/\bgit push\b|\bnpm publish\b/.test(step.run || '')) {
                assert.ok(index > validation && index > execution, 'push/publish follow both gates');
                assert.doesNotMatch(step.if || '', /always\(|failure\(/, 'publication cannot run after gate failure');
            }
        }
        assert.ok(
            steps.some(
                (step) => step.uses?.startsWith('actions/upload-artifact@') && /failure\(|always\(/.test(step.if || '')
            ),
            'failure report is uploaded'
        );
    });
}
