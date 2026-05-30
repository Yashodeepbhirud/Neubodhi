"use client";

import { useEffect, useState } from "react";
import { TextRevealCard } from "@/components/ui/text-reveal-card";
import Image from "next/image";

export default function ConnectSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isActive =
    name.trim() && email.trim() && subject.trim() && message.trim();

  useEffect(() => {
    if (!submitted) return;

    const timer = setTimeout(() => {
      setSubmitted(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isActive) return;

    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        alert(data?.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Connect form submission failed:", error);
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-[#1B1B1B] w-full overflow-hidden">
      {/* TOP TAG */}
      <div className="text-center max-w-[760px] mx-auto pt-9 sm:pt-20">
        <span className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-neutral-300 text-[14px] text-neutral-300 font-['Exo_2']">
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
                src="/icons/Idea.svg"
                alt="Lightbulb"
                width={34}
                height={34}
                className="inline-block"
              />
            </span>
          }
          className="hidden sm:block text-xl font-['Exo_2']"
        />
        <div className="sm:hidden flex flex-col items-center">
          <span className="text-neutral-400 text-2xl text-center font-normal font-['Orbitron'] leading-8">
            You got an idea?
            <br />
          </span>
          <span className="text-slate-50 text-2xl text-center font-normal font-['Orbitron'] leading-8">
            We got your solution
            <br />
          </span>
        </div>
      </div>

      {/* ===== LOWER MAIN BOX === */}
      <div className="max-w-full mx-auto px-6 lg:px-20 pb-18 grid grid-cols-1 lg:grid-cols-2 lg:gap-80 gap-10">

        {/* LEFT CONTENT */}
        <div className="hidden sm:block">
          <h3 className="text-3xl md:text-4xl font-bold font-['Orbitron'] text-white mb-6">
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
                <span className="text-[#CFCFCF] text-[15px] font-['Exo_2']">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
          {/* RIGHT FORM */}

        <div className="lg:flex lg:h-full lg:flex-col lg:justify-center">
          {submitted ? (
            <div className="max-w-[520px] space-y-4">
              <div className="text-white text-4xl font-normal font-['Orbitron']">
                We have successfully received your request!
              </div>
              <div className="text-neutral-400 text-base font-light font-['Exo_2'] leading-5">
                Our team will get back to you shortly.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full bg-transparent border-b border-[#3A3A3A]
                  py-3 text-white placeholder:text-[#7A7A7A]
                  focus:outline-none
                "
              />

              <input
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full bg-transparent border-b border-[#3A3A3A]
                  py-3 text-white placeholder:text-[#7A7A7A]
                  focus:outline-none
                "
              />

              <input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="
                  w-full bg-transparent border-b border-[#3A3A3A]
                  py-3 text-white placeholder:text-[#7A7A7A]
                  focus:outline-none
                "
              />

              <textarea
                placeholder="Enter Message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="
                  w-full bg-transparent border-b border-[#3A3A3A]
                  py-3 text-white placeholder:text-[#7A7A7A]
                  resize-none focus:outline-none
                "
              />

              <button
                type="submit"
                disabled={!isActive || loading}
                className={`
                  group relative w-full h-16 overflow-hidden rounded-2xl
                  flex items-center justify-between px-6 font-['Exo_2']
                  transition-all duration-300
                  ${isActive ? "bg-[#484AB8]" : "bg-[#6F6F6F] cursor-not-allowed"}
                `}
              >
                <span className="text-white font-semibold z-10">
                  {loading ? "Sending..." : "Let's Connect"}
                </span>

                <span
                  className={`
                    absolute right-2 w-12 h-12 rounded-xl flex items-center justify-center
                    transition-all duration-500 ease-in-out
                    ${isActive ? "bg-white text-black group-hover:w-125 group-hover:rounded-2xl" : "bg-[#B5B5B5] text-[#777]"}
                  `}
                >
                  <Image
                    src="/icons/Back button.svg"
                    alt="Hover SVG"
                    width={24}
                    height={24}
                    className={isActive ? "group-hover:-rotate-45" : ""}
                  />
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
