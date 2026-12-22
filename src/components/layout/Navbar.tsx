"use client";

import { Command } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  onOpenCommand?: () => void;
}

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Credentials", href: "#credentials" },
  { label: "Stack", href: "#stack" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#"
          className="group inline-flex items-baseline gap-2.5 text-sm font-medium tracking-tight text-ink"
        >
          <span>{profile.name}</span>
          <span className="hidden font-mono text-[11px] text-muted sm:inline">
            // {profile.role}
          </span>
        </a>

        <div className="flex items-center gap-5 sm:gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-xs font-mono uppercase tracking-wider text-muted transition-colors duration-200 hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommand}
              title="Command Palette (Ctrl + K)"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-line bg-surface/50 px-3 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-ink/40 hover:text-ink sm:inline-flex cursor-pointer"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}