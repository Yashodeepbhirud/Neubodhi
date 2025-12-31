export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-[#F7F7FB] text-[#1B1B1B]">

      {/* ================= HEADER ================= */}
      <section className="w-full px-8 lg:px-20 pt-16">
        <div className="max-w-[1180px] mx-auto">
          <h1 className="font-['Orbitron'] text-[32px] mb-2">
            Neubodhi – Privacy Policy
          </h1>
          <p className="text-[13px] text-[#8A8A8A] mb-8">
            Last Updated: Dec 2023
          </p>
          <div className="border-b border-[#E2E2E2]" />
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="w-full px-8 lg:px-20 py-14">
        <div className="max-w-[1180px] mx-auto space-y-10 text-[14px] leading-[1.8] text-[#4A4A4A]">

          <p>
            Neubodhi values your privacy and is committed to protecting personal
            information shared with us through our website.
          </p>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Information We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Name, email address, phone number</li>
              <li>Organization details</li>
              <li>Resume and application data</li>
              <li>Usage and interaction data</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Respond to inquiries</li>
              <li>Evaluate career applications</li>
              <li>Improve website functionality</li>
              <li>Internal analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Data Storage and Security
            </h2>
            <p>
              Neubodhi follows industry-standard security practices to protect
              user data.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Cookies and Analytics
            </h2>
            <p>
              Cookies are used to enhance browsing experience and analyze
              website traffic.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Third-Party Services
            </h2>
            <p>
              Third-party services may process limited user data strictly for
              operational purposes.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Your Rights
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Access personal information</li>
              <li>Request corrections</li>
              <li>Request data deletion</li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Policy Updates
            </h2>
            <p>
              This Privacy Policy may be updated periodically. Changes will be
              posted on this page.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-[#1B1B1B] mb-2">
              Contact Neubodhi
            </h2>
            <p>
              Email: <span className="text-[#4B4ACF]">contact@neubodhi.ai</span>
            </p>
          </section>

        </div>
      </section>
    </main>
  );
}
