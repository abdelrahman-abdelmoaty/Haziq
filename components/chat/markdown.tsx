import Link from "next/link";
import React, { memo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import remarkFrontmatter from "remark-frontmatter";
import remarkMath from "remark-math";
import rehypeFormat from "rehype-format";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { cn } from "@/lib/utils";

// Custom code block component with proper syntax highlighting
const CodeBlock = ({
  inline,
  className,
  children,
  ...props
}: React.ComponentProps<"code"> & { inline?: boolean }) => {
  // For inline code
  if (inline) {
    return (
      <code
        className={cn(
          className,
          "rounded-md bg-muted/70 px-2 py-0.5 font-mono text-base font-medium border"
        )}
        {...props}
      >
        {children}
      </code>
    );
  }

  // For block code - let rehype-highlight handle the syntax highlighting
  return (
    <code className={cn(className, "font-mono text-base")} {...props}>
      {children}
    </code>
  );
};

// Custom pre component for code blocks
const PreBlock = ({ children, ...props }: React.ComponentProps<"pre">) => {
  return (
    <div className="relative group">
      <pre
        className="mt-3 mb-3 overflow-x-auto rounded-lg border bg-muted/50 font-mono text-base leading-relaxed shadow-sm"
        {...props}
      >
        {children}
      </pre>
    </div>
  );
};

// Custom components for react-markdown
const components: Partial<Components> = {
  code: CodeBlock,
  pre: PreBlock,
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="mt-3 mb-3 border-l-4 border-primary/30 bg-muted/30 pl-4 pr-4 py-2 italic rounded-r-md"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: ({ ...props }) => <hr className="my-4 border-border/50" {...props} />,
  table: ({ children, ...props }) => (
    <div className="my-3 overflow-x-auto">
      <table
        className="w-full border-collapse border border-border/50 rounded-md overflow-hidden"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead className="bg-muted/50" {...props}>
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }) => <tbody {...props}>{children}</tbody>,
  tr: ({ children, ...props }) => (
    <tr
      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
      {...props}
    >
      {children}
    </tr>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border border-border/50 px-3 py-2 text-left font-semibold text-base"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="border border-border/50 px-3 py-2 text-base" {...props}>
      {children}
    </td>
  ),
  ol: ({ children, ...props }) => (
    <ol className="my-3 ml-6 list-decimal space-y-1 [&>li]:pl-1" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="text-base leading-relaxed" {...props}>
      {children}
    </li>
  ),
  ul: ({ children, ...props }) => (
    <ul className="my-3 ml-6 list-disc space-y-1 [&>li]:pl-1" {...props}>
      {children}
    </ul>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-semibold text-foreground" {...props}>
      {children}
    </strong>
  ),
  em: ({ children, ...props }) => (
    <em className="italic text-muted-foreground" {...props}>
      {children}
    </em>
  ),
  a: ({ children, ...props }) => (
    // @ts-expect-error - Next.js Link component has different prop types
    <Link
      className="font-medium text-primary hover:text-primary/80 underline underline-offset-2 decoration-primary/50 hover:decoration-primary transition-colors"
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children}
    </Link>
  ),
  h1: ({ children, ...props }) => (
    <h1
      className="scroll-m-20 text-xl font-bold tracking-tight mb-4 text-foreground border-b border-border/30 pb-2 first:mt-0"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="scroll-m-20 text-lg font-semibold tracking-tight mb-3 text-foreground border-b border-border/20 pb-1 first:mt-0"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="scroll-m-20 text-base font-semibold tracking-tight mb-2 text-foreground first:mt-0"
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }) => (
    <h4
      className="scroll-m-20 text-base font-semibold tracking-tight mb-2 text-foreground first:mt-0"
      {...props}
    >
      {children}
    </h4>
  ),
  h5: ({ children, ...props }) => (
    <h5
      className="scroll-m-20 text-base font-medium tracking-tight mb-2 text-muted-foreground first:mt-0"
      {...props}
    >
      {children}
    </h5>
  ),
  h6: ({ children, ...props }) => (
    <h6
      className="scroll-m-20 text-xs font-medium tracking-tight mb-2 text-muted-foreground first:mt-0"
      {...props}
    >
      {children}
    </h6>
  ),
  p: ({ children, ...props }) => (
    <p
      className="leading-relaxed text-base text-foreground [&:not(:first-child)]:mt-3 [&:not(:last-child)]:mb-2 first:mt-0 last:mb-0"
      {...props}
    >
      {children}
    </p>
  ),
};

// Configure plugins
const remarkPlugins = [
  remarkDirective,
  remarkFrontmatter,
  remarkGfm,
  remarkMath,
];
const rehypePlugins = [rehypeFormat, rehypeHighlight];

const NonMemoizedMarkdown = ({ children }: { children: string }) => {
  return (
    <div className="prose prose-sm max-w-none text-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:mb-0 [&_p+p]:mt-3">
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
};

export const Markdown = memo(
  NonMemoizedMarkdown,
  (prevProps, nextProps) => prevProps.children === nextProps.children
);
