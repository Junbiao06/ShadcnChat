"use client";

import { SidebarFooter, SidebarMenuItem } from "@/components/ui/sidebar";

import { UserButton, useUser } from "@clerk/nextjs";
import { Settings, User } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const CustomSidebarFooter = () => {
  const { user, isSignedIn } = useUser();

  return (
    <SidebarFooter>
      <SidebarMenuItem className="flex justify-between items-center">
        <div className="flex items-center p-2 gap-2">
          {isSignedIn ? (
            <>
              <UserButton />
              <p className="font-playwrite text-sm tracking-wide">
                Welcome, {user?.firstName}
              </p>
            </>
          ) : (
            <>
              <User />
              <p className="">Please login first.</p>
            </>
          )}
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button className="" variant={"ghost"} size={"icon"}>
              <Settings />
            </Button>
          </TooltipTrigger>
          <TooltipContent>设置</TooltipContent>
        </Tooltip>
      </SidebarMenuItem>
    </SidebarFooter>
  );
};

export default CustomSidebarFooter;
