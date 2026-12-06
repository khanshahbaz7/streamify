import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/Button";

const ThemeToggle = ({ resolved, onToggle }) => {
  const nextLabel =
    resolved === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggle}
      aria-label={nextLabel}
      title={nextLabel}
    >
      {resolved === "dark" ? (
        <Sun className="size-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="size-[18px]" aria-hidden="true" />
      )}
    </Button>
  );
};

export default ThemeToggle;
