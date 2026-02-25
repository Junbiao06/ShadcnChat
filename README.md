# ShadcnChat - 现代化 AI 聊天应用

一个基于 Next.js 16、React 19、shadcn/ui 和 AI SDK 构建的现代化聊天应用，支持多模型选择和实时对话。

## ✨ 特性

- **现代化技术栈**: Next.js 16 + React 19 + TypeScript
- **美观的 UI**: 使用 shadcn/ui 组件库，支持深色/浅色主题
- **多模型支持**: 集成 OpenAI 和 DeepSeek AI 模型
- **实时对话**: 支持流式响应和实时消息显示
- **Markdown 渲染**: 聊天消息支持 Markdown 格式渲染
- **响应式设计**: 适配桌面和移动设备
- **用户认证**: 集成 Clerk 用户认证系统
- **状态管理**: 使用 Zustand 进行状态管理
- **代码高亮**: 支持代码块语法高亮

## 🚀 快速开始

### 环境要求

- Node.js 18.17 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 环境变量配置

复制 `.env.example` 文件为 `.env.local` 并配置必要的环境变量：

```bash
cp .env.example .env.local
```

编辑 `.env.local` 文件，添加以下配置：

```env
# Clerk 认证配置
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# AI 模型配置
OPENAI_API_KEY=your_openai_api_key
DEEPSEEK_API_KEY=your_deepseek_api_key

# 应用配置
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

## 📁 项目结构

```
ShadcnChat/
├── src/
│   ├── app/                    # Next.js App Router 页面
│   │   ├── api/               # API 路由
│   │   │   └── chat/          # 聊天相关 API
│   │   ├── chat/              # 聊天页面
│   │   ├── sign-in/           # 登录页面
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 首页
│   │   └── globals.css        # 全局样式
│   ├── components/            # React 组件
│   │   ├── ui/               # shadcn/ui 组件
│   │   ├── chat/             # 聊天相关组件
│   │   ├── input/            # 输入相关组件
│   │   ├── markdown/         # Markdown 渲染组件
│   │   ├── navbar/           # 导航栏组件
│   │   └── sidebar/          # 侧边栏组件
│   ├── hooks/                # 自定义 React Hooks
│   ├── lib/                  # 工具库
│   ├── providers/            # React 上下文提供者
│   ├── stores/               # Zustand 状态存储
│   ├── types/                # TypeScript 类型定义
│   └── utils/                # 工具函数
├── public/                   # 静态资源
├── components.json          # shadcn/ui 配置
├── package.json             # 项目依赖
├── tailwind.config.ts       # Tailwind CSS 配置
├── next.config.ts           # Next.js 配置
└── tsconfig.json            # TypeScript 配置
```

## 🛠️ 技术栈

- **框架**: [Next.js 16](https://nextjs.org/) - React 全栈框架
- **UI 库**: [React 19](https://react.dev/) - 前端 UI 库
- **样式**: [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- **组件库**: [shadcn/ui](https://ui.shadcn.com/) - 可复用的 UI 组件
- **AI SDK**: [Vercel AI SDK](https://sdk.vercel.ai/) - AI 应用开发工具包
- **认证**: [Clerk](https://clerk.com/) - 用户认证和管理
- **状态管理**: [Zustand](https://zustand-demo.pmnd.rs/) - 轻量级状态管理
- **图标**: [Lucide React](https://lucide.dev/) - 精美图标库
- **代码高亮**: [React Markdown](https://github.com/remarkjs/react-markdown) - Markdown 渲染
- **类型安全**: [TypeScript](https://www.typescriptlang.org/) - JavaScript 超集

## 🔧 开发脚本

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 运行代码检查
npm run lint
```

## 📱 功能特性详解

### 1. 聊天功能
- 创建新的聊天会话
- 实时消息发送和接收
- 支持流式响应
- 消息历史记录

### 2. AI 模型选择
- 支持 OpenAI GPT 模型
- 支持 DeepSeek 模型
- 可切换不同模型进行对话

### 3. 用户界面
- 深色/浅色主题切换
- 响应式侧边栏
- 消息气泡布局
- 加载状态指示器

### 4. 消息处理
- Markdown 格式支持
- 代码块语法高亮
- 消息复制功能
- 消息重试机制

## 🔒 环境变量

| 变量名 | 描述 | 必需 |
|--------|------|------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk 公钥 | 是 |
| `CLERK_SECRET_KEY` | Clerk 私钥 | 是 |
| `OPENAI_API_KEY` | OpenAI API 密钥 | 否（如需使用 OpenAI） |
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 | 否（如需使用 DeepSeek） |
| `NEXT_PUBLIC_APP_URL` | 应用 URL | 是 |

## 🧪 测试

项目使用以下测试工具：

```bash
# 运行测试（待实现）
npm test

# 运行类型检查
npx tsc --noEmit
```

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📞 支持

如有问题，请通过以下方式联系：

- 提交 [Issue](https://github.com/yourusername/shadcn-chat/issues)
- 查看 [文档](#)

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [shadcn/ui](https://ui.shadcn.com/) - UI 组件
- [Vercel AI SDK](https://sdk.vercel.ai/) - AI 开发工具包
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架

---

**注意**: 这是一个开发中的项目，功能可能随时更新。请确保在使用前配置好所有必要的环境变量。