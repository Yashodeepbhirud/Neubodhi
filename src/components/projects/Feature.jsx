"use client";

import { useState } from "react";

export default function FeatureAccordion({
  title,
  features,
  columns = "two",
}) {
  const [openIndexes, setOpenIndexes] = useState([]);

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-20">
      <div className="mx-auto max-w-8xl">
        {title && (
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-['Orbitron'] text-[32px] sm:text-[40px] text-[#1B1B1B]">
              {title}
            </h2>

            <div className="mt-4 h-1 w-[22px] rounded-full bg-[#1B1B1B]" />
          </div>
        )}

        <div
          className={`grid gap-5 items-start ${
            columns === "two" ? "md:grid-cols-2" : "md:grid-cols-1"
          }`}
        >
          {features.map((item, index) => {
            const isOpen = openIndexes.includes(index);

            return (
              <div
                key={item.title}
                className={`overflow-hidden rounded-[36px] border transition-all duration-500 ${
                  isOpen
                    ? "border-[#1B1B1B] bg-[#1B1B1B]"
                    : "border-[#ECEAF3] bg-[#F3F3FF]"
                }`}
              >
                <button
                  onClick={() => {
                    if (isOpen) {
                      setOpenIndexes(
                        openIndexes.filter((i) => i !== index)
                      );
                    } else {
                      setOpenIndexes([...openIndexes, index]);
                    }
                  }}
                  className="flex w-full flex-row-reverse items-center justify-between gap-4 px-5 py-5 text-right sm:px-7 sm:py-6"
                >
                  <h3
                    className={`flex-1 text-start font-['Exo_2'] text-[17px] font-medium leading-[1.4] ${
                      isOpen ? "text-white" : "text-[#1B1B1B]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div
                    className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                      isOpen ? "bg-transparent" : "bg-white"
                    }`}
                  >
                    <span
                      className={`absolute inset-0 flex items-center justify-center -translate-y-[2px] text-[26px] leading-none transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 text-white"
                          : "rotate-0 text-[#1B1B1B]"
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                      <p
                        className={`font-['Exo_2'] text-[14px] sm:text-[15px] leading-[1.8] pl-15 ${
                          isOpen
                            ? "text-[#D6D6E0]"
                            : "text-[#6F6F79]"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}