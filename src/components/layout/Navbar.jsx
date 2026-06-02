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
      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-900 transition-colors hover:bg-[#F1F1FA] hover:text-black"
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
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="relative z-50 w-full bg-transparent">
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-x-4 px-4 py-6 sm:gap-x-6 sm:px-6 md:px-20 lg:gap-x-12">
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

        <div className="hidden sm:flex flex-row items-center gap-4 sm:gap-6 lg:gap-7 text-sm sm:text-base">
          {navItems.map((item) =>
            item.submenu ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={desktopServicesOpen}
                  onFocus={() => setDesktopServicesOpen(true)}
                  className={`inline-flex items-center gap-1 bg-transparent text-left text-base font-normal font-exo2 transition-colors ${
                    item.submenu.some((sub) => isActive(sub.href))
                      ? "text-zinc-900"
                      : "text-neutral-400 hover:text-zinc-900"
                  }`}
                >
                  {item.name}
                  <span
                    className={`text-sm transition-transform duration-300 ${
                      desktopServicesOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>

                <div
                  className={`absolute left-0 top-full z-50 w-[164px] overflow-hidden rounded-xl bg-[#F8F8FF]/95 backdrop-blur-sm shadow-[0_8px_24px_rgba(18,18,28,0.08)] transition-all duration-200 ease-out ${
                    desktopServicesOpen
                      ? "translate-y-0 opacity-100 pointer-events-auto"
                      : "-translate-y-1 opacity-0 pointer-events-none"
                  }`}
                >
                  {item.submenu.map((subItem) => (
                    <ServiceMenuItem key={subItem.href} item={subItem} />
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base font-normal font-exo2 transition-colors ${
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
        <div className="sm:hidden absolute right-4 top-[62px] w-[200px] bg-[#F8F8FF] rounded-2xl py-3 z-50">
          <div className="flex flex-col gap-1 px-4">
            {navItems.map((item) =>
              item.submenu ? (
                <div key={item.name} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-[15px] font-normal font-exo2 transition-colors ${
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
                      ▾
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileServicesOpen
                        ? "max-h-40 opacity-100 mt-1"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="flex flex-col gap-1 pl-2">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-normal font-exo2 text-zinc-900 transition-colors hover:bg-[#F1F1FA] hover:text-black"
                        >
                          <Image
                            src={subItem.icon}
                            width={16}
                            height={16}
                            alt={`${subItem.name} icon`}
                          />
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileOpen(false);
                    setMobileServicesOpen(false);
                  }}
                  className={`rounded-lg px-2 py-2 text-[15px] font-normal font-exo2 transition-colors ${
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
