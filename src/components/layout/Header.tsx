"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";

const NAV_ITEMS = [
  { href: "#about", label: "ABOUT" },
  { href: "#works", label: "WORKS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#style", label: "DEVELOPMENT STYLE" },
  // Contact セクションを一時非表示にしているため、再表示時にコメントを解除
  // { href: "#contact", label: "CONTACT" },
];

const GITHUB_URL = "https://github.com/chiyo-labs";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="text-lg font-bold tracking-wide text-primary-dark">
            Haru
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-dark"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground-muted transition-colors hover:text-primary-dark"
            >
              GitHub
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-foreground md:hidden"
            aria-label="メニューを開閉する"
            aria-expanded={isOpen}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 bg-foreground transition-transform ${
                  isOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-foreground transition-opacity ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] block h-0.5 w-5 bg-foreground transition-transform ${
                  isOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {isOpen && (
        <nav className="border-t border-border bg-background md:hidden">
          <Container>
            <div className="flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-2 py-3 text-sm font-medium text-foreground-muted hover:bg-surface hover:text-primary-dark"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-2 py-3 text-sm font-medium text-foreground-muted hover:bg-surface hover:text-primary-dark"
              >
                GitHub
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
