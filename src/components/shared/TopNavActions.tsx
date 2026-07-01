import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";

interface TopNavActionsProps {
  onToggleMobileMenu?: () => void;
  isMenuOpen?: boolean;
}

export function TopNavActions({
  onToggleMobileMenu,
  isMenuOpen,
}: TopNavActionsProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <ThemeToggle />
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onToggleMobileMenu}
        aria-label="Open matches"
        aria-expanded={isMenuOpen}
      >
        <Menu className="h-5 w-5" />
      </Button>
    </div>
  );
}
