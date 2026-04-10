# 心理测试网站

一个前后端分离的心理测试平台，支持通过 OpenClaw 自动抓取和推送测试内容。

## 技术栈

### 前端
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Zustand (状态管理)
- Axios
- React Router v6

### 后端
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- Joi (数据验证)

## 项目结构

```
psychology_test/
├── frontend/          # React 前端
├── backend/           # Node.js 后端
└── README.md
```

## 快速开始

### 前端启动

```bash
cd frontend
npm install
npm run dev
```

### 后端启动

```bash
cd backend
npm install
npm run dev
```

## 核心功能

1. **OpenClaw 自动推送测试**：通过 API Key 验证的接口接收测试数据
2. **链接生成系统**：为每个购买用户生成唯一测试链接
3. **匿名测试**：用户无需注册，通过链接直接测试
4. **算法模块化**：支持多种心理测试算法
5. **使用次数限制**：防止链接滥用

## API 文档

详见各模块的 README 文件。

## 部署

详见 `backend/README.md` 和 `frontend/README.md`
