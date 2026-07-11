// Alona Database

export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  seoDescription?: string;
  icon: string; // Lucide icon name
  popular?: boolean;
  trending?: boolean;
  latest?: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "dev-tools",
    name: "IT & Developer Tools",
    description: "Code formatters, encoders, parsers, and regex helpers.",
    icon: "Code2"
  },
  {
    id: "calculators",
    name: "Calculators & Finance",
    description: "Mortgage, BMI, percentage, GST, and scientific calculations.",
    icon: "Calculator"
  },
  {
    id: "text-utils",
    name: "Text & Writing Utilities",
    description: "Counters, case converters, line sorters, and lorem generators.",
    icon: "FileText"
  },
  {
    id: "design-css",
    name: "Design & CSS Tools",
    description: "CSS shadow, border, layout builders, and color pickers.",
    icon: "Palette"
  },
  {
    id: "image-pdf",
    name: "Image & PDF Editors",
    description: "Compress, resize, edit, convert, and sign client-side documents.",
    icon: "Image"
  },
  {
    id: "security",
    name: "Security & Passwords",
    description: "Secure password generators, checkers, and hash builders.",
    icon: "ShieldAlert"
  },
  {
    id: "seo-web",
    name: "SEO & Web Optimization",
    description: "Meta tag builders, robots.txt, sitemaps, and network lookup utilities.",
    icon: "Globe"
  },
  {
    id: "business",
    name: "Business & Identity",
    description: "Invoices, resumes, certificates, and biography builders.",
    icon: "Briefcase"
  },
  {
    id: "it-support",
    name: "IT Support & Networks",
    description: "System diagnostics, troubleshooting guides, network tools, and productivity planners.",
    icon: "Wrench"
  }
];

