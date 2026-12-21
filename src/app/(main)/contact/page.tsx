import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  ShoppingBag,
  Users,
  Send,
  Headphones,
} from "lucide-react";

const supportOptions = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help with your account and general questions.",
  },
  {
    icon: MessageCircle,
    title: "General Inquiry",
    description: "Share your questions, suggestions, or feedback.",
  },
  {
    icon: ShoppingBag,
    title: "Order Support",
    description: "Need help with your purchases or downloads?",
  },
  {
    icon: Users,
    title: "Seller Support",
    description: "Get assistance with your seller account.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0B0B12] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Back to Home */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        {/* Hero Section */}
        <section className="mb-10 rounded-2xl border border-white/[0.08] bg-[#151522] px-6 py-12 text-center sm:px-10">
          <span className="mb-4 inline-block rounded-full bg-[#2D1B69] px-4 py-2 text-xs font-semibold tracking-wider text-[#C4B5FD]">
            CONTACT PIXELMART
          </span>

          <h1 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Let's Talk. We're Here to{" "}
            <span className="text-[#A78BFA]">Help.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            Have a question, need support, or want to share feedback?
            Our team is ready to help you. Send us a message and
            we'll get back to you.
          </p>
        </section>

        {/* Support Cards */}
        <section className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportOptions.map((option) => {
            const Icon = option.icon;

            return (
              <div
                key={option.title}
                className="group rounded-xl border border-white/[0.08] bg-[#151522] p-6 transition hover:border-[#8B5CF6]/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D1B69] text-[#C4B5FD] transition group-hover:bg-[#8B5CF6] group-hover:text-white">
                  <Icon size={22} />
                </div>

                <h3 className="mb-2 font-semibold text-white">
                  {option.title}
                </h3>

                <p className="text-sm leading-6 text-[#A1A1AA]">
                  {option.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Contact Form */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-8 lg:p-10">
          <div className="mb-8">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#2D1B69] text-[#C4B5FD]">
              <Headphones size={22} />
            </div>

            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">
              Send Us a Message
            </h2>

            <p className="text-sm text-[#A1A1AA]">
              Fill out the form below and tell us how we can help.
            </p>
          </div>

          <form className="space-y-6">
            {/* Name and Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#E4E4E7]"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#E4E4E7]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-[#E4E4E7]"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is your message about?"
                required
                className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-[#E4E4E7]"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Write your message here..."
                required
                className="w-full resize-none rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
            >
              <Send size={17} />
              Send Message
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}