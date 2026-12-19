"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Loader2, MessageSquare, Send, Sparkles, X } from "lucide-react";
import { askAiAssistant } from "@/services/chat.service";
import type { PublicProduct } from "@/services/product.service";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  products?: PublicProduct[];
  isError?: boolean;
}

const STARTER_PROMPTS = [
  "Best UI kits",
  "Templates under $20",
  "Portfolio website template",
];

const getDisplayPrice = (product: PublicProduct) => {
  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice < product.regularPrice;
  return hasDiscount ? product.discountPrice! : product.regularPrice;
};

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! Tell me what kind of digital product you need, and I will recommend matching items from PixelMart.",
    },
  ]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const data = await askAiAssistant(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          products: data.products,
        },
      ]);
    } catch (error) {
      const errorText =
        error instanceof Error
          ? error.message
          : "Could not get AI recommendations right now. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: errorText,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B12] shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#151522] px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]/20 text-[#C4B5FD]">
                <Sparkles size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  PixelMart AI
                </p>
                <p className="text-[11px] text-[#A1A1AA]">
                  Product recommendation assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant"
              className="rounded-lg p-1.5 text-[#A1A1AA] transition hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#8B5CF6] text-white"
                      : msg.isError
                        ? "border border-red-500/30 bg-red-500/10 text-red-300"
                        : "border border-white/[0.08] bg-[#151522] text-[#E4E4E7]"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Recommended product cards */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.products.map((product) => (
                      <Link
                        key={product._id}
                        href={`/explore-product/${product._id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#151522] p-2 transition hover:border-[#8B5CF6]/50"
                      >
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="h-12 w-12 shrink-0 rounded-lg bg-[#292637] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-white">
                            {product.name}
                          </p>
                          <p className="truncate text-[11px] text-[#A1A1AA]">
                            {product.category}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-[#C4B5FD]">
                          ${getDisplayPrice(product).toFixed(2)}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#151522] px-3.5 py-2.5 text-xs text-[#C4B5FD] w-fit">
                <Loader2 size={14} className="animate-spin" />
                <span>Finding products...</span>
              </div>
            )}
          </div>

          {/* Starter Prompts */}
          {messages.length === 1 && !isLoading && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] px-3 py-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-1 text-[11px] text-[#C4B5FD] transition hover:bg-[#8B5CF6]/20"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#151522] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for templates, UI kits..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-white/10 bg-[#0B0B12] px-3 py-2 text-xs text-white placeholder-[#71717A] outline-none focus:border-[#8B5CF6] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6] text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Send size={15} />
              )}
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/30 transition hover:bg-[#7C3AED]"
      >
        {isOpen ? <X size={18} /> : <MessageSquare size={18} />}
        <span>{isOpen ? "Close AI" : "Ask AI"}</span>
      </button>
    </div>
  );
}
