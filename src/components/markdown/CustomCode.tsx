"use client";
import { cn } from "@/lib/utils";
import { useSidebar } from "../ui/sidebar";

export default function CustomCode({
  inline,
  className,
  children,
  ...props
}: any) {
  const code = String(children).replace(/\n$/, "");
  const getCookie = (name: string): string | null => {
    if (typeof document === "undefined") return null;

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(";").shift() || null;
    }
    return null;
  };

  // 获取侧边栏状态
  const { open } = useSidebar();
  const sidebarState = open;
  console.log(sidebarState);

  if (inline) {
    return (
      <code className="inline bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    );
  }

  return (
    <code
      className={cn("font-mono text-sm block", "max-w-full", className)}
      {...props}
    >
      {code}
    </code>
  );
}
