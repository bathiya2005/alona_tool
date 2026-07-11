import React, { useState, useMemo } from "react";
import { CATEGORIES, TOOLS, Tool, Category } from "../data/tools";
import Icon from "./Icon";
import AdSlot from "./AdSlot";

interface HomeProps {
  onNavigate: (path: string) => void;
  onSelectCategory: (categoryId: string | null) => void;
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
}

// Map each category to a sleek premium dark / light theme representation (glowing colors, tech-driven design)
export function getCategoryStyles(id: string) {
  const mapping: Record<string, { bg: string; border: string; text: string; glow: string; icon: string }> = {
    "dev-tools": { 
      bg: "bg-emerald-500/10 dark:bg-emerald-950/20", 
      border: "border-emerald-500/25 dark:border-emerald-500/20 text-emerald-600 dark:text-[#4F46E5]", 
      text: "text-emerald-500 dark:text-[#4F46E5]", 
      glow: "hover:shadow-[0_0_15px_rgba(79,70,229,0.15)]", 
      icon: "Code2" 
    },
    "calculators": { 
      bg: "bg-[#4F46E5]/10 dark:bg-[#4F46E5]/5", 
      border: "border-[#4F46E5]/25 dark:border-[#4F46E5]/15 text-[#4F46E5]", 
      text: "text-gray-900 dark:text-[#4F46E5]", 
      glow: "hover:shadow-[0_0_20px_rgba(79,70,229,0.25)]", 
      icon: "Calculator" 
    },
    "text-utils": { 
      bg: "bg-sky-500/10 dark:bg-sky-950/20", 
      border: "border-sky-500/25 dark:border-sky-500/20 text-sky-600 dark:text-sky-300", 
      text: "text-sky-500 dark:text-sky-400", 
      glow: "hover:shadow-[0_0_15px_rgba(56,189,248,0.15)]", 
      icon: "FileText" 
    },
    "design-css": { 
      bg: "bg-fuchsia-500/10 dark:bg-fuchsia-950/20", 
      border: "border-fuchsia-500/25 dark:border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-300", 
      text: "text-fuchsia-500 dark:text-fuchsia-400", 
      glow: "hover:shadow-[0_0_15px_rgba(240,46,170,0.15)]", 
      icon: "Palette" 
    },
    "image-pdf": { 
      bg: "bg-amber-500/10 dark:bg-amber-950/20", 
      border: "border-amber-500/25 dark:border-amber-500/20 text-amber-600 dark:text-amber-300", 
      text: "text-amber-500 dark:text-amber-400", 
      glow: "hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]", 
      icon: "Image" 
    },
    "security": { 
      bg: "bg-red-500/10 dark:bg-red-950/20", 
      border: "border-red-500/25 dark:border-red-500/20 text-red-600 dark:text-[#4F46E5]", 
      text: "text-red-500 dark:text-[#4F46E5]", 
      glow: "hover:shadow-[0_0_20px_rgba(79,70,229,0.3)]", 
      icon: "ShieldAlert" 
    },
    "seo-web": { 
      bg: "bg-teal-500/10 dark:bg-teal-950/20", 
      border: "border-teal-500/25 dark:border-teal-500/20 text-teal-600 dark:text-teal-300", 
      text: "text-teal-500 dark:text-teal-400", 
      glow: "hover:shadow-[0_0_15px_rgba(20,184,166,0.15)]", 
      icon: "Globe" 
    },
    "business": { 
      bg: "bg-indigo-500/10 dark:bg-indigo-950/20", 
      border: "border-indigo-500/25 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300", 
      text: "text-indigo-500 dark:text-indigo-400", 
      glow: "hover:shadow-[0_0_15px_rgba(99,102,241,0.15)]", 
      icon: "Briefcase" 
    },
    "it-support": { 
      bg: "bg-cyan-500/10 dark:bg-cyan-950/20", 
      border: "border-cyan-500/25 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-300", 
      text: "text-cyan-500 dark:text-[#4F46E5]", 
      glow: "hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]", 
      icon: "Wrench" 
    }
  };
  return mapping[id] || { 
    bg: "bg-zinc-100 dark:bg-zinc-800", 
    border: "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-350", 
    text: "text-zinc-500 dark:text-zinc-400", 
    glow: "", 
    icon: "HelpCircle" 
  };
}

