import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Callout } from "@/components/mdx/callout";
import { Pre } from "@/components/mdx/pre";
import { ModeTabs, ModePanel } from "@/components/mdx/mode-tabs";
import { cn } from "@/lib/utils";

function A(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const href = props.href ?? "";
  const isExternal = href.startsWith("http");
  if (isExternal) {
    return <a {...props} target="_blank" rel="noopener noreferrer" className={cn("text-primary underline underline-offset-3 hover:text-accent", props.className)} />;
  }
  return <Link href={href} className={cn("text-primary underline underline-offset-3 hover:text-accent", props.className)}>{props.children}</Link>;
}

export const mdxComponents: MDXComponents = {
  a: A,
  pre: Pre,
  Callout,
  ModeTabs,
  ModePanel,
  table: (props) => <div className="my-6 overflow-x-auto"><table {...props} /></div>,
  h2: (props) => <h2 {...props} className={cn("scroll-mt-24", props.className)} />,
  h3: (props) => <h3 {...props} className={cn("scroll-mt-24", props.className)} />,
};
