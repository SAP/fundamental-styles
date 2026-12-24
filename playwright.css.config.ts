import { defineConfig, devices } from '@playwright/test';
import { join, resolve } from 'node:path';

const evidence = process.env.CSS_EVIDENCE_DIR;
if (!evidence) throw new Error('Allocate a new external run directory and set CSS_EVIDENCE_DIR before execution.');

export default defineConfig({
    testDir: './tests/css',
    testMatch: '**/*.spec.ts',
    forbidOnly: true,
    retries: 0,
    workers: 1,
    timeout: 30_000,
    outputDir: join(evidence, 'artifacts'),
    reporter: [['list'], ['json', { outputFile: join(evidence, 'results.json') }]],
    use: {
        baseURL: 'http://127.0.0.1:6007',
        viewport: { width: 1280, height: 900 },
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure'
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
        { name: 'webkit', use: { ...devices['Desktop Safari'] } }
    ],
    webServer: {
        command: 'node tests/css/server.mjs',
        cwd: resolve('.'),
        url: 'http://127.0.0.1:6007/index.json',
        reuseExistingServer: false,
        timeout: 30_000
    }
});
