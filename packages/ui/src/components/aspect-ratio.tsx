import { cn } from "@repo/ui/lib/utils";

interface AspectRatioProps extends React.ComponentProps<"div"> {
  ratio: number;
}

function AspectRatio({
  ratio,
  className,
  children,
  ...props
}: AspectRatioProps) {
  return (
    <div
      className="relative w-full"
      data-slot="aspect-ratio-wrapper"
      style={{ paddingBottom: `${(1 / ratio) * 100}%` }}
    >
      <div
        className={cn("absolute inset-0", className)}
        data-slot="aspect-ratio"
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export { AspectRatio };
