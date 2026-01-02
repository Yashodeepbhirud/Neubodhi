import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full pt-20 px-20 pb-10">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 ">

        {/* Left block */}
        <div className="max-w-xs flex flex-col gap-6">

          <div className="flex items-center gap-1 shrink-0">
            <Image
              src="/images/neubodhi-logo.png"
              width={30}
              height={36}
              alt="Neubodhi Logo"
            />
            <span className="text-zinc-900 text-base font-light font-['Exo_2'] whitespace-nowrap">
              Neubodhi
            </span>
          </div>

          <p className="w-[234.753px] text-gray-600 text-[15px] font-normal leading-[26px] font-gilroy">
            With lots of unique blocks, you can easily build a page without coding.
            Build your next landing page.
          </p>

          <div className="flex gap-6">
            <Link href="https://twitter.com" target="_blank">
              <Image
              src="/icons/twitter.svg"
              alt="Twitter"
              width={20}
              height={20}
              className="hover:opacity-80 transition"
              />
            </Link>

            <Link href="https://facebook.com" target="_blank">
              <Image
              src="/icons/facebook.svg"
               alt="Facebook"
               width={20}
              height={20}
                className="hover:opacity-80 transition"
             />
            </Link>

            <Link href="https://instagram.com" target="_blank">
              <Image
              src="/icons/instagram.svg"
              alt="Instagram"
              width={20}
              height={20}
              className="hover:opacity-80 transition"
              />
            </Link>

            <Link href="https://linkedin.com" target="_blank">
              <Image
              src="/icons/linkedin.svg"
              alt="Linkdin"
              width={20}
              height={20}
              className="hover:opacity-80 transition"
              />
            </Link>

            <Link href="https://youtube.com" target="_blank">
              <Image
              src="/icons/youtube.svg"
              alt="Youtube"
              width={20}
              height={20}
              className="hover:opacity-80 transition"
              />
            </Link>
          </div>

        </div>

        {/* Links */}
        <div className="flex flex-wrap md:flex-nowrap gap-8 md:gap-24 mt-6 md:mt-0">

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Company</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li><Link href="/AboutUs">About us</Link></li>
              <li><Link href="/ContactUs">Contact us</Link></li>
              <li><Link href="/Careers">Careers</Link></li>
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Product</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li><Link href="/Products/Features">Features</Link></li>
              <li><Link href="/Products/Pricing">Pricing</Link></li>
              <li><Link href="/Products/HelpDesk">Help desk</Link></li>
              <li><Link href="/Products/Support">Support</Link></li>
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Services</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li><Link href="/Services/Robotics">Robotics</Link></li>
              <li><Link href="/Services/Digital">Digital</Link></li>
              <li><Link href="/Services/Mechanical">Mechanical</Link></li>
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Legal</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
              <li><Link href="/Legal/Policies">Privacy Policy</Link></li>
              <li><Link href="/Legal/Terms&Conditions">Terms & Conditions</Link></li>
            </ul>
          </div>

        </div>

      </div>
    </footer>
  );
}