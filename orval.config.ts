import { defineConfig } from 'orval'

// TODO:openapi-typescriptで十分。zodも自分で作ってるしさ。
export default defineConfig({
    api: {
        input: './openapi/build/bundle.yaml',
        output: {
            mode: 'tags-split', // タグごとにファイル分割
            target: './frontend/src/__generated__/index.ts', // 生成先
            schemas: './frontend/src/__generated__/model', // Zod 型出力先
            tsconfig: './frontend/tsconfig.json',
        },
        hooks: {
            afterAllFilesWrite: [
                'npm run openapi:validators',
                'prettier --write',
            ],
        }
    },
})
