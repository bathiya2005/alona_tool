import React, { useState } from "react";
import Icon from "./Icon";
import { CATEGORIES } from "../data/tools";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [customLogoFailed, setCustomLogoFailed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribing(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/alonait.info@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Email: email,
          _subject: "New Alona Newsletter Subscriber",
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubscribed(true);
      setEmail("");
      setTimeout(() => {
        setSubscribed(false);
      }, 5000);
    } catch (err) {
      setError("Could not subscribe right now. Please try again in a moment.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer 
      id="main-footer"
      className="bg-white dark:bg-[#050505] border-t border-gray-100 dark:border-[rgba(79,70,229,0.15)] pt-16 pb-12 transition-colors duration-300"
    >
      <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 space-y-12">
        
        {/* Top segment: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Bio & Rounded Social Icons */}
          <div className="lg:col-span-4 space-y-5">
            <div 
              onClick={() => onNavigate("#")}
              className="flex items-center gap-2.5 cursor-pointer group w-fit"
            >
              {!customLogoFailed ? (
                <img
                  src="/logo.png"
                  alt="Alona Logo"
                  onError={() => setCustomLogoFailed(true)}
                  className="w-9 h-9 rounded-xl object-contain shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#4F46E5] border border-transparent flex items-center justify-center text-white shadow-md">
                  <Icon name="Wrench" size={18} />
                </div>
              )}
              <div>
                <h3 className="text-sm font-extrabold tracking-tight text-gray-950 dark:text-white leading-none">
                  ALONA
                </h3>
                <span className="text-[9px] font-bold tracking-wider text-[#4F46E5] uppercase">
                  100% PRIVATE CLIENT-SIDE UTILITIES
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-[#BFBFBF] leading-relaxed max-w-sm">
              Alona provides a highly polished developer and designer suite running instantly inside browser memory. Zero tracking, zero latency, and zero file storage uploads.
            </p>

            {/* Social Icons — add your real profile URLs below once created.
                Generic placeholder links (github.com, twitter.com, etc.)
                were removed since they didn't point to real Alona accounts. */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: "Globe", url: "https://www.alona.lk", label: "Website" }
                // { icon: "Github", url: "https://github.com/YOUR_HANDLE", label: "GitHub" },
                // { icon: "Twitter", url: "https://twitter.com/YOUR_HANDLE", label: "Twitter" },
                // { icon: "Linkedin", url: "https://linkedin.com/company/YOUR_HANDLE", label: "LinkedIn" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-gray-200 dark:border-[rgba(79,70,229,0.15)] flex items-center justify-center text-gray-500 dark:text-zinc-400 hover:text-[#4F46E5] hover:border-[#4F46E5] hover:shadow-[0_0_10px_rgba(79,70,229,0.2)] transition-all duration-200"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Tool Directories */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
              Top Directories
            </h4>
            <ul className="space-y-2.5 text-xs">
              {CATEGORIES.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <button
                    onClick={() => onNavigate(`#category/${category.id}`)}
                    className="text-gray-500 dark:text-[#BFBFBF] hover:text-[#4F46E5] dark:hover:text-[#4F46E5] transition-all duration-150 text-left"
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources & Compliance */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
              Workspace & Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              {["about", "contact", "faq", "sitemap", "privacy", "terms", "disclaimer", "cookies"].map((page) => (
                <li key={page} className="capitalize">
                  <button
                    onClick={() => onNavigate(`#${page}`)}
                    className="text-gray-500 dark:text-[#BFBFBF] hover:text-[#4F46E5] dark:hover:text-[#4F46E5] transition-all duration-150 text-left"
                  >
                    {page === "terms"
                      ? "Terms of Service"
                      : page === "privacy"
                        ? "Privacy Policy"
                        : page === "cookies"
                          ? "Cookie Policy"
                          : page === "faq"
                            ? "FAQ"
                            : page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
              Newsletter
            </h4>
            <p className="text-xs text-gray-500 dark:text-[#BFBFBF] leading-relaxed">
              Stay ahead on new feature rollouts. Double encrypted client-side verification.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2.5" id="footer-newsletter-form">
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className="w-full pl-4 pr-20 py-2 text-xs bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-[rgba(79,70,229,0.15)] rounded-full focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-gray-950 dark:text-white transition-all placeholder:text-gray-400 dark:placeholder-zinc-500"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="absolute right-1 px-4 py-1.5 bg-[#4F46E5] dark:bg-[#4F46E5] hover:bg-gray-900 dark:hover:bg-[#4F46E5]/90 disabled:opacity-60 text-white dark:text-black font-semibold text-[10px] rounded-full transition-all active:scale-95 flex items-center gap-1 shadow-sm"
                >
                  <span>{subscribing ? "..." : "Join"}</span>
                  <Icon name="Send" size={10} />
                </button>
              </div>
              
              {subscribed && (
                <div className="text-[10px] font-bold text-[#4F46E5] flex items-center gap-1.5 animate-fade-in">
                  <Icon name="Check" size={12} />
                  <span>Subscribed securely!</span>
                </div>
              )}
              {error && (
                <div className="text-[10px] font-semibold text-rose-500 flex items-center gap-1.5 animate-fade-in">
                  <Icon name="AlertTriangle" size={12} />
                  <span>{error}</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Middle Segment: Trust badges */}
        <div className="pt-6 border-t border-gray-100 flex items-center justify-center sm:justify-end gap-4">
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Icon name="ShieldCheck" size={13} className="text-[#4F46E5]" />
              <span>WCAG 2.1 Compliant</span>
            </span>
            <span className="text-gray-200">|</span>
            <span className="flex items-center gap-1">
              <Icon name="Lock" size={13} className="text-[#4F46E5]" />
              <span>Local RAM Sandbox Secure</span>
            </span>
          </div>
        </div>

        {/* Bottom Segment: Copyright */}
        <div className="pt-6 border-t border-gray-100 dark:border-zinc-800/80 text-center">
          <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium">
            &copy; 2026 Alona. Built with maximum performance client-side calculations. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
