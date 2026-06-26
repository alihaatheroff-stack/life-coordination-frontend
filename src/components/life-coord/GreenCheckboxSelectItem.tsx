import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import * as SelectPrimitive from "@radix-ui/react-select";

// Custom SelectItem with green checkbox instead of tick
export const GreenCheckboxSelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      {/* Always show checkbox box, filled when selected */}
      <div className="green-checkbox-box h-4 w-4 rounded-[2px] border-2 border-black bg-transparent flex items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-3 w-3 text-black" />
        </SelectPrimitive.ItemIndicator>
      </div>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
GreenCheckboxSelectItem.displayName = SelectPrimitive.Item.displayName;
GreenCheckboxSelectItem.displayName = SelectPrimitive.Item.displayName;
