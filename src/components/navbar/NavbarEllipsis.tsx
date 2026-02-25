import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Ellipsis, Share, Trash2 } from "lucide-react";

const NavbarEllipsis = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size={"icon"} variant={"ghost"}>
          <Ellipsis className="size-6" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="end"
        sideOffset={4}
        alignOffset={-4}
        className="w-25"
      >
        <DropdownMenuItem asChild>
          <Button variant={"ghost"} className="w-full flex justify-start">
            <Share />
            <p className="text-secondary">复制链接</p>
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Button
            variant={"ghost"}
            className="w-full flex justify-start hover:!bg-destructive/20 dark:hover:bg-destructive/30 focus-visible:!bg-destructive/20 dark:focus-visible:bg-destructive/50"
          >
            <Trash2 className="text-red-400" />
            <p className="text-red-400">删除聊天</p>
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NavbarEllipsis;
