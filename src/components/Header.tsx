import React, { useState, useEffect, useRef } from "react";
import { TOOLS, Tool, CATEGORIES } from "../data/tools";
import Icon from "./Icon";

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onSearch: (query: string) => void;
}

export default function Header({ currentPath, onNavigate, onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Tool[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [customLogoFailed, setCustomLogoFailed] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  const [greetingInfo, setGreetingInfo] = useState({ greeting: "", location: "" });

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      let greeting = "";
      if (hour >= 5 && hour < 12) {
        greeting = "☀️ Good Morning";
      } else if (hour >= 12 && hour < 16) {
        greeting = "🌤️ Good Afternoon";
      } else if (hour >= 16 && hour < 21) {
        greeting = "🌆 Good Evening";
      } else {
        greeting = "🌙 Good Night";
      }

      let location = "GMT";
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz) {
          const parts = tz.split("/");
          location = parts[parts.length - 1].replace(/_/g, " ");
        }
      } catch (e) {
        // Fallback
      }
      setGreetingInfo({ greeting, location });
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Update suggestions when query changes
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = TOOLS.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(query))
    ).slice(0, 6); // Limit to 6 suggestions for compact layout

    setSuggestions(filtered);
  }, [searchQuery]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
      if (
        categoryMenuRef.current &&
        !categoryMenuRef.current.contains(e.target as Node)
      ) {
        setIsCategoryMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setIsFocused(false);
    }
  };

  const handleSuggestionClick = (toolId: string) => {
    onNavigate(`#tool/${toolId}`);
    setSearchQuery("");
    setIsFocused(false);
  };

  return (
    <header 
      id="main-header"
      className="sticky top-0 z-50 w-full border-b border-gray-100 bg-gradient-to-r from-indigo-50/70 via-white/90 to-purple-50/70 backdrop-blur-xl transition-all duration-300 relative"
    >
      {/* Colorful accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#4F46E5]" />
      <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo (Left side) */}
          <div 
            onClick={() => {
              onNavigate("#");
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            id="logo-container"
          >
            {!customLogoFailed ? (
              /*
                Drop your own logo file at /public/logo.png (or logo.svg) and
                rebuild — it will replace this box automatically. If no
                custom logo is found, the default Alona mark below is shown.
              */
              <img
                src="/logo.png"
                alt="Alona Logo"
                onError={() => setCustomLogoFailed(true)}
                className="w-10 h-10 rounded-xl object-contain shrink-0 group-hover:scale-105 transition-all duration-300"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#4F46E5] border border-transparent flex items-center justify-center text-white shadow-md shadow-[#4F46E5]/25 group-hover:scale-105 transition-all duration-300">
                <Icon name="Wrench" size={20} className="animate-pulse" />
              </div>
            )}
            <div className="hidden sm:block">
              <h1 className="text-sm font-extrabold tracking-tight text-gray-950 leading-none">
                ALONA
              </h1>
              <span className="text-[10px] font-semibold tracking-wider text-[#4F46E5] uppercase">
                FREE ONLINE TOOLS
              </span>
            </div>
          </div>

          {/* Search Box (Center) */}
          <form 
            onSubmit={handleSearchSubmit}
            className="relative flex-1 max-w-lg mx-auto"
            id="header-search-form"
          >
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-zinc-500">
                <Icon name="Search" size={16} />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search 100+ free tools... (Press '/' to focus)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                className="w-full pl-10 pr-12 py-2.5 text-xs sm:text-sm bg-gray-50/50 dark:bg-[#111111] text-gray-950 dark:text-white border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-full focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] dark:focus:border-[#4F46E5] dark:focus:ring-[#4F46E5]/30 hover:border-[#4F46E5]/30 transition-all duration-200 placeholder-gray-400 dark:placeholder-zinc-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-10 px-2 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-white"
                >
                  <Icon name="X" size={14} />
                </button>
              )}
              <div className="absolute inset-y-0 right-3.5 my-auto h-5 flex items-center pointer-events-none text-[9px] font-bold text-gray-400 dark:text-[#4F46E5] bg-white dark:bg-[#1c1c1c] border border-gray-200 dark:border-[rgba(79,70,229,0.25)] px-1.5 rounded shadow-sm">
                /
              </div>
            </div>

            {/* Suggestions Dropdown (Prevent layout shifting, fixed max height, custom scrollbar) */}
            {isFocused && (suggestions.length > 0 || searchQuery.trim().length > 0) && (
              <div
                ref={suggestionsRef}
                className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#111111] border border-gray-200 dark:border-[rgba(79,70,229,0.25)] rounded-2xl shadow-2xl z-50 overflow-y-auto max-h-[360px] custom-scrollbar divide-y divide-gray-100 dark:divide-zinc-800/80 animate-slide-down"
                id="search-suggestions"
              >
                {suggestions.length > 0 ? (
                  <div className="py-2">
                    <div className="px-4 py-1.5 text-[10px] font-extrabold text-[#4F46E5] dark:text-[#4F46E5] uppercase tracking-wider">
                      Live Search Suggestions
                    </div>
                    {suggestions.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => handleSuggestionClick(tool.id)}
                        className="w-full px-4 py-2.5 text-left text-xs sm:text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900/60 flex items-center gap-3 transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-zinc-800/50 flex items-center justify-center text-black dark:text-[#4F46E5] shrink-0 border border-transparent dark:border-[rgba(79,70,229,0.1)]">
                          <Icon name={tool.icon} size={15} />
                        </div>
                        <div className="overflow-hidden flex-1">
                          <p className="font-semibold truncate text-gray-950 dark:text-white">{tool.name}</p>
                          <p className="text-[11px] text-gray-500 dark:text-zinc-400 truncate leading-relaxed">{tool.description}</p>
                        </div>
                        <Icon name="ArrowRight" size={12} className="text-gray-400 dark:text-[#4F46E5] opacity-0 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-gray-500 dark:text-zinc-400 flex flex-col items-center gap-2">
                    <Icon name="SearchCode" className="text-gray-400 dark:text-zinc-600" size={24} />
                    <p className="font-medium text-gray-900 dark:text-white">No tools matched "{searchQuery}"</p>
                    <button
                      type="button"
                      onClick={() => {
                        onSearch(searchQuery);
                        setIsFocused(false);
                      }}
                      className="text-[11px] font-bold text-[#4F46E5] dark:text-[#4F46E5] bg-black dark:bg-zinc-900 px-3 py-1.5 rounded-full border border-[rgba(79,70,229,0.2)] hover:border-[#4F46E5] mt-1 transition-all"
                    >
                      Search globally
                    </button>
                  </div>
                )}
                
                {suggestions.length > 0 && (
                  <div className="px-4 py-2 bg-gray-50/50 dark:bg-zinc-900/40 text-center border-t border-gray-100 dark:border-zinc-800/50">
                    <button
                      type="button"
                      onClick={() => {
                        onSearch(searchQuery);
                        setIsFocused(false);
                      }}
                      className="text-xs font-bold text-gray-900 dark:text-[#4F46E5] hover:underline"
                    >
                      Show all matching results ({TOOLS.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())).length})
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>

          {/* Desktop Navigation & Actions */}
          <div className="hidden lg:flex items-center gap-6 shrink-0">
            {/* Timezone-based Greeting Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#4F46E5]/15 text-[10px] font-bold text-gray-800 tracking-tight shrink-0 shadow-sm">
              <span>{greetingInfo.greeting}</span>
              <span className="text-gray-300 dark:text-zinc-700">|</span>
              <Icon name="MapPin" size={10} className="text-[#4F46E5] animate-bounce" />
              <span className="uppercase tracking-wider">{greetingInfo.location}</span>
            </div>

            <button
              onClick={() => onNavigate("#")}
              className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all duration-200 ${
                currentPath === "" || currentPath === "#" ? "text-white bg-gradient-to-r from-[#6366F1] to-[#4F46E5] shadow-sm shadow-[#4F46E5]/30" : "text-gray-600 hover:text-[#4F46E5] hover:bg-[#4F46E5]/5"
              }`}
            >
              Home
            </button>

            {/* Elegant Categories Dropdown */}
            <div className="relative" ref={categoryMenuRef}>
              <button
                onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
                className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-200 ${
                  currentPath.startsWith("#category") ? "text-white bg-gradient-to-r from-[#6366F1] to-[#4F46E5] shadow-sm shadow-[#4F46E5]/30" : "text-gray-600 hover:text-[#4F46E5] hover:bg-[#4F46E5]/5"
                }`}
              >
                <span>Categories</span>
                <Icon name="ChevronDown" size={12} className={`transition-transform duration-200 ${isCategoryMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isCategoryMenuOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 p-2 animate-slide-down">
                  <div className="px-3 py-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 mb-1">
                    Select Directory
                  </div>
                  <button
                    onClick={() => {
                      onNavigate("#category/all");
                      setIsCategoryMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium hover:bg-[#4F46E5]/5 text-gray-700 transition-all"
                  >
                    <Icon name="LayoutGrid" size={14} className="text-[#4F46E5]" />
                    <span>All Directories</span>
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onNavigate(`#category/${cat.id}`);
                        setIsCategoryMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium hover:bg-[#4F46E5]/5 text-gray-700 transition-all"
                    >
                      <Icon name={cat.icon} size={14} className="text-[#4F46E5]" />
                      <span className="truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigate("#contact")}
              className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all duration-200 ${
                currentPath === "#contact" ? "text-white bg-gradient-to-r from-[#6366F1] to-[#4F46E5] shadow-sm shadow-[#4F46E5]/30" : "text-gray-600 hover:text-[#4F46E5] hover:bg-[#4F46E5]/5"
              }`}
            >
              Contact
            </button>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full bg-gray-50 dark:bg-[#111111] border border-gray-200/50 dark:border-[rgba(79,70,229,0.15)] text-gray-700 dark:text-zinc-300 focus:outline-none"
              aria-label="Open mobile menu"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={16} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 dark:border-[rgba(79,70,229,0.1)] bg-white dark:bg-[#050505] py-4 px-4 space-y-3 shadow-lg animate-slide-down">
          {/* Mobile Timezone Greeting Pill */}
          <div className="flex items-center justify-between gap-1.5 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#111111] border border-gray-200 dark:border-[rgba(79,70,229,0.15)] text-xs font-bold text-gray-800 dark:text-[#4F46E5] tracking-tight shadow-sm">
            <span>{greetingInfo.greeting}</span>
            <div className="flex items-center gap-1">
              <Icon name="MapPin" size={10} className="text-[#4F46E5] animate-bounce" />
              <span className="uppercase tracking-wider text-[10px]">{greetingInfo.location}</span>
            </div>
          </div>

          <button
            onClick={() => {
              onNavigate("#");
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#111111] hover:text-[#4F46E5] transition-all"
          >
            <Icon name="Home" size={16} className="text-[#4F46E5]" />
            <span>Home</span>
          </button>
          
          <button
            onClick={() => {
              onNavigate("#category/all");
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#111111] hover:text-[#4F46E5] transition-all"
          >
            <Icon name="LayoutGrid" size={16} className="text-[#4F46E5]" />
            <span>All Categories</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onNavigate(`#category/${cat.id}`);
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 pl-8 pr-4 py-2 rounded-xl text-xs font-semibold text-left text-gray-500 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-[#111111] hover:text-[#4F46E5] transition-all"
            >
              <Icon name={cat.icon} size={14} className="text-gray-400 dark:text-zinc-500 group-hover:text-[#4F46E5]" />
              <span>{cat.name}</span>
            </button>
          ))}

          <button
            onClick={() => {
              onNavigate("#contact");
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-left text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-[#111111] hover:text-[#4F46E5] transition-all"
          >
            <Icon name="Mail" size={16} className="text-[#4F46E5]" />
            <span>Contact Us</span>
          </button>
        </div>
      )}
    </header>
  );
}
