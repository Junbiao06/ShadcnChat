import { cn } from "@/lib/utils";
import { UIMessage } from "ai";
import { useEffect, useRef } from "react";

import CustomMarkdownText from "../markdown/CustomMarkdownText";
import MessageActions from "./MessageActions";
import { UseChatHelpers } from "@ai-sdk/react";

const MessageList = ({
  messages,
  regenerate,
  status
}: {
  messages: UIMessage[];
  regenerate: UseChatHelpers<UIMessage>["regenerate"];
  status: UseChatHelpers<UIMessage>["status"];
}) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "ready") {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, status]);
  

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-18 xl:px-32 pt-12 pb-32 flex flex-col gap-12">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            message?.role === "user" &&
              "text-lg bg-bubble ml-auto shadow-sm rounded-2xl gap-4 px-4 py-2",
          )}
        >
          {message.parts.map((part, index) =>
            part.type === "text" && message.role === "user" ? (
              <span key={index}>{part.text}</span>
            ) : part.type === "text" && message.role === "assistant" ? (
              <div key={index}>
                <CustomMarkdownText text={part.text} />
                {status === "ready" && (
                  <MessageActions
                    text={part.text}
                    id={message.id}
                    regenerate={regenerate}
                    status={status}
                  />
                )}
              </div>
            ) : null,
          )}
        </div>
      ))}
      <div className="h-4" ref={endRef} />
    </div>
  );
};

export default MessageList;
