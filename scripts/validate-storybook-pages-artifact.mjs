import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function readRequiredFile(directory, fileName) {
    const filePath = path.join(directory, fileName);
    let content;

    try {
        content = readFileSync(filePath, 'utf8');
    } catch {
        throw new Error(fileName + ': missing or unreadable at ' + filePath);
    }

    if (content.trim().length === 0) {
        throw new Error(fileName + ': file is empty at ' + filePath);
    }

    return content;
}

export function validateStorybookPagesArtifact(directory) {
    readRequiredFile(directory, 'index.html');

    const catalogPath = path.join(directory, 'component-catalog.json');
    const catalogContent = readRequiredFile(directory, 'component-catalog.json');
    let catalog;

    try {
        catalog = JSON.parse(catalogContent);
    } catch {
        throw new Error('component-catalog.json: malformed JSON at ' + catalogPath);
    }

    if (typeof catalog !== 'object' || catalog === null || Array.isArray(catalog)) {
        throw new Error('component-catalog.json: JSON root must be an object at ' + catalogPath);
    }

    if (typeof catalog.version !== 'string' || catalog.version.trim().length === 0) {
        throw new Error('component-catalog.json: version must be a non-empty string at ' + catalogPath);
    }

    if (typeof catalog.packages !== 'object' || catalog.packages === null || Array.isArray(catalog.packages)) {
        throw new Error('component-catalog.json: packages must be an object at ' + catalogPath);
    }

    let componentCount = 0;
    for (const [packageName, packageInfo] of Object.entries(catalog.packages)) {
        if (typeof packageInfo !== 'object' || packageInfo === null || Array.isArray(packageInfo)) {
            throw new Error('component-catalog.json: package ' + packageName + ' must be an object');
        }

        if (!Array.isArray(packageInfo.components)) {
            throw new Error('component-catalog.json: package ' + packageName + ' must contain a components array');
        }

        componentCount += packageInfo.components.length;
    }

    if (componentCount === 0) {
        throw new Error('component-catalog.json: packages must contain at least one component');
    }
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
    const directory = process.argv[2];

    if (!directory) {
        console.error('Usage: node scripts/validate-storybook-pages-artifact.mjs <artifact-directory>');
        process.exitCode = 1;
    } else {
        try {
            validateStorybookPagesArtifact(directory);
            console.log('Validated GitHub Pages artifact: ' + directory);
        } catch (error) {
            console.error(error instanceof Error ? error.message : String(error));
            process.exitCode = 1;
        }
    }
}
