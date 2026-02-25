import { create } from "zustand";
import { persist, combine, createJSONStorage } from "zustand/middleware";
import { ChatStoreState, ChatStoreActions, AvailableModel } from "@/types";

const useChatStore = create<ChatStoreState & ChatStoreActions>()(
  persist(
    combine<ChatStoreState, ChatStoreActions>(
      {
        currentModel: "deepseek-ai/DeepSeek-V3.2",
        hydrated: false,
      },
      (set) => ({
        setCurrentModel: (currentModel: AvailableModel) =>
          set({ currentModel: currentModel }),

        setHydrated: (i: boolean) => set({ hydrated: i }),
      }),
    ),
    {
      name: "chat",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);

export type ChatStore = ChatStoreState & ChatStoreActions;

export default useChatStore;
