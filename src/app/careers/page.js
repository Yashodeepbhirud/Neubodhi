"use client";

import { useRef, useState } from "react";
import jobs from "@/data/careers";
import { ArrowRight, ArrowLeft, ArrowUp } from "@/components/ui/icons";

export default function CareersPage() {
  const fileInputRef = useRef(null);
  const [view, setView] = useState("LIST");
  const [activeJob, setActiveJob] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submitResume = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    await fetch("/api/careers", {
      method: "POST",
      body: formData,
    });

    setLoading(false);
    setFile(null);
    setView("SUCCESS");
  };

  return (
    <main className="w-full bg-[#F7F7FB] min-h-screen font-exo2 text-[16px] text-[#6B6B6B]">

      {/* LIST VIEW */}
      {view === "LIST" && (
        <section className="px-6 lg:px-20 pt-32 pb-24">
          <div className="max-w-[1320px] mx-auto">
            <h1 className="font-orbitron text-[48px] font-bold text-center text-[#1B1B1B]">
              Join the team behind the future of Work!
            </h1>

            <p className="mt-4 text-center">
              Apply to the position best suitable for you!
            </p>

            <div className="mt-24 border-t border-b">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => {
                    setActiveJob(job);
                    setView("DETAIL");
                  }}
                  className="grid grid-cols-[2fr_1fr_4fr_auto] gap-8 py-10 items-center cursor-pointer border-b last:border-b-0"
                >
                  <div>
                    <h3 className="font-orbitron text-[32px] font-bold text-[#1B1B1B]">
                      {job.title}
                    </h3>
                    <p className="font-orbitron text-[20px]">{job.department}</p>
                  </div>

                  <div className="font-orbitron text-[20px]">{job.location}</div>

                  <div className="font-orbitron text-[20px] leading-[1.6]">
                    {job.skills}
                  </div>

                  <div className="w-14 h-14 flex items-center justify-center rounded-full border border-[#1B1B1B] text-[#1B1B1B]">
                    <ArrowRight />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DETAIL VIEW */}
      {view === "DETAIL" && activeJob && (
        <section className="px-6 lg:px-20 pt-10 pb-24">
          <div className="max-w-[1320px] mx-auto">
            <button
              onClick={() => setView("LIST")}
              className="mb-10 flex items-center gap-2 text-[#6B6B6B]"
            >
              <ArrowLeft /> Back to Careers
            </button>

            <h1 className="font-orbitron text-[48px] font-bold text-center text-[#1B1B1B] mb-24">
              {activeJob.title}
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-[2fr_2fr_1.3fr] gap-20">
              <div>
                <h3 className="font-orbitron font-bold text-[#1B1B1B] mb-4">
                  Job Description
                </h3>
                <p className="leading-[1.7]">{activeJob.description}</p>

                <h3 className="font-orbitron font-bold text-[#1B1B1B] mt-12 mb-4">
                  Key Responsibilities
                </h3>
                <ul className="list-disc ml-4 space-y-3">
                  {activeJob.responsibilities.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-orbitron font-bold text-[#1B1B1B] mb-4">
                  Candidate Requirements
                </h3>
                <ul className="list-disc ml-4 space-y-3">
                  {activeJob.requirements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <h3 className="font-orbitron font-bold text-[#1B1B1B] mt-12 mb-4">
                  Familiar Tools
                </h3>
                <ul className="space-y-2">
                  {activeJob.tools.map((tool, i) => (
                    <li key={i}>{tool}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div
                  onClick={() => fileInputRef.current.click()}
                  className="h-[170px] rounded-[20px] border border-dashed border-[#A0A0A0] flex flex-col items-center justify-center cursor-pointer"
                >
                  <div className="w-10 h-10 mb-3 flex items-center justify-center bg-[#1B1B1B] rounded-lg text-white">
                    <ArrowUp />
                  </div>
                  <p>Upload Your Resume</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                </div>

                <button
                  onClick={submitResume}
                  disabled={loading}
                  className="mt-8 w-full h-[56px] rounded-xl bg-[#1B1B1B] text-white flex items-center justify-center gap-3"
                >
                  {loading ? "Submitting..." : "Submit Resume"}
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SUCCESS */}
      {view === "SUCCESS" && (
        <section className="flex items-center justify-center min-h-[70vh]">
          <div className="text-center">
            <div className="text-4xl mb-6">🎉</div>
            <h1 className="font-orbitron font-bold text-[#1B1B1B]">
              Application Successfully Submitted!
            </h1>
            <p className="mt-2">
              You will hear back from us soon if shortlisted.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
