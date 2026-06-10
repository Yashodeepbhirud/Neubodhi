"use client";

import dynamic from "next/dynamic";
import { TextRevealCard } from "@/components/ui/text-reveal-card";
import Image from "next/image";

const ContactForm = dynamic(() => import("@/components/contact/ContactForm"), {
  loading: () => (
    <div
      className="min-h-[320px] animate-pulse rounded-2xl bg-white/5"
      aria-hidden
    />
  ),
});

export default function ConnectSection() {
  return (
    <section className="relative bg-[#1B1B1B] w-full overflow-hidden">
      {/* TOP TAG */}
      <div className="text-center max-w-[760px] mx-auto pt-9 sm:pt-20">
        <span className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-neutral-300 text-[14px] text-neutral-300 font-body">
          Connect with us today
        </span>
      </div>

      {/* TEXT REVEAL */}
      <div className="flex justify-center mt-12 mb-12 sm:mb-28">
        <TextRevealCard
          text="You got an idea"
          revealText={
            <span className="flex items-center gap-2 justify-center">
              We got the solution
              <Image
               src="/icons/idea.svg"
                alt="Lightbulb"
                width={34}
                height={34}
                className="inline-block"
              />
            </span>
          }
          className="hidden sm:block text-xl font-body"
        />
        <div className="sm:hidden flex flex-col items-center">
          <span className="text-neutral-400 text-2xl text-center font-normal font-display leading-8">
            You got an idea?
            <br />
          </span>
          <span className="text-slate-50 text-2xl text-center font-normal font-display leading-8">
            We got your solution
            <br />
          </span>
        </div>
      </div>

      {/* ===== LOWER MAIN BOX === */}
      <div className="mx-auto grid w-full max-w-8xl grid-cols-1 gap-10 px-4 pb-18 sm:px-6 md:px-20 lg:grid-cols-2 lg:gap-12 xl:gap-16">

        {/* LEFT CONTENT */}
        <div className="hidden sm:block">
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
            What you can expect <br /> working with us?
          </h3>

          <ul className="space-y-5">
            {[
              "Deep Engineering Expertise",
              "Robotics and AI services",
              "Custom AI Solutions",
              "Autonomous Systems Development",
              "End-to-End System Integration",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <Image
                  src="/icons/tick-circle-icon.svg"
                  alt="tick"
                  width={18}
                  height={18}
                />
                <span className="text-[#CFCFCF] text-[15px] font-body">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
          {/* RIGHT FORM */}

        <div className="lg:flex lg:h-full lg:flex-col lg:justify-center">
          <ContactForm
            variant="dark"
            buttonText="Let's Connect"
            textareaPlaceholder="Enter Message"
            textareaRows={3}
          />
        </div>
      </div>
    </section>
  );
}
