import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const workflowPath = resolve(root, '.github/workflows/create-release.yml');
const prWorkflowPath = resolve(root, '.github/workflows/on-pull.yml');
const validatorPath = resolve(root, 'scripts/validate-storybook-pages-artifact.mjs');
const workflow = readFileSync(workflowPath, 'utf8');

function jobSection(name) {
    const marker = '\n    ' + name + ':\n';
    const start = workflow.indexOf(marker);
    if (start < 0) {
        return '';
    }

    const contentStart = start + marker.length;
    const remaining = workflow.slice(contentStart);
    const nextJob = remaining.search(/\n {4}[a-z][a-z0-9_-]*:\n/);
    return nextJob < 0 ? remaining : remaining.slice(0, nextJob);
}

function expectStepOrder(job, markers) {
    let previous = -1;
    for (const marker of markers) {
        const index = job.indexOf(marker);
        assert.notEqual(index, -1, 'missing Pages build step: ' + marker);
        assert.ok(index > previous, 'Pages build step is out of order: ' + marker);
        previous = index;
    }
}

test('Pages build keeps the latest-release gate and narrow build permissions', () => {
    const job = jobSection('pages_build');
    assert.notEqual(job, '', 'workflow must define pages_build');
    assert.match(job, /needs: create_release/);
    assert.match(job, /if: .*needs\.create_release\.outputs\.npmTag == 'latest'/);
    assert.match(job, /environment: ci/);
    assert.match(job, /contents: read\n {12}pages: read/);
    assert.match(job, /ref: main/);
    assert.ok(job.includes('NX_CLOUD_ACCESS_TOKEN: $' + '{{ secrets.NX_CLOUD_AUTH_TOKEN }}'));
    assert.ok(job.includes('NX_CLOUD_AUTH_TOKEN: $' + '{{ secrets.NX_CLOUD_AUTH_TOKEN }}'));
    const storybookStart = job.indexOf('- name: Run storybook:static build');
    const metadataStart = job.indexOf('- name: Regenerate component catalog with release version');
    assert.ok(storybookStart >= 0 && metadataStart > storybookStart);
    const storybookBuildStep = job.slice(storybookStart, metadataStart);
    assert.ok(storybookBuildStep.includes('              env:\n                  NX_CLOUD_ACCESS_TOKEN:'));
    assert.ok(storybookBuildStep.includes('NX_CLOUD_AUTH_TOKEN: $' + '{{ secrets.NX_CLOUD_AUTH_TOKEN }}'));
    assert.doesNotMatch(job.slice(0, storybookStart), /NX_CLOUD_(ACCESS_TOKEN|AUTH_TOKEN)/);
    assert.doesNotMatch(job.slice(metadataStart), /NX_CLOUD_(ACCESS_TOKEN|AUTH_TOKEN)/);
    assert.doesNotMatch(job, /contents: write|secrets\.GHACTIONS/);
    assert.match(workflow, /actions\/configure-pages@[a-f0-9]{40} # v6/);
    assert.match(workflow, /actions\/upload-pages-artifact@[a-f0-9]{40} # v5/);

    expectStepOrder(job, [
        'uses: actions/checkout@',
        'uses: ./.github/actions/nodejs',
        'STORYBOOK_BASE_HREF=fundamental-styles yarn run storybook:static',
        'run: yarn generate:ai-docs',
        'run: cp docs/component-catalog.json storybook-static/component-catalog.json',
        'node scripts/validate-storybook-pages-artifact.mjs storybook-static',
        'uses: actions/configure-pages@',
        'uses: actions/upload-pages-artifact@'
    ]);

    assert.match(job, /enablement: false/);
    assert.match(job, /path: storybook-static/);
    assert.doesNotMatch(workflow, /JamesIves\/github-pages-deploy-action/);
});

test('Pages deploy uses the official artifact deployment boundary', () => {
    const job = jobSection('pages_deploy');
    assert.notEqual(job, '', 'workflow must define pages_deploy');
    assert.match(job, /needs: pages_build/);
    assert.match(job, /pages: write\n {12}id-token: write/);
    assert.match(job, /name: github-pages/);
    assert.match(job, /steps\.deployment\.outputs\.page_url/);
    assert.match(job, /uses: actions\/deploy-pages@[a-f0-9]{40} # v5/);
});

test('Pages workflow contract test runs in pull-request CI', () => {
    const prWorkflow = readFileSync(prWorkflowPath, 'utf8');
    assert.match(prWorkflow, /node --test \.github\/workflows\/__tests__\/create-release-pages\.contract\.mjs/);
});

test('artifact validator enforces Storybook entry and generated catalog schema', async (t) => {
    const { validateStorybookPagesArtifact } = await import(pathToFileURL(validatorPath).href);
    assert.equal(typeof validateStorybookPagesArtifact, 'function');

    function withArtifact(prepare, verify) {
        const directory = mkdtempSync(resolve(tmpdir(), 'storybook-pages-'));
        try {
            prepare(directory);
            verify(directory);
        } finally {
            rmSync(directory, { recursive: true, force: true });
        }
    }

    function writeIndex(directory, content = '<!doctype html><title>Storybook</title>') {
        writeFileSync(resolve(directory, 'index.html'), content);
    }

    function writeCatalog(directory, catalog) {
        writeFileSync(resolve(directory, 'component-catalog.json'), JSON.stringify(catalog));
    }

    const validCatalog = {
        version: '0.42.2',
        packages: {
            'fundamental-styles': {
                name: 'Fundamental Styles',
                components: [{ id: 'button' }]
            }
        }
    };

    await t.test('rejects missing index.html', () => {
        withArtifact(
            (directory) => writeCatalog(directory, validCatalog),
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /index\.html/)
        );
    });

    await t.test('rejects empty index.html', () => {
        withArtifact(
            (directory) => {
                writeIndex(directory, '  ');
                writeCatalog(directory, validCatalog);
            },
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /index\.html/)
        );
    });

    await t.test('rejects a missing component catalog', () => {
        withArtifact(
            (directory) => writeIndex(directory),
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /component-catalog\.json/)
        );
    });

    await t.test('rejects an empty component catalog', () => {
        withArtifact(
            (directory) => {
                writeIndex(directory);
                writeFileSync(resolve(directory, 'component-catalog.json'), '  ');
            },
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /component-catalog\.json/)
        );
    });

    await t.test('rejects malformed catalog JSON', () => {
        withArtifact(
            (directory) => {
                writeIndex(directory);
                writeFileSync(resolve(directory, 'component-catalog.json'), '{');
            },
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /component-catalog\.json/)
        );
    });

    await t.test('rejects a catalog with no generated components', () => {
        withArtifact(
            (directory) => {
                writeIndex(directory);
                writeCatalog(directory, { version: '0.42.2', packages: { styles: { components: [] } } });
            },
            (directory) => assert.throws(() => validateStorybookPagesArtifact(directory), /component/)
        );
    });

    await t.test('accepts the generated styles catalog shape', () => {
        withArtifact(
            (directory) => {
                writeIndex(directory);
                writeCatalog(directory, validCatalog);
            },
            (directory) => assert.doesNotThrow(() => validateStorybookPagesArtifact(directory))
        );
    });
});
