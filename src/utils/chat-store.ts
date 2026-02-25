import { generateId } from "ai";
import { existsSync, mkdirSync } from "fs";
import { writeFile } from "fs/promises";
import path from "path";
import { UIMessage } from "ai";
import { readFile } from "fs/promises";
import { ChatRecordProps } from "@/types";

export async function createChat(): Promise<string> {
  const conversationId = generateId();
  await writeFile(getChatFile(conversationId), "[]");
  return conversationId;
}

function getChatFile(id: string): string {
  const chatDir = path.join(process.cwd(), ".chats");
  if (!existsSync(chatDir)) mkdirSync(chatDir, { recursive: true });
  return path.join(chatDir, `${id}.json`);
}

export async function loadChat(id: string): Promise<UIMessage[]> {
  const content = await readFile(getChatFile(id), "utf8");
  const data = JSON.parse(content);

  // 处理两种数据结构：空数组 [] 或 ChatRecordProps 对象
  if (Array.isArray(data)) {
    return data;
  } else if (data && typeof data === 'object' && data.messages) {
    return data.messages;
  }

  // 如果数据结构不符合预期，返回空数组
  console.warn(`Unexpected data structure in chat file ${id}:`, data);
  return [];
}

export async function saveChat({
  conversationId,
  messages,
  userId,
  model,
}: {
  conversationId: string;
  messages: UIMessage[];
  userId: string;
  model: string;
}): Promise<void> {
  console.log("saveChat called:", { conversationId, messagesCount: messages.length, userId, model });

  const chatRecord: ChatRecordProps = {
    conversationId,
    userId,
    messages,
    metadata: {
      model,
    },
  };
  const jsonStr = JSON.stringify(chatRecord, null, 2);
  const filePath = getChatFile(conversationId);
  console.log("Writing to file:", filePath);

  await writeFile(filePath, jsonStr);
  console.log("File written successfully");
}
