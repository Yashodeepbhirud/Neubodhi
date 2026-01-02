"use client";

import { useRef, useState } from "react";

export default function CareersContent() {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    // 🔥 Future use:
    // You can send this file to backend via FormData
    // const formData = new FormData();
    // formData.append("resume", file);
  };

  return (
    <main className="w-full bg-[#F7F7FB]">
      {/* CAREERS */}
      <section className="w-full px-8 lg:px-20 py-28">
        <div className="mx-auto max-w-[1320px] flex flex-col items-center text-center">
          {/* Heading */}
          <h1 className="font-['Orbitron'] text-[44px] leading-tight text-[#1B1B1B] max-w-[820px]">
            We’re not actively hiring for
            <br />
            specific roles right now.
          </h1>

          {/* Subtext */}
          <p className="mt-4 text-[#9A9A9A] text-[14px] max-w-[520px]">
            “We’re not hiring right now, but we’re open to the right people”
          </p>

          {/* Upload Box */}
          <div
            onClick={handleBoxClick}
            className="
              mt-16
              w-[420px]
              h-[140px]
              rounded-[24px]
              border border-dashed border-[#CFCFCF]
              flex flex-col items-center justify-center
              cursor-pointer
              hover:border-[#6B6BD6]
              hover:bg-[#F1F1FF]
              transition
            "
          >
            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Upload Icon */}
            <div className="mb-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1B1B1B]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
            </div>

            {/* Text */}
            <p className="text-[#7A7A7A] text-[14px]">
              {fileName ? (
                <span className="text-[#1B1B1B] font-medium">
                  {fileName}
                </span>
              ) : (
                "Upload Your Resume"
              )}
            </p>
          </div>

          {/* Bottom Caption */}
          <p className="mt-6 text-[#9A9A9A] text-[12px] max-w-[360px]">
            “We will get back to you superfast if we find something for you”
          </p>
        </div>
      </section>
    </main>
  );
}
