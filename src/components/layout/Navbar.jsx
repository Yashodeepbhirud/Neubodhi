"use client";

import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { services } from "@/data";

const SERVICE_ICONS = {
  robotics: "/icons/robo-icon.svg",
  ai: "/icons/service-icon.svg",
  mechanical: "/icons/mechanical-icon.svg",
};

const SERVICE_LABELS = {
  robotics: "Robotics",
  ai: "AI",
  mechanical: "Mechanical",
};

const servicesMenu = services.map((service) => ({
  name: SERVICE_LABELS[service.slug] ?? service.title,
  href: `/services/${service.slug}`,
  icon: SERVICE_ICONS[service.slug] ?? "/icons/service-icon.svg",
}));

const navItems = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Services", submenu: servicesMenu },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function ServiceIcon({ src, alt, size = 24, active }) {
  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-block shrink-0 transition-colors [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center] [-webkit-mask-size:contain] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] ${
        active ? "bg-[#1B1B1B]" : "bg-[#9B9B9B] group-hover:bg-[#1B1B1B]"
      }`}
      style={{
        width: size,
        height: size,
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
      }}
    />
  );
}

function NavChevron({ open }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`size-4 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ServiceMenuItem({ item, active }) {
  return (
    <Link
      href={item.href}
      className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-[#F1F1FA] ${
        active ? "text-[#1B1B1B]" : "text-nav-muted hover:text-[#1B1B1B]"
      }`}
    >
      <ServiceIcon src={item.icon} alt={item.name} active={active} />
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
    <nav className="relative z-50 w-full overflow-visible bg-transparent">
      <div className="mx-auto flex h-[5.5rem] max-w-8xl items-center sm:items-end justify-between gap-x-4 px-4 pb-2.5 sm:gap-x-6 sm:px-6 sm:h-[6.75rem] sm:pb-3 md:px-20 lg:gap-x-10">
        <Link href="/" className="flex shrink-0 items-end rounded-md ...">
          <BrandLogo priority className="h-16 w-auto sm:h-22" />
        </Link>

        <div className="hidden self-stretch items-center gap-5 sm:flex sm:gap-6 lg:gap-8">
          {navItems.map((item) =>
            item.submenu ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
                onFocus={() => setDesktopServicesOpen(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDesktopServicesOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={desktopServicesOpen}
                  onFocus={() => setDesktopServicesOpen(true)}
                  className={`text-nav inline-flex min-h-11 cursor-pointer items-center gap-1.5 bg-transparent px-1 text-left transition-colors duration-200 ${
                    item.submenu.some((sub) => isActive(sub.href))
                      ? "text-[#1B1B1B]"
                      : "text-nav-muted hover:text-[#1B1B1B]"
                  }`}
                >
                  {item.name}
                  <NavChevron open={desktopServicesOpen} />
                </button>

                <div
                  className={`absolute left-0 top-full z-50 pt-2 transition-all duration-200 ease-out ${
                    desktopServicesOpen
                      ? "translate-y-0 opacity-100 pointer-events-auto"
                      : "-translate-y-1 opacity-0 pointer-events-none"
                  }`}
                >
                  <div
                    role="menu"
                    className="min-w-[180px] overflow-hidden rounded-xl bg-[#F8F8FF]/95 p-1.5 backdrop-blur-sm shadow-[0_8px_24px_rgba(18,18,28,0.08)]"
                  >
                    {item.submenu.map((subItem) => (
                      <ServiceMenuItem
                        key={subItem.href}
                        item={subItem}
                        active={isActive(subItem.href)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`text-nav inline-flex min-h-11 cursor-pointer items-center px-1 transition-colors duration-200 ${
                  isActive(item.href)
                    ? "text-nav-active"
                    : "text-nav-muted hover:text-nav-active"
                }`}
              >
                {item.name}
              </Link>
            ),
          )}
        </div>

        <button
          type="button"
          className="relative flex size-11 shrink-0 cursor-pointer flex-col items-end justify-center gap-1.5 self-center rounded-md sm:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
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
        <div className="absolute right-4 top-full z-50 mt-2 w-[200px] rounded-2xl bg-[#F8F8FF] py-3 shadow-[0_8px_24px_rgba(18,18,28,0.08)] sm:hidden">
          <div className="flex flex-col gap-1 px-4">
            {navItems.map((item) =>
              item.submenu ? (
                <div key={item.name} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-[15px] font-normal font-body transition-colors ${
                      item.submenu.some((sub) => isActive(sub.href))
                        ? "text-[#1B1B1B]"
                        : "text-nav-muted hover:text-[#1B1B1B]"
                    }`}
                  >
                    <span>{item.name}</span>

                    <NavChevron open={mobileServicesOpen} />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileServicesOpen
                        ? "mt-1 max-h-48 opacity-100"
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
                          className={`group inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-normal font-body transition-colors hover:bg-[#F1F1FA] ${
                            isActive(subItem.href)
                              ? "text-[#1B1B1B]"
                              : "text-nav-muted hover:text-[#1B1B1B]"
                          }`}
                        >
                          <ServiceIcon
                            src={subItem.icon}
                            alt={`${subItem.name} icon`}
                            size={16}
                            active={isActive(subItem.href)}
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
                  className={`rounded-lg px-2 py-2 text-[15px] font-normal font-body transition-colors ${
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
