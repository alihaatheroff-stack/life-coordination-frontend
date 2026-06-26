import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuDropdown,
  NavigationMenuItem,
  NavigationMenuItems,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { navigationCategories, adminRoutes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLeftSidebarOptional } from "./LeftSidebarContext";

export const MainNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const leftSidebar = useLeftSidebarOptional();

  const isActive = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <div
      className="w-full"
      onClick={() => leftSidebar?.closeSidebar()}
      role="presentation"
    >
      <NavigationMenu className="hidden lg:flex w-full">
        <NavigationMenuList className="gap-y-3 gap-x-10 flex-wrap justify-center w-full relative">
          {navigationCategories.map((category) => {
            // Direct link without dropdown (no items)
            if (category.directLink && category.items.length === 0) {
              return (
                <NavigationMenuItem key={category.title}>
                  <Link
                    to={category.directLink}
                    className={cn(
                      "h-10 px-4 text-sm font-medium flex items-center rounded-md hover:bg-muted/80 transition-colors text-foreground",
                      isActive(category.directLink) &&
                        "text-primary bg-muted/50"
                    )}
                  >
                    <category.icon
                      className={cn("h-4 w-4 mr-2", category.iconClassName)}
                    />
                    {category.title}
                  </Link>
                </NavigationMenuItem>
              );
            }

            // Direct link WITH dropdown (has both directLink and items)
            if (category.directLink && category.items.length > 0) {
              return (
                <NavigationMenuItem key={category.title}>
                  <NavigationMenuDropdown>
                    <NavigationMenuTrigger
                      className={cn(
                        "h-10 px-4 text-sm font-medium bg-transparent hover:bg-muted/80 hover:text-foreground focus:text-foreground data-[active]:bg-muted/80 text-foreground",
                        (isActive(category.directLink) ||
                          category.items.some((item) => isActive(item.path))) &&
                          "text-primary"
                      )}
                      onClick={() => navigate(category.directLink!)}
                    >
                      <category.icon
                        className={cn("h-4 w-4 mr-2", category.iconClassName)}
                      />
                      {category.title}
                    </NavigationMenuTrigger>
                    <NavigationMenuItems className="z-[100]">
                      <NavigationMenuContent>
                        <div
                          className={cn(
                            "p-4 bg-popover w-full min-h-full",
                            category.items.length > 6
                              ? "min-w-[900px]"
                              : "min-w-[600px]"
                          )}
                        >
                          {/* Direct link to main page */}
                          <Link
                            to={category.directLink}
                            className="flex items-center gap-3 rounded-md p-3 mb-3 bg-primary/10 hover:bg-primary/20 transition-colors border border-primary/20"
                          >
                            <category.icon
                              className={cn(
                                "h-5 w-5 text-primary",
                                category.iconClassName
                              )}
                            />
                            <div>
                              <span className="font-medium text-foreground">
                                Go to {category.title}
                              </span>
                              <p className="text-xs text-muted-foreground">
                                View all {category.title.toLowerCase()} features
                              </p>
                            </div>
                          </Link>
                          <div className="border-t border-border mb-3" />
                          <div
                            className={cn(
                              "grid gap-2",
                              category.items.length > 6
                                ? "grid-cols-3"
                                : "grid-cols-2"
                            )}
                          >
                            {category.items.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                target={
                                  item.openInNewTab ? "_blank" : undefined
                                }
                                rel={
                                  item.openInNewTab
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className={cn(
                                  "group grid select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
                                  isActive(item.path) &&
                                    "bg-accent/50 text-primary"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  {item.icon && (
                                    <item.icon className="h-4 w-4" />
                                  )}
                                  <div className="text-sm font-medium text-foreground">
                                    {item.title}
                                  </div>
                                </div>
                                {item.description && (
                                  <p className="line-clamp-2 text-xs text-muted-foreground">
                                    {item.description}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItems>
                  </NavigationMenuDropdown>
                </NavigationMenuItem>
              );
            }

            return (
              <NavigationMenuItem key={category.title}>
                <NavigationMenuDropdown>
                  <NavigationMenuTrigger
                    className={cn(
                      "h-10 px-4 text-sm font-medium bg-transparent hover:bg-muted/80 hover:text-foreground focus:text-foreground data-[active]:bg-muted/80 text-foreground",
                      category.items.some((item) => isActive(item.path)) &&
                        "text-primary"
                    )}
                  >
                    <category.icon
                      className={cn("h-4 w-4 mr-2", category.iconClassName)}
                    />
                    {category.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuItems className="z-[100]">
                    <NavigationMenuContent>
                      {category.isMegaMenu ? (
                        <div className="grid gap-3 p-6 w-full min-w-[900px] max-w-[calc(100vw-2rem)] min-h-full max-h-[70vh] overflow-y-auto grid-cols-3 bg-popover">
                          {category.items.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={cn(
                                "group grid select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                                isActive(item.path) &&
                                  "bg-accent/50 text-primary"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                {item.icon && <item.icon className="h-4 w-4" />}
                                <div className="text-sm font-medium leading-none">
                                  {item.title}
                                </div>
                              </div>
                              {item.description && (
                                <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                                  {item.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "p-4 bg-popover max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto",
                            category.items.length > 6
                              ? "w-[900px]"
                              : "w-[600px]"
                          )}
                        >
                          {category.featured && (
                            <>
                              <div className="grid gap-2 mb-4">
                                {category.featured.map((item) => (
                                  <Link
                                    key={item.path}
                                    to={item.path}
                                    className={cn(
                                      "flex items-center gap-3 rounded-md p-3 bg-accent/50 hover:bg-accent transition-colors",
                                      isActive(item.path) &&
                                        "bg-primary/10 border-l-2 border-primary"
                                    )}
                                  >
                                    {item.icon && (
                                      <item.icon className="h-5 w-5 text-primary" />
                                    )}
                                    <span className="font-medium">
                                      {item.title}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                              <div className="border-t border-border mb-4" />
                            </>
                          )}
                          <div
                            className={cn(
                              "grid gap-2",
                              category.items.length > 6
                                ? "grid-cols-3"
                                : "grid-cols-2"
                            )}
                          >
                            {category.items.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                target={
                                  item.openInNewTab ? "_blank" : undefined
                                }
                                rel={
                                  item.openInNewTab
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className={cn(
                                  "group grid select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
                                  isActive(item.path) &&
                                    "bg-accent/50 text-primary"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  {item.icon && (
                                    <item.icon className="h-4 w-4" />
                                  )}
                                  <div className="text-sm font-medium">
                                    {item.title}
                                  </div>
                                </div>
                                {item.description && (
                                  <p className="line-clamp-2 text-xs text-muted-foreground">
                                    {item.description}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </NavigationMenuContent>
                  </NavigationMenuItems>
                </NavigationMenuDropdown>
              </NavigationMenuItem>
            );
          })}

          {/* Admin Menu - Only visible to admins */}
          {isAdmin && (
            <NavigationMenuItem>
              <NavigationMenuDropdown>
                <NavigationMenuTrigger
                  className={cn(
                    "h-10 px-4 text-sm font-medium bg-primary/10 hover:bg-primary/20 hover:text-foreground focus:text-foreground data-[active]:bg-primary/20 text-foreground",
                    adminRoutes.some((item) => isActive(item.path)) &&
                      "text-primary"
                  )}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </NavigationMenuTrigger>
                <NavigationMenuItems className="z-[100]">
                  <NavigationMenuContent>
                    <div
                      className={cn(
                        "p-4 bg-popover w-full max-w-[calc(100vw-2rem)] min-h-full max-h-[70vh] overflow-y-auto",
                        adminRoutes.length > 6
                          ? "min-w-[750px]"
                          : "min-w-[500px]"
                      )}
                    >
                      <div
                        className={cn(
                          "grid gap-2",
                          adminRoutes.length > 6 ? "grid-cols-3" : "grid-cols-2"
                        )}
                      >
                        {adminRoutes.map((item) => (
                          <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={cn(
                              "flex items-center gap-3 rounded-md p-3 text-left transition-colors hover:bg-accent hover:text-accent-foreground w-full",
                              isActive(item.path) && "bg-accent/50 text-primary"
                            )}
                          >
                            <item.icon className="h-4 w-4" />
                            <span className="text-sm font-medium">
                              {item.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItems>
              </NavigationMenuDropdown>
            </NavigationMenuItem>
          )}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};
