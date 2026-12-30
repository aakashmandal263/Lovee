import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { chapters } from "@/lib/personal";
import { Heart } from "./Ornament";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 sm:px-8 sm:py-7">
      <Link to="/" className="flex min-w-0 items-center gap-2.5 text-foreground">
        <Heart className="h-3.5 w-3.5 shrink-0 text-primary" />
        <span className="truncate font-serif text-lg tracking-[0.42em] sm:text-xl">LOVEGURU</span>
      </Link>

      <nav aria-label="Chapters" className="hidden items-center gap-5 lg:flex">
        {chapters.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            activeOptions={{ exact: true }}
            className="nav-link font-sans text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "nav-link-active text-foreground" }}
          >
            {c.title}
          </Link>
        ))}
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Open chapters"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-soft bg-card/70 text-foreground backdrop-blur-sm transition-colors hover:bg-card lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </SheetTrigger>
        <SheetContent side="right" className="border-gold-soft bg-background px-7 pt-14">
          <SheetTitle className="font-script text-4xl font-normal text-primary">
            our chapters
          </SheetTitle>
          <ul className="mt-6 divide-y divide-border">
            {chapters.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 text-muted-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  <span className="w-7 font-serif text-sm italic text-gold-deep">{c.numeral}</span>
                  <span className="font-serif text-2xl">{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </header>
  );
}
