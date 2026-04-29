/**
 * プロジェクト内の全パス定義。
 * 入力ソース・出力先を一元管理する。
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** プロジェクトルート */
export const rootDir = path.resolve(__dirname, '../../../..');

/** openapi/scripts/ ディレクトリ */
export const scriptsDir = path.resolve(__dirname, '..');

/** テンプレートディレクトリ */
export const templatesDir = path.join(scriptsDir, 'templates');

// ── 入力パス ──

export const enumsDir = path.join(rootDir, 'schema/openapi/components/enums');
export const schemasDir = path.join(rootDir, 'schema/openapi/components/schemas');
export const bundleJsonPath = path.join(rootDir, 'schema/openapi/build/bundle.json');
export const fieldsYamlPath = path.join(rootDir, 'schema/openapi/schema/fields.yaml');
export const zodGeneratedPath = path.join(rootDir, 'frontend/src/__generated__/zod.ts');
export const sourceFieldLabelsPath = path.join(rootDir, 'schema/field-labels.json');

// ── 出力パス ──

export const phpEnumsDir = path.join(rootDir, 'backend/app/__Generated__/Enums');
export const phpResponseDtosDir = path.join(rootDir, 'backend/app/__Generated__/Responses');
export const phpValidationPath = path.join(rootDir, 'backend/app/__Generated__/OpenApiGeneratedRules.php');
export const tsEnumsPath = path.join(rootDir, 'frontend/src/__generated__/enums.ts');
export const zodValidationPath = path.join(rootDir, 'frontend/src/__generated__/zod.validation.ts');
export const frontendFieldLabelsPath = path.join(rootDir, 'frontend/src/__generated__/field-labels.json');
export const backendFieldLabelsPath = path.join(rootDir, 'backend/app/__Generated__/field-labels.json');
