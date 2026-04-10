# 心理测试网站 - 后端

基于 Node.js + Express + MongoDB 的心理测试平台后端服务。

## 功能特性

- ✅ OpenClaw 自动推送测试数据
- ✅ 测试链接生成与管理
- ✅ 匿名测试支持
- ✅ 模块化算法系统（MBTI、大五人格、自定义）
- ✅ 使用次数限制
- ✅ 链接过期管理

## 技术栈

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- Joi (数据验证)
- nanoid (链接生成)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/psychology_test
ADMIN_API_KEY=your-secret-api-key-here
FRONTEND_URL=http://localhost:5173
```

### 3. 启动 MongoDB

确保 MongoDB 已安装并运行：

```bash
# macOS (使用 Homebrew)
brew services start mongodb-community

# 或直接运行
mongod --config /usr/local/etc/mongod.conf
```

### 4. 启动开发服务器

```bash
npm run dev
```

服务器将运行在 `http://localhost:3000`

### 5. 构建生产版本

```bash
npm run build
npm start
```

## API 文档

### 管理接口（需要 API Key）

所有管理接口需要在请求头中包含 `X-API-Key`：

```
X-API-Key: your-secret-api-key-here
```

#### 1. 推送测试数据（OpenClaw 使用）

```http
POST /api/admin/tests
Content-Type: application/json
X-API-Key: your-secret-api-key-here

{
  "title": "MBTI 职业性格测试",
  "description": "测试描述",
  "questions": [
    {
      "id": 1,
      "text": "题目内容",
      "type": "single",
      "options": ["选项A", "选项B", "选项C", "选项D"]
    }
  ],
  "algorithm": {
    "type": "mbti",
    "scoringRules": {...},
    "resultMapping": {...}
  },
  "status": "active"
}
```

#### 2. 获取测试列表

```http
GET /api/admin/tests
X-API-Key: your-secret-api-key-here
```

#### 3. 生成测试链接

```http
POST /api/admin/links
Content-Type: application/json
X-API-Key: your-secret-api-key-here

{
  "testId": "测试ID",
  "maxUses": 1,
  "expiresInDays": 30
}
```

响应：

```json
{
  "linkCode": "abc123xyz",
  "url": "http://localhost:5173/test/abc123xyz",
  "maxUses": 1,
  "expiresAt": "2024-02-10T00:00:00.000Z"
}
```

### 用户接口（无需认证）

#### 1. 获取测试内容

```http
GET /api/link/:linkCode/test
```

#### 2. 提交答案

```http
POST /api/link/:linkCode/submit
Content-Type: application/json

{
  "answers": [0, 1, 2, 3, ...]
}
```

#### 3. 查看结果

```http
GET /api/link/:linkCode/result
```

## 算法系统

### 支持的算法类型

1. **MBTI** (`type: "mbti"`)
2. **大五人格** (`type: "bigfive"`)
3. **自定义** (`type: "custom"`)

### 算法配置示例

#### MBTI 算法

```json
{
  "type": "mbti",
  "scoringRules": [
    { "A": "E", "B": "I" },
    { "A": "S", "B": "N" },
    ...
  ],
  "resultMapping": {
    "INTJ": "建筑师型人格描述...",
    "ENFP": "竞选者型人格描述...",
    ...
  }
}
```

#### 自定义算法（分数区间）

```json
{
  "type": "custom",
  "scoringRules": [
    { "A": 1, "B": 2, "C": 3, "D": 4 },
    ...
  ],
  "resultMapping": [
    { "min": 0, "max": 20, "description": "低分描述" },
    { "min": 21, "max": 40, "description": "中分描述" },
    { "min": 41, "max": 60, "description": "高分描述" }
  ]
}
```

## 数据模型

### Test（测试）

```typescript
{
  title: string;
  description: string;
  questions: IQuestion[];
  algorithm: IAlgorithm;
  status: 'active' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}
```

### TestLink（测试链接）

```typescript
{
  linkCode: string;
  testId: ObjectId;
  maxUses: number;
  usedCount: number;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### TestResult（测试结果）

```typescript
{
  linkCode: string;
  testId: ObjectId;
  answers: any[];
  result: any;
  completedAt: Date;
}
```

## OpenClaw 集成

### 定时任务配置示例

在 OpenClaw 服务器上配置 cron job：

```bash
# 每天凌晨 2 点执行
0 2 * * * /path/to/openclaw/push_test.sh
```

### 推送脚本示例

```bash
#!/bin/bash

curl -X POST http://your-backend-url/api/admin/tests \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-secret-api-key-here" \
  -d @test_data.json
```

## 部署

### 环境要求

- Node.js 18+
- MongoDB 6+

### 生产环境配置

1. 设置环境变量
2. 使用 PM2 或 Docker 部署
3. 配置 Nginx 反向代理
4. 启用 HTTPS

### PM2 部署示例

```bash
npm install -g pm2
npm run build
pm2 start dist/server.js --name psychology-backend
```

## 开发

### 项目结构

```
backend/
├── src/
│   ├── models/          # 数据模型
│   ├── routes/          # 路由
│   ├── services/        # 业务逻辑
│   │   └── algorithms/  # 算法模块
│   ├── middleware/      # 中间件
│   └── server.ts        # 入口文件
├── package.json
├── tsconfig.json
└── .env.example
```

### 添加新算法

1. 在 `src/services/algorithms/index.ts` 中添加新算法函数
2. 在 `executeAlgorithm` 的 switch 中添加新 case
3. 定义算法的 `scoringRules` 和 `resultMapping` 格式

## 故障排查

### MongoDB 连接失败

检查 MongoDB 是否运行：

```bash
brew services list | grep mongodb
```

### API Key 验证失败

确保 `.env` 文件中的 `ADMIN_API_KEY` 已设置，并在请求头中正确传递。

### TypeScript 错误

运行 `npm install` 安装所有依赖后，TypeScript 错误应该消失。

## 许可证

MIT
