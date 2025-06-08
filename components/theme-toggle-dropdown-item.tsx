import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { DropdownMenuItem } from "./ui/dropdown-menu";

export default function ThemeToggleDropdownItem() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <DropdownMenuItem
      onClick={e => {
        setTheme(currentTheme === "dark" ? "light" : "dark");
        e.preventDefault();
      }}
    >
      <span className="capitalize">{theme}</span>
      {currentTheme === "dark" ? (
        <Sun className="h-4 w-4 ms-auto" />
      ) : (
        <Moon className="h-4 w-4 ms-auto" />
      )}
    </DropdownMenuItem>
  );
}
