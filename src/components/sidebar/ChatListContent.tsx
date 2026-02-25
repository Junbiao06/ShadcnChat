"use client";

import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import useSWR from "swr";
import CustomSidebarMenuAction from "./CustomSidebarMenuAction";

interface ChatItem {
  conversationId: string;
  title: string;
  file: string;
  messageCount: number;
}

const ChatListContent = () => {
  const router = useRouter();
  const params = useParams();

  const { data: chatList = [], isLoading } = useSWR<ChatItem[]>(
    "/api/chat/list",
    async (url) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch chat list");
      return response.json();
    },
    {
      refreshInterval: 3000,
    },
  );

  const handleClick = (id: string) => {
    router.push(`/chat/${id}`);
  };

  if (isLoading) {
    return (
      <div className="px-4 py-2 text-sm text-muted-foreground">加载中...</div>
    );
  }

  if (chatList.length === 0) {
    return (
      <div className="px-4 py-2 text-sm text-muted-foreground">
        暂无对话记录
      </div>
    );
  }

  return (
    <>
      {chatList.map((item, index) => (
        <SidebarMenuItem key={index} className="flex items-center">
          <SidebarMenuButton
            onClick={() => handleClick(item.conversationId)}
            className={cn(
              "cursor-pointe h-10 rounded-xl",
              item.conversationId === params.id &&
                "bg-sidebar-accent text-sidebar-accent-foreground",
            )}
          >
            {item.title}
          </SidebarMenuButton>
          <CustomSidebarMenuAction />
        </SidebarMenuItem>
      ))}
    </>
  );
};

export default ChatListContent;
