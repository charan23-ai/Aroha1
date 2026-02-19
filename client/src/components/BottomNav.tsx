import { Link, useLocation } from "wouter";
import { Home, NotebookPen, MessageCircleHeart, Trophy, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Home" },
    { href: "/journal", icon: NotebookPen, label: "Journal" },
    { href: "/community", icon: MessageCircleHeart, label: "Community" },
    { href: "/challenges", icon: Trophy, label: "Growth" },
  ];

  if (location === "/" || location === "/quiz") return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border/40 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto h-16 px-4">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = location === href;
          return (
            <Link key={href} href={href}>
              <div
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 w-16 h-14 rounded-xl transition-all duration-200 cursor-pointer",
                  isActive 
                    ? "text-primary bg-primary/10 font-medium" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "fill-current")} />
                <span className="text-[10px]">{label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
