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
- 生成的代码太长时页面样式溢出（sidebar以外的区域占据了整个屏幕的宽度）。

## 🖊️ 改进方案

- 支持图像生成、语音输入的模型，支持上传附件。
- 目前是文档存聊天记录，计划使用 Mongodb 实现聊天记录持久化，重命名。
- setting 模块，支持设置模型的最大 token，上下文轮数，自定义硅基流动中的模型。

## ✒️安装依赖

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
