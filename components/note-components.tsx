import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

export const noteComponents: MDXComponents = {
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="font-mono text-[15px] sm:text-[16px] leading-[1.7] my-5 text-foreground/85"
      {...props}
    >
      {children}
    </p>
  ),
  em: ({ children, ...props }: ComponentPropsWithoutRef<"em">) => (
    <em className="italic text-foreground" {...props}>
      {children}
    </em>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-medium text-foreground" {...props}>
      {children}
    </strong>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="font-mono text-[15px] sm:text-[16px] leading-[1.7] my-5 space-y-2 list-disc pl-6 marker:text-brand"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="font-mono text-[15px] sm:text-[16px] leading-[1.7] my-5 space-y-2 list-decimal pl-6 marker:text-brand"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="text-foreground/85 pl-1" {...props}>
      {children}
    </li>
  ),
  blockquote: ({
    children,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="font-mono text-[15px] sm:text-[16px] italic border-l-2 border-brand pl-5 my-7 text-foreground/75"
      {...props}
    >
      {children}
    </blockquote>
  ),
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => (
    <a
      href={href}
      className="text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-10 border-foreground/15" {...props} />
  ),
  code: ({ children, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className="text-[0.9em] bg-foreground/5 px-1 py-0.5 rounded"
      {...props}
    >
      {children}
    </code>
  ),
};
