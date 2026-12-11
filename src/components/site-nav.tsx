"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hasContent, sections } from "@/lib/content";

// The "jing" wordmark links home (the phone menu also lists "home");
// empty sections stay out of the nav.
const navLinks = sections
  .filter((s) => hasContent(s.slug))
  .map((s) => ({ href: `/${s.slug}`, label: s.title }));

function NavLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "font-nav text-base transition-colors hover:text-foreground",
        active ? "text-foreground font-medium" : "text-muted-foreground",
      )}
    >
      {label}
    </Link>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-18 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight transition-colors hover:text-primary"
        >
          jing
        </Link>

        <div className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} active={isActive(link.href)} />
          ))}
        </div>

        <div className="sm:hidden">
          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" aria-label="Open menu" />}
            >
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle>menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 px-4">
                {[{ href: "/", label: "home" }, ...navLinks].map((link) => (
                  <NavLink key={link.href} {...link} active={isActive(link.href)} />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
