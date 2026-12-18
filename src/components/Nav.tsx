"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import Logo from "./Logo";

export default function Nav() {
  const pathname = usePathname();
  return (
    <header>
      <div className="container-x flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4 sm:gap-x-8">
        <Link href="/" className="inline-flex min-h-11 items-center" aria-label="FDC, accueil">
          <Logo height={30} />
        </Link>
        <nav aria-label="Navigation principale" className="order-3 w-full sm:order-none sm:w-auto sm:flex-1">
          <ul className="flex flex-wrap items-center gap-x-0.5 gap-y-0 text-[15px] font-medium -ml-2.5 sm:-ml-3 sm:gap-x-1 sm:text-[16px]">
            {nav.map((item) => {
              const active = pathname === item.href || pathname === item.href.slice(0, -1);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-2.5 hover:bg-sand sm:px-3 ${
                      active ? "bg-sand text-ink" : "text-steel"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href="/contact/" className="btn btn-signal min-h-11 px-4 text-[14px] sm:px-5 sm:text-[15px]">
          Demander ma maquette
        </Link>
      </div>
    </header>
  );
}
