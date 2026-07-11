import { CATEGORIES, TOOLS, Category } from "../data/tools";
import Icon from "./Icon";

interface SidebarProps {
  activeCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export default function Sidebar({ activeCategoryId, onSelectCategory }: SidebarProps) {
  // Count tools in each category
  const getToolCount = (categoryId: string) => {
    return TOOLS.filter((t) => t.category === categoryId).length;
  };

  const totalTools = TOOLS.length;

  return (
    <aside 
      id="category-sidebar"
      className="w-full md:w-64 bg-white dark:bg-[#111111] border border-gray-200/80 dark:border-[rgba(79,70,229,0.15)] rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-zinc-800/80">
        <h2 className="font-extrabold text-gray-950 dark:text-white text-xs tracking-wider uppercase">
          Directories
        </h2>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-50 dark:bg-zinc-900 text-gray-600 dark:text-[#4F46E5] border border-transparent dark:border-[rgba(79,70,229,0.1)]">
          {totalTools} Tools
        </span>
      </div>

      <nav className="space-y-1.5" id="sidebar-nav">
        {/* All Tools selection */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border-l-4 ${
            activeCategoryId === null
              ? "bg-gray-50 dark:bg-zinc-900 text-black dark:text-[#4F46E5] border-[#4F46E5] shadow-sm"
              : "text-gray-600 dark:text-zinc-400 hover:bg-gray-50/50 dark:hover:bg-zinc-900/40 hover:text-black dark:hover:text-[#4F46E5] border-transparent"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Icon 
              name="LayoutGrid" 
              className={activeCategoryId === null ? "text-black dark:text-[#4F46E5]" : "text-gray-400 dark:text-zinc-500"} 
              size={15} 
            />
            <span>All Categories</span>
          </div>
          <span 
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
              activeCategoryId === null 
                ? "bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black" 
                : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400"
            }`}
          >
            {totalTools}
          </span>
        </button>

        {CATEGORIES.map((category) => {
          const count = getToolCount(category.id);
          const isActive = activeCategoryId === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 border-l-4 ${
                isActive
                  ? "bg-gray-50 dark:bg-zinc-900 text-black dark:text-[#4F46E5] border-[#4F46E5] shadow-sm"
                  : "text-gray-600 dark:text-zinc-400 hover:bg-gray-50/50 dark:hover:bg-zinc-900/40 hover:text-black dark:hover:text-[#4F46E5] border-transparent"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon 
                  name={category.icon} 
                  className={isActive ? "text-black dark:text-[#4F46E5]" : "text-gray-400 dark:text-zinc-500"} 
                  size={15} 
                />
                <span className="truncate max-w-[130px]">{category.name}</span>
              </div>
              <span 
                className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  isActive 
                    ? "bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black" 
                    : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 pt-4 border-t border-gray-100 dark:border-zinc-800/60 text-center">
        <p className="text-[10px] text-gray-400 dark:text-zinc-500 leading-normal font-medium">
          Need a custom calculator? <br/> Contact us directly to request!
        </p>
      </div>
    </aside>
  );
}
