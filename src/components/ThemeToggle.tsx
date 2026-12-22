import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useTheme } from "../hooks/useTheme";
import { labels } from "../labels";

export interface ThemeToggleProps {
  label?: string;
}

export function ThemeToggle({ label = labels.toggleTheme }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={label} title={label}>
      <Icon />
    </Button>
  );
}
