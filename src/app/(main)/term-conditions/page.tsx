
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

const sections = [
  {
    title: "Introduction",
    content:
      "Welcome to PixelMart. These Terms and Conditions govern your access to and use of our digital product marketplace. By creating an account or using our services, you agree to follow these terms.",
  },
  {
    title: "Eligibility & Registration",
    content:
      "You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and all activities performed through your account.",
  },
  {
    title: "Buyer Responsibilities",
    content:
      "Buyers agree to provide accurate information, complete payments for purchases, and use purchased digital products according to their applicable licenses. Sharing, reselling, or redistributing products without permission is prohibited.",
  },
  {
    title: "Seller Responsibilities",
    content:
      "Sellers must provide accurate product descriptions, upload legitimate digital products, and ensure they own or have the necessary rights to sell their products. Sellers must follow marketplace guidelines and fulfill their responsibilities to buyers.",
  },
  {
    title: "Product Ownership & Licensing",
    content:
      "Digital products remain the intellectual property of their respective owners unless otherwise stated. Purchasing a product grants the buyer only the usage rights specified in its license. Ownership is not transferred through a purchase.",
  },
  {
    title: "Payments & Commission",
    content:
      "Payments are processed through the payment methods available on PixelMart. The platform may deduct a 10% commission from each eligible sale, while the seller receives the remaining 90%, subject to applicable payment processing fees and platform rules.",
  },
  {
    title: "Refund Policy",
    content:
      "Due to the digital nature of products, refunds may be limited once a product has been delivered or downloaded. Refund requests will be reviewed according to the applicable refund policy and relevant circumstances.",
  },
  {
    title: "Prohibited Activities",
    content:
      "Users must not upload illegal, stolen, harmful, misleading, or unauthorized content. Fraud, payment manipulation, account abuse, and attempts to disrupt the platform are also prohibited.",
  },
  {
    title: "Account Suspension & Termination",
    content:
      "PixelMart reserves the right to restrict, suspend, or terminate accounts that violate these terms, engage in fraudulent activities, or threaten the safety and integrity of the marketplace.",
  },
  {
    title: "Limitation of Liability",
    content:
      "PixelMart provides its platform on an as-available basis. To the extent permitted by applicable law, we are not responsible for indirect losses arising from the use of the platform or third-party services.",
  },
  {
    title: "Changes to These Terms",
    content:
      "We may update these Terms and Conditions when necessary. Updated terms will be published on this page with a revised date. Continued use of PixelMart after changes take effect indicates acceptance of the updated terms, where permitted by law.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions or concerns about these Terms and Conditions, please contact our support team through the PixelMart Contact page.",
  },
];

export default function TermsPage() {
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
        <section className="mb-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D1B69] text-[#C4B5FD]">
            <FileText size={28} />
          </div>

          <p className="mb-3 text-xs font-semibold tracking-widest text-[#A78BFA]">
            TERMS OF USE
          </p>

          <h1 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            The Rules of{" "}
            <span className="text-[#A78BFA]">PixelMart</span>
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            Please read these Terms and Conditions carefully.
            They explain the rules and responsibilities for using
            our digital product marketplace.
          </p>

          <p className="mt-5 text-xs text-[#71717A]">
            Last updated: December 20, 2026
          </p>
        </section>

        {/* Terms Content */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-8 lg:p-10">
          <div className="space-y-8">
            {sections.map((section, index) => (
              <div key={section.title}>
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="shrink-0 text-2xl font-bold text-[#A78BFA] sm:text-3xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="mb-3 text-base font-semibold text-white sm:text-lg">
                      {section.title}
                    </h2>

                    <p className="text-sm leading-7 text-[#A1A1AA]">
                      {section.content}
                    </p>
                  </div>
                </div>

                {index !== sections.length - 1 && (
                  <div className="mt-8 border-b border-white/[0.08]" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#151522] p-6 text-center sm:p-8">
          <h2 className="mb-2 text-lg font-semibold">
            Have Questions About Our Terms?
          </h2>

          <p className="mb-5 text-sm text-[#A1A1AA]">
            Feel free to contact our support team for assistance.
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
