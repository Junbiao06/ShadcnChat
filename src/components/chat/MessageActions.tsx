"use client";
import { Button } from "../ui/button";
import { Check, Copy, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { MessageActionsProps } from "@/types";

const MessageActions = ({
  text,
  id,
  regenerate,
  status,
}: MessageActionsProps) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };
  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => handleCopy(text, id)}>
        {copiedId === id ? (
          <Check className="w-4 h-4" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </Button>
      <Button variant={"ghost"} size={"icon"}>
        <ThumbsUp />
      </Button>
      <Button variant={"ghost"} size={"icon"}>
        <ThumbsDown />
      </Button>
      <Button
        variant={"ghost"}
        size={"icon"}
        onClick={() => regenerate({ messageId: id })}
        disabled={!(status === "ready" || status === "error")}
      >
        <RefreshCw />
      </Button>
    </>
  );
};

export default MessageActions;
