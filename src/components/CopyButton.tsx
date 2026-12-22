import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { cn } from "../lib/cn";
import { copyToClipboard } from "../lib/browser";
import { labels } from "../labels";

export interface CopyButtonProps {
  value: string;
  label?: string;
  successMessage?: string;
  errorMessage?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = labels.copy,
  successMessage = labels.copied,
  errorMessage = labels.copyError,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (await copyToClipboard(value)) {
      setCopied(true);
      toast.success(successMessage);
      setTimeout(() => setCopied(false), 1500);
    } else {
      toast.error(errorMessage);
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("h-8 w-8 rounded-lg text-muted-foreground [&_svg]:size-4", className)}
      onClick={handleCopy}
      aria-label={label}
      title={label}
    >
      {copied ? (
        <Check className="ui-tick text-success" data-on="true" strokeWidth={3} />
      ) : (
        <Copy />
      )}
    </Button>
  );
}
