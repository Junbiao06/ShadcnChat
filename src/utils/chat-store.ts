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
  return JSON.parse(await readFile(getChatFile(id), "utf8"));
}

export async function saveChat({
  conversationId,
  messages,
  userId,
  // model,
}: {
  conversationId: string;
  messages: UIMessage[];
  userId: string;
  // model: string;
}): Promise<void> {
  const chatRecord: ChatRecordProps = {
    conversationId,
    userId,
    messages,
    metadata: {
      model: "abcd",
    },
  };
  const jsonStr = JSON.stringify(chatRecord, null, 2);
  await writeFile(getChatFile(conversationId), jsonStr);
}
