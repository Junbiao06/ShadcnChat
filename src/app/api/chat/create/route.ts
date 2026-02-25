import { createChat } from "@/utils/chat-store";

export async function POST() {
  try {
    const conversationId = await createChat();
    return new Response(JSON.stringify({ conversationId }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Failed to create chat:", error);
    return new Response(JSON.stringify({ error: "Failed to create chat" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
