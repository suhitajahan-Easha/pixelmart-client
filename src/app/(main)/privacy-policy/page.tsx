
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "01. Who We Are",
    content:
      "PixelMart is a digital product marketplace where buyers can discover and purchase digital products from independent sellers. This policy explains how we handle your personal information when you use our platform.",
  },
  {
    title: "02. Information We Collect",
    content:
      "We may collect information such as your name, email address, account details, profile information, purchase history, and information you provide when using our services.",
  },
  {
    title: "03. How We Use Your Information",
    content:
      "We use your information to create and manage accounts, process purchases, provide marketplace services, communicate important updates, improve our platform, and protect against unauthorized activity.",
  },
  {
    title: "04. Payment Information",
    content:
      "Payments are processed through third-party payment providers. PixelMart does not directly store your complete payment card details. Payment processing is subject to the provider's privacy and security policies.",
  },
  {
    title: "05. Cookies",
    content:
      "PixelMart may use cookies and similar technologies to maintain sessions, remember preferences, improve functionality, and understand how visitors interact with our platform.",
  },
  {
    title: "06. Sharing Your Information",
    content:
      "We may share necessary information with trusted service providers, payment processors, or when required by applicable law. We do not sell your personal information.",
  },
  {
    title: "07. Data Security",
    content:
      "We take reasonable measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no online service can guarantee complete security.",
  },
  {
    title: "08. Your Rights",
    content:
      "You may request access to, correction of, or deletion of your personal information, subject to applicable legal requirements and our legitimate business needs.",
  },
  {
    title: "09. Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.",
  },
  {
    title: "10. Contact Us",
    content:
      "If you have questions about this Privacy Policy or how your information is handled, please contact our support team through our Contact page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0B0B12] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Back to Home */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        {/* Header */}
        <section className="mb-10 text-center">
          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D1B69] text-[#C4B5FD]">
              <ShieldCheck size={28} />
            </div>
          </div>

          <span className="mb-4 inline-block rounded-full bg-[#2D1B69] px-4 py-2 text-xs font-semibold tracking-wider text-[#C4B5FD]">
            PIXELMART LEGAL
          </span>

          <h1 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Your Privacy, Our{" "}
            <span className="text-[#A78BFA]">Priority.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            We believe in transparency and giving you control over
            your personal information. Learn how PixelMart collects,
            uses, and protects your data.
          </p>

          <p className="mt-5 text-xs text-[#71717A]">
            Last updated: December 20, 2026
          </p>
        </section>

        {/* Policy Content */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-8 lg:p-10">
          <div className="mb-8 border-b border-white/[0.08] pb-6">
            <h2 className="mb-3 text-xl font-semibold">
              Privacy Policy
            </h2>

            <p className="text-sm leading-7 text-[#A1A1AA]">
              Your privacy is important to us. This policy describes
              how PixelMart handles information collected through
              our website and services.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-3 text-base font-semibold text-white sm:text-lg">
                  {section.title}
                </h3>

                <p className="text-sm leading-7 text-[#A1A1AA]">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#151522] p-6 text-center sm:p-8">
          <h2 className="mb-2 text-lg font-semibold">
            Have Questions About Your Privacy?
          </h2>

          <p className="mb-5 text-sm text-[#A1A1AA]">
            Our support team is ready to help you.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
          >
            Contact Us
          </Link>
        </section>

      </div>
    </main>
  );
}
