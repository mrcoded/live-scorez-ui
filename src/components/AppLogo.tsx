import { cn } from "@/lib/utils";

interface AppLogoProps {
  className?: string;
}

export function AppLogo({ className }: AppLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        className="fill-primary"
      />
      <circle
        cx="16"
        cy="16"
        r="9"
        className="fill-none stroke-primary-foreground"
        strokeWidth="1.8"
      />
      <path
        d="M7 16h18M16 7v18M10.4 10.4c4 2 7.2 2 11.2 0M10.4 21.6c4-2 7.2-2 11.2 0"
        className="fill-none stroke-primary-foreground"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
