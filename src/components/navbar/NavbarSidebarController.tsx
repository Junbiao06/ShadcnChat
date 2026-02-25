"use client";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { PanelLeft } from "lucide-react";
import { useSidebar } from "../ui/sidebar";

const NavbarSidebarController = () => {
  const { open, toggleSidebar } = useSidebar();

  return (
    <Tooltip>
      <TooltipTrigger>
        <PanelLeft className="cursor-pointer" onClick={toggleSidebar} />
      </TooltipTrigger>
      <TooltipContent side="right" align="end">
        {open ? "收起边栏" : "打开边栏"}
      </TooltipContent>
    </Tooltip>
  );
};

export default NavbarSidebarController;
