"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const servicesMenu = [
  {
    name: "Robotics",
    href: "/services/robotics",
    icon: "/icons/robo-icon.svg",
  },
  {
    name: "AI Services",
    href: "/services/digital",
    icon: "/icons/service-icon.svg",
  },
  {
    name: "Mechanical",
    href: "/services/mechanical",
    icon: "/icons/mechanical-icon.svg",
  },
];

const navItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", submenu: servicesMenu },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function ServiceMenuItem({ item }) {
  return (
    <Link
      href={item.href}
      className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-900 transition-colors hover:bg-zinc-100 rounded hover:text-black"
    >
      <Image
        src={item.icon}
        width={24}
        height={24}
        alt={item.name}
        className="text-slate-700"
      />
      <span>{item.name}</span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="w-full bg-transparent z-50 relative">
      <div className="mx-auto max-w-8xl flex items-center justify-between px-4 sm:px-6 md:px-20 py-6 gap-x-4 sm:gap-x-6 lg:gap-x-12">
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

        <div className="hidden sm:flex flex-row gap-4 sm:gap-6 text-sm sm:text-base">
          {navItems.map((item) =>
            item.submenu ? (
              <div key={item.name} className="relative group">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={item.submenu.some((sub) => isActive(sub.href))}
                  className={`text-base font-normal font-exo2 inline-flex items-center gap-1 bg-transparent text-left ${
                    item.submenu.some((sub) => isActive(sub.href))
                      ? "text-zinc-900"
                      : "text-neutral-400 hover:text-zinc-900"
                  }`}
                >
                  {item.name}
                  <span className="text-sm transition-transform duration-300 group-hover:rotate-180">
                    ▾
                  </span>{" "}
                </button>

                <div className="absolute left-0 top-full z-9999 mt-2 min-w-[150px] overflow-hidden rounded-lg border border-zinc-200 bg-[#F3F3FF] opacity-0 invisible transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  {" "}
                  {item.submenu.map((subItem) => (
                    <ServiceMenuItem key={subItem.href} item={subItem} />
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base font-normal font-exo2 ${
                  isActive(item.href)
                    ? "text-zinc-900"
                    : "text-neutral-400 hover:text-zinc-900"
                }`}
              >
                {item.name}
              </Link>
            ),
          )}
        </div>

        <button
          className="sm:hidden relative flex h-8 w-8 flex-col items-end justify-center gap-1.5"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 rounded-full bg-[#1B1B1B] transition-all duration-300 ${
              mobileOpen ? "w-[22px] translate-y-2 rotate-45" : "w-[22px]"
            }`}
          />

          <span
            className={`block h-0.5 rounded-full bg-[#1B1B1B] transition-all duration-300 ${
              mobileOpen ? "opacity-0" : "w-[17px]"
            }`}
          />

          <span
            className={`block h-0.5 rounded-full bg-[#1B1B1B] transition-all duration-300 ${
              mobileOpen ? "w-[22px] -translate-y-2 -rotate-45" : "w-[11px]"
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="sm:hidden absolute right-4 top-[62px] w-[150px] bg-[#F3F3FF] rounded-2xl shadow-lg py-3 z-50">
          <div className="flex flex-col gap-2 px-4 text-right">
            {navItems.map((item) =>
              item.submenu ? (
                <div key={item.name} className="flex flex-col items-end">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-end gap-2 text-right text-[15px] font-normal font-exo2 transition-colors ${
                      item.submenu.some((sub) => isActive(sub.href))
                        ? "text-zinc-900"
                        : "text-neutral-500 hover:text-zinc-900"
                    }`}
                  >
                    <span>{item.name}</span>

                    <span
                      className={`transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </button>

                  {mobileServicesOpen && (
                    <div className="mt-2 flex flex-col items-end space-y-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="py-2 text-right text-[14px] font-normal font-exo2 text-zinc-900 transition-colors hover:text-black"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileOpen(false);
                    setMobileServicesOpen(false);
                  }}
                  className={`py-2 text-right text-[15px] font-normal font-exo2 transition-colors ${
                    isActive(item.href)
                      ? "text-zinc-900"
                      : "text-neutral-500 hover:text-zinc-900"
                  }`}
                >
                  {item.name}
                </Link>
              ),
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
