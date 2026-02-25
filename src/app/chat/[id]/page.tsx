"use client";

import MessageList from "@/components/chat/MessageList";
import ChatInput from "@/components/input/ChatInput";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useParams } from "next/navigation";
import useChatStore from "@/stores/chatStore";
import { useUser } from "@clerk/nextjs";

const ChatPage = () => {
  const params = useParams();
  const conversationId = params.id as string;
  const currentModel = useChatStore((state) => state.currentModel);
  const { user } = useUser();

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

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <MessageList messages={messages} regenerate={regenerate} status={status} />
      <div className="mx-4 my-2 sm:mx-12 sm:my-4">
        <ChatInput status={status} sendMessage={sendMessage} stop={stop} />
      </div>
    </div>
  );
};

export default ChatPage;
