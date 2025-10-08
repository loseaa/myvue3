import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        plugins: { js },
        extends: ['js/recommended', 'plugin:prettier/recommended'],
        languageOptions: { globals: globals.browser },
        rules: {
            // 不允许使用var
            'no-var': 'error',
            // 必须使用===和!==
            eqeqeq: ['error', 'always'],
            // 禁止空格和 tab 混用
            'no-mixed-spaces-and-tabs': 'error',
            // 双引号
            quotes: ['error', 'double'],
        },
    },
    tseslint.configs.recommended,
    globalIgnores(['node_modules/**', 'dist/**', 'build/**']),
])
