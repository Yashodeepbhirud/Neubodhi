"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [open,setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };


  return (
    <nav className="w-full bg-transparent">
      <div className="mx-auto max-w-[1580px] flex items-center justify-between px-4 sm:px-6 md:px-20 py-6 gap-x-4 sm:gap-x-6 lg:gap-x-12">
        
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
              isActive("/") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Home
          </Link>

          <Link
            href="/Projects"
            className={`text-base font-normal font-exo2 ${
              isActive("/Projects") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Projects
          </Link>
          
          <Link
            href="/AboutUs"
            className={`text-base font-normal font-exo2 ${
              isActive("/AboutUs") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            About Us
          </Link>
          
          <Link
            href="/ContactUs"
            className={`text-base font-normal font-exo2 ${
              isActive("/ContactUs") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Contact Us
          </Link>
        </div>

        <button 
        className="sm:hidden text-2xl text-zinc-900"
        onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {open && (
        <div className="sm:hidden text-end px-4 pb-6 flex flex-col gap-4">
          <Link
            href="/"
            className={`text-base font-normal font-exo2 ${
              isActive("/") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Home
          </Link>

          <Link
            href="/Projects"
            className={`text-base font-normal font-exo2 ${
              isActive("/Projects") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Projects
          </Link>
          
          <Link
            href="/AboutUs"
            className={`text-base font-normal font-exo2 ${
              isActive("/AboutUs") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            About Us
          </Link>
          
          <Link
            href="/ContactUs"
            className={`text-base font-normal font-exo2 ${
              isActive("/ContactUs") ? "text-zinc-900" : "text-neutral-400 hover:text-zinc-900"
            }`}
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
