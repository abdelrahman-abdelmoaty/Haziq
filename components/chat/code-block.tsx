"use client";

import { ReactNode } from "react";

interface CodeBlockProps {
  node: unknown;
  inline: boolean;
  className: string;
  children: ReactNode;
}

export function CodeBlock({ className, children, ...props }: CodeBlockProps) {
  return (
    <code
      className={`${className} relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold`}
      {...props}
    >
      {children}
    </code>
  );
}
