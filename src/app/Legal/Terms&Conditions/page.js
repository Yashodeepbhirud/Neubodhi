export default function TermsAndConditions() {
  return (
    <section className="bg-[#F7F8FB] text-gray-900">
      <div className="max-w-8xl mx-auto px-5 sm:px-6 lg:px-20 py-16">

        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl font-['Orbitron'] mb-2">
          NeuBodhi – Terms & Conditions
        </h1>

        <p className="text-base text-gray-500 mb-6">
          (Last Updated: Dec 2025)
        </p>

        <hr className="mb-6 sm:mb-10 border-gray-300" />

        {/* Intro */}
        <p className="text-sm sm:text-base font-['Exo_2'] leading-7 mb-4">
          Welcome to NeuBodhi. By accessing or using our website, you agree to
          comply with and be bound by the following Terms & Conditions. Please
          read them carefully before using our website or engaging with our
          services.
        </p>

        <p className="text-sm sm:text-base font-['Exo_2'] leading-7 mb-12">
          If you do not agree with these terms, please refrain from using this
          website.
        </p>

        {/* SECTION TEMPLATE */}
        {[
          {
            title: "About NeuBodhi",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                NeuBodhi is a technology and research-driven organization focused
                on artificial intelligence, robotics, autonomous systems, and
                advanced engineering solutions. Information provided on this
                website is intended for general informational purposes only.
              </p>
            ),
          },
          {
            title: "Use of the Website",
            content: (
              <>
                <p className="text-sm sm:text-base font-semibold font-['Exo_2'] mb-4">
                  You agree to use this website only for lawful purposes and in a
                  manner that does not:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base font-['Exo_2'] mb-4">
                  <li>Violate applicable laws or regulations</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Interfere with website security or functionality</li>
                  <li>Attempt unauthorized access to systems or data</li>
                </ul>
                <p className="text-sm sm:text-base font-['Exo_2']">
                  NeuBodhi reserves the right to restrict or terminate access if
                  misuse is identified.
                </p>
              </>
            ),
          },
          {
            title: "Intellectual Property",
            content: (
              <>
                <p className="text-sm sm:text-base font-semibold font-['Exo_2'] mb-4">
                  All content on this website, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base font-['Exo_2'] mb-4">
                  <li>Text</li>
                  <li>Graphics</li>
                  <li>Logos</li>
                  <li>Images</li>
                  <li>Designs</li>
                  <li>Technical descriptions</li>
                </ul>
                <p className="text-sm sm:text-base font-['Exo_2']">
                  is the intellectual property of NeuBodhi unless otherwise
                  stated. Written permission is required for reuse.
                </p>
              </>
            ),
          },
          {
            title: "Information Accuracy",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                NeuBodhi strives to keep information accurate and updated, but
                does not guarantee completeness or reliability. Content may
                evolve with ongoing research and development.
              </p>
            ),
          },
          {
            title: "Services and Engagements",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                All services or collaborations referenced are subject to
                separate written agreements. Website information does not
                constitute a binding contract.
              </p>
            ),
          },
          {
            title: "Careers and Resume Submissions",
            content: (
              <>
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base font-['Exo_2'] mb-4">
                  <li>Collected for future opportunity consideration</li>
                  <li>No guarantee of employment or response</li>
                  <li>Reviewed at NeuBodhi’s discretion</li>
                </ul>
                <p className="text-sm sm:text-base font-['Exo_2']">
                  NeuBodhi is not obligated to respond to all submissions.
                </p>
              </>
            ),
          },
          {
            title: "Limitation of Liability",
            content: (
              <>
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base font-['Exo_2'] mb-4">
                  <li>Website usage or inability to use</li>
                  <li>Reliance on provided information</li>
                  <li>Unauthorized access or data alteration</li>
                </ul>
                <p className="text-sm sm:text-base font-['Exo_2']">
                  Website usage is at your own risk.
                </p>
              </>
            ),
          },
          {
            title: "Third-Party Links",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                NeuBodhi is not responsible for content, policies, or practices
                of third-party websites linked for convenience.
              </p>
            ),
          },
          {
            title: "Confidentiality",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                Non-public information shared with NeuBodhi will be handled
                responsibly. Confidential information should only be shared
                under formal agreements.
              </p>
            ),
          },
          {
            title: "Governing Law",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                These Terms & Conditions are governed by the laws of India, with
                jurisdiction in Indian courts.
              </p>
            ),
          },
          {
            title: "Changes to These Terms",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                NeuBodhi may update these Terms at any time. Continued usage
                implies acceptance of revised terms.
              </p>
            ),
          },
          {
            title: "Contact Us",
            content: (
              <p className="text-sm sm:text-base font-['Exo_2'] leading-7">
                For questions regarding these Terms & Conditions, contact us at:
                <br />
                <span className="font-medium font-['Exo_2']">
                  Email: {" "}
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@accurateic.in"
                    target="_blank"
                    className="text-zinc-900 hover:underline font-bold"
                  >
                    sales@accurateic.in
                  </a>
                </span>
              </p>
            ),
          },
        ].map((section, index) => (
          <div key={index} className="mb-12">
            <h2 className="text-2xl font-['Exo_2'] font-semibold mb-4">
              {section.title}
            </h2>
            {section.content}
          </div>
        ))}
      </div>
    </section>
  );
}
