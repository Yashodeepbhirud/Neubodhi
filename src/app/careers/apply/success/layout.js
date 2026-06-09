import { createMetadata } from "@/lib/seo/create-metadata";

export const metadata = createMetadata({
  title: "Application Received | NeuBodhi Careers",
  description: "Your NeuBodhi job application has been submitted successfully.",
  path: "/careers/apply/success",
  noIndex: true,
});

export default function CareersApplySuccessLayout({ children }) {
  return children;
}
