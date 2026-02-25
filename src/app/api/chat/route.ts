import { convertToModelMessages, streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { loadChat, saveChat } from "@/utils/chat-store";
import { currentUser } from "@clerk/nextjs/server";
import { ChatMessageRequest } from "@/types";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const user = await currentUser();
  const { conversationId, messages, model }: ChatMessageRequest =
    await req.json();

  console.log("Chat API called:", { conversationId, messagesCount: messages.length, model, userId: user?.id });

  const myOpenAI = createOpenAI({
    apiKey: process.env.API_KEY,
    baseURL: process.env.BASE_URL,
  });

  let allMessages = messages;
  if (conversationId) {
    try {
      const previousMessages = await loadChat(conversationId);
      allMessages = [...previousMessages, ...messages];
      console.log("Loaded previous messages:", previousMessages.length);
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  }

  const result = streamText({
    model: myOpenAI.chat(model),
    maxOutputTokens: 1024,
    temperature: 0.3,
    maxRetries: 5,
    system:
      "You are a professional and friendly AI assistant. Your primary task is to chat naturally with users, providing helpful, accurate, and clear responses. Additionally, when asked, you can generate images based on user descriptions. Always confirm any ambiguous details before creating an image. Keep your tone approachable, concise, and easy to understand, while maintaining professionalism.You should previde table with plain text with markdown style, instead of wrapping in code block.",
    messages: await convertToModelMessages(allMessages),
  });

  if (conversationId) {
    console.log("Will save chat with conversationId:", conversationId);
    return result.toUIMessageStreamResponse({
      originalMessages: allMessages,
      onFinish: async ({ messages: finalMessages }) => {
        try {
          if (!user?.id) {
            console.error("Cannot save chat: User not authenticated");
            return;
          }
          console.log("Saving chat:", {
            conversationId,
            messagesCount: finalMessages.length,
            userId: user.id,
            model
          });
          await saveChat({
            conversationId,
            messages: finalMessages,
            userId: user.id,
            model,
          });
          console.log("Chat saved successfully");
        } catch (error) {
          console.error("Failed to save chat in onFinish callback:", error);
        }
      },
    });
  }

  return result.toUIMessageStreamResponse();
}

// 新的接口都是v1/responses，而不是 v1/chat/completions，v1/images/generations
