import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full pt-8 sm:pt-14 lg:pt-20 px-4 sm:px-10 lg:px-20 pb-10">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 ">
        {/* Left block */}
        <div className="max-w-xs flex flex-col gap-2 sm:gap-6">
          <div className="flex items-center gap-1 shrink-0">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Image
                src="/images/neubodhi-logo.png"
                width={30}
                height={36}
                alt="Neubodhi Logo"
              />
              <span className="text-zinc-900 text-base font-light font-['Exo_2'] whitespace-nowrap">
                Neubodhi
              </span>
            </Link>
          </div>            

          <span className="block sm:hidden font-medium font-['Exo_2']">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@accurateic.in"
              target="_blank"
              className="text-zinc-400 hover:underline font-bold"
            >
              sales@accurateic.in
            </a>
          </span>

          <p className="hidden sm:block w-[234.753px] text-gray-600 text-[15px] font-normal leading-[26px] font-['Exo_2']">
            Engineering intelligent systems across AI, robotics, autonomy, and
            electric platforms for real-world deployment.
          </p>

          <div className="hidden sm:flex gap-6">
            <Link
              href="https://www.linkedin.com/company/accurate-industrial-controls-pvt-ltd/"
              target="_blank"
            >
              <Image
                src="/icons/linkedin.svg"
                alt="LinkedIn"
                width={24}
                height={24}
                className="hover:opacity-80 transition"
              />
            </Link>

            <Link href="https://www.youtube.com/@NeuBodhi" target="_blank">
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
        <div className="flex flex-wrap md:flex-nowrap gap-16 sm:gap-24 mt-0 md:mt-0">
          <div className="flex flex-col md:block">
            <p className="font-['Exo_2'] text-zinc-900 sm:text-gray-600 font-semibold sm:font-normal mb-3">
              Company
            </p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/contact">Contact us</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-['Exo_2'] text-zinc-900 sm:text-gray-600 font-semibold sm:font-normal mb-3">
              Product
            </p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li>
                <Link href="/products/features">Features</Link>
              </li>
              {/* <li>
                <Link href="/products/helpdesk">Help desk</Link>
              </li> */}
            </ul>
          </div>

          {/* <div className="flex flex-col md:block">
            <p className="font-['Exo_2'] text-zinc-900 sm:text-gray-600 font-semibold sm:font-normal mb-3">
              Services
            </p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li>
                <Link href="/services/robotics">Robotics</Link>
              </li>
              <li>
                <Link href="/services/digital">Digital</Link>
              </li>
              <li>
                <Link href="/services/mechanical">Mechanical</Link>
              </li>
            </ul>
          </div> */}

          <div className="flex flex-col md:block">
            <p className="font-['Exo_2'] text-zinc-900 sm:text-gray-600 font-semibold sm:font-normal mb-3">
              Legal
            </p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li>
                <Link href="/legal/policies">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/legal/terms">Terms & Conditions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
