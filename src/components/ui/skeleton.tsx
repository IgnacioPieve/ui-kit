import * as React from "react";
import { cn } from "../../lib/cn";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("ui-skeleton rounded-2xl", className)} {...props} />
  );
}

export { Skeleton };
