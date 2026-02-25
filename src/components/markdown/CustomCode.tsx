"use client";

import { cn } from "@/lib/utils";

export default function CustomCode({
  inline,
  className,
  children,
  ...props
}: any) {
  const code = String(children).replace(/\n$/, "");

  if (inline) {
    return (
      <code className="inline bg-gray-100 dark:bg-gray-800 overflow-x-auto px-1.5 py-0.5 rounded text-sm font-mono max-w-full">
        {children}
      </code>
    );
  }

  return (
    <code
      className={cn(
        // "font-mono text-sm block max-w-[calc(100%_-_500px)]",
        "font-mono text-sm block max-w-full",
        className,
      )}
      {...props}
    >
      {code}
    </code>
  );
}
