"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const CustomPre = ({ children, ...props }: any) => {
  const [copied, setCopied] = useState(false);

  // 提取代码文本
  const getCodeText = () => {
    if (!children) return "";

    // 如果children是code元素，提取其文本内容
    if (children.props && children.props.children) {
      return String(children.props.children).replace(/\n$/, "");
    }

    return String(children).replace(/\n$/, "");
  };

  const handleCopy = async () => {
    const codeText = getCodeText();
    if (codeText) {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className={cn("relative group my-4", "max-w-full")}>
      <Button
        onClick={handleCopy}
        className="absolute top-3 right-3 transition-opacity bg-gray-800/80 hover:bg-gray-700/80 text-white"
        variant="outline"
        size="sm"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </Button>

      <pre
        {...props}
        className="block bg-codeblock p-4 rounded-lg overflow-x-auto border border-gray-200 dark:border-gray-800 shadow-md"
      >
        {children}
      </pre>
    </div>
  );
};

export default CustomPre;
