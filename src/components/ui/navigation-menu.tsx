import * as React from "react";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const HOVER_CLOSE_DELAY = 120;

type AnchorPosition = "bottom start" | "bottom end";

const DropdownAnchorContext =
  React.createContext<React.MutableRefObject<AnchorPosition> | null>(null);

const NavigationMenu = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-navigation-menu-root
    className={cn(
      "relative z-10 flex max-w-max flex-1 items-center justify-center",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
NavigationMenu.displayName = "NavigationMenu";

const NavigationMenuList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "group flex flex-1 list-none items-center justify-center space-x-1",
      className
    )}
    {...props}
  />
));
NavigationMenuList.displayName = "NavigationMenuList";

const NavigationMenuItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("relative", className)} {...props} />
));
NavigationMenuItem.displayName = "NavigationMenuItem";

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 data-[active]:bg-muted/80"
);

type NavigationMenuTriggerProps = Omit<
  React.ComponentPropsWithoutRef<typeof MenuButton>,
  "children"
> & { children: React.ReactNode };

const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(({ className, children, ...props }, ref) => (
  <MenuButton
    ref={ref}
    className={cn(
      navigationMenuTriggerStyle(),
      "data-[active]:bg-muted/80 data-[active]:text-foreground",
      className
    )}
    {...props}
  >
    {children}{" "}
    <ChevronDown
      className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[active]:rotate-180"
      aria-hidden="true"
    />
  </MenuButton>
));
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "w-auto rounded-md border bg-popover text-popover-foreground shadow-lg",
      className
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = "NavigationMenuContent";

const navigationMenuItemsStyle =
  "z-[100] origin-top rounded-md border bg-popover text-popover-foreground shadow-lg transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0";

const NavigationMenuItems = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof MenuItems>
>(({ className, ...props }, ref) => {
  const anchorRef = React.useContext(DropdownAnchorContext);
  const anchor = anchorRef?.current ?? "bottom start";
  return (
    <MenuItems
      ref={ref}
      anchor={anchor}
      transition
      className={cn(
        navigationMenuItemsStyle,
        "data-[closed]:animate-out data-[closed]:fade-out-0 data-[closed]:zoom-out-95 data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95",
        className
      )}
      {...props}
    />
  );
});
NavigationMenuItems.displayName = "NavigationMenuItems";

/**
 * Wraps Menu trigger + items so the dropdown opens on hover and closes when the pointer leaves.
 * Use this instead of raw <Menu> for hover behavior.
 */
function NavigationMenuDropdown({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  /** When true, the next trigger click is from hover-open: do not run the trigger's onClick (e.g. navigate). */
  const skipTriggerClickRef = React.useRef(false);
  /** Anchor for the dropdown: "bottom end" when trigger is on right half of viewport, else "bottom start". */
  const anchorRef = React.useRef<AnchorPosition>("bottom start");

  const childArray = React.Children.toArray(children);
  const trigger = childArray[0];
  const rest = childArray.slice(1);

  return (
    <DropdownAnchorContext.Provider value={anchorRef}>
      <Menu as="div" className={className}>
        {({ close }) => (
          <div
            className="contents"
            onMouseEnter={() => {
              if (closeTimeoutRef.current) {
                clearTimeout(closeTimeoutRef.current);
                closeTimeoutRef.current = null;
              }
              const el = triggerRef.current;
              if (el) {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                anchorRef.current =
                  centerX > window.innerWidth / 2
                    ? "bottom end"
                    : "bottom start";
              }
              skipTriggerClickRef.current = true;
              triggerRef.current?.click();
            }}
            onMouseLeave={() => {
              closeTimeoutRef.current = setTimeout(close, HOVER_CLOSE_DELAY);
            }}
          >
            {React.isValidElement(trigger)
              ? React.cloneElement(
                  trigger as React.ReactElement<{
                    ref?: React.Ref<HTMLButtonElement>;
                    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
                  }>,
                  {
                    ref: triggerRef,
                    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
                      if (skipTriggerClickRef.current) {
                        skipTriggerClickRef.current = false;
                        return;
                      }
                      const el = trigger as React.ReactElement<{
                        onClick?: (
                          e: React.MouseEvent<HTMLButtonElement>
                        ) => void;
                      }>;
                      el.props.onClick?.(e);
                    },
                  }
                )
              : trigger}
            {rest}
          </div>
        )}
      </Menu>
    </DropdownAnchorContext.Provider>
  );
}
NavigationMenuDropdown.displayName = "NavigationMenuDropdown";

/** No-op for backward compatibility (e.g. SystemHeader). Headless UI does not use a shared viewport. */
const NavigationMenuViewport = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function NavigationMenuViewport(_, ref) {
  return null;
});
NavigationMenuViewport.displayName = "NavigationMenuViewport";

export {
  Menu,
  NavigationMenuDropdown,
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuItems,
  NavigationMenuViewport,
};
