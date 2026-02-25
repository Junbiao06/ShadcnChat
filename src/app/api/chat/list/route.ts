import { NextResponse } from "next/server";
import { existsSync, readdirSync, readFileSync } from "fs";
import path from "path";

export async function GET() {
  try {
    const folderPath = path.join(process.cwd(), ".chats");

    if (!existsSync(folderPath)) {
      return NextResponse.json([]);
    }

    const files = readdirSync(folderPath)
      .filter((f) => f.endsWith(".json"))
      .map((file) => {
        const conversationId = file.replace(".json", "");
        const content = readFileSync(path.join(folderPath, file), "utf-8");
        const data = JSON.parse(content);

        let title = "未命名对话";
        let messageCount = 0;

        if (Array.isArray(data)) {
          messageCount = data.length;
          const firstMessage = data[0];
          if (firstMessage) {
            if (firstMessage.role === "user") {
              // 尝试提取文本内容
              let textContent = "";

              // 检查 content 字段
              if (firstMessage.content) {
                if (typeof firstMessage.content === "string") {
                  textContent = firstMessage.content;
                } else if (Array.isArray(firstMessage.content)) {
                  // 查找文本部分
                  const textPart = firstMessage.content.find((part: any) => part.type === "text");
                  if (textPart?.text) {
                    textContent = textPart.text;
                  }
                }
              }
              // 检查 parts 字段（ai-sdk 格式）
              else if (firstMessage.parts && Array.isArray(firstMessage.parts)) {
                const textPart = firstMessage.parts.find((part: any) => part.type === "text");
                if (textPart?.text) {
                  textContent = textPart.text;
                }
              }

              if (textContent) {
                title = textContent;
              }
            }
          }
        } else if (data && typeof data === "object" && data.messages) {
          // ChatRecordProps 对象
          messageCount = data.messages.length;
          const firstMessage = data.messages[0];
          if (firstMessage) {
            // 检查消息结构
            if (firstMessage.role === "user") {
              // 尝试提取文本内容
              let textContent = "";

              // 检查 content 字段
              if (firstMessage.content) {
                if (typeof firstMessage.content === "string") {
                  textContent = firstMessage.content;
                } else if (Array.isArray(firstMessage.content)) {
                  // 查找文本部分
                  const textPart = firstMessage.content.find((part: any) => part.type === "text");
                  if (textPart?.text) {
                    textContent = textPart.text;
                  }
                }
              }
              // 检查 parts 字段（ai-sdk 格式）
              else if (firstMessage.parts && Array.isArray(firstMessage.parts)) {
                const textPart = firstMessage.parts.find((part: any) => part.type === "text");
                if (textPart?.text) {
                  textContent = textPart.text;
                }
              }

              if (textContent) {
                title = textContent;
              }
            }
          }
        }

        // 截断过长的标题
        title = title.length > 20 ? title.substring(0, 20) + "..." : title;

        return {
          conversationId,
          title,
          file,
          messageCount,
        };
      });

    return NextResponse.json(files);
  } catch (error) {
    console.error("Error reading JSON files:", error);
    return NextResponse.json(
      { error: "Failed to load chat list" },
      { status: 500 },
    );
  }
}
