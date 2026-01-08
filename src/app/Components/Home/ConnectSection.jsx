"use client";

import { TextRevealCard } from "@/components/ui/text-reveal-card";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ConnectSection(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    
    const isActive = name.trim() && email.trim() && message.trim();

    return(
        <section className="relative bg-[#1B1B1B] w-full ">
            <div className="text-center max-w-[760px] mx-auto mb-10 pt-10">
              <span className="inline-flex items-center justify-center gap-2.5 px-4 py-4 sm:py-3 mb-6 rounded-full border border-neutral-200 text-sm sm:text-[15px] text-neutral-300 font-extralight font-['Exo_2']">
                Connect with us today
              </span>
            </div>

            <div className="flex justify-center items-center gap-4 mb-[100px]">
              <TextRevealCard 
              text="You got an idea"
              revealText="We got the solution💡"
              className="text-1xl md:text-1xl font font-['Exo_2']"
              />
            </div>

           {/* ===== LOWER MAIN BOX === */}
            <div className="max-w-full mx-auto px-10 md:px-20 pb-18 grid grid-cols-1 md:grid-cols-2 md:gap-80 gap-10">

              {/* LEFT CONTENT */}
             <div>
               <h3 className="text-3xl md:text-4xl font-bold font-['Orbitron'] text-white mb-6">
                What you can expect <br /> working with us?
               </h3>

              <ul className="space-y-4 text-[#CFCFCF] text-sm md:text-base">
              {[
              "Deep Engineering Expertise",
              "Robotics and AI services",
              "Custom AI Solutions",
              "Autonomous Systems Development",
              "End-to-End System Integration",
             ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <Image
                 src="/icons/tick-circle-icon.svg"
                 alt="tick icon"
                 width={16}
                 height={16}
                 className="mt-1"
                />
                 <span className="text-neutral-200 text-base font-normal font-['Exo_2']">{item}</span>
              </li>
             ))}
             </ul>
            </div>

           {/* RIGHT FORM */}
          <form>
            <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border-b border-[#3A3A3A] py-3 text-white placeholder:text-[#7A7A7A] focus:outline-none mb-6"
            />

            <input
            type="email"
            placeholder="Your Email"
             value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border-b border-[#3A3A3A] py-3 text-white placeholder:text-[#7A7A7A] focus:outline-none mb-6"
            />

          <textarea
            placeholder="Enter Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-transparent border-b border-[#3A3A3A] py-3 text-white placeholder:text-[#7A7A7A] focus:outline-none resize-none mb-4"
          />

          <Link href="/ContactUs">

          <button
           type="submit"
           disabled={!isActive}
           className={`
              group relative w-full h-16 overflow-hidden rounded-2xl
              flex items-center justify-between px-6 font-['Exo_2']
              transition-all duration-300
              ${
                isActive
                  ? "bg-[#484AB8] cursor-pointer"
                  : "bg-[#6F6F6F] cursor-not-allowed"
              }
            `}
          >
          <span 
            className={`text-base z-10 font-semibold transition-opacity
              ${
                isActive
                  ? "text-white group-hover:opacity-0"
                  : "text-[#D1D1D1]"
              }
            `}
          >
           Lets Connect
          </span>

          <span 
            className={`
              absolute right-2 w-12 h-12 rounded-xl flex items-center justify-center
              transition-all duration-500 ease-in-out
              ${
                isActive
                  ? "bg-white text-black group-hover:w-full group-hover:rounded-2xl"
                  : "bg-[#B5B5B5] text-[#777]"
                }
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
          </Link>

          </form>
          </div>

        </section>
    )
}
 

