# 格式化配置统一说明

## 概述

本项目已经配置了 ESLint、Prettier 和 VSCode 的格式化规则，确保所有工具的格式化行为保持一致。

## 配置文件

### 1. ESLint 配置 (`eslint.config.mjs`)

```javascript
rules: {
  quotes: ["error", "double", { 
    allowTemplateLiterals: true,
    avoidEscape: true 
  }],
  "jsx-quotes": ["error", "prefer-double"],
  "prettier/prettier": [
    "error",
    {
      singleQuote: false,
    },
  ],
}
```

**关键配置说明：**
- `quotes`: 要求使用双引号，但允许模板字符串和避免转义
- `avoidEscape: true`: 允许在需要避免转义的情况下使用单引号（如 HTML 属性选择器）
- `jsx-quotes`: JSX 属性使用双引号
- `prettier/prettier`: 与 Prettier 集成，确保一致性

### 2. Prettier 配置 (`.prettierrc.json`)

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "quoteProps": "as-needed",
  "jsxSingleQuote": false
}
```

**关键配置说明：**
- `singleQuote: false`: 字符串字面量使用双引号
- `jsxSingleQuote: false`: JSX 属性使用双引号
- `tabWidth: 2`: 使用 2 个空格缩进
- `endOfLine: "lf"`: 使用 Unix 风格的换行符

### 3. VSCode 配置 (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "editor.insertSpaces": true,
  "editor.tabSize": 2,
  "editor.detectIndentation": false,
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true
}
```

**关键配置说明：**
- `formatOnSave`: 保存时自动格式化
- `defaultFormatter`: 使用 Prettier 作为默认格式化器
- `source.fixAll.eslint`: 保存时自动修复 ESLint 错误
- `tabSize: 2`: 与 Prettier 保持一致的缩进

### 4. EditorConfig 配置 (`.editorconfig`)

```ini
[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

[*.{js,jsx,ts,tsx}]
quote_type = double
```

## 格式化规则统一

### 引号规则
- **字符串字面量**: 使用双引号 `"string"`
- **JSX 属性**: 使用双引号 `<div className="example">`
- **HTML 属性选择器**: 允许使用单引号避免转义 `'link[rel="canonical"]'`
- **模板字符串**: 允许使用反引号 `` `template ${variable}` ``

### 缩进规则
- **缩进方式**: 空格
- **缩进大小**: 2 个空格
- **所有文件类型**: 统一使用 2 个空格缩进

### 换行规则
- **换行符**: LF (`\n`)
- **文件末尾**: 插入换行符
- **尾随空格**: 自动删除（Markdown 文件除外）

## 验证命令

### 检查格式化
```bash
# 检查 ESLint 规则
npm run lint

# 检查 Prettier 格式化
npx prettier --check .

# 自动修复格式化问题
npx prettier --write .
```

### 开发工作流
1. **编写代码**: VSCode 会根据配置自动格式化
2. **保存文件**: 自动运行 Prettier 格式化和 ESLint 修复
3. **提交前**: 运行 `npm run lint` 确保没有格式化错误

## 配置冲突解决

### ESLint vs Prettier 冲突
- 使用 `eslint-config-prettier` 禁用与 Prettier 冲突的 ESLint 规则
- 使用 `eslint-plugin-prettier` 将 Prettier 规则作为 ESLint 规则运行
- 通过 `avoidEscape: true` 允许在特定情况下使用单引号

### 编辑器配置优先级
1. **VSCode 设置**: 最高优先级
2. **EditorConfig**: 基础编辑器配置
3. **Prettier**: 代码格式化
4. **ESLint**: 代码质量和风格检查

## 最佳实践

1. **团队协作**: 确保所有团队成员使用相同的 VSCode 扩展和配置
2. **CI/CD**: 在持续集成中运行格式化检查
3. **Git Hooks**: 使用 pre-commit hooks 确保提交的代码符合格式化规范
4. **文档更新**: 当修改格式化规则时，及时更新此文档

## 故障排除

### 常见问题
1. **引号冲突**: 确保 ESLint 和 Prettier 的引号配置一致
2. **缩进不一致**: 检查 EditorConfig、Prettier 和 VSCode 的缩进设置
3. **换行符问题**: 确保所有工具都使用 LF 换行符

### 解决方法
1. 重新安装 VSCode 扩展
2. 重启 VSCode
3. 运行 `npx prettier --write .` 重新格式化所有文件
4. 检查配置文件是否有语法错误