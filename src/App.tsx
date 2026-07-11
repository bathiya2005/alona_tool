import { useState, useEffect, useMemo } from "react";
import { ThemeProvider } from "./components/ThemeContext";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ToolWorkspace from "./components/ToolWorkspace";
import { 
  AboutPage, 
  ContactPage, 
  PrivacyPolicyPage, 
  TermsOfServicePage, 
  DisclaimerPage,
  CookiePolicyPage,
  FAQPage,
  SitemapPage
} from "./components/StaticPages";
import { TOOLS, CATEGORIES, Tool } from "./data/tools";
import Icon from "./components/Icon";
import AdSlot from "./components/AdSlot";

// Convert the app's internal path format (e.g. "#tool/pdf-merge", "#about", "#")
// to a real, crawlable URL path (e.g. "/tool/pdf-merge", "/about", "/").
function internalToUrl(internal: string): string {
  if (!internal || internal === "#") return "/";
  return "/" + internal.slice(1);
}

// Convert the browser's real URL (pathname + search) back into the app's
// internal "#..." path format used throughout the rest of the codebase.
function urlToInternal(pathname: string, search: string): string {
  if (pathname === "/" || pathname === "") return "#";
  const withoutSlash = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  return "#" + withoutSlash + search;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    urlToInternal(window.location.pathname, window.location.search)
  );
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Tool pinning system state using HTML5 localStorage
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("pinned_tools_v3");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleTogglePin = (id: string) => {
    const next = pinnedIds.includes(id)
      ? pinnedIds.filter((p) => p !== id)
      : [...pinnedIds, id];
    setPinnedIds(next);
    localStorage.setItem("pinned_tools_v3", JSON.stringify(next));
  };

  // Pagination for category tool cards
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Sync state with the real browser URL (path-based, not hash-based —
  // this is what lets Google index every tool/category as its own real page).
  useEffect(() => {
    const syncFromLocation = () => {
      const path = urlToInternal(window.location.pathname, window.location.search);
      setCurrentPath(path);
      setCurrentPage(1); // Reset page on navigation

      if (path.startsWith("#category/")) {
        const catId = path.replace("#category/", "");
        setActiveCategoryId(catId);
        setSearchQuery("");
      } else if (path.startsWith("#search")) {
        const params = new URLSearchParams(path.substring(path.indexOf("?")));
        const q = params.get("q") || "";
        setSearchQuery(q);
        setActiveCategoryId(null);
      } else if (path.startsWith("#tool/")) {
        // Just let Workspace handle it
      } else {
        // Home or static pages
        setActiveCategoryId(null);
        setSearchQuery("");
      }

      // Scroll to top on navigation
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Fires on browser back/forward
    window.addEventListener("popstate", syncFromLocation);
    // Initial call to set state
    syncFromLocation();

    return () => window.removeEventListener("popstate", syncFromLocation);
  }, []);

  // Back to Top button scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    const url = internalToUrl(path);
    if (window.location.pathname + window.location.search === url) return;
    window.history.pushState(null, "", url);
    // pushState doesn't fire popstate, so sync state manually
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const handleSearch = (query: string) => {
    handleNavigate(`#search?q=${encodeURIComponent(query)}`);
  };

  // Scroll to top callback
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Per-route document title & meta description for full on-page SEO
  useEffect(() => {
    const SITE = "Alona";
    const BASE_URL = "https://www.alona.lk/";

    let title = `${SITE} - 100+ Fast & Private Online Utilities`;
    let description =
      "Access 100+ free online tools for developers, writers, students, and designers. 100% private, client-side calculations, zero file uploads, instant processing.";
    let canonicalPath = "";

    if (currentPath.startsWith("#tool/")) {
      const toolId = currentPath.replace("#tool/", "");
      const tool = TOOLS.find((t) => t.id === toolId);
      if (tool) {
        title = `${tool.name} - Free Online Tool | ${SITE}`;
        description = tool.description;
      }
      canonicalPath = currentPath.replace("#", "");
    } else if (currentPath.startsWith("#category/")) {
      const catId = currentPath.replace("#category/", "");
      const category = CATEGORIES.find((c) => c.id === catId);
      title = category ? `${category.name} Tools | ${SITE}` : `All Tools | ${SITE}`;
      description = category ? category.description : `Browse our full catalog of 100+ free online tools.`;
      canonicalPath = currentPath.replace("#", "");
    } else if (currentPath.startsWith("#search")) {
      title = `Search Results | ${SITE}`;
      description = `Search across 100+ free online tools on ${SITE}.`;
    } else {
      const staticTitles: Record<string, { title: string; description: string }> = {
        "#about": {
          title: `About Us | ${SITE}`,
          description: "Learn about Alona, our mission, and why every tool runs privately in your browser.",
        },
        "#contact": {
          title: `Contact Us | ${SITE}`,
          description: "Get in touch with Alona to request a new tool, report a bug, or ask a question.",
        },
        "#privacy": {
          title: `Privacy Policy | ${SITE}`,
          description: "Read the Privacy Policy for Alona, including how we handle cookies and local data.",
        },
        "#terms": {
          title: `Terms & Conditions | ${SITE}`,
          description: "Review the Terms & Conditions for using Alona.",
        },
        "#disclaimer": {
          title: `Disclaimer | ${SITE}`,
          description: "Read important disclaimers about the calculators and tools offered on Alona.",
        },
        "#cookies": {
          title: `Cookie Policy | ${SITE}`,
          description: "Learn how Alona uses cookies, including Google AdSense and analytics cookies.",
        },
        "#faq": {
          title: `FAQ | ${SITE}`,
          description: "Frequently asked questions about Alona, privacy, pricing, and how the platform works.",
        },
        "#sitemap": {
          title: `Sitemap | ${SITE}`,
          description: "Browse a complete sitemap of every page and tool category on Alona.",
        },
      };

      if (staticTitles[currentPath]) {
        title = staticTitles[currentPath].title;
        description = staticTitles[currentPath].description;
        canonicalPath = currentPath.replace("#", "");
      }
    }

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${BASE_URL}${canonicalPath}`);

    // Keep Open Graph / Twitter titles in sync too
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    const twTitle = document.querySelector('meta[property="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);
    const twDesc = document.querySelector('meta[property="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", `${BASE_URL}${canonicalPath}`);
    const twUrl = document.querySelector('meta[property="twitter:url"]');
    if (twUrl) twUrl.setAttribute("content", `${BASE_URL}${canonicalPath}`);
  }, [currentPath]);

  // Injected JSON-LD Schema markup for dynamic SEO optimization
  useEffect(() => {
    const existingToolSchema = document.getElementById("seo-tool-schema-markup");
    if (existingToolSchema) existingToolSchema.remove();

    // Per-tool SoftwareApplication schema — helps individual tool pages
    // qualify for rich results in Google search.
    if (currentPath.startsWith("#tool/")) {
      const toolId = currentPath.replace("#tool/", "");
      const tool = TOOLS.find((t) => t.id === toolId);
      if (tool) {
        const toolSchema = {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": tool.name,
          "description": tool.description,
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "Any (runs in web browser)",
          "url": `https://www.alona.lk/tool/${tool.id}`,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "isAccessibleForFree": true,
          "browserRequirements": "Requires JavaScript"
        };
        const toolScript = document.createElement("script");
        toolScript.id = "seo-tool-schema-markup";
        toolScript.type = "application/ld+json";
        toolScript.innerHTML = JSON.stringify(toolSchema);
        document.head.appendChild(toolScript);
      }
    }
  }, [currentPath]);

  // Injected JSON-LD Schema markup for dynamic SEO optimization (site-wide WebSite schema)
  useEffect(() => {
    const existingSchema = document.getElementById("seo-schema-markup");
    if (existingSchema) existingSchema.remove();

    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Alona",
      "url": "https://www.alona.lk",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.alona.lk/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };

    const script = document.createElement("script");
    script.id = "seo-schema-markup";
    script.type = "application/ld+json";
    script.innerHTML = JSON.stringify(schemaObj);
    document.head.appendChild(script);
  }, [currentPath]);

  // Compute filtered tool lists for browse or search pages
  const computedToolsList = useMemo(() => {
    let list = TOOLS;

    // 1. Filter by Category
    if (activeCategoryId) {
      list = list.filter((t) => t.category === activeCategoryId);
    }

    // 2. Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    return list;
  }, [activeCategoryId, searchQuery]);

  // Pagination bounds
  const paginatedTools = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return computedToolsList.slice(start, start + itemsPerPage);
  }, [computedToolsList, currentPage]);

  const totalPages = Math.ceil(computedToolsList.length / itemsPerPage);

  // Extract tool info if viewing a tool page
  const selectedTool = useMemo(() => {
    if (currentPath.startsWith("#tool/")) {
      const toolId = currentPath.replace("#tool/", "");
      return TOOLS.find((t) => t.id === toolId) || null;
    }
    return null;
  }, [currentPath]);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-950 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300">
        
        {/* Navigation Bar */}
        <Header 
          currentPath={currentPath} 
          onNavigate={handleNavigate} 
          onSearch={handleSearch} 
        />

        {/* Content body */}
        <main className="flex-1 w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8" id="primary-layout">
          
          {/* A. HOMEPAGE */}
          {(currentPath === "" || currentPath === "#") && (
            <Home 
              onNavigate={handleNavigate} 
              onSelectCategory={(catId) => {
                if (catId) handleNavigate(`#category/${catId}`);
                else handleNavigate("#category/all");
              }} 
              pinnedIds={pinnedIds}
              onTogglePin={handleTogglePin}
            />
          )}

          {/* B. CATEGORY OR SEARCH LIST PAGE */}
          {(currentPath.startsWith("#category") || currentPath.startsWith("#search")) && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-fade-in" id="listings-layout">
              
              {/* Category sidebar */}
              <div className="md:col-span-4 lg:col-span-3">
                <Sidebar 
                  activeCategoryId={activeCategoryId} 
                  onSelectCategory={(catId) => {
                    if (catId) handleNavigate(`#category/${catId}`);
                    else handleNavigate("#category/all");
                  }} 
                />
              </div>

              {/* Tools card grid column */}
              <div className="md:col-span-8 lg:col-span-9 space-y-8">
                
                {/* Title block */}
                <div className="border-b border-gray-100 dark:border-zinc-800 pb-4">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
                    {searchQuery 
                      ? `Search Results for "${searchQuery}"`
                      : activeCategoryId 
                        ? CATEGORIES.find((c) => c.id === activeCategoryId)?.name 
                        : "All Online Free Tools"
                    }
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-normal">
                    {searchQuery 
                      ? `Discovered ${computedToolsList.length} matches securely inside your browser.`
                      : activeCategoryId 
                        ? CATEGORIES.find((c) => c.id === activeCategoryId)?.description 
                        : "Discover our full catalog of 100+ computational tools, encoders, and helpers."
                    }
                  </p>
                </div>

                {/* Grid items */}
                {paginatedTools.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="tools-grid-list">
                    {paginatedTools.map((tool) => (
                      <div
                        key={tool.id}
                        onClick={() => handleNavigate(`#tool/${tool.id}`)}
                        className="group p-5 bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-2xl hover:border-[#4F46E5]/40 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(79,70,229,0.12)] cursor-pointer flex flex-col justify-between transition-all duration-200"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-transparent dark:border-[rgba(79,70,229,0.1)] text-black dark:text-[#4F46E5] flex items-center justify-center shrink-0">
                              <Icon name={tool.icon} size={16} />
                            </div>
                            <div className="flex items-center gap-2">
                              {/* Pin Toggle Button */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleTogglePin(tool.id);
                                }}
                                className={`p-1.5 rounded-lg border transition-all ${
                                  pinnedIds.includes(tool.id)
                                    ? "bg-[#4F46E5] text-black border-[#4F46E5]"
                                    : "bg-gray-50 hover:bg-gray-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-gray-400 dark:text-zinc-500 hover:text-[#4F46E5] border-gray-200/50 dark:border-zinc-800"
                                }`}
                                title={pinnedIds.includes(tool.id) ? "Unpin tool" : "Pin tool"}
                              >
                                <Icon name="Pin" size={11} className={pinnedIds.includes(tool.id) ? "fill-black" : ""} />
                              </button>
                              <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-gray-50 dark:bg-zinc-900 border border-transparent dark:border-[rgba(79,70,229,0.15)] text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                                {tool.category.replace("-", " ")}
                              </span>
                            </div>
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-gray-950 dark:text-white truncate">
                              {tool.name}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                              {tool.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 mt-3 border-t border-gray-100 dark:border-zinc-800/60">
                          <span className="text-[10px] font-extrabold text-[#4F46E5] flex items-center gap-1">
                            <span>Open Tool</span>
                            <Icon name="ArrowRight" size={10} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                          <div className="flex gap-1">
                            {tool.popular && (
                              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 uppercase">
                                Popular
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center text-sm text-gray-500 dark:text-zinc-400 flex flex-col items-center gap-3 bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-2xl shadow-sm">
                    <Icon name="AlertTriangle" className="text-gray-400 dark:text-zinc-600" size={32} />
                    <p>No tools matched your active search filters.</p>
                    <button
                      onClick={() => handleNavigate("#")}
                      className="text-xs font-semibold text-[#4F46E5] hover:underline"
                    >
                      Return to Homepage
                    </button>
                  </div>
                )}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-3 pt-6">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="p-2.5 bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-xl text-gray-700 dark:text-[#4F46E5] hover:border-[#4F46E5] disabled:opacity-30 disabled:pointer-events-none transition-all"
                      aria-label="Previous page"
                    >
                      <Icon name="ChevronLeft" size={16} />
                    </button>
                    <span className="text-xs font-bold text-gray-500 dark:text-zinc-400">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="p-2.5 bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-xl text-gray-700 dark:text-[#4F46E5] hover:border-[#4F46E5] disabled:opacity-30 disabled:pointer-events-none transition-all"
                      aria-label="Next page"
                    >
                      <Icon name="ChevronRight" size={16} />
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* C. INDIVIDUAL TOOL WORKSPACE PAGE */}
          {currentPath.startsWith("#tool/") && (
            selectedTool ? (
              <ToolWorkspace 
                tool={selectedTool} 
                onNavigate={handleNavigate} 
              />
            ) : (
              <div className="text-center py-20 space-y-4">
                <Icon name="SearchCode" size={48} className="text-gray-400 mx-auto" />
                <h2 className="text-xl font-bold">Tool Not Found</h2>
                <p className="text-xs text-gray-400">The requested tool does not exist or was renamed.</p>
                <button onClick={() => handleNavigate("#")} className="px-5 py-2.5 bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black hover:scale-105 rounded-full text-xs font-bold shadow transition-all">
                  Back Home
                </button>
              </div>
            )
          )}

          {/* D. GENERAL INFORMATIONAL & LEGAL PAGES */}
          {currentPath === "#about" && <AboutPage />}
          {currentPath === "#contact" && <ContactPage />}
          {currentPath === "#privacy" && <PrivacyPolicyPage />}
          {currentPath === "#terms" && <TermsOfServicePage />}
          {currentPath === "#disclaimer" && <DisclaimerPage />}
          {currentPath === "#cookies" && <CookiePolicyPage />}
          {currentPath === "#faq" && <FAQPage />}
          {currentPath === "#sitemap" && <SitemapPage onNavigate={handleNavigate} />}

          {/* E. CATCH-ALL 404 — any hash that matches none of the routes above */}
          {![
            "", "#",
          ].includes(currentPath) &&
            !currentPath.startsWith("#category") &&
            !currentPath.startsWith("#search") &&
            !currentPath.startsWith("#tool/") &&
            !["#about", "#contact", "#privacy", "#terms", "#disclaimer", "#cookies", "#faq", "#sitemap"].includes(currentPath) && (
              <div className="text-center py-24 space-y-4">
                <Icon name="Compass" size={48} className="text-gray-400 mx-auto" />
                <h2 className="text-xl font-bold">Page Not Found</h2>
                <p className="text-xs text-gray-400">The page you're looking for doesn't exist or was moved.</p>
                <button onClick={() => handleNavigate("#")} className="px-5 py-2.5 bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black hover:scale-105 rounded-full text-xs font-bold shadow transition-all">
                  Back Home
                </button>
              </div>
            )}

        </main>

        {/* AD SLOT — above footer, site-wide */}
        <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 pb-8">
          <AdSlot label="Sponsored" />
        </div>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Back to Top floating trigger */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-[#4F46E5] dark:bg-[#4F46E5] hover:bg-zinc-900 dark:hover:bg-[#4F46E5]/90 text-white dark:text-black shadow-lg dark:shadow-[0_0_15px_rgba(79,70,229,0.3)] border border-gray-200 dark:border-[rgba(79,70,229,0.3)] focus:outline-none transition-all duration-300 animate-fade-in hover:scale-110"
            aria-label="Back to top"
          >
            <Icon name="ChevronUp" size={18} />
          </button>
        )}

      </div>
    </ThemeProvider>
  );
}
