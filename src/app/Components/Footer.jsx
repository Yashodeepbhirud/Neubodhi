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

          <div className="flex">
            <Image
              src="/Social.svg"
              alt="Social Media Icons"
              width={160}
              height={24}
            />
          </div>

        </div>

        {/* Links */}
        <div className="flex flex-wrap md:flex-nowrap gap-8 md:gap-24 mt-6 md:mt-0">

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Company</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
<<<<<<< HEAD
              <li><Link href="/AboutUs">About us</Link></li>
              <li><Link href="/ContactUs">Contact us</Link></li>
              <li><Link href="/Careers">Careers</Link></li>
=======
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
              <li><Link href="/careers">Careers</Link></li>
>>>>>>> development
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Product</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
<<<<<<< HEAD
              <li><Link href="/Products/Features">Features</Link></li>
              <li><Link href="/Products/Pricing">Pricing</Link></li>
              <li><Link href="/Products/HelpDesk">Help desk</Link></li>
              <li><Link href="/Products/Support">Support</Link></li>
=======
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/help-desk">Help desk</Link></li>
              <li><Link href="/support">Support</Link></li>
>>>>>>> development
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Services</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
<<<<<<< HEAD
              <li><Link href="/Services/Robotics">Robotics</Link></li>
              <li><Link href="/Services/Digital">Digital</Link></li>
              <li><Link href="/Services/Mechanical">Mechanical</Link></li>
=======
              <li><Link href="/robotics">Robotics</Link></li>
              <li><Link href="/digital">Digital</Link></li>
              <li><Link href="/mechanical">Mechanical</Link></li>
>>>>>>> development
            </ul>
          </div>

          <div className="flex flex-col md:block">
            <p className="font-gilroy text-gray-600 mb-3">Legal</p>
            <ul className="space-y-2 text-gray-900 text-base font-normal font-['Exo_2'] leading-10">
<<<<<<< HEAD
              <li><Link href="/Legal/Policies">Privacy Policy</Link></li>
              <li><Link href="/Legal/Terms&Conditions">Terms & Conditions</Link></li>
=======
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms & Conditions</Link></li>
>>>>>>> development
            </ul>
          </div>

        </div>

      </div>
    </footer>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> development
