"use client";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Paperclip, Send, Square } from "lucide-react";
import { Button } from "../ui/button";
import InputModelSelector from "./InputModelSelector";
import { useState } from "react";
import { ChatInputType } from "@/types";

const ChatInput = ({ status, sendMessage, stop }: ChatInputType) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    sendMessage?.({ text: input });
    setInput("");
  };

  const handleClick = () => {
    if (status === "streaming" || status === "submitted") {
      stop?.();
    }
    handleSend();
  };

  // 照顾中文输入法，单独按 Enter 不能换行，加载中不能输入
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <InputGroup className="rounded-4xl pt-2 px-2 border shadow-lg bg-input">
      <InputGroupTextarea
        placeholder="任何问题尽管问～"
        className="placeholder:text-md px-8 pt-4 overflow-y-auto resize-none"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <InputGroupAddon align="block-end">
        <InputModelSelector />
        <div className="ml-auto flex items-center gap-2">
          {/* 上传附件 */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={"ghost"}
                size={"icon"}
                className="rounded-full cursor-pointer"
                disabled
              >
                <Paperclip />
              </Button>
            </TooltipTrigger>
            <TooltipContent>上传附件</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={
                  status === "streaming" || status === "submitted"
                    ? "default_loading"
                    : "default"
                }
                className="rounded-full cursor-pointer"
                size="icon-lg"
                onClick={handleClick}
              >
                {status === "streaming" || status === "submitted" ? (
                  <Square className="text-black dark:text-white" />
                ) : (
                  <Send className="" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {status === "streaming" || status === "submitted"
                ? "中断"
                : "发送"}
            </TooltipContent>
          </Tooltip>
        </div>
      </InputGroupAddon>
    </InputGroup>
  );
};

export default ChatInput;
