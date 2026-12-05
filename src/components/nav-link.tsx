"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: string }) {
  const pathname = usePathname();
  const activo = href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
        activo ? "bg-emerald-50 text-emerald-700" : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {children}
    </Link>
  );
}
