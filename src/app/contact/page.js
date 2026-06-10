"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const ContactForm = dynamic(() => import("@/components/contact/ContactForm"), {
  loading: () => (
    <div className="min-h-[360px] animate-pulse rounded-2xl bg-black/5" aria-hidden />
  ),
});

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function ContactPage() {
  return (
    <main className="w-full overflow-hidden bg-[#F7F7FB]">
      <section className={`${PAGE_SHELL} pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="w-full min-w-0 lg:max-w-xl">
            <ContactForm
              variant="light"
              title="Let's Build The Future Together!"
              description="Looking to build intelligent, reliable engineering systems? Let's talk."
              buttonText="Let's Connect"
              textareaPlaceholder="Enter Message"
              textareaRows={3}
              showMessageField
            />
          </div>

          <div className="relative hidden min-h-[320px] w-full min-w-0 overflow-hidden rounded-3xl lg:block lg:min-h-[480px] lg:rounded-[72px] xl:min-h-[560px]">
            <Image
              src="/images/contact/rectangle53.svg"
              alt="Partnership handshake"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
