import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SideBySideBlockProps = {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  title: string;
  imageLeft: boolean;
  children: ReactNode;
};

export function SideBySideBlock({
  image,
  imageAlt,
  imagePosition,
  imageFit = "contain",
  title,
  imageLeft,
  children,
}: SideBySideBlockProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:gap-8",
        !imageLeft && "sm:flex-row-reverse"
      )}
    >
      <div className="w-full shrink-0 sm:w-1/2">
        <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-muted/40">
          <img
            src={image}
            alt={imageAlt}
            className={cn(
              "h-full w-full",
              imageFit === "contain" ? "object-contain" : "object-cover"
            )}
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        </div>
      </div>

      <div className="flex w-full flex-col justify-center space-y-4 sm:w-1/2 md:space-y-6">
        <h3 className="text-xl font-bold text-foreground sm:text-2xl md:text-3xl">{title}</h3>
        {children}
      </div>
    </div>
  );
}
