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

        // 提取标题
        const firstMessage = data[0];
        let title = "未命名对话";

        if (firstMessage) {
          // 检查消息结构
          if (firstMessage.role === "user" && firstMessage.content) {
            // 如果是用户消息，尝试提取文本
            if (typeof firstMessage.content === "string") {
              title = firstMessage.content;
            } else if (Array.isArray(firstMessage.content)) {
              // 查找文本部分
              const textPart = firstMessage.content.find((part: any) => part.type === "text");
              if (textPart?.text) {
                title = textPart.text;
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
          messageCount: data.length,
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
