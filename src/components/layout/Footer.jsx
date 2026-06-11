import Image from "next/image";
import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/seo/site";

const COPYRIGHT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    href: siteConfig.socialProfiles.linkedin,
    label: "NeuBodhi on LinkedIn",
    src: "/icons/linkedin.svg",
    alt: "LinkedIn",
    width: 24,
    height: 24,
  },
  {
    href: siteConfig.socialProfiles.youtube,
    label: "NeuBodhi on YouTube",
    src: "/icons/youtube.svg",
    alt: "Youtube",
    width: 30,
    height: 30,
  },
];

export default function Footer() {
  return (
    <footer className="w-full px-4 sm:px-6 lg:px-20 pt-2 sm:pt-14 lg:pt-20 pb-10">
      <div className="mx-auto w-full max-w-8xl flex flex-col gap-10 md:flex-row md:justify-between">
        {/* Left block */}
        <div className="max-w-xs flex flex-col gap-5">
          <Link
            href="/"
            className="flex shrink-0 items-end rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <BrandLogo className="h-20 w-auto sm:h-22" />
          </Link>

          <p className="text-gray-600 text-sm sm:text-[15px] font-normal leading-relaxed sm:leading-[26px] font-body">
            Engineering intelligent systems across AI, robotics, autonomy, and
            electric platforms for real-world deployment.
          </p>

          {/* <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sarvesh.devi@neubodhi.in"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-zinc-700 text-sm sm:text-base font-semibold font-body transition-colors"
          >
            sarvesh.devi@neubodhi.in
          </a> */}

          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.href}
                href={social.href}
                target="_blank"
                aria-label={social.label}
              >
                <Image
                  src={social.src}
                  alt={social.alt}
                  width={social.width}
                  height={social.height}
                  className="hover:opacity-80 transition"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-y-6 gap-x-16 sm:gap-x-20 md:flex md:flex-nowrap md:gap-24">
          <div>
            <p className="mb-3 text-zinc-700 text-sm sm:text-base font-body font-semibold sm:font-normal">
              Company
            </p>
            <ul className="space-y-3 text-zinc-900 text-sm sm:text-base font-normal font-body">
              <li>
                <Link href="/about" className="hover:text-zinc-600 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-zinc-600 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-zinc-600 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-zinc-600 transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-zinc-700 text-sm sm:text-base font-body font-semibold sm:font-normal">
              Legal
            </p>
            <ul className="space-y-3 text-zinc-900 text-sm sm:text-base font-normal font-body">
              <li>
                <Link
                  href="/legal/policies"
                  className="hover:text-zinc-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms"
                  className="hover:text-zinc-600 transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-10 w-full max-w-8xl border-t border-zinc-200 pt-6 text-center text-sm text-zinc-500 font-body">
        &copy; {COPYRIGHT_YEAR} NeuBodhi. All rights reserved.
      </p>
    </footer>
  );
}
