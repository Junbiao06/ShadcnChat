"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Separator } from "../ui/separator";
import CustomSidebarFooter from "./CustomSidebarFooter";

import CustomSidebarHeader from "./CustomSidebarHeader";
import ChatListContent from "./ChatListContent";
import { Button } from "../ui/button";
import Link from "next/link";




const AppSidebar = () => {
  return (
    <Sidebar side="left" className="md:flex">
      <CustomSidebarHeader />
      <Separator />
      <SidebarContent>
        <SidebarMenuItem className="flex justify-center">
          <Button
            className="flex justify-center items-center rounded-xl mx-2 mt-6 mb-2 px-4 py-2 w-2/3"
            asChild
          >
            <Link href="/">开启新对话</Link>
          </Button>
        </SidebarMenuItem>
        <SidebarGroup>
          <SidebarGroupLabel>对话记录</SidebarGroupLabel>
          <SidebarMenu>
            <ChatListContent />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <CustomSidebarFooter />
    </Sidebar>
  );
};

export default AppSidebar;
