<<<<<<< HEAD
export default function Careers() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Careers</h1>
      <p className="mt-4 text-lg">
        Welcome to Neubodhi. This is the Careers page.
      </p>
    </div>
  );
}
=======
import Image from "next/image";

export default function CareersContent() {
  return (
    <main className="w-full bg-[#F7F7FB]">
      {/* ================================================= */}
      {/* ================= CAREERS ======================= */}
      {/* ================================================= */}

      <section className="w-full px-8 lg:px-20 py-28">
        <div className="mx-auto max-w-[1320px] flex flex-col items-center text-center">
          {/* Main Heading */}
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
            className="
              mt-16
              w-[420px]
              h-[140px]
              rounded-[24px]
              border border-dashed border-[#CFCFCF]
              flex flex-col items-center justify-center
              cursor-pointer
              hover:border-[#6B6BD6]
              transition
            "
          >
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

            <p className="text-[#7A7A7A] text-[14px]">Upload Your Resume</p>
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
>>>>>>> development
