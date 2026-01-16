export default function HelpDesk() {
  return (
    <section className="bg-[#F7F8FB] text-gray-900">
      <div className="max-w-8xl mx-auto px-5 sm:px-6 lg:px-20 py-16">

        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl font-['Orbitron'] mb-2">
          Neubodhi - Help Desk
        </h1>

        <p className="text-base text-gray-500 mb-6">
          (Last Updated: Dec 2025)
        </p>

        <hr className="mb-6 sm:mb-10 border-gray-300" />

        {/* Intro */}
        <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-4">
          Technical assistance, guidance, and support—when reliability matters.
        </p>

        <p className="text-zinc-900 text-sm sm:text-base font-normal font-['Exo_2'] leading-6 mb-12">
          The NeuBodhi Help Desk is designed to support users, partners, 
          and collaborators with clear communication and timely technical assistance. 
          Whether you have a question about our systems, need guidance, or want to report an issue, our team is here to help.
        </p>

        <section className="space-y-6 sm:space-y-10">
          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              How We Can Help
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Technical questions related to our AI, robotics, and autonomous systems</li>
              <li>Assistance with deployed solutions or ongoing projects</li>
              <li>Clarification on system behavior, diagnostics, or data outputs</li>
              <li>Support for integrations and platform usage</li>
              <li>General inquiries related to NeuBodhi’s technologies</li>
            </ul>
          </div>

          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Support Approach
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              At NeuBodhi, support is handled with the same engineering discipline as our development work:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Clear and structured problem understanding</li>
              <li>Engineering-led investigation and response</li>
              <li>Practical, reliable resolutions</li>
              <li>Transparent communication throughout the process</li>
            </ul>
          </div>

          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Request Support
            </h2>

            <p className="text-zinc-900 text-sm sm:text-base font-semibold font-['Exo_2'] leading-6 mb-3">
              If you need assistance, please reach out with relevant details so we can respond effectively, 
              what to include in your request:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base mb-4">
              <li>Your name and organization</li>
              <li>Nature of the issue or inquiry</li>
              <li>Relevant system or project reference</li>
              <li>Any observations or error details (if applicable)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-zinc-900 text-2xl font-semibold font-['Exo_2'] leading-10 mb-6">
              Support Channels
            </h2>
            <p className="text-zinc-900 text-sm sm:text-base  font-['Exo_2'] leading-6 mb-3">
              If you need any guidance or querries, please contact:
            </p>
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
          </div>

        </section>
      </div>
    </section>
  );
}