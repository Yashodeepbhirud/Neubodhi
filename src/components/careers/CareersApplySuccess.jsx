"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CELEBRATE_ICON_SRC } from "@/lib/careers-application";

const REDIRECT_SECONDS = 5;
const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function CareersApplySuccess() {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) {
      router.replace("/careers");
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft, router]);

  return (
    <main className="min-h-screen w-full bg-[#F8F8FF] font-body text-base text-[#969696]">
      <section
        className={`${PAGE_SHELL} flex min-h-[calc(100dvh-5rem)] flex-col pb-16 pt-10 sm:pt-12`}
      >
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <Image
            src={CELEBRATE_ICON_SRC}
            alt=""
            width={48}
            height={48}
            className="mx-auto mb-5 h-10 w-10 sm:mb-6 sm:h-12 sm:w-12"
            priority
          />
          <h1 className="font-display text-2xl font-semibold leading-tight text-[#1B1B1B] sm:text-3xl md:text-4xl lg:text-5xl">
            Application Successfully Submitted!
          </h1>
          <p className="mt-3 max-w-lg font-body text-sm font-light leading-relaxed text-[#969696] sm:mt-4 sm:text-base md:text-lg">
            You will hear back from us soon if you get shortlisted!
          </p>
          <p className="mt-6 font-body text-sm text-[#969696] sm:text-base">
            Returning to openings in{" "}
            <span className="font-medium text-[#1B1B1B]">{secondsLeft}</span>{" "}
            {secondsLeft === 1 ? "second" : "seconds"}…
          </p>
          <Link
            href="/careers"
            className="mt-4 font-body text-sm font-medium text-[#484AB8] underline-offset-2 hover:underline sm:text-base"
          >
            Go to openings now
          </Link>
        </div>
      </section>
    </main>
  );
}
