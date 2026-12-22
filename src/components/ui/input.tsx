import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

const inputVariants = cva(
  // No number spinners: nobody adds up a price one peso at a time.
  "flex w-full rounded-[0.875rem] bg-transparent text-[0.9375rem] transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
  {
    variants: {
      variant: {
        default: "border border-input bg-background",
        /** No border until it is pointed at or edited: for editable tables. */
        ghost:
          "border border-transparent hover:border-input focus-visible:border-input",
        /** No box and no focus ring: for a field that **is** the content. Whoever
         * uses it owes the keyboard a focus mark (`focus-within:ring-2` outside). */
        bare: "border-0 bg-transparent shadow-none focus-visible:ring-0",
      },
      inputSize: {
        default: "h-11 px-3.5 py-2",
        sm: "h-9 rounded-xl px-2.5 py-1 text-sm",
      },
    },
    defaultVariants: { variant: "default", inputSize: "default" },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(inputVariants({ variant, inputSize }), className)}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input, inputVariants };
