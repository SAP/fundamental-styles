import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const workflow = readFileSync(resolve(root, '.github/workflows/create-release.yml'), 'utf8');

function jobSection(name) {
    const marker = '\n    ' + name + ':\n';
    const start = workflow.indexOf(marker);
    assert.notEqual(start, -1, 'workflow must define ' + name);
    const remaining = workflow.slice(start + marker.length);
    const nextJob = remaining.search(/\n {4}[a-z][a-z0-9_-]*:\n/);
    return nextJob < 0 ? remaining : remaining.slice(0, nextJob);
}

function stepSection(job, name) {
    const marker = '- name: ' + name + '\n';
    const start = job.indexOf(marker);
    assert.notEqual(start, -1, 'create_release must define step: ' + name);
    const remaining = job.slice(start + marker.length);
    const nextStep = remaining.search(/\n {12}- /);
    return nextStep < 0 ? remaining : remaining.slice(0, nextStep);
}

const releaseJob = jobSection('create_release');

test('release workflow does not use the fundamental-bot credentials', () => {
    for (const secret of ['GHACTIONS', 'GH_NAME', 'GH_EMAIL']) {
        assert.doesNotMatch(workflow, new RegExp('secrets\\.' + secret + '\\b'), 'must not use secrets.' + secret);
    }
});

test('release job runs in the restricted release environment and is queued', () => {
    assert.match(releaseJob, /\n {8}environment: release\n/);
    assert.match(
        workflow,
        /\nconcurrency:\n {4}group: create-release-\$\{\{ github\.ref \}\}\n {4}cancel-in-progress: false\n/
    );
});

test('checkout keeps no credentials and commits use the app identity', () => {
    const checkout = stepSection(releaseJob, 'Fetch from origin repo');
    assert.match(checkout, /persist-credentials: false/);
    assert.doesNotMatch(checkout, /\btoken:/);
    assert.match(releaseJob, /name: sap-fundamental-release\[bot\]\n/);
    assert.match(releaseJob, /email: 370717761\+sap-fundamental-release\[bot\]@users\.noreply\.github\.com\n/);
});

test('GitHub App token is pinned, scoped and created right before the first push', () => {
    const tokenStep = stepSection(releaseJob, 'Create GitHub App token');
    assert.match(tokenStep, /uses: actions\/create-github-app-token@[0-9a-f]{40} /);
    assert.match(tokenStep, /client-id: \$\{\{ secrets\.RELEASE_APP_CLIENT_ID \}\}/);
    assert.match(tokenStep, /private-key: \$\{\{ secrets\.RELEASE_APP_KEY \}\}/);
    assert.match(tokenStep, /repositories: fundamental-styles\n/);
    assert.match(tokenStep, /permission-contents: write\n/);
    assert.equal([...tokenStep.matchAll(/permission-[a-z-]+:/g)].length, 1, 'token must request only contents');
    assert.doesNotMatch(tokenStep, /\bif:|app-id:/);

    const credentialsStep = stepSection(releaseJob, 'Configure push credentials');
    assert.match(credentialsStep, /APP_TOKEN: \$\{\{ steps\.appToken\.outputs\.token \}\}/);
    assert.doesNotMatch(credentialsStep, /\bif:/);

    const tokenIndex = releaseJob.indexOf('- name: Create GitHub App token');
    const credentialsIndex = releaseJob.indexOf('- name: Configure push credentials');
    const pushIndexes = [...releaseJob.matchAll(/git push/g)].map((match) => match.index);
    assert.ok(tokenIndex < credentialsIndex, 'token must be created before configuring push credentials');
    assert.ok(pushIndexes.length >= 3, 'release, hotfix sync and hotfix branch cleanup must push');
    assert.ok(
        pushIndexes.every((index) => index > credentialsIndex),
        'every git push must come after the push credentials'
    );
    assert.ok(tokenIndex > releaseJob.indexOf('run: yarn run build:prod'), 'token must be created after the build');
});

test('GitHub release uses the default workflow token', () => {
    assert.match(stepSection(releaseJob, 'Create Release'), /GH_TOKEN: \$\{\{ secrets\.GITHUB_TOKEN \}\}/);
});
