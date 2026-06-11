"use client";

import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { productCatalog, services } from "@/data";
import {
  getProductListingImageFit,
  getProductListingImageSrc,
} from "@/lib/products/listing-media";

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

const DROPDOWN_PANEL_CLASS =
  "overflow-hidden rounded-xl bg-[#F8F8FF]/98 p-2 shadow-[0_4px_14px_rgba(18,18,28,0.08)] backdrop-blur-md";

const MOBILE_MENU_CLASS =
  "absolute right-0 top-[calc(100%+2px)] z-50 w-[min(calc(100vw-1.5rem),280px)] overflow-hidden rounded-xl bg-[#F8F8FF] py-1.5 shadow-[0_4px_14px_rgba(18,18,28,0.08)] backdrop-blur-md";

const MOBILE_PRODUCTS_PREVIEW_COUNT = 4;

const servicesMenu = services.map((service) => ({
  name: SERVICE_LABELS[service.slug] ?? service.title,
  href: `/services/${service.slug}`,
  icon: SERVICE_ICONS[service.slug] ?? "/icons/service-icon.svg",
  tagline: service.description,
}));

const productsMenu = productCatalog.map((product) => ({
  name: product.name,
  href: product.href,
  tagline: product.tagline,
  thumbnail: getProductListingImageSrc(product),
  thumbnailFit: getProductListingImageFit(product),
}));

