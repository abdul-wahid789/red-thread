import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm leading-[1.4] font-medium tracking-[-0.005em] whitespace-nowrap transition-all duration-150 outline-none select-none active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-thread text-on-thread hover:bg-thread-deep focus-visible:ring-thread",
        outline:
          "border-line bg-paper text-ink hover:bg-surface aria-expanded:bg-surface",
        secondary:
          "border-ink bg-paper text-ink hover:bg-surface aria-expanded:bg-surface",
        ghost:
          "text-ink-muted hover:bg-surface hover:text-ink aria-expanded:bg-surface aria-expanded:text-ink",
        destructive:
          "border-destructive/30 bg-thread-soft text-thread-ink hover:bg-warning-container",
        link: "text-thread underline-offset-4 hover:text-thread-deep hover:underline",
      },
      size: {
        default: "h-9 gap-1.5 px-4",
        sm: "h-8 gap-1.5 px-3 text-xs",
        lg: "h-10 gap-2 px-4",
        xl: "h-11 gap-2 px-6",
        icon: "size-9",
        auto: "h-auto gap-0 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  nativeButton,
  render,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  const isNonNativeRender =
    render !== undefined &&
    !(
      typeof render === "object" &&
      render !== null &&
      "type" in render &&
      render.type === "button"
    );

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={nativeButton ?? (isNonNativeRender ? false : true)}
      render={render}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
