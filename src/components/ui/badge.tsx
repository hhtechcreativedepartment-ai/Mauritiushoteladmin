import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Badge({ className, children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  const tone = typeof children === "string" ? children.toLowerCase().replaceAll(" ", "-") : "default";
  return <span className={cn("badge", `badge--${tone}`, className)} {...props}><span aria-hidden="true" />{children}</span>;
}
