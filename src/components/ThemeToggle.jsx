import { Moon, Sun } from "lucide-react";
import { toggleTheme, useTheme } from "../lib/theme";

const ThemeToggle = ({ className = "" }) => {
  const isDark = useTheme() === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className={`p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors ${className}`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeToggle;
