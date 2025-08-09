# 代码格式化配置

本项目已配置自动使用双引号进行代码格式化。

## 配置文件

- **`.editorconfig`** - EditorConfig 配置，确保不同编辑器间的一致性
- **`.prettierrc.json`** - Prettier 格式化配置
- **`eslint.config.mjs`** - ESLint 配置，包含双引号规则
- **`.vscode/settings.json`** - VS Code 编辑器配置
- **`.prettierignore`** - 忽略格式化的文件列表

## 主要配置

### EditorConfig 配置

```ini
# 全局设置
[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

# JavaScript/TypeScript 文件
[*.{js,jsx,ts,tsx}]
indent_style = space
indent_size = 2
quote_type = double
```

### Prettier 配置

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false, // 强制使用双引号
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "quoteProps": "as-needed"
}
```

### ESLint 规则

- `"quotes": ["error", "double", { "allowTemplateLiterals": true }]` - 强制使用双引号
- `"jsx-quotes": ["error", "prefer-double"]` - JSX 中强制使用双引号

## 使用方法

### 命令行格式化

```bash
# 格式化所有文件
npm run format

# 检查格式化状态
npm run format:check

# 运行 ESLint 检查
npm run lint

# 自动修复 ESLint 错误
npm run lint:fix
```

### VS Code 自动格式化

项目已配置 VS Code 在保存文件时自动格式化：

- 安装 EditorConfig 扩展 (`editorconfig.editorconfig`) - 支持 EditorConfig 配置
- 安装 Prettier 扩展 (`esbenp.prettier-vscode`) - 代码格式化
- 安装 ESLint 扩展 (`dbaeumer.vscode-eslint`) - 代码检查
- 保存文件时会自动应用格式化

### 格式化效果示例

**格式化前：**

```javascript
const message = "Hello World";
const obj = {
  key: "value",
};
```

**格式化后：**

```javascript
const message = "Hello World";
const obj = {
  key: "value",
};
```

## 注意事项

1. **EditorConfig 优先级** - EditorConfig 设置会被大多数编辑器自动识别和应用
2. **模板字符串保持不变** - 使用反引号的模板字符串不会被转换
3. **自动格式化** - 配置了保存时自动格式化，无需手动运行命令
4. **跨编辑器一致性** - EditorConfig 确保在不同编辑器（VS Code、WebStorm、Sublime Text等）中保持一致的代码风格
5. **团队一致性** - 所有团队成员使用相同的格式化规则，确保代码风格一致

## 自定义配置

如需修改格式化规则，请编辑：

- `.editorconfig` - 修改基础编辑器配置（缩进、换行符等）
- `.prettierrc.json` - 修改 Prettier 配置
- `eslint.config.mjs` - 修改 ESLint 规则

### 配置优先级

1. **EditorConfig** - 基础编辑器设置（缩进、换行符、字符编码）
2. **Prettier** - 代码格式化规则（引号、分号、括号等）
3. **ESLint** - 代码质量和风格检查
