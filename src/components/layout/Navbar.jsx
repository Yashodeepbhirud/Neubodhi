"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="w-full bg-transparent">
      <div className="mx-auto max-w-8xl flex items-center justify-between px-4 sm:px-6 md:px-20 py-6 gap-x-4 sm:gap-x-6 lg:gap-x-12">
        {/* LEFT: Logo + Name */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/neubodhi-logo.png"
            width={30}
            height={36}
            alt="Neubodhi Logo"
          />
          <span className="text-[16px] text-zinc-900 font-light font-exo2 whitespace-nowrap">
            Neubodhi
          </span>
        </Link>

        {/* RIGHT: Links */}
        <div className="hidden sm:flex flex-row gap-4 sm:gap-6 text-sm sm:text-base">
          <Link
            href="/"
            className={`text-base font-normal font-exo2 ${
              isActive("/")
                ? "text-zinc-900"
                : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Home
          </Link>

          <Link
            href="/projects"
            className={`text-base font-normal font-exo2 ${
              isActive("/projects")
                ? "text-zinc-900"
                : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Projects
          </Link>

          <Link
            href="/about"
            className={`text-base font-normal font-exo2 ${
              isActive("/about")
                ? "text-zinc-900"
                : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className={`text-base font-normal font-exo2 ${
              isActive("/contact")
                ? "text-zinc-900"
                : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Contact Us
          </Link>
        </div>

        <button
          className="sm:hidden text-2xl text-zinc-900 transition-transform duration-400"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="sm:hidden absolute right-4 top-[62px] w-28 bg-[#F8F8FF] rounded-lg shadow-lg py-4 z-50">
          <div className="flex flex-col gap-3 text-right px-4">
            {[
              { name: "Home", href: "/" },
              { name: "Projects", href: "/projects" },
              { name: "About Us", href: "/about" },
              { name: "Contact Us", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-base font-normal font-exo2 transition-colors
                ${
                  isActive(item.href)
                    ? "text-zinc-900"
                    : "text-neutral-400 hover:text-zinc-900"
                }
              `}
              >
                {item.name}
              </Link>
            ))}
          </div>{" "}
        </div>
      )}
    </nav>
  );
}
