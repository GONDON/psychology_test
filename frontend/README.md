# 心理测试网站 - 前端

基于 React + TypeScript + Vite 的心理测试平台前端应用。

## 技术栈

- React 18
- TypeScript
- Vite
- React Router v6
- Zustand (状态管理)
- Axios (HTTP 客户端)
- Tailwind CSS (样式)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用将运行在 `http://localhost:5173`

### 3. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 4. 预览生产构建

```bash
npm run preview
```

## 项目结构

```
frontend/
├── src/
│   ├── components/      # 可复用组件
│   │   ├── Question.tsx # 题目组件
│   │   └── Progress.tsx # 进度条组件
│   ├── pages/           # 页面组件
│   │   ├── TestPage.tsx # 测试页面
│   │   └── ResultPage.tsx # 结果页面
│   ├── services/        # API 服务
│   │   └── api.ts       # API 调用封装
│   ├── store/           # 状态管理
│   │   └── testStore.ts # 测试状态
│   ├── types/           # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx          # 根组件
│   ├── main.tsx         # 入口文件
│   └── index.css        # 全局样式
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 路由

- `/test/:linkCode` - 测试页面
- `/result/:linkCode` - 结果页面
- `/*` - 默认页面（提示使用有效链接）

## 功能特性

### 测试页面 (`/test/:linkCode`)

- 加载测试题目
- 题目类型支持：
  - 单选题 (single)
  - 量表题 (scale)
- 进度条显示
- 答题导航（上一题/下一题）
- 答案验证
- 提交答案

### 结果页面 (`/result/:linkCode`)

- 显示测试结果
- 支持多种结果格式：
  - 类型结果（如 MBTI）
  - 分数结果
  - 详细分析
- 美观的结果展示

## 状态管理

使用 Zustand 进行轻量级状态管理：

```typescript
const {
  test,                    // 当前测试
  currentQuestionIndex,    // 当前题目索引
  answers,                 // 用户答案数组
  result,                  // 测试结果
  setTest,                 // 设置测试
  setAnswer,               // 设置答案
  nextQuestion,            // 下一题
  previousQuestion,        // 上一题
  setResult,               // 设置结果
  reset                    // 重置状态
} = useTestStore();
```

## API 集成

前端通过 Vite 代理与后端通信：

```typescript
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:3000',
    changeOrigin: true
  }
}
```

API 调用示例：

```typescript
import { getTest, submitAnswers, getResult } from './services/api';

// 获取测试
const test = await getTest(linkCode);

// 提交答案
const response = await submitAnswers(linkCode, answers);

// 获取结果
const result = await getResult(linkCode);
```

## 样式

使用 Tailwind CSS 进行样式开发：

- 响应式设计
- 渐变背景
- 动画效果
- 自定义主题色（紫色系）

## 开发建议

### 添加新题目类型

1. 在 `types/index.ts` 中扩展 `Question` 类型
2. 在 `components/Question.tsx` 中添加新的渲染逻辑
3. 确保后端算法支持新类型

### 自定义样式

修改 `tailwind.config.js` 来自定义主题：

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    },
  },
}
```

## 部署

### Vercel / Netlify

1. 连接 Git 仓库
2. 设置构建命令：`npm run build`
3. 设置输出目录：`dist`
4. 配置环境变量（如需要）

### 传统服务器

```bash
npm run build
# 将 dist 目录部署到服务器
```

### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 故障排查

### 依赖安装失败

确保 Node.js 版本 >= 18：

```bash
node --version
```

### 开发服务器无法启动

检查端口 5173 是否被占用：

```bash
lsof -i :5173
```

### API 请求失败

1. 确保后端服务运行在 `http://localhost:3000`
2. 检查浏览器控制台的网络请求
3. 验证 CORS 配置

## 许可证

MIT
