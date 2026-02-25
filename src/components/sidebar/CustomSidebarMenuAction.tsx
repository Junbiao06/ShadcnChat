import { SidebarMenuAction } from "@/components/ui/sidebar";

import { Ellipsis, Pen, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const CustomSidebarMenuAction = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center justify-center text-center m-auto pt-1.5 cursor-pointer hover:!bg-transparent cursor-pointer"
        asChild
      >
        <SidebarMenuAction className="hover:!bg-transparent">
          <Ellipsis className="size-4" />
          <span className="sr-only">More</span>
        </SidebarMenuAction>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="end"
        sideOffset={4}
        alignOffset={-4}
        className="w-25"
      >
        <DropdownMenuItem className="h-10" asChild>
          <Button variant={"ghost"} className="w-full flex justify-start">
            <Pen />
            <p className="text-secondary">重命名</p>
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem className="h-10" asChild>
          <Button
            variant={"ghost"}
            className="w-full flex justify-start hover:bg-destructive/70 dark:hover:bg-destructive/30 focus-visible:bg-destructive/70 dark:focus-visible:bg-destructive/50"
          >
            <Trash2 className="text-red-400" />
            <p className="text-red-400">删除聊天</p>
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CustomSidebarMenuAction;