export const TOOLS: Tool[] = [
  // --- 10 NEW TOOLS ---
  {
    id: "regex-playground",
    name: "RegEx Playground",
    category: "dev-tools",
    description: "Interactive playground to test, debug, and learn complex regular expressions with live highlights.",
    seoDescription: "Test regular expressions in real-time. Match patterns, inspect capture groups, and learn regex visually.",
    icon: "Code2",
    popular: true,
    tags: ["coding", "regex", "playground", "developer"]
  },
  {
    id: "json-to-yaml",
    name: "JSON to YAML Transformer",
    category: "dev-tools",
    description: "Convert JSON configurations into clean YAML structures with custom indentation options.",
    seoDescription: "Convert JSON configurations into clean YAML structures client-side.",
    icon: "FileCode",
    popular: true,
    tags: ["coding", "json", "yaml", "transformer"]
  },
  {
    id: "prompt-generator",
    name: "AI Prompt Studio",
    category: "dev-tools",
    description: "Generate highly optimized, system-grade instructions and context structures for Gemini & GPT models.",
    seoDescription: "Generate highly optimized system-grade instructions and context structures client-side.",
    icon: "Sparkles",
    popular: true,
    tags: ["prompt", "ai", "generator", "openai", "gemini", "developer"]
  },
  {
    id: "css-glassmorphism",
    name: "CSS Glassmorphism Generator",
    category: "design-css",
    description: "Design frosted-glass panels with dynamic blur, opacity, shadows, and copy standard CSS.",
    seoDescription: "Design premium glassmorphic frosted-glass panels with dynamic blur and copy CSS.",
    icon: "Sparkles",
    trending: true,
    tags: ["design", "glassmorphism", "css", "styling"]
  },
  {
    id: "markdown-live-previewer",
    name: "Markdown Live Previewer",
    category: "text-utils",
    description: "Write and format rich Markdown documents with a real-time side-by-side compiled HTML visualizer.",
    seoDescription: "Write and compile rich markdown documents side-by-side inside your browser securely.",
    icon: "PenTool",
    latest: true,
    tags: ["utility", "markdown", "preview", "writer"]
  },
  {
    id: "secure-password-meter",
    name: "Secure Password Strength Meter",
    category: "security",
    description: "Analyze password entropy, crack times, pattern repetitions, and check security vulnerability risks.",
    seoDescription: "Analyze password strength and crack times client-side with complete offline privacy.",
    icon: "Lock",
    popular: true,
    tags: ["security", "password", "strength", "meter"]
  },
  {
    id: "sql-minifier",
    name: "SQL Query Minifier",
    category: "dev-tools",
    description: "Minify large SQL relational queries by stripping whitespace, comments, and line endings.",
    seoDescription: "Minify SQL relational database queries easily client-side to save network traffic.",
    icon: "Database",
    latest: true,
    tags: ["database", "sql", "minifier"]
  },
  {
    id: "base64-image-encoder",
    name: "Base64 Image Encoder/Decoder",
    category: "dev-tools",
    description: "Convert local images into inline Base64 data URLs, or decode Base64 data strings back into PNG/JPG.",
    seoDescription: "Encode images to base64 data URLs or decode base64 strings back to images securely client-side.",
    icon: "Image",
    trending: true,
    tags: ["utility", "base64", "image", "encoder", "decoder"]
  },
  {
    id: "crontab-generator",
    name: "Crontab Expression Generator",
    category: "dev-tools",
    description: "Build automated Unix cron schedule scripts visually and see descriptions in plain English.",
    seoDescription: "Generate unix cron schedule expressions visually and see timing in natural english.",
    icon: "Clock",
    trending: true,
    tags: ["it-system", "cron", "generator"]
  },
  {
    id: "meta-tags-previewer",
    name: "Meta Tags SEO Previewer",
    category: "seo-web",
    description: "Generate and preview Google, Twitter, and Facebook card meta tags for search engines.",
    seoDescription: "Generate search engine compliant metadata and social open graph card preview assets.",
    icon: "Megaphone",
    trending: true,
    tags: ["marketing", "meta", "seo", "previewer"]
  },
  {
    id: "color-contrast-checker",
    name: "Color Palette Contrast Checker",
    category: "design-css",
    description: "Check font foreground-background color pairs to guarantee compliance with WCAG AAA indexes.",
    seoDescription: "Check contrast ratios of color pairings visually to meet WCAG AA and AAA compliance rules.",
    icon: "Palette",
    popular: true,
    tags: ["design", "color", "contrast", "checker"]
  },

  // --- CALCULATORS & FINANCE (14 tools) ---
  {
    id: "age-calculator",
    name: "Age Calculator",
    category: "calculators",
    description: "Calculate your exact age in years, months, weeks, days, and seconds.",
    seoDescription: "Calculate exact age from date of birth down to minutes and seconds. Get next birthday countdown.",
    icon: "Calendar",
    popular: true,
    tags: ["age", "date", "birth", "birthday", "time"]
  },
  {
    id: "bmi-calculator",
    name: "BMI Calculator",
    category: "calculators",
    description: "Calculate Body Mass Index (BMI) and find your ideal healthy weight.",
    seoDescription: "Determine body mass index (BMI) for adult men and women, with weight categories and metrics.",
    icon: "Activity",
    popular: true,
    tags: ["bmi", "weight", "health", "fitness", "body"]
  },
  {
    id: "percentage-calculator",
    name: "Percentage Calculator",
    category: "calculators",
    description: "Calculate percentage increases, decreases, fractions, and proportions.",
    seoDescription: "Free online percentage calculator. Solve percentage increments, decrements, and proportions instantly.",
    icon: "Percent",
    popular: true,
    tags: ["percent", "math", "increase", "discount", "ratio"]
  },
  {
    id: "gst-calculator",
    name: "GST / Tax Calculator",
    category: "calculators",
    description: "Calculate GST (Goods and Services Tax) or sales tax additions and deductions.",
    seoDescription: "Quickly calculate inclusive and exclusive sales tax or GST rates for any invoice amount.",
    icon: "Receipt",
    tags: ["gst", "tax", "vat", "finance", "billing"]
  },
  {
    id: "emi-calculator",
    name: "EMI Calculator",
    category: "calculators",
    description: "Calculate monthly installments and amortization details for any loan.",
    seoDescription: "Calculate Equated Monthly Installments (EMI) for home, car, or personal loans.",
    icon: "DollarSign",
    popular: true,
    tags: ["emi", "loan", "mortgage", "finance", "interest"]
  },
  {
    id: "loan-calculator",
    name: "Loan Eligibility Calculator",
    category: "calculators",
    description: "Estimate loan amount limits based on income, interest, and monthly expenditures.",
    seoDescription: "Calculate home and car loan borrowing limits based on your monthly income and expenses.",
    icon: "Scale",
    tags: ["loan", "finance", "eligibility", "bank", "borrow"]
  },
  {
    id: "discount-calculator",
    name: "Discount Calculator",
    category: "calculators",
    description: "Find the final price of items after discounts and additional sales taxes.",
    seoDescription: "Calculate net price after applying percentage discounts, double discount coupons, and local tax rates.",
    icon: "Tag",
    tags: ["discount", "shopping", "sale", "percentage", "savings"]
  },
  {
    id: "average-calculator",
    name: "Average Calculator",
    category: "calculators",
    description: "Find the mathematical mean, median, mode, range, and standard deviation.",
    seoDescription: "Find mean, median, mode, range, and standard deviation of a dataset.",
    icon: "Sigma",
    tags: ["average", "math", "mean", "median", "statistics"]
  },
  {
    id: "binary-calculator",
    name: "Binary Calculator",
    category: "calculators",
    description: "Perform binary arithmetic operations including addition, subtraction, and multiplication.",
    seoDescription: "Perform calculations on binary numbers including add, subtract, multiply, and divide operations.",
    icon: "Binary",
    tags: ["binary", "math", "bitwise", "developer", "computer"]
  },
  {
    id: "hex-calculator",
    name: "Hex Calculator",
    category: "calculators",
    description: "Calculate and convert hexadecimal values with mathematical operators.",
    seoDescription: "Perform hexadecimal mathematical operations and convert hex values to decimal instantly.",
    icon: "Hash",
    tags: ["hex", "hexadecimal", "math", "programming", "byte"]
  },
  {
    id: "subnet-calculator",
    name: "IP Subnet Calculator",
    category: "calculators",
    description: "Calculate network addresses, subnet masks, ranges, and broadcast boundaries.",
    seoDescription: "Calculate CIDR subnets, host ranges, wildcards, masks, and network classes client-side.",
    icon: "Network",
    trending: true,
    tags: ["subnet", "ip", "cidr", "network", "developer"]
  },
  {
    id: "profit-calculator",
    name: "Profit Margin Calculator",
    category: "calculators",
    description: "Calculate business profit margins, markups, cost price, and revenue goals.",
    seoDescription: "Determine profit margin, markup percentage, cost of goods, and total revenue values.",
    icon: "TrendingUp",
    tags: ["profit", "margin", "markup", "business", "retail"]
  },
  {
    id: "compound-interest",
    name: "Compound Interest Calculator",
    category: "calculators",
    description: "Calculate compound investment returns over time with periodic deposits.",
    seoDescription: "Calculate compound interest for savings, bonds, or investments with annual or monthly compounding.",
    icon: "Coins",
    tags: ["compound", "interest", "investment", "wealth", "savings"]
  },
  {
    id: "salary-calculator",
    name: "Salary Calculator",
    category: "calculators",
    description: "Convert monthly or annual salaries into hourly, daily, and weekly equivalents.",
    seoDescription: "Convert gross salary to weekly, biweekly, monthly, and hourly wages.",
    icon: "Wallet",
    tags: ["salary", "wage", "income", "job", "pay"]
  },

  // --- IT & DEVELOPER TOOLS (20 tools) ---
  {
    id: "json-formatter",
    name: "JSON Formatter",
    category: "dev-tools",
    description: "Format and beautify raw JSON data into readable structured hierarchies.",
    seoDescription: "Format, beautify, and beautify raw JSON arrays and objects with syntax highlighting and spacing.",
    icon: "FileJson",
    popular: true,
    tags: ["json", "formatter", "beautify", "developer", "parse"]
  },
  {
    id: "json-validator",
    name: "JSON Validator",
    category: "dev-tools",
    description: "Validate and check JSON structures for syntax errors and parse compatibility.",
    seoDescription: "Verify JSON validity and locate exact syntax parse errors, missing brackets, or bad quotes.",
    icon: "CheckCircle",
    tags: ["json", "validator", "syntax", "lint", "developer"]
  },
  {
    id: "json-viewer",
    name: "JSON Interactive Viewer",
    category: "dev-tools",
    description: "View JSON arrays and objects inside an interactive collapsible tree layout.",
    seoDescription: "Visualize nested JSON hierarchies using fully expandable and collapsible data nodes.",
    icon: "Eye",
    tags: ["json", "viewer", "tree", "inspect", "debug"]
  },
  {
    id: "xml-formatter",
    name: "XML Formatter & Beautifier",
    category: "dev-tools",
    description: "Format, beautify, and properly indent unorganized XML code blocks.",
    seoDescription: "Beautify complex XML documents with standard hierarchy indentations and layout spacings.",
    icon: "FileCode",
    tags: ["xml", "formatter", "beautify", "tags", "html"]
  },
  {
    id: "css-minifier",
    name: "CSS Minifier & Compressor",
    category: "dev-tools",
    description: "Compress stylesheet scripts by stripping spaces, comments, and linebreaks.",
    seoDescription: "Compress CSS styling sheets to load websites faster by stripping spaces, line breaks, and comments.",
    icon: "FileMinus",
    tags: ["css", "minifier", "compress", "optimization", "speed"]
  },
  {
    id: "css-beautifier",
    name: "CSS Beautifier",
    category: "dev-tools",
    description: "Organize and format CSS rules with perfect spacing, indentation, and structure.",
    seoDescription: "Beautify stylesheets by adding clean indents, spaces, and sorted selectors.",
    icon: "Sparkles",
    tags: ["css", "beautifier", "format", "style", "frontend"]
  },
  {
    id: "js-minifier",
    name: "JavaScript Minifier",
    category: "dev-tools",
    description: "Minify JavaScript files to reduce load sizes and increase website efficiency.",
    seoDescription: "Shrink JavaScript scripting file sizes by compressing variables, whitespaces, and comments.",
    icon: "Zap",
    tags: ["javascript", "js", "minify", "compress", "code"]
  },
  {
    id: "js-beautifier",
    name: "JavaScript Beautifier",
    category: "dev-tools",
    description: "Format minified or messy JavaScript code with beautiful indentations.",
    seoDescription: "Format JavaScript structures with customized indents, line spaces, and clean bracket loops.",
    icon: "FileCode2",
    tags: ["javascript", "js", "beautifier", "format", "code"]
  },
  {
    id: "html-minifier",
    name: "HTML Minifier",
    category: "dev-tools",
    description: "Minimize HTML page markups to save network bandwidth and speed up parsing.",
    seoDescription: "Minify HTML pages by removing useless layout carriage returns, comments, and tabs.",
    icon: "Code",
    tags: ["html", "minifier", "compress", "seo", "web"]
  },
  {
    id: "html-beautifier",
    name: "HTML Beautifier",
    category: "dev-tools",
    description: "Format nested HTML tags with consistent tabs, newlines, and tags.",
    seoDescription: "Format HTML document trees with standardized parent-child tabulations and alignments.",
    icon: "AlignLeft",
    tags: ["html", "beautifier", "format", "web", "layout"]
  },
  {
    id: "markdown-preview",
    name: "Markdown Previewer",
    category: "dev-tools",
    description: "Write Markdown code and view real-time side-by-side rich HTML formatting.",
    seoDescription: "Real-time side-by-side Markdown editor and clean HTML rich document compiler.",
    icon: "BookOpen",
    popular: true,
    tags: ["markdown", "preview", "md", "editor", "compiler"]
  },
  {
    id: "regex-tester",
    name: "Regex Tester",
    category: "dev-tools",
    description: "Test regular expressions with real-time match highlighting and capture lists.",
    seoDescription: "Evaluate and debug custom regex string expressions with instant color highlights.",
    icon: "Filter",
    popular: true,
    tags: ["regex", "regexp", "patterns", "text", "match"]
  },
  {
    id: "cron-generator",
    name: "Cron Job Expression Generator",
    category: "dev-tools",
    description: "Generate and explain cron schedule expressions in plain human language.",
    seoDescription: "Build valid Unix cron expressions and read detailed schedules in plain English.",
    icon: "Clock",
    trending: true,
    tags: ["cron", "schedule", "unix", "server", "timer"]
  },
  {
    id: "base64-encode",
    name: "Base64 Encoder",
    category: "dev-tools",
    description: "Convert string strings or text streams into standard Base64 encoding formats.",
    seoDescription: "Safely encode standard UTF-8 strings or raw text files into Base64 format strings.",
    icon: "ArrowRightLeft",
    tags: ["base64", "encode", "binary", "developer", "string"]
  },
  {
    id: "base64-decode",
    name: "Base64 Decoder",
    category: "dev-tools",
    description: "Convert Base64 formatted string blocks back to raw readable text format.",
    seoDescription: "Decode Base64 string data chunks back into human-readable text strings.",
    icon: "Shuffle",
    tags: ["base64", "decode", "binary", "text", "developer"]
  },
  {
    id: "url-encode",
    name: "URL Encoder",
    category: "dev-tools",
    description: "Encode query query components or URL paths to comply with network guidelines.",
    seoDescription: "Escape special query strings or spaces in URL routes for clean API routing transfers.",
    icon: "Link",
    tags: ["url", "encode", "percent-encoding", "web", "api"]
  },
  {
    id: "url-decode",
    name: "URL Decoder",
    category: "dev-tools",
    description: "Convert percent-encoded URL parameters back into clear unescaped text.",
    seoDescription: "Decode URL paths and convert unescaped percent symbols back to normal text letters.",
    icon: "Unlink",
    tags: ["url", "decode", "unescape", "api", "web"]
  },
  {
    id: "html-encode",
    name: "HTML Entity Encoder",
    category: "dev-tools",
    description: "Encode special characters into secure XML/HTML browser entities.",
    seoDescription: "Convert special characters like tags or quotes into browser-safe HTML entity codes.",
    icon: "ShieldAlert",
    tags: ["html", "entity", "encode", "xss", "developer"]
  },
  {
    id: "html-decode",
    name: "HTML Entity Decoder",
    category: "dev-tools",
    description: "Decode structured browser HTML entity references back into normal characters.",
    seoDescription: "Decode tags like ampersands or quotation entities back into actual characters.",
    icon: "ShieldCheck",
    tags: ["html", "entity", "decode", "developer", "xml"]
  },
  {
    id: "xml-to-json",
    name: "XML to JSON Converter",
    category: "dev-tools",
    description: "Convert hierarchical XML structures into fully parsable JSON trees.",
    seoDescription: "Convert parent-child XML documents to nested JSON object models instantly.",
    icon: "RefreshCw",
    tags: ["xml", "json", "convert", "developer", "data"]
  },

  // --- TEXT & WRITING UTILITIES (12 tools) ---
  {
    id: "word-counter",
    name: "Word & Character Counter",
    category: "text-utils",
    description: "Check character counts, word density, reading times, and paragraph tallies.",
    seoDescription: "Real-time character, word, sentence, and paragraph counter with reading estimates.",
    icon: "Type",
    popular: true,
    tags: ["word", "counter", "character", "writing", "seo"]
  },
  {
    id: "case-converter",
    name: "Case Converter",
    category: "text-utils",
    description: "Change text cases instantly (UPPER, lower, Title Case, camelCase, slug-case).",
    seoDescription: "Batch convert sentences to uppercase, lowercase, sentence case, or URL-friendly snake layouts.",
    icon: "Replace",
    popular: true,
    tags: ["case", "text", "upper", "lower", "title"]
  },
  {
    id: "remove-duplicates",
    name: "Remove Duplicate Lines",
    category: "text-utils",
    description: "Deduplicate lists by stripping repeated text sequences and line listings.",
    seoDescription: "Quickly remove duplicate list lines and sort unique records alphabetically.",
    icon: "CopyMinus",
    tags: ["duplicate", "deduplicate", "list", "text", "lines"]
  },
  {
    id: "remove-empty-lines",
    name: "Remove Empty Lines",
    category: "text-utils",
    description: "Clean up paragraphs and lists by stripping blank whitespace lines.",
    seoDescription: "Remove all carriage returns and blank line gaps from unformatted list files.",
    icon: "Scissors",
    tags: ["empty", "lines", "cleaner", "whitespace", "text"]
  },
  {
    id: "text-sorter",
    name: "Text Line Sorter",
    category: "text-utils",
    description: "Sort lines alphabetically, numerically, reversely, or by text length metrics.",
    seoDescription: "Sort checklist records alphabetically (A-Z, Z-A), numerically, or by length.",
    icon: "SortAsc",
    tags: ["sort", "lines", "alphabetical", "list", "text"]
  },
  {
    id: "slug-generator",
    name: "SEO URL Slug Generator",
    category: "text-utils",
    description: "Transform headers and phrases into safe URL-friendly seo slugs.",
    seoDescription: "Convert headings to lowercase URL slugs by removing special punctuation or spaces.",
    icon: "Workflow",
    tags: ["slug", "url", "seo", "link", "blog"]
  },
  {
    id: "lorem-ipsum",
    name: "Lorem Ipsum Generator",
    category: "text-utils",
    description: "Generate structured standard placeholder texts for mock design layouts.",
    seoDescription: "Generate random mock Latin paragraphs or list sentences for designer testing frames.",
    icon: "FileCode2",
    tags: ["lorem", "placeholder", "mockup", "text", "generator"]
  },
  {
    id: "text-diff",
    name: "Text Diff Checker",
    category: "text-utils",
    description: "Compare two paragraphs to identify exact textual differences and changes.",
    seoDescription: "Side-by-side text comparison tool to highlight additions, deletions, and updates.",
    icon: "Split",
    trending: true,
    tags: ["diff", "compare", "text", "changes", "vibe"]
  },
  {
    id: "binary-to-text",
    name: "Binary to Text",
    category: "text-utils",
    description: "Convert zero-one binary octet configurations back to readable text strings.",
    seoDescription: "Convert binary bits back to readable English text characters.",
    icon: "ToggleLeft",
    tags: ["binary", "ascii", "text", "bytes", "computer"]
  },
  {
    id: "text-to-binary",
    name: "Text to Binary",
    category: "text-utils",
    description: "Convert readable text paragraphs into binary sequences of zeros and ones.",
    seoDescription: "Convert strings into standard binary digits based on ASCII values.",
    icon: "ToggleRight",
    tags: ["text", "binary", "bits", "bytes", "ascii"]
  },
  {
    id: "find-replace",
    name: "Find and Replace Tool",
    category: "text-utils",
    description: "Search specific words in paragraph blocks and substitute them with alternate values.",
    seoDescription: "Replace search terms in huge files with toggleable case-sensitive filters.",
    icon: "SearchCode",
    tags: ["search", "replace", "substitute", "text", "editor"]
  },
  {
    id: "upside-down-text",
    name: "Upside Down Text Generator",
    category: "text-utils",
    description: "Flip your text upside down for social media bios or funny chats.",
    seoDescription: "Convert normal text to upside-down characters using special Unicode pairings.",
    icon: "Undo2",
    tags: ["flip", "upside-down", "funny", "font", "unicode"]
  },

  // --- DESIGN & CSS TOOLS (12 tools) ---
  {
    id: "color-picker",
    name: "Color Picker & Palette",
    category: "design-css",
    description: "Pick colors, view HEX/RGB/HSL codes, and generate beautiful palette combinations.",
    seoDescription: "Professional color picker and color scheme developer with complementary combinations.",
    icon: "Paintbrush",
    popular: true,
    tags: ["color", "picker", "hex", "palette", "rgb", "hsl"]
  },
  {
    id: "gradient-generator",
    name: "CSS Gradient Generator",
    category: "design-css",
    description: "Build custom linear/radial CSS gradients and copy standard styling codes.",
    seoDescription: "Build linear and radial gradients with customizable color stops and copy CSS codes.",
    icon: "Layers",
    popular: true,
    tags: ["gradient", "css", "color", "background", "styling"]
  },
  {
    id: "box-shadow",
    name: "CSS Box Shadow Generator",
    category: "design-css",
    description: "Create shadow depth levels and generate exact styling rules.",
    seoDescription: "Adjust spread, blur, offsets, and colors to create beautiful box shadow rules.",
    icon: "Square",
    tags: ["shadow", "css", "box-shadow", "styling", "depth"]
  },
  {
    id: "text-shadow",
    name: "CSS Text Shadow Generator",
    category: "design-css",
    description: "Build typography text shadow depths with real-time browser preview models.",
    seoDescription: "Generate CSS text-shadow codes with offset, blur, and opacity adjustments.",
    icon: "Type",
    tags: ["shadow", "text", "font", "css", "styling"]
  },
  {
    id: "border-radius",
    name: "CSS Border Radius Generator",
    category: "design-css",
    description: "Adjust corner rounds and shape limits with live interactive styling exports.",
    seoDescription: "Adjust independent corner radius values and get clean CSS shorthand formats.",
    icon: "CornerDownRight",
    tags: ["border", "radius", "css", "styling", "shape"]
  },
  {
    id: "glassmorphism",
    name: "CSS Glassmorphism Generator",
    category: "design-css",
    description: "Design transparent frosted-glass panel styles with blur and borders.",
    seoDescription: "Generate professional glassmorphic style CSS filters using backdrop blurs.",
    icon: "Sparkles",
    popular: true,
    tags: ["glassmorphism", "css", "blur", "design", "frosted"]
  },
  {
    id: "neumorphism",
    name: "CSS Neumorphism Generator",
    category: "design-css",
    description: "Build soft-extruded UI shadows for modern neumorphic design layouts.",
    seoDescription: "Build smooth extruded light and shadow shapes with CSS shadows.",
    icon: "Maximize",
    tags: ["neumorphism", "css", "shadows", "flat-design", "soft"]
  },
  {
    id: "flexbox-generator",
    name: "CSS Flexbox Layout Builder",
    category: "design-css",
    description: "Configure flex containers, wrap structures, and item alignments with live code.",
    seoDescription: "Interactively organize Flexbox layout configurations and copy clean container CSS code.",
    icon: "Columns",
    tags: ["flexbox", "layout", "css", "container", "grid"]
  },
  {
    id: "grid-generator",
    name: "CSS Grid Layout Builder",
    category: "design-css",
    description: "Configure columns, rows, and gaps visually to generate modern layout CSS.",
    seoDescription: "Visually generate CSS Grid structures and alignments for responsive modern pages.",
    icon: "Grid",
    tags: ["grid", "css", "layout", "columns", "rows"]
  },
  {
    id: "svg-generator",
    name: "SVG Shape Builder",
    category: "design-css",
    description: "Construct basic vector paths, circles, and shapes to export raw XML code blocks.",
    seoDescription: "Build simple clean vector layouts and download code blocks or files.",
    icon: "Activity",
    tags: ["svg", "vector", "shapes", "xml", "drawing"]
  },
  {
    id: "contrast-checker",
    name: "WCAG Contrast Checker",
    category: "design-css",
    description: "Check text-to-background color combinations to guarantee accessible contrast ratios.",
    seoDescription: "Verify WCAG AAA contrast standard ratios for modern website accessibility compliance.",
    icon: "CheckSquare",
    tags: ["contrast", "accessibility", "wcag", "color", "design"]
  },
  {
    id: "aspect-ratio",
    name: "Aspect Ratio Calculator",
    category: "design-css",
    description: "Calculate dimensional width-height scaling ratios for screens and image grids.",
    seoDescription: "Find scaling widths and heights based on standard ratios (16:9, 4:3, etc.).",
    icon: "Maximize2",
    tags: ["ratio", "aspect", "scale", "image", "resolution"]
  },

  // --- IMAGE & PDF EDITORS (12 tools) ---
  {
    id: "image-compress",
    name: "Image Compressor",
    category: "image-pdf",
    description: "Reduce image sizes client-side by adjusting compression quality sliders.",
    seoDescription: "Compress PNG, JPG, and WEBP image files securely inside your browser to save space.",
    icon: "Image",
    popular: true,
    tags: ["compress", "image", "resize", "jpg", "png"]
  },
  {
    id: "image-converter",
    name: "Image Format Converter",
    category: "image-pdf",
    description: "Convert image files securely between JPG, PNG, WEBP, ICO, and BMP formats.",
    seoDescription: "Convert graphics to PNG, JPG, WEBP, or ICO formats client-side without cloud transfers.",
    icon: "RefreshCcw",
    popular: true,
    tags: ["convert", "image", "webp", "png", "ico"]
  },
  {
    id: "image-resize",
    name: "Image Resizer",
    category: "image-pdf",
    description: "Scale your image dimensions to custom pixel widths and heights.",
    seoDescription: "Resize graphical images with absolute pixel scales and optional ratio constraints.",
    icon: "Move",
    tags: ["resize", "scale", "dimensions", "width", "height"]
  },
  {
    id: "image-rotate",
    name: "Image Rotator & Flipper",
    category: "image-pdf",
    description: "Rotate images by 90-degree steps or flip them horizontally and vertically.",
    seoDescription: "Rotate and mirror image layers with simple single-click canvas commands.",
    icon: "RotateCw",
    tags: ["rotate", "flip", "mirror", "canvas", "image"]
  },
  {
    id: "image-editor",
    name: "Interactive Photo Editor",
    category: "image-pdf",
    description: "Apply beautiful filters, edit brightness, contrast, blur, and crop layouts.",
    seoDescription: "Client-side image filters, adjustments for brightness, saturation, and crop constraints.",
    icon: "FileEdit",
    popular: true,
    tags: ["editor", "photo", "filters", "crop", "brightness"]
  },
  {
    id: "watermark-tool",
    name: "Photo Watermark Tool",
    category: "image-pdf",
    description: "Layer text overlays on top of graphic files with opacity control filters.",
    seoDescription: "Securely overlay copyrighted name strings or logos over private images client-side.",
    icon: "Type",
    tags: ["watermark", "overlay", "copyright", "text", "canvas"]
  },
  {
    id: "signature-tool",
    name: "Draw Signature Pad",
    category: "image-pdf",
    description: "Draw custom signature scripts on an interactive pad and download clean PNG drawings.",
    seoDescription: "Sign documents with custom brush lines and download transparent background PNG files.",
    icon: "PenTool",
    popular: true,
    tags: ["signature", "sign", "pad", "draw", "png"]
  },
  {
    id: "pdf-merge",
    name: "PDF Page Merger",
    category: "image-pdf",
    description: "Combine multiple PDF pages into a single organized document stream.",
    seoDescription: "Combine multiple document files into one unified PDF directly inside your browser.",
    icon: "Files",
    tags: ["pdf", "merge", "combine", "files", "document"]
  },
  {
    id: "pdf-split",
    name: "PDF Page Splitter",
    category: "image-pdf",
    description: "Split PDF files into individual single page PDF document items.",
    seoDescription: "Extract specific sheets or export all page layouts into individual PDF items.",
    icon: "FolderSync",
    tags: ["pdf", "split", "extract", "pages", "document"]
  },
  {
    id: "image-to-pdf",
    name: "Image to PDF Compiler",
    category: "image-pdf",
    description: "Assemble multiple JPG/PNG images into a downloadable PDF document.",
    seoDescription: "Compile pictures, receipt files, or screenshots into a single standard PDF file.",
    icon: "FileImage",
    tags: ["pdf", "image", "jpg-to-pdf", "convert", "document"]
  },
  {
    id: "text-to-pdf",
    name: "Text to PDF Converter",
    category: "image-pdf",
    description: "Convert basic unformatted text paragraphs into standard layout PDF items.",
    seoDescription: "Convert plain text logs into a professional, cleanly aligned PDF sheet.",
    icon: "FileText",
    tags: ["pdf", "text", "convert", "document", "print"]
  },
  {
    id: "pdf-viewer",
    name: "Browser PDF Viewer",
    category: "image-pdf",
    description: "Open, read, and preview PDF files within a private local viewer pane.",
    seoDescription: "Securely preview local PDF sheets without uploading them to remote servers.",
    icon: "FileSymlink",
    tags: ["pdf", "viewer", "read", "preview", "local"]
  },

  // --- SECURITY & PASSWORDS (10 tools) ---
  {
    id: "password-generator",
    name: "Secure Password Generator",
    category: "security",
    description: "Create highly secure random passwords with customizable lengths and filters.",
    seoDescription: "Generate random, highly secure passwords to protect your accounts from hacking.",
    icon: "KeyRound",
    popular: true,
    tags: ["password", "generator", "random", "security", "entropy"]
  },
  {
    id: "password-strength",
    name: "Password Strength Evaluator",
    category: "security",
    description: "Test password complexity scores, calculate entropy, and get safety tips.",
    seoDescription: "Verify the safety of your password against brute-force scripts with dynamic checklists.",
    icon: "ShieldAlert",
    popular: true,
    tags: ["password", "strength", "checker", "security", "entropy"]
  },
  {
    id: "uuid-generator",
    name: "UUID / GUID Generator",
    category: "security",
    description: "Generate compliant UUID version 4 keys in bulk.",
    seoDescription: "Generate RFC 4122 version-4 random UUIDs in bulk format with copy commands.",
    icon: "Fingerprint",
    tags: ["uuid", "guid", "developer", "key", "random"]
  },
  {
    id: "hash-generator",
    name: "Crypto Hash Generator",
    category: "security",
    description: "Generate MD5, SHA-1, SHA-256, and SHA-512 values for text values.",
    seoDescription: "Generate MD5, SHA-1, SHA-256, and SHA-512 hashes instantly for any string.",
    icon: "Key",
    tags: ["hash", "md5", "sha256", "cryptography", "developer"]
  },
  {
    id: "hash-checker",
    name: "Hash Verifier & Matcher",
    category: "security",
    description: "Compare cryptographic checksums to confirm file or text authenticity.",
    seoDescription: "Verify file and hash checksum matches to confirm text authenticity.",
    icon: "FileCheck",
    tags: ["hash", "compare", "match", "verification", "checksum"]
  },
  {
    id: "base64-file",
    name: "Base64 File Encoder/Decoder",
    category: "security",
    description: "Convert document/image files to Base64 code formats, and vice versa.",
    seoDescription: "Convert document files directly into Base64 format strings for developer assets.",
    icon: "FilePlus",
    tags: ["base64", "file", "developer", "encode", "binary"]
  },
  {
    id: "text-encrypt",
    name: "Text Encryption Helper",
    category: "security",
    description: "Encrypt and decrypt text paragraphs using standard AES algorithms.",
    seoDescription: "Securely encrypt standard text logs with a custom passphrase using AES protocols.",
    icon: "Lock",
    tags: ["encryption", "aes", "decrypt", "secure", "passphrase"]
  },
  {
    id: "qr-generator",
    name: "QR Code Generator",
    category: "security",
    description: "Create custom QR codes for web links, text, contacts, and WiFi configurations.",
    seoDescription: "Build clean vector QR code badges for websites or text, with colors and tags.",
    icon: "QrCode",
    popular: true,
    tags: ["qr", "generator", "wifi", "barcode", "marketing"]
  },
  {
    id: "qr-scanner",
    name: "Browser QR Code Scanner",
    category: "security",
    description: "Scan and decode QR codes instantly using your camera or graphic files.",
    seoDescription: "Scan QR codes in real-time with webcams or uploaded images client-side.",
    icon: "Scan",
    popular: true,
    tags: ["qr", "scanner", "decode", "camera", "webcam"]
  },
  {
    id: "barcode-generator",
    name: "Barcode Creator",
    category: "security",
    description: "Generate Code-128 or EAN layout barcodes for product labels.",
    seoDescription: "Build professional merchandise barcodes in vector formats with code structures.",
    icon: "Barcode",
    tags: ["barcode", "labels", "code128", "retail", "generator"]
  },

  // --- SEO & WEB OPTIMIZATION (11 tools) ---
  {
    id: "meta-generator",
    name: "Meta Tag Creator",
    category: "seo-web",
    description: "Generate SEO-compliant HTML page title, description, and keywords tags.",
    seoDescription: "Build HTML head meta tag configurations for search engine indexing.",
    icon: "Meta",
    popular: true,
    tags: ["meta", "seo", "tags", "header", "ranking"]
  },
  {
    id: "robots-generator",
    name: "Robots.txt Generator",
    category: "seo-web",
    description: "Create Robots.txt instructions to guide crawler bots indexing rules.",
    seoDescription: "Create robots.txt configurations to block or authorize search bots.",
    icon: "Bot",
    tags: ["robots", "crawler", "seo", "indexing", "googlebot"]
  },
  {
    id: "sitemap-generator",
    name: "Sitemap XML Generator",
    category: "seo-web",
    description: "Form XML sitemap indexes to assist web spider content exploration.",
    seoDescription: "Create XML map structures to help Google find and index your pages.",
    icon: "Map",
    tags: ["sitemap", "xml", "seo", "indexing", "spider"]
  },
  {
    id: "og-generator",
    name: "Open Graph Generator",
    category: "seo-web",
    description: "Generate structured social card tags for Facebook and LinkedIn.",
    seoDescription: "Build Facebook Open Graph (OG) tag layouts to format links beautifully on social apps.",
    icon: "Share2",
    tags: ["og", "facebook", "meta", "social", "preview"]
  },
  {
    id: "canonical-generator",
    name: "Canonical Tag Generator",
    category: "seo-web",
    description: "Generate canonical URL elements to prevent duplicate indexing penalties.",
    seoDescription: "Build clean link elements pointing search crawlers to authoritative master pages.",
    icon: "Bookmark",
    tags: ["canonical", "seo", "indexing", "duplicate", "url"]
  },
  {
    id: "keyword-density",
    name: "Keyword Density Analyzer",
    category: "seo-web",
    description: "Measure phrase frequencies in writing to avoid duplicate stuffing.",
    seoDescription: "Count word frequencies and identify top keyword density ratios in text copies.",
    icon: "Percent",
    tags: ["seo", "keyword", "density", "copywriting", "rankings"]
  },
  {
    id: "user-agent",
    name: "User Agent Parser",
    category: "seo-web",
    description: "Inspect browser user-agents and break them into OS and engine details.",
    seoDescription: "Parse web browser user-agent headers into structured platform categories.",
    icon: "Terminal",
    tags: ["user-agent", "browser", "headers", "debug", "visitor"]
  },
  {
    id: "screen-res",
    name: "Screen Resolution Checker",
    category: "seo-web",
    description: "Display local monitor pixel counts, color depths, and ratio parameters.",
    seoDescription: "Inspect your active screen viewport, resolution, color depth, and ratio specs.",
    icon: "Tv",
    tags: ["resolution", "screen", "viewport", "pixels", "retina"]
  },
  {
    id: "dns-lookup",
    name: "DNS Record Checker",
    category: "seo-web",
    description: "Lookup A, AAAA, MX, TXT, and CNAME configurations of any domain name.",
    seoDescription: "Query Cloudflare public resolvers client-side to check any domain's DNS zones.",
    icon: "Globe",
    trending: true,
    tags: ["dns", "domain", "lookup", "mx", "cname"]
  },
  {
    id: "device-info",
    name: "Device Hardware Inspector",
    category: "seo-web",
    description: "Check visitor hardware details, CPU core counts, and platform variables.",
    seoDescription: "Query navigator hardware features, CPU cores, battery states, and memory metrics.",
    icon: "Cpu",
    tags: ["device", "hardware", "cpu", "specs", "system"]
  },
  {
    id: "speed-test",
    name: "Internet Speed UI Tracker",
    category: "seo-web",
    description: "Run responsive client-side speed tests tracking latencies and download buffers.",
    seoDescription: "Run real-time download and latency checks against active network assets.",
    icon: "Gauge",
    popular: true,
    tags: ["speed", "internet", "bandwidth", "ping", "test"]
  },

  // --- BUSINESS & IDENTITY (10 tools) ---
  {
    id: "invoice-generator",
    name: "Professional Invoice Maker",
    category: "business",
    description: "Generate structured business invoices, calculate totals, and download PDF files.",
    seoDescription: "Create beautiful itemized sales invoices with taxes, discounts, and print sheets.",
    icon: "Calculator",
    popular: true,
    tags: ["invoice", "billing", "receipt", "business", "freelance"]
  },
  {
    id: "resume-builder",
    name: "Simple Resume Builder",
    category: "business",
    description: "Fill out educational and professional forms to export a structured PDF resume.",
    seoDescription: "Fill sections and build structured professional resumes to print or export.",
    icon: "FileUser",
    popular: true,
    tags: ["resume", "cv", "job", "career", "template"]
  },
  {
    id: "certificate-generator",
    name: "Award Certificate Maker",
    category: "business",
    description: "Design award structures, customize candidate names, and print layout frames.",
    seoDescription: "Create customizable achievement awards and certificates in printable page formats.",
    icon: "Award",
    tags: ["certificate", "award", "diploma", "business", "training"]
  },
  {
    id: "bio-generator",
    name: "Social Media Bio Creator",
    category: "business",
    description: "Compose social descriptions tailored for specific professional vibes.",
    seoDescription: "Generate professional, witty, or aesthetic descriptions for Instagram or LinkedIn.",
    icon: "Smile",
    tags: ["bio", "instagram", "linkedin", "profile", "social"]
  },
  {
    id: "receipt-generator",
    name: "Receipt Generator",
    category: "business",
    description: "Quickly build cash transaction receipts with tax and total calculations.",
    seoDescription: "Generate and download custom cash receipts with receipt numbering and totals.",
    icon: "Coins",
    tags: ["receipt", "payment", "cash", "finance", "invoice"]
  },
  {
    id: "business-card",
    name: "Business Card Designer",
    category: "business",
    description: "Design professional double-sided business cards and save them as PNG formats.",
    seoDescription: "Design custom digital business cards with logo and color presets client-side.",
    icon: "Contact",
    tags: ["business-card", "card", "networking", "identity", "designer"]
  },
  {
    id: "hours-calculator",
    name: "Work Hours Calculator",
    category: "business",
    description: "Calculate work shift hours, break deductions, and salary totals.",
    seoDescription: "Calculate weekly shift logs, card hours, and overall salary payroll values.",
    icon: "Clock",
    tags: ["hours", "work", "payroll", "timecard", "business"]
  },
  {
    id: "tax-id",
    name: "Mock Tax ID Formatter",
    category: "business",
    description: "Verify or format TAX identifiers for developer testing environments.",
    seoDescription: "Format or validate business TAX ID strings for testing payment gates.",
    icon: "FileCheck2",
    tags: ["tax", "id", "ein", "vat", "testing"]
  },
  {
    id: "lorem-invoice",
    name: "Sample Invoice Seeder",
    category: "business",
    description: "Generate structured mock invoice items list data to test API gates.",
    seoDescription: "Generate random, realistic invoice lines databases for API or app testing.",
    icon: "Table",
    tags: ["invoice", "data", "testing", "seed", "mock"]
  },
  {
    id: "sign-request",
    name: "Signature Request Card Builder",
    category: "business",
    description: "Generate printable physical signage template cards for signature files.",
    seoDescription: "Design physical paper layouts with signature indicators for contracts.",
    icon: "UserCheck",
    tags: ["signature", "request", "sign", "contract", "business"]
  },

  // --- NEW 73 CUSTOM TOOLS IN BUSINESS & TRANSIT CATEGORY ---
  {
    id: "prof-invoice",
    name: "Professional Invoice Generator",
    category: "business",
    description: "Generate standard, polished business invoices with tax, discount, and signature signoff.",
    icon: "ReceiptText",
    tags: ["invoice", "billing", "receipt", "finance"]
  },
  {
    id: "gst-invoice",
    name: "GST Invoice Generator",
    category: "business",
    description: "Create compliant GST invoices for commercial tax calculations and offline receipting.",
    icon: "Calculator",
    tags: ["gst", "invoice", "tax", "billing"]
  },
  {
    id: "tax-invoice",
    name: "Tax Invoice Generator",
    category: "business",
    description: "Generate certified Tax Invoices with integrated VAT, sales tax, and transaction records.",
    icon: "Receipt",
    tags: ["tax", "invoice", "billing", "financial"]
  },
  {
    id: "quotation-gen",
    name: "Quotation Generator",
    category: "business",
    description: "Design customizable price quotes and proposals for client estimates instantly.",
    icon: "FileSignature",
    tags: ["quote", "quotation", "proposal", "estimate"]
  },
  {
    id: "estimate-gen",
    name: "Estimate Generator",
    category: "business",
    description: "Quickly build contractor project estimates with itemized line materials and hours.",
    icon: "ClipboardCheck",
    tags: ["estimate", "quote", "cost", "builder"]
  },
  {
    id: "po-generator",
    name: "Purchase Order Generator",
    category: "business",
    description: "Generate commercial Purchase Orders (PO) for hardware suppliers and vendors.",
    icon: "ShoppingBag",
    tags: ["po", "purchase-order", "procurement", "supply"]
  },
  {
    id: "receipt-gen-new",
    name: "Receipt Generator Pro",
    category: "business",
    description: "Build custom digital receipts for fast service cash collection verification.",
    icon: "Receipt",
    tags: ["receipt", "payment", "cash", "transaction"]
  },
  {
    id: "cash-receipt",
    name: "Cash Receipt Generator",
    category: "business",
    description: "Create standard printable Cash Receipts for direct rental or hand-delivered payments.",
    icon: "Coins",
    tags: ["cash", "receipt", "rent", "finance"]
  },
  {
    id: "payment-receipt",
    name: "Payment Receipt Generator",
    category: "business",
    description: "Generate member payment receipts showing processed transactions, renewals, and balances.",
    icon: "CreditCard",
    tags: ["payment", "receipt", "credit", "subscription"]
  },
  {
    id: "bill-generator",
    name: "Bill Generator",
    category: "business",
    description: "Create structured consumer utility or general retail bills for quick accounts tracking.",
    icon: "FileText",
    tags: ["bill", "invoice", "utility", "accounts"]
  },
  {
    id: "sales-invoice",
    name: "Sales Invoice Generator",
    category: "business",
    description: "Design retail sales invoices with customized margins, warranties, and promotional codes.",
    icon: "ShoppingBag",
    tags: ["sales", "invoice", "retail", "merchant"]
  },
  {
    id: "proforma-invoice",
    name: "Proforma Invoice Generator",
    category: "business",
    description: "Build custom shipping Proforma Invoices for customs valuations and global logistics.",
    icon: "FileClock",
    tags: ["proforma", "invoice", "shipping", "customs"]
  },
  {
    id: "delivery-note",
    name: "Delivery Note Generator",
    category: "business",
    description: "Generate warehouse dispatch delivery notes to track dispatched weights and goods.",
    icon: "Truck",
    tags: ["delivery", "note", "dispatch", "warehouse"]
  },
  {
    id: "packing-slip",
    name: "Packing Slip Generator",
    category: "business",
    description: "Create apparel or commercial merchandise packing slips for customer returns tracking.",
    icon: "Package",
    tags: ["packing", "slip", "order", "shipping"]
  },
  {
    id: "credit-note",
    name: "Credit Note Generator",
    category: "business",
    description: "Issue formal store credits and refunds with integrated tax return calculations.",
    icon: "BadgeMinus",
    tags: ["credit-note", "refund", "accounts", "return"]
  },
  {
    id: "debit-note",
    name: "Debit Note Generator",
    category: "business",
    description: "Build corrected debit adjustment notes for price corrections or surcharge additions.",
    icon: "BadgePlus",
    tags: ["debit-note", "charge", "billing", "correction"]
  },
  {
    id: "resume-builder-pro",
    name: "Professional Resume Builder",
    category: "business",
    description: "Generate executive cloud-scale professional resumes with sleek custom layouts.",
    icon: "FileUser",
    tags: ["resume", "cv", "job", "career"]
  },
  {
    id: "cv-builder",
    name: "CV Builder",
    category: "business",
    description: "Build comprehensive academic and scientific Curriculum Vitae (CV) with full credentials.",
    icon: "FileCheck",
    tags: ["cv", "academic", "resume", "research"]
  },
  {
    id: "cover-letter",
    name: "Cover Letter Generator",
    category: "business",
    description: "Draft persuasive job application cover letters with elegant typography and custom margins.",
    icon: "MailOpen",
    tags: ["cover-letter", "job", "application", "hiring"]
  },
  {
    id: "portfolio-resume",
    name: "Portfolio Resume Generator",
    category: "business",
    description: "Design designer and developer creative portfolio resume landing sheets for printing.",
    icon: "FolderGit2",
    tags: ["portfolio", "resume", "design", "creative"]
  },
  {
    id: "bio-data",
    name: "Bio Data Generator",
    category: "business",
    description: "Create culturally rich personal biography and bio-data profiles for formal frameworks.",
    icon: "FileHeart",
    tags: ["bio-data", "profile", "personal", "biography"]
  },
  {
    id: "job-application",
    name: "Job Application Generator",
    category: "business",
    description: "Compose formal job applications to recruitment councils and enterprises.",
    icon: "FileSpreadsheet",
    tags: ["application", "job", "recruitment", "career"]
  },
  {
    id: "experience-letter",
    name: "Experience Letter Generator",
    category: "business",
    description: "Generate official tenure verification letters showing employee milestones and records.",
    icon: "Briefcase",
    tags: ["experience", "letter", "work", "hr"]
  },
  {
    id: "recommendation-letter",
    name: "Recommendation Letter Generator",
    category: "business",
    description: "Draft highly compelling academic and corporate candidate recommendation letters.",
    icon: "Award",
    tags: ["recommendation", "letter", "reference", "academic"]
  },
  {
    id: "salary-slip",
    name: "Salary Slip Generator",
    category: "business",
    description: "Quickly build custom company employee salary slips showing HRA and travel allowances.",
    icon: "Coins",
    tags: ["salary", "slip", "payslip", "payroll"]
  },
  {
    id: "employee-id",
    name: "Employee ID Card Generator",
    category: "business",
    description: "Design corporate employee ID cards featuring customizable departments and security warnings.",
    icon: "Contact",
    tags: ["id-card", "badge", "employee", "identity"]
  },
  {
    id: "business-card-gen",
    name: "Business Card Generator",
    category: "business",
    description: "Create sleek double-sided creative studio business cards with brand mottos.",
    icon: "Contact2",
    tags: ["business-card", "designer", "brand", "identity"]
  },
  {
    id: "visiting-card",
    name: "Visiting Card Generator",
    category: "business",
    description: "Create beautiful, high-contrast artisan visiting cards for workshops and shops.",
    icon: "UserSquare",
    tags: ["visiting-card", "card", "contact", "artisan"]
  },
  {
    id: "company-profile",
    name: "Company Profile Generator",
    category: "business",
    description: "Design formal multi-sector business profiles highlighting corporate milestones and mission statements.",
    icon: "Building2",
    tags: ["company", "profile", "corporate", "brochure"]
  },
  {
    id: "letterhead-gen",
    name: "Letterhead Generator",
    category: "business",
    description: "Generate standard official corporate letterhead templates with custom contact headers.",
    icon: "FileHeart",
    tags: ["letterhead", "stationery", "corporate", "office"]
  },
  {
    id: "certificate-gen-pro",
    name: "Certificate Generator Pro",
    category: "business",
    description: "Design premium academic and training mastery certificates with presenter signatures.",
    icon: "Award",
    tags: ["certificate", "award", "mastery", "training"]
  },
  {
    id: "appreciation-cert",
    name: "Appreciation Certificate Generator",
    category: "business",
    description: "Create high-fidelity volunteer and community appreciation awards.",
    icon: "Award",
    tags: ["appreciation", "certificate", "volunteer", "award"]
  },
  {
    id: "award-cert",
    name: "Award Certificate Generator",
    category: "business",
    description: "Design laureate achievement and summit winner awards with custom color trims.",
    icon: "Award",
    tags: ["award", "certificate", "achievement", "summit"]
  },
  {
    id: "membership-card",
    name: "Membership Card Generator",
    category: "business",
    description: "Generate double-sided elite charter and lounge VIP membership cards.",
    icon: "UserCheck",
    tags: ["membership", "card", "vip", "club"]
  },
  {
    id: "id-card-gen",
    name: "ID Card Generator",
    category: "business",
    description: "Design national or agency security personnel ID badges with custom clearance tags.",
    icon: "Contact",
    tags: ["id-card", "badge", "security", "clearance"]
  },
  {
    id: "event-pass",
    name: "Event Pass Generator",
    category: "business",
    description: "Create all-access conference passes and VIP event portal entry cards.",
    icon: "Ticket",
    tags: ["event-pass", "pass", "vip", "ticket"]
  },
  {
    id: "bus-ticket",
    name: "Bus Ticket Generator",
    category: "business",
    description: "Design printable intercity bus travel tickets featuring seat layouts and boarding platforms.",
    icon: "Bus",
    tags: ["bus", "ticket", "transit", "travel"]
  },
  {
    id: "train-ticket",
    name: "Train Ticket Generator",
    category: "business",
    description: "Generate express rail boarding tickets with coach, seats, and routing parameters.",
    icon: "Train",
    tags: ["train", "ticket", "rail", "travel"]
  },
  {
    id: "flight-ticket",
    name: "Flight Ticket Generator",
    category: "business",
    description: "Create first-class airline boarding passes with boarding gate times and seat indices.",
    icon: "Plane",
    tags: ["flight", "boarding-pass", "airline", "travel"]
  },
  {
    id: "movie-ticket",
    name: "Movie Ticket Generator",
    category: "business",
    description: "Generate IMAX cinema theater movie tickets featuring custom screening halls and recliners.",
    icon: "Film",
    tags: ["movie", "cinema", "ticket", "showtime"]
  },
  {
    id: "event-ticket",
    name: "Event Ticket Generator",
    category: "business",
    description: "Create high-fidelity musical concert or arena event admission tickets with safety rules.",
    icon: "Music",
    tags: ["event", "concert", "ticket", "admission"]
  },
  {
    id: "parking-ticket",
    name: "Parking Ticket Generator",
    category: "business",
    description: "Generate standard safe parking garage tickets tracking entry timestamps and vehicle plates.",
    icon: "SquarePower",
    tags: ["parking", "ticket", "vehicle", "security"]
  },
  {
    id: "qr-menu",
    name: "QR Menu Generator",
    category: "business",
    description: "Create restaurant menus showing gourmet fusion delicacies alongside digital ordering QR codes.",
    icon: "QrCode",
    tags: ["qr-menu", "restaurant", "menu", "dining"]
  },
  {
    id: "restaurant-bill",
    name: "Restaurant Bill Generator",
    category: "business",
    description: "Design dine-in restaurant checks with integrated table codes, VAT tax, and Pierre gratuity recommendations.",
    icon: "Utensils",
    tags: ["restaurant", "bill", "check", "diner"]
  },
  {
    id: "hotel-invoice",
    name: "Hotel Invoice Generator",
    category: "business",
    description: "Create grand resort room billing folios with check-out parameters and tourism levies.",
    icon: "Hotel",
    tags: ["hotel", "invoice", "folio", "stay"]
  },
  {
    id: "rental-invoice",
    name: "Rental Invoice Generator",
    category: "business",
    description: "Generate apartment and penthouse leasing brokerage rent receipts with late surcharge warnings.",
    icon: "KeyRound",
    tags: ["rental", "lease", "rent", "property"]
  },
  {
    id: "medical-invoice",
    name: "Medical Invoice Generator",
    category: "business",
    description: "Create secure emergency medical triage and lab billing invoices for insurance clearing.",
    icon: "HeartPulse",
    tags: ["medical", "hospital", "billing", "insurance"]
  },
  {
    id: "clinic-receipt",
    name: "Clinic Receipt Generator",
    category: "business",
    description: "Draft clinical patient care consultation receipts showing follow-up schedules.",
    icon: "Stethoscope",
    tags: ["clinic", "receipt", "patient", "consult"]
  },
  {
    id: "pharmacy-bill",
    name: "Pharmacy Bill Generator",
    category: "business",
    description: "Generate prescription apothecary bills with detailed dosing safety guidelines.",
    icon: "Pill",
    tags: ["pharmacy", "medicine", "rx", "bill"]
  },
  {
    id: "school-fee-receipt",
    name: "School Fee Receipt Generator",
    category: "business",
    description: "Design high school and academy term tuition fee receipts with scholarship offsets.",
    icon: "GraduationCap",
    tags: ["school", "tuition", "fee", "receipt"]
  },
  {
    id: "payslip-gen",
    name: "Payslip Generator",
    category: "business",
    description: "Quickly build custom corporate employee payslips showing net cash disbursements.",
    icon: "FileHeart",
    tags: ["payslip", "salary", "payroll", "hr"]
  },
  {
    id: "salary-certificate",
    name: "Salary Certificate Generator",
    category: "business",
    description: "Generate employee employment and earnings certification letters for financial evaluations.",
    icon: "Award",
    tags: ["salary-cert", "salary", "letter", "hr"]
  },
  {
    id: "leave-letter",
    name: "Leave Letter Generator",
    category: "business",
    description: "Draft formal vacation and sickness leave request emails to infrastructure supervisors.",
    icon: "Mail",
    tags: ["leave-letter", "vacation", "hr", "email"]
  },
  {
    id: "appointment-letter",
    name: "Appointment Letter Generator",
    category: "business",
    description: "Draft binding candidate job appointment and onboarding offer letters.",
    icon: "FileSignature",
    tags: ["appointment", "offer", "hr", "onboarding"]
  },
  {
    id: "joining-letter",
    name: "Joining Letter Generator",
    category: "business",
    description: "Generate formal training duty joining reports for academies or corporate divisions.",
    icon: "FileUser",
    tags: ["joining", "letter", "onboarding", "hr"]
  },
  {
    id: "resignation-letter",
    name: "Resignation Letter Generator",
    category: "business",
    description: "Draft highly courteous corporate resignation notification notices with tenure timelines.",
    icon: "LogOut",
    tags: ["resignation", "notice", "job", "career"]
  },
  {
    id: "offer-letter",
    name: "Offer Letter Generator",
    category: "business",
    description: "Design comprehensive job employment offer proposals showing compensation details.",
    icon: "Handshake",
    tags: ["offer", "job", "recruitment", "hr"]
  },
  {
    id: "employment-contract",
    name: "Employment Contract Generator",
    category: "business",
    description: "Draft standard full-time employment contracts with IP agreements and NDAs.",
    icon: "Briefcase",
    tags: ["contract", "agreement", "employment", "hr"]
  },
  {
    id: "barcode-gen-new",
    name: "Barcode Generator Pro",
    category: "business",
    description: "Design custom product retail inventory barcodes from numerical SKU codes.",
    icon: "Barcode",
    tags: ["barcode", "product", "sku", "retail"]
  },
  {
    id: "qr-label",
    name: "QR Label Generator",
    category: "business",
    description: "Create asset-tagging QR code labels to link server nodes and high-load equipment.",
    icon: "QrCode",
    tags: ["qr-label", "label", "asset", "inventory"]
  },
  {
    id: "shipping-label",
    name: "Shipping Label Generator",
    category: "business",
    description: "Generate FedEx or Air Freight shipping labels with dual addresses and package specs.",
    icon: "Truck",
    tags: ["shipping-label", "label", "courier", "dispatch"]
  },
  {
    id: "address-label",
    name: "Address Label Generator",
    category: "business",
    description: "Design custom envelope and parcel delivery address labels.",
    icon: "Mail",
    tags: ["address-label", "label", "envelope", "mail"]
  },
  {
    id: "product-label",
    name: "Product Label Generator",
    category: "business",
    description: "Design bespoke botanical tonic bottle labels with detailed ingredient particulars.",
    icon: "Tag",
    tags: ["product-label", "label", "brand", "packaging"]
  },
  {
    id: "wedding-invitation",
    name: "Wedding Invitation Generator",
    category: "business",
    description: "Create elegant pavilion wedding invitation cards with time and ceremony venues.",
    icon: "Heart",
    tags: ["wedding", "invitation", "card", "couple"]
  },
  {
    id: "birthday-invitation",
    name: "Birthday Invitation Generator",
    category: "business",
    description: "Create vibrant retro arcade birthday bash invitation flyers.",
    icon: "Cake",
    tags: ["birthday", "invitation", "party", "flyer"]
  },
  {
    id: "greeting-card",
    name: "Greeting Card Generator",
    category: "business",
    description: "Draft heartfelt custom holiday season greeting card letters.",
    icon: "Sparkles",
    tags: ["greeting-card", "card", "holiday", "letter"]
  },
  {
    id: "gift-voucher",
    name: "Gift Voucher Generator",
    category: "business",
    description: "Create custom high-fidelity digital gift vouchers with unique code references.",
    icon: "Gift",
    tags: ["gift-voucher", "voucher", "coupon", "promo"]
  },
  {
    id: "coupon-generator",
    name: "Coupon Generator",
    category: "business",
    description: "Design customizable gaming store accessories and discount checkout coupons.",
    icon: "Ticket",
    tags: ["coupon", "discount", "promo", "voucher"]
  },
  {
    id: "cert-verification-qr",
    name: "Certificate Verification QR Generator",
    category: "business",
    description: "Create secure credentials validation QR codes for government registries verification.",
    icon: "QrCode",
    tags: ["verification", "credentials", "qr", "security"]
  },
  {
    id: "event-badge",
    name: "Event Badge Generator",
    category: "business",
    description: "Design all-access conference attendee and speaker badges with custom access tiers.",
    icon: "Contact",
    tags: ["badge", "event", "pass", "identity"]
  },
  {
    id: "student-id",
    name: "Student ID Generator",
    category: "business",
    description: "Design high school and state university student identity cards.",
    icon: "GraduationCap",
    tags: ["student-id", "id-card", "college", "school"]
  },
  {
    id: "library-card",
    name: "Library Card Generator",
    category: "business",
    description: "Create standard borrowing library cards with custom book limit guidelines.",
    icon: "BookOpen",
    tags: ["library-card", "card", "library", "membership"]
  },
  {
    id: "membership-certificate",
    name: "Membership Certificate Generator",
    category: "business",
    description: "Design formal senior fellow professional membership certificates.",
    icon: "Award",
    tags: ["membership", "certificate", "charter", "fellow"]
  },
  // --- IT SUPPORT & NETWORKS SUITE (44 NEW UTILITIES) ---
  {
    id: "public-ip",
    name: "Public IP & Geo Finder",
    category: "it-support",
    description: "Inspect your public IP address, cellular/Wi-Fi ISP routing details, continent location, and active network speed values.",
    icon: "Globe",
    tags: ["network", "ip", "public-ip", "isp", "location"]
  },
  {
    id: "local-ip",
    name: "Local IP & Subnet Finder",
    category: "it-support",
    description: "Scan and detect active WebRTC local IP addresses, network interface subnets, and local loopbacks.",
    icon: "Laptop",
    tags: ["network", "local-ip", "webrtc", "subnet", "dhcp"]
  },
  {
    id: "network-info",
    name: "Network Specification Viewer",
    category: "it-support",
    description: "Inspect real-time network connection speed, download bandwidth limits, estimated round-trip time, and browser online status.",
    icon: "Wifi",
    tags: ["network", "wifi", "bandwidth", "online", "specs"]
  },
  {
    id: "system-info",
    name: "PC System Information Analyzer",
    category: "it-support",
    description: "Inspect browser platform specifications, CPU hardware core counts, logical process memory capacity, and OS version logs.",
    icon: "Cpu",
    tags: ["system", "hardware", "cpu", "ram", "platform"]
  },
  {
    id: "uptime-calculator",
    name: "Service SLA Uptime Calculator",
    category: "it-support",
    description: "Calculate high-availability SLA uptime percentages and estimate allowable monthly/annual downtime thresholds.",
    icon: "Clock",
    tags: ["system", "uptime", "sla", "sla-calculator", "metrics"]
  },
  {
    id: "disk-space",
    name: "Disk Capacity & Volume Simulator",
    category: "it-support",
    description: "Design virtual disk volumes, calculate cluster sizes, partition schemes, and inspect storage space efficiency meters.",
    icon: "HardDrive",
    tags: ["system", "disk", "storage", "partition", "bytes"]
  },
  {
    id: "serial-viewer",
    name: "Serial Key & BIOS License Finder",
    category: "it-support",
    description: "Get terminal commands to quickly locate motherboard BIOS, Windows license, and compute license key hashes.",
    icon: "KeyRound",
    tags: ["system", "license", "serial", "bios", "wmic"]
  },
  {
    id: "image-crop",
    name: "Image Cropper & Aspect Ratio Sizer",
    category: "it-support",
    description: "Crop local image files instantly inside the canvas utilizing pre-configured aspect presets with manual width/height trims.",
    icon: "Crop",
    tags: ["image", "crop", "aspect-ratio", "dimension"]
  },
  {
    id: "webp-converter",
    name: "High-Fidelity WEBP Converter",
    category: "it-support",
    description: "Encode local PNG or JPG images into modern WEBP file format with adjustable lossy/lossless compression factors.",
    icon: "Replace",
    tags: ["image", "webp", "convert", "compress"]
  },
  {
    id: "image-dimension",
    name: "Image Dimension Inspector",
    category: "it-support",
    description: "Upload local image files to extract precise canvas sizes, color depth, pixel count, and file weight analysis.",
    icon: "Maximize2",
    tags: ["image", "dimensions", "resolution", "inspect"]
  },
  {
    id: "merge-pdf",
    name: "Interactive PDF Merger Simulator",
    category: "it-support",
    description: "Upload several PDF documents, drag and drop to re-order, configure page overlays, and run visual compilations.",
    icon: "FilePlus",
    tags: ["pdf", "merge", "join", "combine", "files"]
  },
  {
    id: "split-pdf",
    name: "Interactive PDF Page Splitter",
    category: "it-support",
    description: "Split and partition large PDF files into distinct single pages or specific chapter page ranges visually.",
    icon: "FileMinus",
    tags: ["pdf", "split", "extract", "divider"]
  },
  {
    id: "compress-pdf",
    name: "Visual PDF File Compressor",
    category: "it-support",
    description: "Compress multi-page documents by selecting DPI scaling factor and image quality factor parameters client-side.",
    icon: "FileArchive",
    tags: ["pdf", "compress", "shrink", "optimize"]
  },
  {
    id: "pdf-to-word",
    name: "PDF Text Extraction (PDF-to-Word)",
    category: "it-support",
    description: "Extract OCR-like readable text structures from local documents, edit line-by-line, and download as formatting text.",
    icon: "FileSpreadsheet",
    tags: ["pdf", "word", "extract", "ocr", "convert"]
  },
  {
    id: "word-to-pdf",
    name: "Rich-Text Word Document Compiler",
    category: "it-support",
    description: "Draft professional documents using formatting guidelines and compile them directly to ready-to-print PDFs.",
    icon: "FileUp",
    tags: ["pdf", "word", "draft", "compile", "print"]
  },
  {
    id: "pdf-extractor",
    name: "PDF Target Page Extractor",
    category: "it-support",
    description: "Specify particular single or compound pages to isolate, compile, and group into brand-new documents.",
    icon: "Scissors",
    tags: ["pdf", "extract", "pages", "split"]
  },
  {
    id: "pdf-rotator",
    name: "PDF Visual Page Rotator",
    category: "it-support",
    description: "Rotate tilted or upside-down document pages to 90, 180, or 270 degrees with interactive thumbnail pre-views.",
    icon: "RotateCw",
    tags: ["pdf", "rotate", "align", "orientation"]
  },
  {
    id: "scientific-calc",
    name: "Advanced Scientific Calculator",
    category: "it-support",
    description: "Solve complex algebraic equations with sine, cosine, logs, powers, roots, bracket systems, and memory stores.",
    icon: "Calculator",
    tags: ["calculator", "math", "scientific", "trig"]
  },
  {
    id: "vat-calculator",
    name: "Inclusive & Exclusive VAT Calc",
    category: "it-support",
    description: "Calculate Value Added Tax (VAT) amounts with customizable tax brackets and inclusive/exclusive billing sliders.",
    icon: "Percent",
    tags: ["calculator", "vat", "tax", "gst", "finance"]
  },
  {
    id: "currency-calc",
    name: "Exchange Currency Converter",
    category: "it-support",
    description: "Convert exchange rates across global currencies including USD, EUR, GBP, JPY, CAD, INR, LKR with custom baseline rates.",
    icon: "DollarSign",
    tags: ["calculator", "currency", "exchange", "money", "forex"]
  },
  {
    id: "date-difference",
    name: "Date Span & Working Days Calc",
    category: "it-support",
    description: "Calculate precise calendars span days, weeks, months, years, and exclude weekends or custom holidays.",
    icon: "CalendarRange",
    tags: ["calculator", "date", "span", "holidays", "calendar"]
  },
  {
    id: "char-counter",
    name: "Advanced Word & Character Stats",
    category: "it-support",
    description: "Analyze texts blocks for character lengths, sentence structures, reading minutes estimates, and unique vocabulary stats.",
    icon: "Hash",
    tags: ["text", "counter", "words", "analysis", "reading"]
  },
  {
    id: "extra-spaces",
    name: "Whitespace & Empty Line Formatter",
    category: "it-support",
    description: "Clean up untidy text blocks by removing redundant whitespaces, double tabs, and excessive blank lines instantly.",
    icon: "AlignLeft",
    tags: ["text", "cleanup", "spaces", "indent", "trim"]
  },
  {
    id: "random-text",
    name: "Lorem Ipsum & Text List Builder",
    category: "it-support",
    description: "Generate structured mock standard paragraphs, sentences, or numbered list elements with custom lengths.",
    icon: "FileText",
    tags: ["text", "lorem-ipsum", "generator", "mock"]
  },
  {
    id: "barcode-gen",
    name: "CODE128 & EAN13 Barcode Creator",
    category: "it-support",
    description: "Create standard commercial barcodes, download as vector SVG, and inspect scanner validation formats.",
    icon: "Barcode",
    tags: ["codes", "barcode", "generator", "vector"]
  },
  {
    id: "barcode-reader",
    name: "Visual Barcode Reader & Decoder",
    category: "it-support",
    description: "Upload local barcode images to read, decode, and extract numeric code contents instantly.",
    icon: "ScanBarcode",
    tags: ["codes", "barcode", "reader", "scanner"]
  },
  {
    id: "file-size-checker",
    name: "File Sizing & Transfer Estimator",
    category: "it-support",
    description: "Analyze file size parameters to evaluate email limits, upload network transfer time, and storage constraints.",
    icon: "FileSearch",
    tags: ["file", "size", "bytes", "estimator", "bandwidth"]
  },
  {
    id: "file-renamer",
    name: "Batch Text Pattern Renamer",
    category: "it-support",
    description: "Formulate file name lists and apply structured batch renaming guidelines with automatic numbering, search & replace.",
    icon: "PenTool",
    tags: ["file", "rename", "batch", "regex"]
  },
  {
    id: "file-converter",
    name: "Structured JSON-to-CSV Converter",
    category: "it-support",
    description: "Convert JSON array data files into tabular CSV records or vice versa instantly with dynamic preview tables.",
    icon: "RefreshCw",
    tags: ["file", "convert", "json", "csv", "tables"]
  },
  {
    id: "cmd-reference",
    name: "Windows CMD & PowerShell reference",
    category: "it-support",
    description: "Complete searchable guide of administrator terminal command syntaxes (ipconfig, sfc, chkdsk) with description parameters.",
    icon: "Terminal",
    tags: ["it-support", "commands", "cmd", "powershell", "guide"]
  },
  {
    id: "windows-shortcuts",
    name: "Essential OS Shortcut Keys Guide",
    category: "it-support",
    description: "A comprehensive, categorized guide of key combinations for Windows, File Explorer, Chrome, and Task Manager.",
    icon: "Keyboard",
    tags: ["it-support", "shortcuts", "keyboard", "windows", "guide"]
  },
  {
    id: "troubleshooting-guide",
    name: "Interactive Network Troubleshooter",
    category: "it-support",
    description: "Step-by-step diagnostic tree assistant to resolve local internet dropouts, DNS issues, and routing conflicts.",
    icon: "CheckSquare",
    tags: ["it-support", "troubleshoot", "dns", "wifi", "offline"]
  },
  {
    id: "anydesk-remote",
    name: "AnyDesk & Remote Desktop Setup",
    category: "it-support",
    description: "Easy instructions, download shortcuts, and configuration checklists to set up secure RDP, AnyDesk, and VNC services.",
    icon: "MonitorPlay",
    tags: ["it-support", "remote", "rdp", "anydesk", "teamviewer"]
  },
  {
    id: "ip-config-guide",
    name: "Static vs DHCP IP Configuration Guide",
    category: "it-support",
    description: "Step-by-step documentation on how to set manual DNS resolvers, static IPs, and DHCP leasing options.",
    icon: "Network",
    tags: ["it-support", "ip", "dhcp", "static", "dns", "guide"]
  },
  {
    id: "troubleshoot-kb",
    name: "Corporate IT Troubleshooting Solutions",
    category: "it-support",
    description: "Searchable workspace knowledge base containing solutions for printers offline, slow PCs, emails, and BSODs.",
    icon: "HelpCircle",
    tags: ["it-support", "kb", "knowledgebase", "printer", "bsod", "help"]
  },
  {
    id: "notes-manager",
    name: "Sticky Workspace Notes Organizer",
    category: "it-support",
    description: "Secure workspace notebook featuring rich editable entries, title tags, categorization filters, and browser auto-save.",
    icon: "BookOpen",
    tags: ["productivity", "notes", "workspace", "organizer", "sticky"]
  },
  {
    id: "todo-list",
    name: "Interactive Drag & Drop Task Board",
    category: "it-support",
    description: "Plan task pipelines with prioritized cards, due date indicators, and visual completion trackers.",
    icon: "ListTodo",
    tags: ["productivity", "todo", "tasks", "board", "kanban"]
  },
  {
    id: "task-tracker",
    name: "Hourly Daily Timeline Scheduler",
    category: "it-support",
    description: "Plan your day hour-by-hour using task schedules, progress logs, and automated schedule templates.",
    icon: "Calendar",
    tags: ["productivity", "schedule", "timeline", "planner"]
  },
  {
    id: "meeting-notes",
    name: "Formatted Meeting Agenda Builder",
    category: "it-support",
    description: "Draft formal meeting outlines, record team attendees, document agendas, capture action lists, and print/export.",
    icon: "Users",
    tags: ["productivity", "meeting", "minutes", "agenda", "builder"]
  },
  {
    id: "sticky-notes",
    name: "Colorful Visual Sticky Grid Board",
    category: "it-support",
    description: "Pin colorful notes to an interactive dashboard grid, reposition them, double-click to write, and structure ideas.",
    icon: "Layers",
    tags: ["productivity", "sticky", "notes", "ideas", "brainstorm"]
  },
  {
    id: "reminder-tool",
    name: "Timed Alerts with Sound Notification",
    category: "it-support",
    description: "Configure scheduled alarms that trigger sound alerts and desktop reminders right in your active browser workspace.",
    icon: "Bell",
    tags: ["productivity", "reminders", "alarm", "timer", "alert"]
  }
];

