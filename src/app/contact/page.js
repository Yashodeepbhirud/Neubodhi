"use client";

import Image from "next/image";
import ContactForm from "@/components/home/ContactForm";

export default function ContactPage() {
  return (

  <main className="w-full bg-[#F7F7FB] overflow-hidden">
    <section className="w-full px-4 sm:px-6 md:px-10 lg:pl-20 lg:pr-0 py-16 lg:py-24">
      <div className="inline-flex justify-start items-center gap-40">

        {/* LEFT FORM or SUCCESS */}
        <div className="w-[470px] inline-flex flex-col justify-start items-start gap-10">
          <ContactForm
            variant="light"
            title="Let's Build The Future Together!"
            description="Looking to build intelligent, reliable engineering systems? Let's talk."
            buttonText="Lets Connect"
            showMessageField={true}
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-[652px] h-[593px] rounded-[72px] overflow-hidden shrink-0 lg:mr-20">
          <Image
            src="/Rectangle 53.svg"
            alt="Handshake"
            fill
            priority
            className="object-cover"
          />
        </div>

      </div>
    </section>
  </main>

  );
}
