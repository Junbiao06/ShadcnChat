import { UIMessage, UseChatHelpers } from "@ai-sdk/react";
import { WifiZero } from "lucide-react";

export type ChatInputType = {
  status: UseChatHelpers<UIMessage>["status"];
  sendMessage?: UseChatHelpers<UIMessage>["sendMessage"];
  stop?: UseChatHelpers<UIMessage>["stop"];
};

export interface ChatStoreState {
  currentModel: AvailableModel;
  hydrated: boolean;
}

export interface ChatStoreActions {
  setCurrentModel: (model: AvailableModel) => void;
  setHydrated: (val: boolean) => void;
}

export type AvailableModel =
  | "deepseek-ai/DeepSeek-V3.2"
  | "Pro/MiniMaxAI/MiniMax-M2.5"
  | "Qwen/Qwen3-VL-32B-Thinking";

export interface MessageActionsProps {
  text: string;
  id: string;
  regenerate: UseChatHelpers<UIMessage>["regenerate"];
  status: UseChatHelpers<UIMessage>["status"];
}

export interface ChatMessageRequest {
  conversationId?: string;
  messages: UIMessage[];
  model: string;
}

export interface ChatRecordProps {
  conversationId: string;
  userId: string;
  messages: UIMessage[];
  metadata: {
    model: string;
  };
}

import { create } from "zustand"

interface User {
  gourd: {
    oneChild: string
    twoChild: string
    threeChild: string
  }
  updateGourd: () => void
}


