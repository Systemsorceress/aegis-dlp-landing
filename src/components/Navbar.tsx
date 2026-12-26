"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/links";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";

const cta =
  "cta-glow inline-flex items-center justify-center rounded-full bg-mint font-semibold text-ink transition-colors duration-300 hover:bg-[#6ee7b7]";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex h-[68px] lg:h-20 items-center justify-between">
          <a href="#main" className="-ml-1 shrink-0 rounded-md">
            <Logo className="h-14 lg:h-[72px]" preload />
          </a>

          <ul className="hidden items-center gap-5 text-[15px] lg:gap-8 md:flex">
            {navigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="rounded-sm bg-[linear-gradient(var(--color-mint),var(--color-mint))] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-1 text-sage transition-[color,background-size] duration-300 hover:bg-[length:100%_1px] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#get-started" className={`${cta} px-5 py-2`}>Get Started</a>
            </li>
          </ul>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center rounded-lg text-white md:hidden"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>

        <ul id="mobile-menu" hidden={!open} className="space-y-1 border-t border-line pb-6 pt-3 md:hidden">
          {navigation.map((item) => (
            <li key={item.label}>
              <a href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-lg text-sage transition-colors hover:text-white">
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href="#get-started" onClick={() => setOpen(false)} className={`${cta} w-full py-3`}>Get Started</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
