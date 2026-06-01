"use client";

import Image from "next/image";
import ContactForm from "@/components/home/ContactForm";

export default function ContactPage() {
  return (

  <main className="w-full bg-[#F7F7FB] overflow-hidden">
    <section className="w-full px-4 sm:px-6 md:px-10 lg:pl-20 lg:pr-0 pt-16 lg:pt-[102px] pb-16 lg:pb-24">
      <div className="flex-col lg:flex-row inline-flex justify-start items-center gap-8 lg:gap-[210px]">

        {/* LEFT FORM or SUCCESS */}
        <div className="w-full lg:w-[500px] inline-flex flex-col justify-start items-center lg:items-start gap-6 lg:gap-10">
          <ContactForm
            variant="light"
            title="Let's Build The Future Together!"
            description="Looking to build intelligent, reliable engineering systems? Let's talk."
            buttonText="Lets Connect"
            showMessageField={true}
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="hidden lg:block relative w-full lg:w-[652px] h-[200px] lg:h-[593px] rounded-3xl lg:rounded-[72px] overflow-hidden shrink-0">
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
