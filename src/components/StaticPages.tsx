import React, { useState } from "react";
import Icon from "./Icon";
import { CATEGORIES, TOOLS } from "../data/tools";

interface StaticPageProps {
  onGoHome: () => void;
}

export function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in" id="about-page">
      <div className="text-center space-y-4 mb-10">
        <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 mb-2">
          <Icon name="Wrench" size={32} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          About Alona
        </h1>
        <p className="text-lg text-gray-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
          The ultimate platform for developers, writers, students, and professionals needing secure, fast, and 100% free online tools.
        </p>
      </div>

      <div className="space-y-10 text-gray-700 dark:text-zinc-300 leading-relaxed">
        
        {/* Principles Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Icon name="Lock" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">100% Private</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal">
              Your files and texts are processed entirely in your web browser. Nothing is ever uploaded to external servers. Your data stays Yours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Icon name="Zap" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Sub-Millisecond</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal">
              No server lags, no loading queues, and no network dependencies. Every single operation completes near-instantly directly in RAM.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 flex items-center justify-center">
              <Icon name="Ban" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Zero Account</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal">
              No signups, no subscriptions, and no email gating. Run any of the 100+ tools with full access, completely restriction-free.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Why We Built This Suite</h2>
          <p>
            The internet is saturated with utility portals (like PDF converters, compressors, or syntax formatters) that are bloated with heavy ads, require tedious logins, limit daily uploads, or worst of all, harvest your private strings and documents onto remote databases.
          </p>
          <p>
            <strong>Alona</strong> resolves this by establishing an architectural boundary: all computational lifting is compiled client-side using JavaScript, WebAssembly, and local browser canvas processors. It offers a pristine, high-contrast, beautiful environment styled with Glassmorphic layouts, designed to load fast and operate securely.
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-200/50 dark:border-zinc-900">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Tech Stack & Compliance</h2>
          <p>
            This portal is highly optimized for performance and accessibility:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 dark:text-zinc-400">
            <li><strong>React 19 & Tailwind CSS v4</strong>: Zero bloated CSS classes, giving us near-instant initial render loops.</li>
            <li><strong>WCAG 2.1 AA Standards</strong>: Optimized color contrast scales, complete keyboard navigable focuses, and full descriptive ARIA labels.</li>
            <li><strong>Google Lighthouse Score 95+</strong>: Extremely lightweight build footprint, asynchronous vector assets loading, and lazy loading triggers.</li>
          </ul>
        </div>

      </div>
    </article>
  );
}

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Suggestion");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out all required fields.");
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSending(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/alonait.info@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Category: category,
          Message: message,
          _subject: `Alona Contact Form: ${category} from ${name}`,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError("Could not send your message right now. Please try again in a moment, or email us directly at alonait.info@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4 animate-fade-in" id="contact-page">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Contact Us & Request Tools
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2">
          Have an idea for a tool? Found a bug? Send us a message and we'll add it!
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/50 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <Icon name="CheckCircle" size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Message Sent!</h3>
          <p className="text-sm text-gray-600 dark:text-zinc-300">
            Thank you for reaching out. Your message has been emailed directly to our team — we review submissions regularly and will get back to you if needed.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl p-6 shadow-sm space-y-4" id="contact-form">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-medium flex items-center gap-2">
              <Icon name="AlertCircle" size={16} />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="contact-name">
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jane Doe"
              className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-zinc-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="contact-email">
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. jane@company.com"
              className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-zinc-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="contact-category">
              Feedback Category
            </label>
            <select
              id="contact-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-zinc-100 transition-all duration-200"
            >
              <option value="Suggestion">Request New Tool</option>
              <option value="Bug">Report an Issue</option>
              <option value="Inquiry">General Inquiry</option>
              <option value="Partnership">Business / Partnership</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5" htmlFor="contact-message">
              Message Details *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe what you want to achieve or the new tool specifications..."
              className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-gray-900 dark:text-zinc-100 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium text-sm rounded-xl shadow-md hover:shadow-lg shadow-indigo-600/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Icon name="Send" size={16} />
            <span>{sending ? "Sending..." : "Submit Message"}</span>
          </button>
        </form>
      )}
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in text-gray-700 dark:text-zinc-300 space-y-6" id="privacy-page">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="text-sm text-gray-400 dark:text-zinc-500">Last updated: June 30, 2026</p>

      <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex gap-3">
        <Icon name="ShieldCheck" className="text-indigo-500 shrink-0 mt-0.5" size={20} />
        <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal">
          <strong>Ultimate Privacy Boundary:</strong> Because Alona runs entirely inside your client browser, none of your inputted strings, documents, credentials, images, or PDFs are uploaded, stored, logged, or analyzed on remote servers. Everything is completely processed locally inside your computer memory.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Information We Do NOT Collect</h2>
        <p>
          We do not collect any user content. This includes:
        </p>
        <ul className="list-disc pl-5 text-sm space-y-1">
          <li>Texts pasted into converters, beautifiers, or minifiers.</li>
          <li>Files uploaded for conversion, merging, cropping, or editing.</li>
          <li>Passwords generated, checked, or typed.</li>
          <li>Biometric variables, ages, incomes, or calculations.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Local Storage Usage</h2>
        <p>
          We utilize standard browser `localStorage` solely to remember:
        </p>
        <ul className="list-disc pl-5 text-sm space-y-1">
          <li>Your visual interface theme (Dark or Light mode).</li>
          <li>Recent configuration values (e.g. customized QR colors or PDF template names) solely for your next session.</li>
        </ul>
        <p>You can clear this data at any time by wiping your browser cookie cache.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Third Party Libraries, Advertising & Analytics</h2>
        <p>
          Our application integrates standard open-source utility engines (such as QR generation and PDF compilation dependencies). These assets are bundled with our application and run 100% locally, and never see the content you type, upload, or generate.
        </p>
        <p>
          To keep Alona free, this site may display advertising served by Google AdSense and other advertising partners. These partners may use cookies (including the DoubleClick DART cookie) and similar technologies to serve ads based on your prior visits to this or other websites. This advertising activity is separate from, and never has access to, the tool data you process on this site (your inputs, files, and outputs remain local to your browser). You can learn more, and opt out of personalized advertising, by visiting our <a href="/cookies" onClick={(e) => { e.preventDefault(); window.history.pushState(null, "", "/cookies"); window.dispatchEvent(new PopStateEvent("popstate")); }} className="text-indigo-500 hover:underline">Cookie Policy</a> or Google's <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">Ads Settings</a> page.
        </p>
      </section>
    </article>
  );
}

export function TermsOfServicePage() {
  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in text-gray-700 dark:text-zinc-300 space-y-6" id="terms-page">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Terms of Service
      </h1>
      <p className="text-sm text-gray-400 dark:text-zinc-500">Last updated: June 30, 2026</p>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
        <p>
          By accessing and using Alona, you accept and agree to be bound by these standard Terms. If you do not agree, you must cease using our application.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Permitted Use</h2>
        <p>
          You are granted a full, unrestricted right to use all our online tools for personal, academic, or commercial services completely free of charge. No licensing credits or attribution requirements are mandatory.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Limits of Liability</h2>
        <p>
          All tools are provided "as is" without warranty of any kind. Calculations, file parses, and cryptographic operations are conducted client-side with standard code logic; we are not responsible for any calculation mismatches, file corruptions, or server network configurations resulting from outputs generated.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. Governing Law</h2>
        <p>
          {/* TODO: Replace with your real registered business name, address, and jurisdiction before publishing. */}
          These Terms are governed by the laws of Sri Lanka. Any disputes arising from use of this Site will be subject to the exclusive jurisdiction of the courts of Sri Lanka. For questions about these Terms, contact us at alonait.info@gmail.com.
        </p>
      </section>
    </article>
  );
}

