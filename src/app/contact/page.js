"use client";

import Image from "next/image";
import ContactForm from "@/components/home/ContactForm";

export default function ContactPage() {
  return (

  <main className="w-full bg-[#F7F7FB] overflow-hidden">
    <section className="w-full px-4 sm:px-6 md:px-10 lg:pl-20 lg:pr-0 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-14 lg:gap-8 xl:gap-12 2xl:gap-24 lg:items-stretch">

        {/* LEFT FORM or SUCCESS */}
        <div className="lg:flex lg:h-full lg:flex-col lg:justify-center">
          <ContactForm
            variant="light"
            title={<>Let's Build The<br />Future Together!</>}
            description="Looking to build intelligent, reliable engineering systems? Let's talk."
            buttonText="Let's Connect"
            textareaPlaceholder="Your Message"
            textareaRows={2}
          />
        </div>

        {/* RIGHT IMAGE — 80px from viewport right edge on desktop (lg:mr-20) */}
        <div className="relative w-full max-w-[652px] aspect-[652/541] min-h-[320px] sm:min-h-[420px] rounded-[24px] sm:rounded-[36px] lg:rounded-[72px] overflow-hidden mx-auto lg:mx-0 lg:ml-auto lg:mr-20 lg:aspect-auto lg:h-full lg:min-h-[560px] lg:w-full lg:max-w-[min(652px,100%)] lg:shrink-0">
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