function ProductMenuThumbnail({ src, name, size = "md", fit = "cover" }) {
  const frameClass =
    size === "sm"
      ? `relative size-7 shrink-0 overflow-hidden rounded-md ${
          fit === "contain"
            ? "bg-gradient-to-b from-[#f8f8ff] via-[#eef2ff] to-[#e8ebf5]"
            : "bg-[#EEEEF4]"
        }`
      : `relative size-11 shrink-0 overflow-hidden rounded-lg ${
          fit === "contain"
            ? "bg-gradient-to-b from-[#f8f8ff] via-[#eef2ff] to-[#e8ebf5]"
            : "bg-[#E8E8F0]"
        }`;
  const imageClass =
    fit === "contain"
      ? "absolute inset-0 h-full w-full object-contain object-center p-0.5"
      : "absolute inset-0 h-full w-full object-cover object-center";

  if (!src) {
    return (
      <div className={frameClass}>
        <span
          className={`flex size-full items-center justify-center font-bold uppercase text-[#484AB8] ${
            size === "sm" ? "text-[9px]" : "font-display text-xs"
          }`}
        >
          {name.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <div className={frameClass}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className={imageClass}
      />
    </div>
  );
}

const navItems = [
  { name: "Home", href: "/" },
  {
    name: "Products",
    key: "products",
    variant: "products",
    submenu: productsMenu,
    viewAllHref: "/products",
    viewAllLabel: "View all products",
  },
  {
    name: "Services",
    key: "services",
    variant: "services",
    submenu: servicesMenu,
  },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];


function isProductsSectionActive(pathname) {
  return pathname === "/products" || pathname.startsWith("/products/");
}

function isServicesSectionActive(pathname) {
  return pathname.startsWith("/services/");
}

function ServiceIcon({ src, alt, size = 24, active }) {
  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-block shrink-0 transition-colors [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center] [-webkit-mask-size:contain] [-webkit-mask-repeat:no-repeat] [-webkit-mask-position:center] ${
        active ? "bg-[#484AB8]" : "bg-[#9B9B9B] group-hover:bg-[#484AB8]"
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

function CompactProductItem({ item, active, onNavigate, loadThumbnails = false }) {
  return (
    <Link
      href={item.href}
      prefetch={false}
      onClick={onNavigate}
      className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#F4F4FA] ${
        active ? "bg-[#EEF0FF]" : ""
      }`}
    >
      <ProductMenuThumbnail
        src={loadThumbnails ? item.thumbnail : null}
        name={item.name}
        size="sm"
        fit={item.thumbnailFit}
      />
      <span
        className={`min-w-0 flex-1 truncate text-[13px] font-medium leading-none ${
          active ? "text-[#484AB8]" : "text-[#1B1B1B] group-hover:text-[#484AB8]"
        }`}
      >
        {item.name}
      </span>
    </Link>
  );
}

function CompactServiceItem({ item, active, onNavigate }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#F4F4FA] ${
        active ? "bg-[#EEF0FF]" : ""
      }`}
    >
      <ServiceIcon src={item.icon} alt={item.name} size={16} active={active} />
      <span
        className={`min-w-0 flex-1 truncate text-[13px] font-medium leading-none ${
          active ? "text-[#484AB8]" : "text-[#1B1B1B] group-hover:text-[#484AB8]"
        }`}
      >
        {item.name}
      </span>
    </Link>
  );
}

function ViewAllLink({ href, label, onNavigate, active }) {
  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onNavigate}
      className={`group/view-all flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#EEF0FF] ${
        active ? "text-[#484AB8]" : "text-[#484AB8] hover:text-[#3538A0]"
      }`}
    >
      <span>{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="currentColor"
        className="size-4 shrink-0 transition-transform duration-200 group-hover/view-all:translate-x-0.5"
      >
        <path
          fillRule="evenodd"
          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 0 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
          clipRule="evenodd"
        />
      </svg>
    </Link>
  );
}

function ProductMenuItem({ item, active, onNavigate, loadThumbnails = false }) {
  return (
    <Link
      href={item.href}
      prefetch={false}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F1F1FA] ${
        active ? "bg-[#F1F1FA]" : ""
      }`}
    >
      <ProductMenuThumbnail
        src={loadThumbnails ? item.thumbnail : null}
        name={item.name}
        fit={item.thumbnailFit}
      />
      <div className="min-w-0 flex-1 text-left">
        <span
          className={`block truncate text-sm font-medium leading-tight transition-colors ${
            active
              ? "text-[#1B1B1B]"
              : "text-[#1B1B1B] group-hover:text-[#484AB8]"
          }`}
        >
          {item.name}
        </span>
        {item.tagline ? (
          <span className="mt-0.5 block truncate text-xs leading-snug text-[#969696]">
            {item.tagline}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

function ServiceMenuItem({ item, active, onNavigate }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#F1F1FA] ${
        active ? "bg-[#F1F1FA]" : ""
      }`}
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#E8E8F0]">
        <ServiceIcon src={item.icon} alt={item.name} size={22} active={active} />
      </div>
      <div className="min-w-0 flex-1 text-left">
        <span
          className={`block truncate text-sm font-medium leading-tight transition-colors ${
            active
              ? "text-[#1B1B1B]"
              : "text-[#1B1B1B] group-hover:text-[#484AB8]"
          }`}
        >
          {item.name}
        </span>
        {item.tagline ? (
          <span className="mt-0.5 block truncate text-xs leading-snug text-[#969696]">
            {item.tagline}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

function DesktopProductsPanel({ item, isActive, onClose, loadThumbnails = false }) {
  return (
    <div
      role="menu"
      aria-label="Products menu"
      className={`w-[min(92vw,560px)] ${DROPDOWN_PANEL_CLASS}`}
    >
      <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#969696]">
        Our Products
      </p>
      <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
        {item.submenu.map((subItem) => (
          <ProductMenuItem
            key={subItem.href}
            item={subItem}
            active={isActive(subItem.href)}
            onNavigate={onClose}
            loadThumbnails={loadThumbnails}
          />
        ))}
      </div>
      {item.viewAllHref ? (
        <>
          <div className="my-2 h-px bg-[#E8E8F0]" />
          <ViewAllLink
            href={item.viewAllHref}
            label={item.viewAllLabel}
            onNavigate={onClose}
            active={isActive(item.viewAllHref)}
          />
        </>
      ) : null}
    </div>
  );
}

function DesktopServicesPanel({ item, isActive, onClose }) {
  return (
    <div
      role="menu"
      aria-label="Services menu"
      className={`w-[min(92vw,320px)] ${DROPDOWN_PANEL_CLASS}`}
    >
      <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#969696]">
        Our Services
      </p>
      <div className="flex flex-col gap-0.5">
        {item.submenu.map((subItem) => (
          <ServiceMenuItem
            key={subItem.href}
            item={subItem}
            active={isActive(subItem.href)}
            onNavigate={onClose}
          />
        ))}
      </div>
    </div>
  );
}

function DesktopNavDropdown({ item, isActive, isNavItemActive, open, onOpen, onClose }) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={onOpen}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onFocus={onOpen}
        className={`text-nav inline-flex min-h-11 cursor-pointer items-center gap-1.5 bg-transparent px-1 text-left transition-colors duration-200 ${
          isNavItemActive ? "text-[#1B1B1B]" : "text-nav-muted hover:text-[#1B1B1B]"
        }`}
      >
        {item.name}
        <NavChevron open={open} />
      </button>

      <div
        className={`absolute left-0 top-full z-50 pt-2 transition-all duration-200 ease-out ${
          item.variant === "products" ? "lg:left-1/2 lg:-translate-x-1/2" : ""
        } ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        {item.variant === "products" ? (
          open ? (
            <DesktopProductsPanel
              item={item}
              isActive={isActive}
              onClose={onClose}
              loadThumbnails
            />
          ) : null
        ) : (
          <DesktopServicesPanel
            item={item}
            isActive={isActive}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
}

function MobileSubmenuSection({
  item,
  isActive,
  isNavItemActive,
  open,
  onToggle,
  onNavigate,
}) {
  const panelId = `mobile-nav-${item.key}`;
  const submenuItems =
    item.variant === "products"
      ? item.submenu.slice(0, MOBILE_PRODUCTS_PREVIEW_COUNT)
      : item.submenu;

  return (
    <div className="flex flex-col">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-[15px] font-normal font-body transition-colors ${
          isNavItemActive
            ? "text-[#1B1B1B]"
            : "text-nav-muted hover:text-[#1B1B1B]"
        }`}
      >
        <span>{item.name}</span>
        <NavChevron open={open} />
      </button>

      <div
        id={panelId}
        className={`overflow-hidden transition-all duration-300 ${
          open ? "mt-1 max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-0.5 px-1">
          {item.variant === "products"
            ? submenuItems.map((subItem) => (
                <CompactProductItem
                  key={subItem.href}
                  item={subItem}
                  active={isActive(subItem.href)}
                  onNavigate={onNavigate}
                  loadThumbnails={open}
                />
              ))
            : submenuItems.map((subItem) => (
                <CompactServiceItem
                  key={subItem.href}
                  item={subItem}
                  active={isActive(subItem.href)}
                  onNavigate={onNavigate}
                />
              ))}
        </div>

        {item.viewAllHref && item.variant === "products" ? (
          <Link
            href={item.viewAllHref}
            onClick={onNavigate}
            className="mt-1 flex items-center justify-end gap-0.5 px-2 py-1 text-[12px] font-medium text-[#484AB8] hover:text-[#3538A0]"
          >
            {item.viewAllLabel}
            <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="size-3">
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 0 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(null);
  const [desktopSubmenuOpen, setDesktopSubmenuOpen] = useState(null);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isNavDropdownActive = (item) => {
    if (item.key === "products") {
      return isProductsSectionActive(pathname);
    }
    if (item.key === "services") {
      return isServicesSectionActive(pathname);
    }
    return item.submenu.some((sub) => isActive(sub.href));
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileSubmenuOpen(null);
  };

  const toggleMobileSubmenu = (key) => {
    setMobileSubmenuOpen((current) => (current === key ? null : key));
  };

  return (
    <nav className="relative z-50 w-full overflow-visible bg-transparent">
      <div className="mx-auto flex h-[5.5rem] max-w-8xl items-center justify-between gap-x-4 px-4 pb-2.5 sm:h-[6.75rem] sm:items-end sm:gap-x-6 sm:px-6 sm:pb-3 md:px-20 lg:gap-x-10">
        <Link href="/" className="flex shrink-0 items-end rounded-md">
          <BrandLogo priority className="h-16 w-auto sm:h-22" />
        </Link>

        <div className="hidden self-stretch items-center gap-5 sm:flex sm:gap-6 lg:gap-8">
          {navItems.map((item) =>
            item.submenu ? (
              <DesktopNavDropdown
                key={item.key}
                item={item}
                isActive={isActive}
                isNavItemActive={isNavDropdownActive(item)}
                open={desktopSubmenuOpen === item.key}
                onOpen={() => setDesktopSubmenuOpen(item.key)}
                onClose={() => setDesktopSubmenuOpen(null)}
              />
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

        <div className="relative shrink-0 self-center sm:hidden">
          <button
            type="button"
            className="relative flex size-11 cursor-pointer flex-col items-end justify-center gap-1.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMobileSubmenuOpen(null);
            }}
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

          {mobileOpen ? (
            <div className={MOBILE_MENU_CLASS}>
              <div className="flex max-h-[min(70vh,420px)] flex-col gap-0.5 overflow-y-auto px-1.5 py-1">
            {navItems.map((item) =>
              item.submenu ? (
                <MobileSubmenuSection
                  key={item.key}
                  item={item}
                  isActive={isActive}
                  isNavItemActive={isNavDropdownActive(item)}
                  open={mobileSubmenuOpen === item.key}
                  onToggle={() => toggleMobileSubmenu(item.key)}
                  onNavigate={closeMobileMenu}
                />
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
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
          ) : null}
        </div>
      </div>
    </nav>
  );
}