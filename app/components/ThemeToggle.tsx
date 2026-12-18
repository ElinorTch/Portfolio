"use client";

import { Moon, Sun1 } from "iconsax-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="size-9" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      className="border-border text-muted hover:border-border-hover hover:text-foreground flex size-9 items-center justify-center rounded-full border transition-colors"
    >
      {isDark ? <Sun1 size={16} color="currentColor" /> : <Moon size={16} color="currentColor" />}
    </button>
  );
}
