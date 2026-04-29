#!/usr/bin/env node

/**
 * schema/field-labels.json を生成物ディレクトリへ同期する。
 * 手動編集禁止: OpenAPI 生成パイプラインでのみ更新する。
 */

import { run } from '../lib/runner.mjs';
import { readText, writeFile } from '../lib/io.mjs';
import {
    sourceFieldLabelsPath,
    frontendFieldLabelsPath,
    backendFieldLabelsPath,
} from '../lib/paths.mjs';

run('Sync field-labels.json', async () => {
    const content = await readText(sourceFieldLabelsPath);

    await writeFile(frontendFieldLabelsPath, content);
    await writeFile(backendFieldLabelsPath, content);

    console.log('✅ field-labels.json synced');
    console.log(`   → ${frontendFieldLabelsPath}`);
    console.log(`   → ${backendFieldLabelsPath}`);
});
