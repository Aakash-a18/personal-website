import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

export const essayComponents: MDXComponents = {
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="font-serif text-3xl sm:text-4xl tracking-tight mt-16 mb-5 text-foreground"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="font-reading text-xl font-semibold mt-12 mb-3 text-foreground"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="font-reading text-lg leading-[1.7] my-6 text-foreground/85"
      {...props}
    >
      {children}
    </p>
  ),
  blockquote: ({
    children,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="font-reading text-xl italic border-l-2 border-brand pl-6 my-10 text-foreground/75"
      {...props}
    >
      {children}
    </blockquote>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="font-reading text-lg leading-[1.7] my-6 space-y-2 list-disc pl-6 marker:text-brand"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="font-reading text-lg leading-[1.7] my-6 space-y-2 list-decimal pl-6 marker:text-brand"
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
  em: ({ children, ...props }: ComponentPropsWithoutRef<"em">) => (
    <em className="italic" {...props}>
      {children}
    </em>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-foreground" {...props}>
      {children}
    </strong>
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-12 border-foreground/15" {...props} />
  ),
  code: ({ children, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className="font-mono text-[0.9em] bg-foreground/5 px-1.5 py-0.5 rounded"
      {...props}
    >
      {children}
    </code>
  ),
};
