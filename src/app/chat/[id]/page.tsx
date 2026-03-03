"use client";

import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/input/ChatInput";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useParams } from "next/navigation";
import useChatStore from "@/stores/chatStore";
import { useUser } from "@clerk/nextjs";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const ChatPage = () => {
  const params = useParams();
  const conversationId = params.id as string;
  const currentModel = useChatStore((state) => state.currentModel);

  const { messages, status, sendMessage, stop, regenerate } = useChat({
    id: conversationId,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      prepareSendMessagesRequest({ messages, id }) {
        return {
          body: {
            conversationId: conversationId,
            messages: messages,
            model: currentModel,
          },
        };
      },
    }),
    experimental_throttle: 50,
  });

  const { open } = useSidebar();

  return (
    <div
      className={cn(
        "flex flex-col h-[calc(100vh-4rem)]",
        "transition-[width] duration-300 ease-in-out",
        open ? "w-[calc(100vw-var(--sidebar-width))]" : "w-screen",
      )}
    >
      <MessageList
        messages={messages}
        regenerate={regenerate}
        status={status}
      />
      <div
        className={cn(
          "mx-4 my-2 sm:mx-12 sm:my-4 z-50 ",
          "transition-all duration-300 ease-in-out ",
          open ? "w-[calc(90vw-var(--sidebar-width))]" : "w-90vw",
        )}
      >
        <ChatInput status={status} sendMessage={sendMessage} stop={stop} />
      </div>
    </div>
  );
};

export default ChatPage;
