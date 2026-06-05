import Image from "next/image";
import Link from "next/link";

const COPYRIGHT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="w-full px-4 sm:px-6 lg:px-20 pt-10 sm:pt-14 lg:pt-20 pb-10">
      <div className="mx-auto w-full max-w-8xl flex flex-col gap-10 md:flex-row md:justify-between">
        {/* Left block */}
        <div className="max-w-xs flex flex-col gap-5">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <Image
              src="/images/neubodhi-logo.png"
              width={48}
              height={58}
              alt=""
              className="h-14 w-auto shrink-0 sm:h-14"
            />
            <span className="translate-y-0.5 whitespace-nowrap font-body text-2xl font-normal leading-none tracking-tight text-zinc-900 sm:translate-y-1">
              NeuBodhi
            </span>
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
            <Link
              href="https://www.linkedin.com/company/neubodhi/"
              target="_blank"
              aria-label="NeuBodhi on LinkedIn"
            >
              <Image
                src="/icons/linkedin.svg"
                alt="LinkedIn"
                width={24}
                height={24}
                className="hover:opacity-80 transition"
              />
            </Link>

            <Link
              href="https://www.youtube.com/@NeuBodhi"
              target="_blank"
              aria-label="NeuBodhi on YouTube"
            >
              <Image
                src="/icons/youtube.svg"
                alt="Youtube"
                width={30}
                height={30}
                className="hover:opacity-80 transition"
              />
            </Link>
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
