"use client";
import ChatInput from "@/components/input/ChatInput";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useChat, type UseChatHelpers, type UIMessage } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const { open } = useSidebar();

  const [isCreatingChat, setIsCreatingChat] = useState(false);

  const { status, sendMessage, stop } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
    experimental_throttle: 50,
  });

  const handleSendMessage: UseChatHelpers<UIMessage>["sendMessage"] = async (
    message,
    options,
  ) => {
    const text = (message as { text: string })?.text;
    if (!text?.trim() || isCreatingChat) return;

    setIsCreatingChat(true);

    try {
      const response = await fetch("/api/chat/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to create chat");
      }

      const { conversationId } = await response.json();

      router.push(`/chat/${conversationId}`);
    } catch (error) {
      console.error("Failed to create chat:", error);
      setIsCreatingChat(false);
    }
  };

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center bg-background font-sans",
        "transition-[width] duration-300 ease-in-out",
        open ? "w-[calc(100vw-var(--sidebar-width))]" : "w-screen",
      )}
    >
      <div className="flex flex-col w-4/5 md:w-3/5 text-center text-3xl sm:text-5xl items-center justify-center gap-8 sm:gap-16 -mt-20">
        <p>你今天在想些什么？</p>
        <ChatInput
          status={status}
          sendMessage={handleSendMessage}
          stop={stop}
        />
      </div>
    </div>
  );
}
