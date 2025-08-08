# QMD LED 官方网站

这是一个基于 React + TypeScript + Vite 构建的现代化企业官网，专为 QMD LED 照明公司设计。

## 项目特性

- 🌐 **多语言支持** - 中英文双语切换
- 📱 **响应式设计** - 完美适配各种设备
- 🎨 **现代化UI** - 使用 Tailwind CSS 构建优雅界面
- 🗺️ **地图集成** - 集成高德地图显示公司位置
- ⚡ **高性能** - Vite 构建工具，快速开发和部署
- 🔧 **TypeScript** - 类型安全的开发体验

## 最新优化 (2025-01-16)

### 页面头部统一优化
- ✅ 创建了统一的 `PageHeader` 组件
- ✅ 统一了所有页面的头部布局和风格
- ✅ 支持渐变背景、按钮组合、统计数据展示
- ✅ 添加了优雅的波浪装饰效果
- ✅ 优化了响应式设计和视觉效果

### 涉及页面
- 关于我们 (About) - 包含统计数据展示
- 产品中心 (Products) - 简洁的标题展示
- 定制服务 (CustomService) - 包含行动按钮
- 新闻资讯 (News) - 标准头部布局
- 联系我们 (Contact) - 深色渐变主题

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  extends: [
    // other configs...
    // Enable lint rules for React
    reactX.configs['recommended-typescript'],
    // Enable lint rules for React DOM
    reactDom.configs.recommended,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```
