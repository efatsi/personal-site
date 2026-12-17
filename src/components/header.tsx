"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
      <Link href="/" className="text-3xl font-bold">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex flex-wrap text-sm sm:text-base">
          {navItems.map(({ href, label }, index) => (
            <li key={href}>
              {index > 0 && (
                <span aria-hidden="true" className="mx-2">
                  |
                </span>
              )}
              <Link
                href={href}
                aria-current={
                  pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined
                }
                className="underline-offset-4 hover:underline aria-[current]:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
