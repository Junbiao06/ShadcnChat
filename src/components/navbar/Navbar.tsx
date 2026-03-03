"use client";
import Link from "next/link";
import NavbarModeToggle from "./NavbarModeToggle";
import NavbarEllipsis from "./NavbarEllipsis";
import NavbarSidebarController from "./NavbarSidebarController";
import { useSidebar } from "../ui/sidebar";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const Navbar = () => {
  const { open } = useSidebar();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (open) {
      setAnimating(true);

      const timer = setTimeout(() => {
        setAnimating(false);
      }, 1000); // 等于你的动画 duration

      return () => clearTimeout(timer);
    }
  }, [open]);




  return (
    <nav
      className={cn(
        "flex justify-between items-center border-b border-gray-400 pb-4 sticky top-0 bg-background z-10 p-4 -mt-4",
        "transition-[width] duration-300 ease-in-out",
        open ? "w-[calc(100vw-var(--sidebar-width))]" : "w-screen",
        animating && "will-change-transform",
      )}
    >
      <NavbarSidebarController />
      <Link href={"/"} className="flex items-center gap-4">
        <p className="font-playwrite text-xl tracking-wide hidden sm:block">
          ShadcnChat.
        </p>
      </Link>
      <div className="flex items-center gap-2">
        <div className="hidden sm:block">
          <NavbarModeToggle />
        </div>
        <NavbarEllipsis />
      </div>
    </nav>
  );
};

export default Navbar;