export function DisclaimerPage() {
  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in text-gray-700 dark:text-zinc-300 space-y-6" id="disclaimer-page">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Disclaimer
      </h1>
      <p className="text-sm text-gray-400 dark:text-zinc-500">Last updated: June 30, 2026</p>

      <section className="space-y-4">
        <p>
          The tools and information provided on **Alona** are for general reference and educational purposes only.
        </p>
        
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Financial & Health Estimations</h2>
        <p>
          Our mortgage, EMI, GST, tax, and BMI calculators rely on standard formulas to present general approximations. They should not be used as official financial counseling, health advice, or legal business accounting audits. Please consult certified professionals for formal audits.
        </p>

        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Security & Cryptography</h2>
        <p>
          Cryptographic hashes (such as MD5, SHA-1, SHA-256) and text encryption options utilize open-source standards. While safe, you must comply with secure internal practices when handling ultra-sensitive industrial files or corporate key rings.
        </p>

        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Independent Affiliation</h2>
        <p>
          This utility portal is completely independent and has no official affiliation with third-party networks, search engine groups, or browser companies mentioned in descriptors (e.g. Google, Facebook, Twitter, smallseotools, etc.).
        </p>
      </section>
    </article>
  );
}

export function CookiePolicyPage() {
  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in text-gray-700 dark:text-zinc-300 space-y-6" id="cookies-page">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Cookie Policy
      </h1>
      <p className="text-sm text-gray-400 dark:text-zinc-500">Last updated: June 30, 2026</p>

      <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex gap-3">
        <Icon name="Cookie" className="text-indigo-500 shrink-0 mt-0.5" size={20} />
        <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal">
          This Cookie Policy explains how <strong>Alona</strong> uses cookies and similar local
          storage technologies when you visit our website, including for EU/EEA, UK, and other visitors covered
          by cookie consent regulations (such as GDPR and the ePrivacy Directive).
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">1. What Are Cookies</h2>
        <p>
          Cookies are small text files stored on your device by your browser. They help websites remember your
          preferences, keep you signed in, understand how visitors use a site, and, in the case of advertising
          cookies, show relevant ads.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">2. Cookies We Use</h2>
        <ul className="list-disc pl-5 text-sm space-y-2">
          <li>
            <strong>Strictly Necessary / Functional:</strong> Used to remember your dark/light theme preference
            and recently used tool settings via browser localStorage. These do not track you across other sites.
          </li>
          <li>
            <strong>Analytics Cookies:</strong> We may use privacy-respecting analytics to understand aggregate
            traffic patterns (e.g. which tools are most popular) so we can improve the site.
          </li>
          <li>
            <strong>Google AdSense / Advertising Cookies:</strong> If advertising is enabled on this site, Google
            and its partners may use cookies (including the DoubleClick DART cookie) to serve ads based on your
            visits to this and other websites. You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:underline"
            >
              www.aboutads.info/choices
            </a>
            .
          </li>
          <li>
            <strong>Third-Party Service Cookies:</strong> Embedded widgets or scripts from third-party services
            we integrate with may set their own cookies, governed by their own privacy policies.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">3. Managing Cookies</h2>
        <p>
          Most browsers let you refuse or delete cookies via their settings menu. Blocking all cookies may affect
          some functionality, such as remembering your theme preference. You can clear locally stored data for
          this site at any time from your browser's site-data settings.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">4. Changes To This Policy</h2>
        <p>
          We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or
          our own practices. Please revisit this page periodically to stay informed.
        </p>
      </section>

      <p className="text-xs text-gray-400 dark:text-zinc-500 pt-2">
        This Cookie Policy should be read together with our{" "}
        <a href="/privacy" onClick={(e) => { e.preventDefault(); window.history.pushState(null, "", "/privacy"); window.dispatchEvent(new PopStateEvent("popstate")); }} className="text-indigo-500 hover:underline">Privacy Policy</a>.
      </p>
    </article>
  );
}

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    q: "Is Alona really free to use?",
    a: "Yes. Every tool on the platform is 100% free, with no signups, subscriptions, or hidden paywalls.",
  },
  {
    q: "Do you store or upload my files and text?",
    a: "No. All calculations, conversions, and file processing run entirely inside your browser (client-side). Nothing is uploaded to a server.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account is required. You can use any tool instantly without signing up.",
  },
  {
    q: "Does the site work offline?",
    a: "Once loaded, most tools work without an active internet connection since processing happens locally in your browser.",
  },
  {
    q: "How many tools are available?",
    a: "We currently offer 100+ tools across categories like developer utilities, converters, calculators, image tools, and text tools.",
  },
  {
    q: "Can I use these tools on mobile?",
    a: "Yes, the entire site is fully responsive and optimized for phones, tablets, and desktops.",
  },
  {
    q: "How do I request a new tool or report a bug?",
    a: "Use the Contact Us page to submit a tool request or bug report, and our team reviews submissions regularly.",
  },
  {
    q: "Do you use cookies or ads?",
    a: "We use minimal functional cookies (like theme preference) and may show privacy-respecting or Google AdSense ads. See our Cookie Policy for details.",
  },
];

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  return (
    <article className="max-w-3xl mx-auto py-12 px-4 animate-fade-in" id="faq-page">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>

      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 mb-1">
          <Icon name="HelpCircle" size={32} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Answers to common questions about Alona, privacy, and how the platform works.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-gray-200/70 dark:border-zinc-800/70 bg-white dark:bg-zinc-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                aria-expanded={isOpen}
              >
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.q}</span>
                <Icon
                  name="ChevronDown"
                  size={18}
                  className={`shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}

interface SitemapPageProps {
  onNavigate: (path: string) => void;
}

export function SitemapPage({ onNavigate }: SitemapPageProps) {
  const staticLinks = [
    { label: "Home", path: "#" },
    { label: "About Us", path: "#about" },
    { label: "Contact Us", path: "#contact" },
    { label: "FAQ", path: "#faq" },
    { label: "Privacy Policy", path: "#privacy" },
    { label: "Terms & Conditions", path: "#terms" },
    { label: "Disclaimer", path: "#disclaimer" },
    { label: "Cookie Policy", path: "#cookies" },
    { label: "All Tools / Categories", path: "#category/all" },
  ];

  return (
    <article className="max-w-4xl mx-auto py-12 px-4 animate-fade-in text-gray-700 dark:text-zinc-300" id="sitemap-page">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-sky-400 mb-1">
          <Icon name="Map" size={32} />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Sitemap
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
          A complete overview of every page and tool category on Alona.
        </p>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Main Pages</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {staticLinks.map((link) => (
              <li key={link.path}>
                <button
                  onClick={() => onNavigate(link.path)}
                  className="w-full text-left px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-gray-200/70 dark:border-zinc-800/70 text-sm hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-sky-400 transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {CATEGORIES.map((category) => {
          const toolsInCategory = TOOLS.filter((t) => t.category === category.id);
          if (toolsInCategory.length === 0) return null;
          return (
            <section key={category.id}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                <button
                  onClick={() => onNavigate(`#category/${category.id}`)}
                  className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors"
                >
                  {category.name}
                </button>
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {toolsInCategory.map((tool) => (
                  <li key={tool.id}>
                    <button
                      onClick={() => onNavigate(`#tool/${tool.id}`)}
                      className="w-full text-left px-3.5 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-gray-200/60 dark:border-zinc-800/60 text-xs text-gray-600 dark:text-zinc-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-sky-400 transition-colors truncate"
                    >
                      {tool.name}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </article>
  );
}
