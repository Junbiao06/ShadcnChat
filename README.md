# ShadcnChat

## 简介

基于 Next.js、Shadcn、AI SDK 组件库开发的 AI Chat，支持多模型选择和实时对话。

## 🛠 技术栈

- 框架：Next.js
- 语言：TypeScript
- 样式：Tailwind
- 组件：Shadcn
- 状态管理：Zustand
- 认证：Clerk
- AI SDK：Vercel AI SDK
- API：硅基流动

## ✨ 特性

- **Shadcn组件库**：支持深色/浅色主题，样式简洁。
- **多模型支持**：集成硅基流动api，支持模型切换，如 DeepSeek、Qwen、MiniMax 等。
- **用户认证**：集成Clerk用户认证。
- **集成Vercel AI SDK**：支持流式响应，对话中断，重构，持久化，支持对回复的一键复制。
- **响应式设计**：使用 Tailwind 和 Shadcn 的组合，样式适配pc端和移动端。
- **支持 Markdown 渲染**：使用 react-markdown 和 remark-gfm，支持代码和表格的渲染。

## ❌ 待修复的bug

- 对话过程中切换模型无效（UI变了但实际模型不变）。
- 新对话的第一条消息无法发出。
- 切换路由，聊天记录不显示。

## 🖊️ 改进方案

- 支持图像生成、语音输入的模型，支持上传附件。
- 目前是文档存聊天记录，计划使用 Mongodb 实现聊天记录持久化，重命名。
- setting 模块，支持设置模型的最大 token，上下文轮数，自定义硅基流动中的模型。

## 安装依赖

```shell
npm i
```

## 配置

- 配置.env文件

```
# Next.js
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YmlnLW1hbmF0ZWUtMjAuY2xlcmsuYWNjb3VudHMuZGV2JA
CLERK_SECRET_KEY=sk_test_x1Z5nWNk7bkSvAlcr1X5OIfSV9ADa8T2FVo4myJgV7
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/


# 硅基流动APIkey
BASE_URL=https://api.siliconflow.cn/v1
API_KEY=sk-etomhnrxhstinehkyvlpxjeyaodexyqoojppuxylolgvhxge
DEFAULT_MODEL=deepseek-ai/DeepSeek-V3
```

## 启动

```shell
npm run dev
```

基于我对你的 ShadcnChat 项目的分析，我发现了以下几个架构上的问题和改进空间：

## 主要问题

### 1. **数据存储架构不一致**

- **问题**：聊天记录存储在本地文件系统（`.chats/` 目录），但用户认证使用 Clerk
- **风险**：数据与用户账户脱节，用户切换设备或清除缓存会丢失历史记录
- **建议**：迁移到数据库存储（如 PostgreSQL + Prisma），将聊天记录与用户 ID 关联

### 2. **状态管理混乱**

- **问题**：同时使用 Zustand（全局状态）和 SWR（客户端缓存）
- **风险**：状态同步复杂，可能导致数据不一致
- **建议**：统一使用 SWR 进行服务端状态管理，移除不必要的 Zustand

### 3. **API 设计问题**

- **问题**：聊天创建和消息发送分离，增加了复杂性
- **风险**：用户体验不流畅，可能产生孤儿聊天记录
- **建议**：合并创建和发送逻辑，或使用 WebSocket 实现实时通信

### 4. **错误处理不足**

- **问题**：API 路由中缺少统一的错误处理
- **风险**：用户遇到错误时体验差
- **建议**：添加全局错误处理中间件

### 5. **类型安全问题**

- **问题**：`loadChat` 函数处理多种数据格式，类型定义不明确
- **风险**：运行时错误，维护困难
- **建议**：统一数据格式，使用 Zod 进行运行时验证

### 6. **性能问题**

- **问题**：聊天列表每 3 秒轮询一次
- **风险**：不必要的网络请求，影响性能
- **建议**：使用事件驱动更新或优化轮询策略

### 7. **安全风险**

- **问题**：文件系统直接暴露，缺乏访问控制
- **风险**：潜在的安全漏洞
- **建议**：添加文件访问权限控制和输入验证

## 架构改进建议

1. **引入数据库层**：使用 Prisma + PostgreSQL
2. **统一状态管理**：移除 Zustand，使用 SWR
3. **改进 API 设计**：合并创建和发送逻辑
4. **增强错误处理**：添加全局错误处理
5. **优化性能**：减少不必要的轮询
6. **加强安全**：添加输入验证和访问控制

你想让我详细展开哪个方面的改进方案？