export function CategoryBadge({ id, size = 16 }: { id: string; size?: number }) {
  const style = getCategoryStyles(id);
  return (
    <div className={`p-2 rounded-xl border ${style.bg} ${style.border} transition-transform duration-200 flex items-center justify-center`} id={`badge-${id}`}>
      <Icon name={style.icon} size={size} className={style.text} />
    </div>
  );
}

export default function Home({ onNavigate, onSelectCategory, pinnedIds, onTogglePin }: HomeProps) {
  const [activeTab, setActiveTab] = useState<"popular" | "trending" | "latest">("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);

  // Filter tools for featured lists
  const tabTools = useMemo(() => {
    switch (activeTab) {
      case "popular":
        return TOOLS.filter((t) => t.popular).slice(0, 8);
      case "trending":
        return TOOLS.filter((t) => t.trending || t.popular).slice(2, 10);
      case "latest":
        return TOOLS.filter((t) => t.latest || !t.popular).slice(0, 8);
    }
  }, [activeTab]);

  // Instant autocomplete matches list for immediate visual feedback
  const instantMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 1) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  // Full Index filtered list
  const filteredToolsList = useMemo(() => {
    if (!selectedCategoryFilter) return TOOLS;
    return TOOLS.filter((t) => t.category === selectedCategoryFilter);
  }, [selectedCategoryFilter]);

  const handleHomeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`#search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const faqs = [
    {
      q: "Are my files, credentials, or texts uploaded to any server?",
      a: "No, absolutely not. All calculations, generators, converters, and compression scripts execute 100% locally inside your web browser's memory. This means your private files, notes, and metrics never cross the network, guaranteeing air-gapped security and absolute isolation."
    },
    {
      q: "Is any account creation or registration needed?",
      a: "Zero login or sign-up is required. All 100+ tools are fully loaded and operational instantly. There are no subscription limits, payment walls, or email validation blocks."
    },
    {
      q: "How fast do these client-side calculations process?",
      a: "Calculations process within less than 1ms because they utilize your local hardware capabilities directly. Canvas rendering, regex validation, math algorithms, and JSON transformations run without any network request latency."
    },
    {
      q: "Does the platform support responsive offline execution?",
      a: "Yes. Because our utilities leverage HTML5 storage and service layers, once pages are cached in your browser browser context, they perform with lightning speed even when your internet connection is unstable or completely offline."
    }
  ];

  return (
    <div className="space-y-16 py-4 pb-16 animate-fade-in" id="home-container">
      
      {/* 1. HERO SECTION (SaaS Aesthetic with Floating Gradients and Neon Glows) */}
      <section 
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 border border-gray-100 py-16 px-6 sm:px-12 text-center shadow-sm" 
        id="hero-section"
      >
        {/* Floating Gradient Blobs */}
        <div className="absolute inset-0 bg-grid-white/[0.01] bg-[size:40px_40px]" />
        <div className="absolute -top-40 left-1/4 w-[350px] h-[350px] rounded-full bg-[#4F46E5]/10 blur-[120px] animate-float-blob" style={{ animationDelay: "0s" }} />
        <div className="absolute -bottom-40 right-1/4 w-[350px] h-[350px] rounded-full bg-[#4F46E5]/10 blur-[120px] animate-float-blob" style={{ animationDelay: "3s" }} />

        <div className="relative max-w-4xl mx-auto space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-900 text-[10px] font-bold uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#4F46E5] animate-ping" />
            <span>Alona Tools</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500 font-medium normal-case tracking-normal">100% Free & Private</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-950 dark:text-white leading-none font-sans">
            Minimal. Fast. Private. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#4F46E5]">
              ALONA
            </span>
          </h2>

          {/* Sliding Marquee Ribbons */}
          <div className="hero-sliding-marquee my-4 rounded-full overflow-hidden py-3 bg-gray-50 dark:bg-[#111111]/70 border border-gray-100 dark:border-[rgba(79,70,229,0.15)] max-w-2xl mx-auto">
            <div className="marquee-track inline-block whitespace-nowrap">
              <span>INSTANT ENCODERS</span> <span className="text-[#4F46E5]">•</span>
              <span>100% PRIVATE</span> <span className="text-[#4F46E5]">•</span>
              <span>ZERO FILE UPLOADS</span> <span className="text-[#4F46E5]">•</span>
              <span className="free-highlight font-black">NO LOGIN REQUIRED</span> <span className="text-[#4F46E5]">•</span>
              <span>INSTANT ENCODERS</span> <span className="text-[#4F46E5]">•</span>
              <span>100% PRIVATE</span> <span className="text-[#4F46E5]">•</span>
              <span>ZERO FILE UPLOADS</span> <span className="text-[#4F46E5]">•</span>
              <span className="free-highlight font-black">NO LOGIN REQUIRED</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-[#BFBFBF] max-w-xl mx-auto leading-relaxed">
            Professional developer helpers, design utilities, financial calculations, and secure document builders. Runs instantly in your browser utilizing local computing speed.
          </p>

          {/* Large Hero Search bar with instant autocomplete */}
          <form onSubmit={handleHomeSearch} className="max-w-xl mx-auto relative mt-6" id="home-search-form">
            <div className="relative flex items-center group">
              <div className="absolute left-5 text-gray-400 dark:text-[#4F46E5] pointer-events-none transition-all">
                <Icon name="Search" size={18} />
              </div>
              <input
                type="text"
                placeholder="Type to search... e.g. QR Generator, Password Meter, CSS Glassmorphism..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-32 py-4 bg-white dark:bg-[#111111] border-2 border-gray-200 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5]/40 text-sm text-gray-950 dark:text-white rounded-full focus:outline-none focus:border-[#4F46E5] focus:ring-4 focus:ring-[#4F46E5]/10 dark:focus:ring-[#4F46E5]/5 transition-all shadow-sm placeholder:text-gray-400 dark:placeholder-zinc-500"
              />
              <button
                type="submit"
                className="absolute right-2 px-6 py-2.5 bg-[#4F46E5] dark:bg-[#4F46E5] hover:bg-gray-900 dark:hover:bg-[#4F46E5]/90 text-white dark:text-black font-semibold text-xs rounded-full transition-all flex items-center gap-1.5 shadow-[0_4px_12px_rgba(79,70,229,0.15)] dark:shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:scale-105"
              >
                <span>Search</span>
                <Icon name="ArrowRight" size={12} />
              </button>
            </div>

            {/* Instant matching autocomplete suggestion card dropdown */}
            {instantMatches.length > 0 && (
              <div className="absolute left-0 right-0 mt-3 bg-white dark:bg-[#111111] border border-gray-200 dark:border-[rgba(79,70,229,0.25)] rounded-2xl overflow-y-auto max-h-[350px] custom-scrollbar shadow-2xl z-50 text-left p-2 divide-y divide-gray-100 dark:divide-zinc-800/80 animate-slide-down">
                <div className="p-2.5 text-[9px] font-bold text-gray-400 dark:text-[#4F46E5] uppercase tracking-widest flex items-center justify-between border-b border-gray-50 dark:border-zinc-800/50 mb-1">
                  <span>Instant Match Matches ({instantMatches.length} found)</span>
                  <span className="text-[8px] text-gray-400 capitalize normal-case tracking-normal">Press enter for global results</span>
                </div>
                {instantMatches.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => onNavigate(`#tool/${t.id}`)}
                    className="p-3 hover:bg-gray-50 dark:hover:bg-zinc-900/60 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-150"
                  >
                    <div className="flex items-center gap-3">
                      <CategoryBadge id={t.category} size={14} />
                      <div>
                        <p className="text-xs font-bold text-gray-950 dark:text-white leading-tight">{t.name}</p>
                        <p className="text-[10px] text-gray-500 dark:text-zinc-400 truncate max-w-sm sm:max-w-md mt-0.5">{t.description}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-900 dark:text-[#4F46E5] font-bold flex items-center gap-0.5">
                      <span>Launch</span>
                      <Icon name="ChevronRight" size={12} />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </form>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-gray-500 dark:text-zinc-400">
            <span className="font-medium">Hot tools:</span>
            {["regex-playground", "css-glassmorphism", "secure-password-meter", "color-contrast-checker"].map((id) => (
              <button
                key={id}
                onClick={() => onNavigate(`#tool/${id}`)}
                className="px-3 py-1.5 rounded-full bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5] hover:text-[#4F46E5] dark:hover:text-[#4F46E5] dark:hover:shadow-[0_0_10px_rgba(79,70,229,0.15)] transition-all text-[11px]"
              >
                {TOOLS.find((t) => t.id === id)?.name || id}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6" id="stats-section">
        {[
          { value: "110+", label: "100+ Free Tools", desc: "No subscriptions or limits", icon: "Wrench", color: "text-[#4F46E5]" },
          { value: "100%", label: "Fast Client-Side Execution", desc: "Your files never leave RAM", icon: "Lock", color: "text-[#4F46E5]" },
          { value: "0", label: "Free Forever", desc: "No billing credit cards required", icon: "DollarSign", color: "text-[#4F46E5]" },
          { value: "< 1ms", label: "No Login Required", desc: "Zero account signup required", icon: "Zap", color: "text-[#4F46E5]" }
        ].map((stat, idx) => (
          <div 
            key={idx}
            className="p-6 rounded-2xl bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] transition-all duration-200 hover:border-[#4F46E5]/30"
          >
            <div className={`p-2.5 w-10 h-10 rounded-xl bg-gray-50 dark:bg-zinc-900 ${stat.color} flex items-center justify-center border border-transparent dark:border-[rgba(79,70,229,0.1)]`}>
              <Icon name={stat.icon} size={18} />
            </div>
            <p className="text-2xl font-extrabold text-gray-950 dark:text-white mt-4 leading-none">{stat.value}</p>
            <p className="text-xs font-bold text-gray-900 dark:text-white mt-1.5">{stat.label}</p>
            <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">{stat.desc}</p>
          </div>
        ))}
      </section>

      {/* AD SLOT — Home page, below hero/stats */}
      <AdSlot label="Sponsored" />

      {/* 2A. PINNED TOOLS SHELF SECTION */}
      {pinnedIds.length > 0 && (
        <section className="space-y-4 bg-gradient-to-tr from-gray-50 to-white dark:from-[#0b0b0b]/80 dark:to-[#111111]/40 p-6 rounded-3xl border border-dashed border-gray-200 dark:border-[rgba(79,70,229,0.3)] shadow-sm" id="pinned-shelf-section">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="Pin" className="text-[#4F46E5] fill-[#4F46E5] animate-pulse" size={18} />
              <h3 className="text-lg font-extrabold text-gray-950 dark:text-white tracking-tight">
                Your Pinned Shelf ({pinnedIds.length})
              </h3>
            </div>
            <span className="text-[9px] font-bold bg-[#4F46E5]/10 text-emerald-600 dark:text-[#4F46E5] px-2.5 py-1 rounded-full border border-[#4F46E5]/20 tracking-wider">
              PERSISTENT STORAGE SAVED
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {TOOLS.filter(t => pinnedIds.includes(t.id)).map((tool) => (
              <div
                key={tool.id}
                onClick={() => onNavigate(`#tool/${tool.id}`)}
                className="group relative p-4 rounded-xl bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5] hover:shadow-[0_0_15px_rgba(79,70,229,0.12)] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <CategoryBadge id={tool.category} size={14} />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(tool.id);
                      }}
                      className="p-1 rounded-md bg-gray-50 dark:bg-zinc-900 border border-transparent dark:border-[rgba(79,70,229,0.1)] text-red-500 hover:text-red-600 transition-colors cursor-pointer"
                      title="Unpin tool"
                    >
                      <Icon name="PinOff" size={12} />
                    </button>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-gray-950 dark:text-white group-hover:text-[#4F46E5] transition-colors truncate">
                      {tool.name}
                    </h4>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. POPULAR CATEGORIES */}
      <section className="space-y-6" id="categories-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-gray-950 dark:text-white flex items-center gap-2">
              <Icon name="Grid" size={20} className="text-[#4F46E5]" />
              <span>Popular Categories</span>
            </h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              Browse professional developer helpers partitioned securely in categories.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("all-tools-grid-section");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs font-bold text-gray-900 dark:text-[#4F46E5] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>View All {TOOLS.length} Tools Below</span>
            <Icon name="ChevronDown" size={14} className="text-[#4F46E5]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => {
            const count = TOOLS.filter((t) => t.category === category.id).length;
            const style = getCategoryStyles(category.id);
            return (
              <div
                key={category.id}
                onClick={() => {
                  setSelectedCategoryFilter(category.id);
                  const el = document.getElementById("all-tools-grid-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative p-6 rounded-2xl bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5]/40 hover:scale-[1.02] ${style.glow} transition-all duration-300 cursor-pointer flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <CategoryBadge id={category.id} size={18} />
                    <span className="text-[9px] font-bold bg-gray-50 dark:bg-zinc-900 border border-transparent dark:border-[rgba(79,70,229,0.1)] px-2.5 py-1 rounded-full text-gray-500 dark:text-zinc-400 tracking-wider">
                      {count} UTILITIES
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-950 dark:text-white group-hover:text-[#4F46E5] transition-colors">
                      {category.name}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed mt-1">
                      {category.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 mt-5 border-t border-gray-100 dark:border-zinc-800/80 text-[10px] font-bold text-gray-400 dark:text-zinc-500">
                  <span>EXPLORE MODULES</span>
                  <Icon name="ArrowRight" size={12} className="text-[#4F46E5] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. TABS FEATURED TOOLS GRID (Popular, Trending, Latest) */}
      <section className="space-y-6" id="tabs-tools-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-200/80 dark:border-zinc-800/80 pb-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />
            <h3 className="text-xl font-bold text-gray-950 dark:text-white tracking-tight">
              Trending & Popular Tools
            </h3>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 bg-gray-100/50 dark:bg-zinc-900/60 p-1 rounded-xl border border-gray-200/50 dark:border-zinc-800/60">
            {[
              { id: "popular", label: "Popular", icon: "TrendingUp" },
              { id: "trending", label: "Trending", icon: "Gauge" },
              { id: "latest", label: "Latest", icon: "Sparkles" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === tab.id
                    ? "bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black shadow-md shadow-black/10 dark:shadow-[0_0_15px_rgba(79,70,229,0.2)]"
                    : "text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                <Icon name={tab.icon} size={12} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tabTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onNavigate(`#tool/${tool.id}`)}
              className="group p-5 rounded-2xl bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5]/40 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(79,70,229,0.12)] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <CategoryBadge id={tool.category} size={16} />
                  <div className="flex items-center gap-1.5">
                    {/* Pin Tool Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(tool.id);
                      }}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        pinnedIds.includes(tool.id)
                          ? "bg-[#4F46E5] text-black border-[#4F46E5]"
                          : "bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-gray-400 dark:text-zinc-500 hover:text-[#4F46E5] border-gray-200/50 dark:border-zinc-800"
                      }`}
                      title={pinnedIds.includes(tool.id) ? "Unpin tool" : "Pin tool"}
                    >
                      <Icon name="Pin" size={10} className={pinnedIds.includes(tool.id) ? "fill-black" : ""} />
                    </button>
                    <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border border-transparent dark:border-[rgba(79,70,229,0.1)] uppercase tracking-wider">
                      {tool.category.replace("-", " ")}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-950 dark:text-white truncate">
                    {tool.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 mt-3 border-t border-gray-100 dark:border-zinc-800/60">
                <span className="text-[10px] font-bold text-[#4F46E5] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Open Tool</span>
                  <Icon name="ArrowRight" size={10} />
                </span>
                <div className="flex gap-1.5">
                  {tool.popular && (
                    <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/30 text-amber-500 border border-transparent dark:border-amber-500/10 uppercase">
                      Popular
                    </span>
                  )}
                  {tool.trending && (
                    <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-[#4F46E5]/10 text-emerald-600 dark:text-[#4F46E5] border border-transparent dark:border-[#4F46E5]/20 uppercase">
                      Trend
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ALL TOOLS INDEX DIRECTORY */}
      <section className="space-y-6 pt-12 border-t border-gray-200/80 dark:border-zinc-800/80 animate-fade-in" id="all-tools-grid-section">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white flex items-center gap-3">
              <span className="text-[#4F46E5]">#</span> All Online Tools
            </h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              Browse the complete index of all {TOOLS.length} interactive client-side developer helpers.
            </p>
          </div>
          {/* Quick Filter tags */}
          <div className="flex flex-wrap gap-1.5 bg-gray-100/50 dark:bg-zinc-900/60 p-1 rounded-2xl border border-gray-200/50 dark:border-zinc-800/60 max-w-full">
            <button 
              onClick={() => setSelectedCategoryFilter(null)}
              className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all ${selectedCategoryFilter === null ? 'bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black shadow-sm' : 'text-gray-500 dark:text-zinc-400 hover:text-gray-950 dark:hover:text-white'}`}
            >
              All ({TOOLS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategoryFilter(cat.id)}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all ${selectedCategoryFilter === cat.id ? 'bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black shadow-sm' : 'text-gray-500 dark:text-zinc-400 hover:text-gray-950 dark:hover:text-white'}`}
              >
                {cat.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredToolsList.map((tool) => (
            <div
              key={tool.id}
              onClick={() => onNavigate(`#tool/${tool.id}`)}
              className="group relative p-5 rounded-2xl bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] hover:border-[#4F46E5]/45 hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(79,70,229,0.12)] transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <CategoryBadge id={tool.category} size={15} />
                  <div className="flex items-center gap-1.5">
                    {/* Pin Tool Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(tool.id);
                      }}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        pinnedIds.includes(tool.id)
                          ? "bg-[#4F46E5] text-black border-[#4F46E5]"
                          : "bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-gray-400 dark:text-zinc-500 hover:text-[#4F46E5] border-gray-200/50 dark:border-zinc-800"
                      }`}
                      title={pinnedIds.includes(tool.id) ? "Unpin tool" : "Pin tool"}
                    >
                      <Icon name="Pin" size={10} className={pinnedIds.includes(tool.id) ? "fill-black" : ""} />
                    </button>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-gray-50 dark:bg-zinc-900 border border-transparent dark:border-[rgba(79,70,229,0.15)] text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                      {tool.category.split("-")[0]}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-950 dark:text-white group-hover:text-[#4F46E5] transition-colors">
                    {tool.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 dark:border-zinc-800/60">
                <span className="text-[10px] font-bold text-[#4F46E5] flex items-center gap-0.5">
                  <span>Launch Tool</span>
                  <Icon name="ArrowRight" size={10} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="flex gap-1">
                  {tool.tags.slice(0, 1).map((tag, i) => (
                    <span key={i} className="text-[8px] font-extrabold px-2 py-0.5 rounded bg-[#4F46E5]/10 text-emerald-600 dark:text-[#4F46E5] border border-transparent dark:border-[#4F46E5]/20 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="bg-gradient-to-tr from-gray-50/50 to-white dark:from-zinc-950/40 dark:to-zinc-900/60 border border-gray-200/60 dark:border-[rgba(79,70,229,0.15)] rounded-3xl p-8 sm:p-10 space-y-8" id="testimonials-section">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="text-2xl font-extrabold text-gray-950 dark:text-white tracking-tight">Loved by Developers Worldwide</h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
            See why software engineers, compliance managers, and designers trust our fully sandboxed, local computation tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { quote: "Having instant tools like RegEx testers, password generators, and base64 converters running 100% locally with zero server lag has altered my dev flow.", author: "Aris Thorne", role: "Principal Architect, CloudSec", avatar: "Terminal" },
            { quote: "The document builders format cleanly for absolute vector PDF exports. Pure client-side calculations mean zero risk of privacy leakage.", author: "Clara Vance", role: "UX Lead, designCorp", avatar: "FileCode" },
            { quote: "It contains no tracking, no billing, no logins, and loads instantly. Essential workspace companion for developers of any skill level.", author: "Markus Aurel", role: "DevOps Engineer, TechLabs", avatar: "Cpu" }
          ].map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.1)] p-6 rounded-2xl flex flex-col justify-between gap-5 shadow-sm hover:border-[#4F46E5]/25 transition-all">
              <p className="text-xs italic text-gray-600 dark:text-[#BFBFBF] leading-relaxed">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-zinc-900 flex items-center justify-center text-black dark:text-[#4F46E5] shrink-0 border border-transparent dark:border-[rgba(79,70,229,0.15)]">
                  <Icon name={item.avatar} size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-950 dark:text-white leading-none">{item.author}</p>
                  <p className="text-[9px] text-gray-400 dark:text-zinc-500 mt-1">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ ACCORDION SECTION */}
      <section className="max-w-3xl mx-auto space-y-6" id="faq-section">
        <div className="text-center space-y-2 mb-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-gray-950 dark:text-white">
            Frequently Asked Questions
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
            Find answers on client-side security standards and general speed latency.
          </p>
        </div>

        <div className="space-y-4" id="faq-accordion">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-2xl overflow-hidden shadow-sm hover:border-[#4F46E5]/25 transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-gray-950 dark:text-white focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <Icon
                    name="ChevronDown"
                    size={16}
                    className={`text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#4F46E5]" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs text-gray-500 dark:text-[#BFBFBF] leading-relaxed border-t border-gray-100 dark:border-zinc-800/60 pt-3.5 animate-slide-down">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
