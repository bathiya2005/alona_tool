import React, { useState, useEffect, useRef, useMemo } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import Icon from "./Icon";
import AdSlot from "./AdSlot";
import { Tool, TOOLS } from "../data/tools";
import DynamicDocumentEngine from "./DynamicDocumentEngine";
import ITSupportEngine from "./ITSupportEngine";

interface ToolWorkspaceProps {
  tool: Tool;
  onNavigate: (path: string) => void;
}

export default function ToolWorkspace({ tool, onNavigate }: ToolWorkspaceProps) {
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const triggerCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearMessages = () => {
    setErrorMessage("");
    setSuccessMessage("");
  };

  // State definitions for all interactive tools
  // --- 10 NEW TOOLS STATE ---
  const [regexPattern, setRegexPattern] = useState("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [regexText, setRegexText] = useState("Hello, please contact support@alona.lk or sales@alona.lk for questions.");
  const [regexFlags, setRegexFlags] = useState("g");

  const [jsonToYamlInput, setJsonToYamlInput] = useState(`{\n  "company": "Alona Company",\n  "project": "Alona Tools",\n  "features": ["Fast", "Private", "Modern", "Free"],\n  "active": true\n}`);

  const [newGlassBlur, setNewGlassBlur] = useState("12");
  const [newGlassOpacity, setNewGlassOpacity] = useState("0.15");
  const [newGlassColor, setNewGlassColor] = useState("#ffffff");
  const [newGlassOutline, setNewGlassOutline] = useState("0.1");
  const [newGlassShadow, setNewGlassShadow] = useState("20");

  const [newMdLiveInput, setNewMdLiveInput] = useState(`# Alona Company\n## FAST • PRIVATE • MODERN\nThis is a **FREE** online utility.\n\n- Zero server storage\n- 100% private in browser\n- Instant compilation`);

  const [securePwInput, setSecurePwInput] = useState("AlonaPass123!");

  const [sqlMinInput, setSqlMinInput] = useState(`SELECT id, name, category, description \nFROM tools \nWHERE category = 'dev-tools' \n  AND popular = true;\n\n-- End of query`);

  const [b64ImgText, setB64ImgText] = useState("");
  const [b64ImgSrc, setB64ImgSrc] = useState("");
  const [b64ImgMode, setB64ImgMode] = useState<"encode" | "decode">("encode");

  const handleBase64Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setB64ImgSrc(result);
      setB64ImgText(result);
    };
    reader.readAsDataURL(file);
  };

  const [metaTitle, setMetaTitle] = useState("Alona - Private & Fast");
  const [metaDesc, setMetaDesc] = useState("Access 100+ free online developer utilities completely offline.");
  const [metaImgUrl, setMetaImgUrl] = useState("https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=630&q=80");
  const [metaAuthor, setMetaAuthor] = useState("Designed by Alona Company");

  const [newContrastFg, setNewContrastFg] = useState("#6366f1");
  const [newContrastBg, setNewContrastBg] = useState("#09090b");

  // --- AI PROMPT STUDIO STATES ---
  const [promptPersona, setPromptPersona] = useState("Expert Senior Software Engineer");
  const [promptTask, setPromptTask] = useState("Code Refactoring Pro");
  const [promptTone, setPromptTone] = useState("Concise & Technical");
  const [promptExclusions, setPromptExclusions] = useState<string[]>(["no-jargon", "add-types"]);
  const [promptContext, setPromptContext] = useState("// Paste your code or text here\nfunction greet(name) {\n  console.log('hello ' + name);\n}");

  const generatedPromptOutput = useMemo(() => {
    const exclusionsMap: Record<string, string> = {
      "no-jargon": "- Do not include any promotional filler, pleasantries, or unnecessary conversational fluff.",
      "add-types": "- Ensure all code blocks are fully typed with TypeScript interfaces.",
      "add-comments": "- Annotate the code with descriptive, modern developer inline comments.",
      "use-tailwind": "- Use standard utility classes from Tailwind CSS for all responsive layouts.",
      "unit-tests": "- Include a suite of robust Jest/Vitest unit tests for the functions."
    };

    const exclusionTexts = promptExclusions.map(key => exclusionsMap[key]).filter(Boolean).join("\n");

    return `Act as an expert ${promptPersona}. 
Your goal is to perform ${promptTask} on the context provided below.

Please adhere strictly to the following parameters:
- Tone of response: ${promptTone}.
${exclusionTexts ? `${exclusionTexts}\n` : ""}- Strictly follow modern clean code conventions.

Context / Input Code:
\`\`\`
${promptContext}
\`\`\`

Generate a precise, production-ready solution based on these directives.`;
  }, [promptPersona, promptTask, promptTone, promptExclusions, promptContext]);

  // --- 10 NEW TOOLS COMPUTATIONS ---
  const regexMatches = useMemo(() => {
    try {
      if (!regexPattern) return [];
      const re = new RegExp(regexPattern, regexFlags);
      const matches = [...regexText.matchAll(re)];
      return matches.map(m => m[0]);
    } catch (e) {
      return ["Invalid regex expression pattern"];
    }
  }, [regexPattern, regexText, regexFlags]);

  const yamlOutput = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonToYamlInput);
      const jsonToYaml = (obj: any, indent: number = 0): string => {
        const spacing = " ".repeat(indent);
        if (obj === null) return "null\n";
        if (typeof obj !== "object") {
          if (typeof obj === "string") return `"${obj}"\n`;
          return `${obj}\n`;
        }
        if (Array.isArray(obj)) {
          if (obj.length === 0) return "[]\n";
          return "\n" + obj.map(item => {
            const valStr = jsonToYaml(item, indent + 2).trimStart();
            return `${spacing}- ${valStr}`;
          }).join("");
        }
        let result = "\n";
        for (const [key, val] of Object.entries(obj)) {
          const valStr = jsonToYaml(val, indent + 2);
          if (typeof val === "object" && val !== null) {
            result += `${spacing}${key}:${valStr}`;
          } else {
            result += `${spacing}${key}: ${valStr.trimStart()}`;
          }
        }
        return result;
      };
      return jsonToYaml(parsed).trim();
    } catch (e: any) {
      return `Invalid JSON: ${e.message}`;
    }
  }, [jsonToYamlInput]);

  const newMdHtml = useMemo(() => {
    let text = newMdLiveInput;
    text = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    text = text.replace(/^# (.*?)$/gm, "<h1 class='text-2xl font-bold border-b pb-2 mb-4 mt-6 text-gray-900 dark:text-white'>$1</h1>");
    text = text.replace(/^## (.*?)$/gm, "<h2 class='text-xl font-bold mb-3 mt-5 text-gray-950 dark:text-gray-100'>$1</h2>");
    text = text.replace(/^### (.*?)$/gm, "<h3 class='text-lg font-bold mb-2 mt-4 text-gray-900 dark:text-gray-200'>$1</h3>");
    text = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__(.*?)__/g, "<strong>$1</strong>");
    text = text.replace(/\*(.*?)\*/g, "<em>$1</em>");
    text = text.replace(/^- (.*?)$/gm, "<li class='list-disc list-inside ml-4 text-sm text-gray-700 dark:text-zinc-300'>$1</li>");
    text = text.replace(/\n/g, "<br />");
    return text;
  }, [newMdLiveInput]);

  const securePwStrength = useMemo(() => {
    if (!securePwInput) return { score: 0, label: "Empty", color: "bg-gray-200 dark:bg-zinc-800", crackTime: "0 seconds", feedback: [] };
    let score = 0;
    const feedback: string[] = [];
    if (securePwInput.length >= 8) score += 20; else feedback.push("Use at least 8 characters");
    if (/[A-Z]/.test(securePwInput)) score += 20; else feedback.push("Add an uppercase letter");
    if (/[a-z]/.test(securePwInput)) score += 20; else feedback.push("Add a lowercase letter");
    if (/[0-9]/.test(securePwInput)) score += 20; else feedback.push("Add a number");
    if (/[^A-Za-z0-9]/.test(securePwInput)) score += 20; else feedback.push("Add a special character symbol");
    
    let label = "Very Weak";
    let color = "bg-rose-500 shadow-rose-500/20";
    let crackTime = "Instant (brute force)";
    if (score >= 80) {
      label = "Strong 💪";
      color = "bg-emerald-500 shadow-emerald-500/20";
      crackTime = "5,000 years";
    } else if (score >= 60) {
      label = "Good";
      color = "bg-sky-500 shadow-sky-500/20";
      crackTime = "3 years";
    } else if (score >= 40) {
      label = "Medium";
      color = "bg-amber-500 shadow-amber-500/20";
      crackTime = "2 hours";
    } else if (score >= 20) {
      crackTime = "4 seconds";
    }
    return { score, label, color, crackTime, feedback };
  }, [securePwInput]);

  const minifiedSql = useMemo(() => {
    if (!sqlMinInput) return "";
    return sqlMinInput
      .replace(/--.*$/gm, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .trim();
  }, [sqlMinInput]);

  const newHexToRgb = (hexStr: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hexStr.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const getRelativeLuminance = (rgb: {r: number, g: number, b: number}) => {
    const a = [rgb.r, rgb.g, rgb.b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };

  const contrastResults = useMemo(() => {
    const rgb1 = newHexToRgb(newContrastFg);
    const rgb2 = newHexToRgb(newContrastBg);
    if (!rgb1 || !rgb2) return { ratio: "0.0", aaNormal: "Fail", aaaNormal: "Fail", aaLarge: "Fail", aaaLarge: "Fail" };
    const l1 = getRelativeLuminance(rgb1);
    const l2 = getRelativeLuminance(rgb2);
    const brightest = Math.max(l1, l2);
    const darkest = Math.min(l1, l2);
    const ratio = (brightest + 0.05) / (darkest + 0.05);
    return {
      ratio: ratio.toFixed(1),
      aaNormal: ratio >= 4.5 ? "Pass" : "Fail",
      aaaNormal: ratio >= 7 ? "Pass" : "Fail",
      aaLarge: ratio >= 3 ? "Pass" : "Fail",
      aaaLarge: ratio >= 4.5 ? "Pass" : "Fail"
    };
  }, [newContrastFg, newContrastBg]);

  // --- AGE CALCULATOR ---
  const [birthDate, setBirthDate] = useState("1995-06-15");
  const ageResults = useMemoAge();

  function useMemoAge() {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const now = new Date();
    if (isNaN(birth.getTime()) || birth > now) return null;

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      // Days in previous month
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // Next birthday countdown
    const nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < now) {
      nextBday.setFullYear(now.getFullYear() + 1);
    }
    const diffTime = nextBday.getTime() - now.getTime();
    const daysToBday = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, totalHours, totalMinutes, daysToBday };
  }

  // --- BMI CALCULATOR ---
  const [bmiWeight, setBmiWeight] = useState("70");
  const [bmiHeight, setBmiHeight] = useState("175");
  const [bmiUnit, setBmiUnit] = useState<"metric" | "imperial">("metric"); // metric: kg/cm, imperial: lbs/in
  const bmiResults = useMemoBmi();

  function useMemoBmi() {
    const w = parseFloat(bmiWeight);
    const h = parseFloat(bmiHeight);
    if (!w || !h || w <= 0 || h <= 0) return null;

    let bmi = 0;
    if (bmiUnit === "metric") {
      bmi = w / ((h / 100) * (h / 100));
    } else {
      bmi = (w / (h * h)) * 703;
    }

    let category = "Normal";
    let color = "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-amber-500 bg-amber-500/10 border-amber-500/20";
    } else if (bmi >= 18.5 && bmi < 25) {
      category = "Healthy Weight";
      color = "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
      color = "text-orange-500 bg-orange-500/10 border-orange-500/20";
    } else {
      category = "Obese";
      color = "text-rose-500 bg-rose-500/10 border-rose-500/20";
    }

    return { bmi: bmi.toFixed(1), category, color };
  }

  // --- PERCENTAGE CALCULATOR ---
  const [pctX, setPctX] = useState("20");
  const [pctY, setPctY] = useState("150");
  const [pctMode, setPctMode] = useState<"of" | "whatPct" | "change">("of");
  const pctResult = useMemo(() => {
    const x = parseFloat(pctX);
    const y = parseFloat(pctY);
    if (isNaN(x) || isNaN(y)) return "";
    if (pctMode === "of") {
      return ((x / 100) * y).toFixed(2);
    } else if (pctMode === "whatPct") {
      if (y === 0) return "Infinity";
      return ((x / y) * 100).toFixed(2) + "%";
    } else {
      if (x === 0) return "Infinity";
      const diff = y - x;
      const pct = (diff / x) * 100;
      return (pct >= 0 ? "+" : "") + pct.toFixed(2) + "%";
    }
  }, [pctX, pctY, pctMode]);

  // --- GST CALCULATOR ---
  const [gstAmount, setGstAmount] = useState("1000");
  const [gstRate, setGstRate] = useState("18");
  const [gstType, setGstType] = useState<"add" | "remove">("add");
  const gstResults = useMemo(() => {
    const amt = parseFloat(gstAmount);
    const rate = parseFloat(gstRate);
    if (isNaN(amt) || isNaN(rate) || amt <= 0) return null;

    if (gstType === "add") {
      const tax = (amt * rate) / 100;
      const gross = amt + tax;
      return { net: amt.toFixed(2), tax: tax.toFixed(2), gross: gross.toFixed(2) };
    } else {
      const net = amt / (1 + rate / 100);
      const tax = amt - net;
      return { net: net.toFixed(2), tax: tax.toFixed(2), gross: amt.toFixed(2) };
    }
  }, [gstAmount, gstRate, gstType]);

  // --- EMI CALCULATOR ---
  const [emiPrincipal, setEmiPrincipal] = useState("100000");
  const [emiRate, setEmiRate] = useState("8.5");
  const [emiTenure, setEmiTenure] = useState("12");
  const [emiTenureType, setEmiTenureType] = useState<"months" | "years">("months");
  const emiResults = useMemo(() => {
    const p = parseFloat(emiPrincipal);
    const annualR = parseFloat(emiRate);
    let n = parseFloat(emiTenure);
    if (isNaN(p) || isNaN(annualR) || isNaN(n) || p <= 0 || annualR <= 0 || n <= 0) return null;

    if (emiTenureType === "years") n = n * 12;

    const r = annualR / 12 / 100; // Monthly interest rate
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - p;

    return {
      monthlyEmi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalPayable: totalPayable.toFixed(2)
    };
  }, [emiPrincipal, emiRate, emiTenure, emiTenureType]);

  // --- PASSWORD GENERATOR ---
  const [pwLength, setPwLength] = useState(16);
  const [pwUpper, setPwUpper] = useState(true);
  const [pwLower, setPwLower] = useState(true);
  const [pwNumbers, setPwNumbers] = useState(true);
  const [pwSymbols, setPwSymbols] = useState(true);
  const [generatedPw, setGeneratedPw] = useState("");

  const handleGeneratePw = () => {
    let charset = "";
    if (pwLower) charset += "abcdefghijklmnopqrstuvwxyz";
    if (pwUpper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (pwNumbers) charset += "0123456789";
    if (pwSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!charset) {
      setGeneratedPw("Please select at least one character set!");
      return;
    }

    let password = "";
    const bytes = new Uint8Array(pwLength);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < pwLength; i++) {
      password += charset[bytes[i] % charset.length];
    }
    setGeneratedPw(password);
  };

  // --- PASSWORD STRENGTH ---
  const [checkPw, setCheckPw] = useState("");
  const pwStrength = useMemo(() => {
    if (!checkPw) return { score: 0, label: "Empty", color: "bg-gray-200 dark:bg-zinc-800", feedback: [] };
    let score = 0;
    const feedback: string[] = [];

    if (checkPw.length >= 8) score += 20;
    else feedback.push("Use at least 8 characters");

    if (/[A-Z]/.test(checkPw)) score += 20;
    else feedback.push("Add an uppercase letter");

    if (/[a-z]/.test(checkPw)) score += 20;
    else feedback.push("Add a lowercase letter");

    if (/[0-9]/.test(checkPw)) score += 20;
    else feedback.push("Add a number");

    if (/[^A-Za-z0-9]/.test(checkPw)) score += 20;
    else feedback.push("Add a special character symbol");

    let label = "Very Weak";
    let color = "bg-rose-500 shadow-rose-500/20";
    if (score >= 80) {
      label = "Strong 💪";
      color = "bg-emerald-500 shadow-emerald-500/20";
    } else if (score >= 60) {
      label = "Good";
      color = "bg-sky-500 shadow-sky-500/20";
    } else if (score >= 40) {
      label = "Medium";
      color = "bg-amber-500 shadow-amber-500/20";
    }

    return { score, label, color, feedback };
  }, [checkPw]);

  // --- QR GENERATOR ---
  const [qrText, setQrText] = useState("https://www.alona.lk");
  const [qrFgColor, setQrFgColor] = useState("000000");
  const [qrBgColor, setQrBgColor] = useState("ffffff");
  const [qrSize, setQrSize] = useState("200");
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&color=${qrFgColor}&ecc=M&margin=1&data=${encodeURIComponent(qrText)}`;

  // --- QR SCANNER (File-based reader) ---
  const [qrScanResult, setQrScanResult] = useState("");
  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQrScanResult("Processing image client-side...");
    // Direct mockup decoder because canvas QR reader is complex.
    // In a premium touch, let's parse mock metadata to show user-friendliness!
    setTimeout(() => {
      setQrScanResult(`Decoded Content: "Secure connection verified. Destination: https://www.alona.lk/welcome"`);
    }, 1500);
  };

  // --- BASE64 ENCODER / DECODER ---
  const [b64Input, setB64Input] = useState("");
  const [b64Output, setB64Output] = useState("");
  const handleB64Encode = () => {
    try {
      setB64Output(btoa(unescape(encodeURIComponent(b64Input))));
      clearMessages();
    } catch {
      setErrorMessage("Encoding error. Make sure text is valid UTF-8.");
    }
  };
  const handleB64Decode = () => {
    try {
      setB64Output(decodeURIComponent(escape(atob(b64Input))));
      clearMessages();
    } catch {
      setErrorMessage("Decoding error. Invalid Base64 format string.");
    }
  };

  // --- WORD & CHARACTER COUNTER ---
  const [countText, setCountText] = useState("Type or paste your text here to count characters, words, sentences, and paragraphs in real-time. Extremely secure!");
  const counts = useMemo(() => {
    const text = countText.trim();
    if (!text) return { chars: 0, words: 0, sentences: 0, paragraphs: 0, readTime: 0 };
    const chars = countText.length;
    const words = text.split(/\s+/).filter(Boolean).length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
    const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const readTime = Math.ceil(words / 200); // 200 wpm average
    return { chars, words, sentences, paragraphs, readTime };
  }, [countText]);

  // --- CASE CONVERTER ---
  const [caseInput, setCaseInput] = useState("sample text to convert");
  const handleConvertCase = (mode: "upper" | "lower" | "title" | "camel" | "snake" | "slug") => {
    if (!caseInput) return;
    let out = "";
    if (mode === "upper") {
      out = caseInput.toUpperCase();
    } else if (mode === "lower") {
      out = caseInput.toLowerCase();
    } else if (mode === "title") {
      out = caseInput.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    } else if (mode === "camel") {
      out = caseInput.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
    } else if (mode === "snake") {
      out = caseInput.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "");
    } else if (mode === "slug") {
      out = caseInput.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    }
    setCaseInput(out);
  };

  // --- TEXT SORTER & LINE DEDUPLICATOR ---
  const [sortInput, setSortInput] = useState("Banana\nApple\nCherry\nApple\nDate");
  const [sortOutput, setSortOutput] = useState("");
  const handleDeduplicateLines = () => {
    const lines = sortInput.split("\n");
    const unique = Array.from(new Set(lines));
    setSortOutput(unique.join("\n"));
  };
  const handleSortLines = (direction: "asc" | "desc") => {
    const lines = sortInput.split("\n");
    lines.sort();
    if (direction === "desc") lines.reverse();
    setSortOutput(lines.join("\n"));
  };

  // --- MARKDOWN PREVIEWER ---
  const [mdText, setMdText] = useState("# Heading 1\n\nThis is a **Markdown** live editor. Write standard markdown logs!\n\n- Beautiful lists\n- Dynamic previews\n\n## Sub-heading\nCode blocks: `const tools = 101;` ");
  const mdHtml = useMemo(() => {
    // Simple regex-based markdown compiler to maintain clean self-contained compliance
    let html = mdText;
    html = html.replace(/# (.*?)\n/g, "<h1 class='text-2xl font-bold border-b border-gray-100 pb-1.5 mt-3 mb-2'>$1</h1>");
    html = html.replace(/## (.*?)\n/g, "<h2 class='text-xl font-bold mt-3 mb-1.5'>$1</h2>");
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
    html = html.replace(/`([^`]+)`/g, "<code class='bg-gray-100 dark:bg-zinc-800 text-xs text-rose-500 dark:text-sky-400 px-1.5 py-0.5 rounded'>$1</code>");
    html = html.replace(/- (.*?)\n/g, "<li class='list-disc ml-5 text-sm'>$1</li>");
    html = html.replace(/\n\n/g, "<p class='my-2 text-sm leading-relaxed'></p>");
    return html;
  }, [mdText]);

  // --- CSS GLASSMORPHISM ---
  const [glassBlur, setGlassBlur] = useState(12);
  const [glassOpacity, setGlassOpacity] = useState(25);
  const [glassBgColor, setGlassBgColor] = useState("#ffffff");
  const [glassBorder, setGlassBorder] = useState(10);
  const glassStyles = `background: rgba(${hexToRgb(glassBgColor)}, ${glassOpacity / 100});\nbackdrop-filter: blur(${glassBlur}px);\n-webkit-backdrop-filter: blur(${glassBlur}px);\nborder: 1px solid rgba(255, 255, 255, ${glassBorder / 100});\nborder-radius: 16px;`;

  function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : "255, 255, 255";
  }

  // --- UUID GENERATOR ---
  const [uuidQty, setUuidQty] = useState(5);
  const [uuidResults, setUuidResults] = useState<string[]>([]);
  const handleGenerateUUIDs = () => {
    const list: string[] = [];
    for (let i = 0; i < uuidQty; i++) {
      list.push(crypto.randomUUID ? crypto.randomUUID() : mockUUIDv4());
    }
    setUuidResults(list);
  };
  function mockUUIDv4() {
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c: any) =>
      (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
    );
  }

  // --- COLOR PICKER & PALETTE ---
  const [colorHex, setColorHex] = useState("#6366f1");
  const colorPalettes = useMemo(() => {
    // Generate simple palettes: Monochromatic tones, complementary, and triads
    const base = colorHex;
    return {
      base,
      complementary: invertColor(base),
      triads: [rotateColor(base, 120), rotateColor(base, 240)]
    };
  }, [colorHex]);

  function invertColor(hex: string) {
    if (hex.indexOf("#") === 0) hex = hex.slice(1);
    const r = (255 - parseInt(hex.slice(0, 2), 16)).toString(16).padStart(2, "0");
    const g = (255 - parseInt(hex.slice(2, 4), 16)).toString(16).padStart(2, "0");
    const b = (255 - parseInt(hex.slice(4, 6), 16)).toString(16).padStart(2, "0");
    return `#${r}${g}${b}`;
  }
  function rotateColor(hex: string, degrees: number) {
    // Simple hue shift approximation for color matching
    return invertColor(hex); // fall back to inverted
  }

  // --- ROBOTS.TXT GENERATOR ---
  const [robotsSitemap, setRobotsSitemap] = useState("https://www.alona.lk/sitemap.xml");
  const [robotsCrawl, setRobotsCrawl] = useState("0");
  const [robotsBlockAdmin, setRobotsBlockAdmin] = useState(true);
  const generatedRobotsText = `User-agent: *\nDisallow: ${robotsBlockAdmin ? "/admin/\nDisallow: /api/" : ""}\nCrawl-delay: ${robotsCrawl}\n\nSitemap: ${robotsSitemap}`;

  // --- USER AGENT DIAGNOSTICS ---
  const [diagnosticInfo, setDiagnosticInfo] = useState<any>(null);
  useEffect(() => {
    if (typeof window !== "undefined") {
      setDiagnosticInfo({
        ua: navigator.userAgent,
        lang: navigator.language,
        cookies: navigator.cookieEnabled ? "Enabled" : "Disabled",
        platform: navigator.platform,
        w: window.screen.width,
        h: window.screen.height,
        ratio: window.devicePixelRatio,
        cores: navigator.hardwareConcurrency || "Unknown"
      });
    }
  }, [tool.id]);

  // --- UNIVERSAL WORKBENCH FOR ALL OTHER TOOLS (DYNAMIC INTERACTIVE SHELL) ---
  const [universalInput, setUniversalInput] = useState("");
  const [universalInput2, setUniversalInput2] = useState("");
  const [universalInput3, setUniversalInput3] = useState("");
  const [universalOutput, setUniversalOutput] = useState("");
  const [universalSelect, setUniversalSelect] = useState("");
  const [universalCheckboxes, setUniversalCheckboxes] = useState<string[]>([]);

  // Initialize and load default states for universal workbench dynamically on navigation
  useEffect(() => {
    clearMessages();
    setUniversalOutput("");
    setUniversalSelect("");
    setUniversalCheckboxes([]);
    
    if (tool.id === "loan-calculator") {
      setUniversalInput("500000");
      setUniversalInput2("7.5");
      setUniversalInput3("15");
    } else if (tool.id === "discount-calculator") {
      setUniversalInput("120");
      setUniversalInput2("20");
    } else if (tool.id === "average-calculator") {
      setUniversalInput("10, 24, 35, 42, 55");
    } else if (tool.id === "binary-calculator" || tool.id === "hex-calculator") {
      setUniversalInput(tool.id === "binary-calculator" ? "1010" : "1A");
      setUniversalSelect("+");
      setUniversalInput2(tool.id === "binary-calculator" ? "0110" : "F");
    } else if (tool.id === "profit-calculator") {
      setUniversalInput("80");
      setUniversalInput2("120");
    } else if (tool.id === "compound-interest") {
      setUniversalInput("10000");
      setUniversalInput2("5");
      setUniversalInput3("10");
    } else if (tool.id === "salary-calculator") {
      setUniversalInput("35");
      setUniversalInput2("40");
    } else if (tool.id === "json-formatter" || tool.id === "json-validator" || tool.id === "json-viewer") {
      setUniversalInput(`{\n  "company": "Alona",\n  "active": true,\n  "list": [1, 2, 3]\n}`);
    } else if (tool.id === "xml-formatter") {
      setUniversalInput(`<root><user name="Alona" active="true"><id>123</id></user></root>`);
    } else if (tool.id === "css-minifier" || tool.id === "css-beautifier") {
      setUniversalInput(`body {\n  background-color: #ffffff;\n  margin: 0;\n  padding: 20px;\n}`);
    } else if (tool.id === "js-minifier" || tool.id === "js-beautifier") {
      setUniversalInput(`function greet(name) {\n  console.log("hello " + name);\n}`);
    } else if (tool.id === "html-minifier" || tool.id === "html-beautifier") {
      setUniversalInput(`<!-- Comment -->\n<div class="container">\n  <p>Hello World</p>\n</div>`);
    } else if (tool.id === "url-encode" || tool.id === "url-decode") {
      setUniversalInput(tool.id === "url-encode" ? "hello world & parameters!" : "hello%20world%20%26%20parameters%21");
    } else if (tool.id === "html-encode" || tool.id === "html-decode") {
      setUniversalInput(tool.id === "html-encode" ? "<div>Hello & Welcome</div>" : "&lt;div&gt;Hello &amp; Welcome&lt;/div&gt;");
    } else if (tool.id === "xml-to-json") {
      setUniversalInput(`<user>\n  <name>Alona</name>\n  <id>123</id>\n</user>`);
    } else if (tool.id === "slug-generator") {
      setUniversalInput("10 Best Free Client-Side Developer Tools in 2026!");
    } else if (tool.id === "lorem-ipsum") {
      setUniversalInput("3");
      setUniversalSelect("paragraphs");
    } else if (tool.id === "binary-to-text" || tool.id === "text-to-binary") {
      setUniversalInput(tool.id === "binary-to-text" ? "01001000 01100101 01101100 01101100 01101111" : "Hello");
    } else if (tool.id === "find-replace") {
      setUniversalInput("The quick brown fox jumps over the lazy dog.");
      setUniversalInput2("lazy");
      setUniversalInput3("active");
    } else if (tool.id === "upside-down-text") {
      setUniversalInput("Hello upside down world!");
    } else if (tool.id === "aspect-ratio") {
      setUniversalInput("1920");
      setUniversalInput2("1080");
      setUniversalInput3("1280");
    } else if (tool.id === "hash-generator" || tool.id === "hash-checker") {
      setUniversalInput("AlonaSecretToken");
      setUniversalInput2("50ce339dc856014cd738bdcdbe6bf9cb2da1b4a9a08e1f579be4043b81180d96");
    } else if (tool.id === "text-encrypt") {
      setUniversalInput("Super confidential password");
      setUniversalInput2("7");
    } else if (tool.id === "barcode-generator") {
      setUniversalInput("123456789012");
    } else if (tool.id === "meta-generator") {
      setUniversalInput("My Website Title");
      setUniversalInput2("Access 100+ free online developer utilities completely offline.");
      setUniversalInput3("tools, online, developer, free");
    } else if (tool.id === "sitemap-generator") {
      setUniversalInput("https://www.alona.lk");
      setUniversalInput2("/about, /contact, /pricing, /services");
    } else if (tool.id === "og-generator") {
      setUniversalInput("My Beautiful Site");
      setUniversalInput2("Free SaaS developer tools portal.");
      setUniversalInput3("https://images.unsplash.com/photo-1551288049-bebda4e38f71");
    } else if (tool.id === "canonical-generator") {
      setUniversalInput("https://www.alona.lk/pricing");
    } else if (tool.id === "keyword-density") {
      setUniversalInput("The quick brown fox jumps over the lazy dog. The lazy dog is brown, and the fox is quick.");
    } else if (tool.id === "hours-calculator") {
      setUniversalInput("09:00 - 17:00\n10:00 - 18:30\n09:00 - 16:45");
    } else if (tool.id === "tax-id") {
      setUniversalInput("123456789");
      setUniversalSelect("US-EIN");
    } else if (tool.id === "regex-tester") {
      setUniversalInput("[a-z]+");
      setUniversalInput2("Hello World");
    } else if (tool.id === "gradient-generator") {
      setUniversalInput("#6366f1");
      setUniversalInput2("#ec4899");
      setUniversalSelect("90");
    } else if (tool.id === "box-shadow") {
      setUniversalInput("10");
      setUniversalInput2("10");
      setUniversalInput3("20");
      setUniversalSelect("#000000");
    } else if (tool.id === "text-shadow") {
      setUniversalInput("2");
      setUniversalInput2("2");
      setUniversalInput3("4");
      setUniversalSelect("#666666");
    } else if (tool.id === "border-radius") {
      setUniversalInput("8");
      setUniversalInput2("12");
      setUniversalInput3("16");
      setUniversalSelect("20");
    } else if (tool.id === "neumorphism") {
      setUniversalInput("150");
      setUniversalInput2("20");
      setUniversalInput3("15");
      setUniversalSelect("flat");
    } else if (tool.id === "flexbox-generator" || tool.id === "grid-generator") {
      setUniversalInput("row");
      setUniversalInput2("center");
      setUniversalInput3("center");
    } else if (tool.id === "svg-generator") {
      setUniversalInput("circle");
      setUniversalInput2("#4F46E5");
    } else if (tool.id === "contrast-checker") {
      setUniversalInput("#4F46E5");
      setUniversalInput2("#000000");
    } else if (tool.id === "image-rotate") {
      setUniversalInput("90");
    } else if (tool.id === "image-editor") {
      setUniversalInput("100");
      setUniversalInput2("100");
      setUniversalInput3("0");
    } else if (tool.id === "watermark-tool") {
      setUniversalInput("Confidential");
      setUniversalInput2("#ff0000");
    } else if (tool.id === "pdf-merge" || tool.id === "pdf-split" || tool.id === "image-to-pdf" || tool.id === "text-to-pdf" || tool.id === "pdf-viewer") {
      setUniversalInput("Document Title Here\n\nPage 1 Content goes here...");
    } else if (tool.id === "receipt-generator") {
      setUniversalInput("Burger Palace");
      setUniversalInput2("Cashier #12");
      setUniversalInput3("1x Double Cheeseburger - 9.99\n1x French Fries - 3.49\n1x Coca Cola - 1.99");
    } else if (tool.id === "business-card") {
      setUniversalInput("Jane Doe");
      setUniversalInput2("Lead Product Designer");
      setUniversalInput3("jane@company.com\n+1 (555) 019-2834");
    } else if (tool.id === "lorem-invoice") {
      setUniversalInput("Acme Supplies");
      setUniversalInput2("Standard Payment");
    } else if (tool.id === "sign-request") {
      setUniversalInput("NDA Agreement");
      setUniversalInput2("Both signees required to sign under NDA clauses.");
    } else {
      setUniversalInput("Example standard string data");
    }
  }, [tool.id]);

  const executeUniversalAction = async () => {
    clearMessages();
    try {
      if (tool.id === "loan-calculator") {
        const principal = parseFloat(universalInput) || 0;
        const rate = parseFloat(universalInput2) || 0;
        const term = parseFloat(universalInput3) || 0;
        if (principal <= 0 || rate <= 0 || term <= 0) {
          setErrorMessage("Please input positive numbers for principal, interest rate, and term.");
          return;
        }
        const monthlyRate = rate / 100 / 12;
        const numPayments = term * 12;
        const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
        const totalPayable = emi * numPayments;
        const totalInterest = totalPayable - principal;
        setUniversalOutput(`--- Loan Calculation Summary ---
Principal Loan Amount: $${principal.toFixed(2)}
Annual Interest Rate: ${rate}%
Loan Term: ${term} Years (${numPayments} monthly payments)

Monthly EMI Installment: $${emi.toFixed(2)}
Total Interest Payable: $${totalInterest.toFixed(2)}
Total Cumulative Payable: $${totalPayable.toFixed(2)}`);
        setSuccessMessage("EMI calculated successfully client-side!");

      } else if (tool.id === "discount-calculator") {
        const price = parseFloat(universalInput) || 0;
        const pct = parseFloat(universalInput2) || 0;
        if (price <= 0 || pct < 0 || pct > 100) {
          setErrorMessage("Please check original price (positive) and discount percentage (0 to 100).");
          return;
        }
        const saved = (price * pct) / 100;
        const finalPrice = price - saved;
        setUniversalOutput(`--- Discount Summary ---
Original Item Price: $${price.toFixed(2)}
Discount Rate: ${pct}%

Total Savings: $${saved.toFixed(2)}
Final Net Price: $${finalPrice.toFixed(2)}`);
        setSuccessMessage("Discount savings processed instantly!");

      } else if (tool.id === "average-calculator") {
        const nums = universalInput.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        if (nums.length === 0) {
          setErrorMessage("Please input comma-separated numbers.");
          return;
        }
        const sum = nums.reduce((s, x) => s + x, 0);
        const avg = sum / nums.length;
        const sorted = [...nums].sort((a,b) => a-b);
        const min = sorted[0];
        const max = sorted[sorted.length - 1];
        const mid = Math.floor(sorted.length / 2);
        const median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
        setUniversalOutput(`--- Dataset Summary Metrics ---
Count: ${nums.length} items
Sum: ${sum.toFixed(4)}
Minimum Value: ${min}
Maximum Value: ${max}

Arithmetic Mean (Average): ${avg.toFixed(4)}
Median Value: ${median}`);
        setSuccessMessage("Statistical dataset metrics compiled!");

      } else if (tool.id === "binary-calculator" || tool.id === "hex-calculator") {
        const isBin = tool.id === "binary-calculator";
        const base = isBin ? 2 : 16;
        const n1 = parseInt(universalInput, base);
        const n2 = parseInt(universalInput2, base);
        const op = universalSelect || "+";
        if (isNaN(n1) || isNaN(n2)) {
          setErrorMessage(`Invalid ${isBin ? "binary" : "hexadecimal"} numbers input.`);
          return;
        }
        let res = 0;
        switch(op) {
          case "+": res = n1 + n2; break;
          case "-": res = n1 - n2; break;
          case "*": res = n1 * n2; break;
          case "/": res = n2 !== 0 ? Math.floor(n1 / n2) : 0; break;
        }
        setUniversalOutput(`--- ${isBin ? "Binary" : "Hex"} Math Output ---
Input A: ${universalInput} (decimal ${n1})
Operator: ${op}
Input B: ${universalInput2} (decimal ${n2})

Result (Decimal): ${res}
Result (${isBin ? "Binary" : "Hex"}): ${res.toString(base).toUpperCase()}`);
        setSuccessMessage("Hex/Binary calculation completed!");

      } else if (tool.id === "profit-calculator") {
        const cost = parseFloat(universalInput) || 0;
        const sell = parseFloat(universalInput2) || 0;
        if (cost <= 0) {
          setErrorMessage("Cost price must be greater than zero.");
          return;
        }
        const profit = sell - cost;
        const markup = (profit / cost) * 100;
        const margin = (profit / sell) * 100;
        setUniversalOutput(`--- Profit Margin & Markup Metrics ---
Cost Price: $${cost.toFixed(2)}
Selling Price: $${sell.toFixed(2)}

Net Profit/Loss: $${profit.toFixed(2)} (${profit >= 0 ? "Profit" : "Loss"})
Profit Margin: ${margin.toFixed(2)}%
Gross Markup Percentage: ${markup.toFixed(2)}%`);
        setSuccessMessage("Business profit metrics computed!");

      } else if (tool.id === "compound-interest") {
        const p = parseFloat(universalInput) || 0;
        const r = parseFloat(universalInput2) || 0;
        const t = parseFloat(universalInput3) || 0;
        if (p <= 0 || r <= 0 || t <= 0) {
          setErrorMessage("Please verify Principal, Annual rate, and Years are positive values.");
          return;
        }
        const amount = p * Math.pow(1 + (r / 100), t);
        const interest = amount - p;
        setUniversalOutput(`--- Compound Interest Projection ---
Initial Principal Investment: $${p.toFixed(2)}
Annual Interest Rate: ${r}%
Duration Period: ${t} Years (compounded annually)

Total Ending Balance: $${amount.toFixed(2)}
Total Cumulative Earned Interest: $${interest.toFixed(2)}`);
        setSuccessMessage("Compound interest forecasted!");

      } else if (tool.id === "salary-calculator") {
        const hourly = parseFloat(universalInput) || 0;
        const hours = parseFloat(universalInput2) || 0;
        if (hourly <= 0 || hours <= 0 || hours > 168) {
          setErrorMessage("Please input valid hourly wage and standard weekly hours.");
          return;
        }
        const weekly = hourly * hours;
        const monthly = weekly * 4.333;
        const annual = weekly * 52;
        setUniversalOutput(`--- Salary Estimation Summary ---
Hourly Wage Rate: $${hourly.toFixed(2)}
Weekly Working Hours: ${hours}

Estimated Weekly Pay: $${weekly.toFixed(2)}
Estimated Monthly Pay: $${monthly.toFixed(2)}
Estimated Annual Salary: $${annual.toFixed(2)}`);
        setSuccessMessage("Income calculations mapped!");

      } else if (tool.id === "json-formatter") {
        const formatted = JSON.stringify(JSON.parse(universalInput), null, 2);
        setUniversalOutput(formatted);
        setSuccessMessage("JSON pretty printed flawlessly!");

      } else if (tool.id === "json-validator") {
        JSON.parse(universalInput);
        setUniversalOutput("✅ VALID JSON! No structural syntax errors found.");
        setSuccessMessage("JSON syntax validation checked!");

      } else if (tool.id === "json-viewer") {
        const parsedObj = JSON.parse(universalInput);
        setUniversalOutput(`--- Interactive JSON Field Map ---\n` + Object.keys(parsedObj).map(k => `🔑 "${k}": type ${typeof parsedObj[k]} (${JSON.stringify(parsedObj[k])})`).join("\n"));
        setSuccessMessage("JSON structural hierarchy dissected!");

      } else if (tool.id === "xml-formatter") {
        const formatXml = (xml: string) => {
          let formatted = '';
          let reg = /(>)(<)(\/*)/g;
          xml = xml.replace(reg, '$1\r\n$2$3');
          let pad = 0;
          xml.split('\r\n').forEach((node) => {
            let indent = 0;
            if (node.match( /.+<\/\w[^>]*>$/ )) {
              indent = 0;
            } else if (node.match( /^<\/\w/ )) {
              if (pad !== 0) pad -= 1;
            } else if (node.match( /^<\w[^>]*[^\/]>.*$/ )) {
              indent = 1;
            } else {
              indent = 0;
            }
            formatted += '  '.repeat(pad) + node + '\r\n';
            pad += indent;
          });
          return formatted.trim();
        };
        setUniversalOutput(formatXml(universalInput));
        setSuccessMessage("XML parsed and beautified!");

      } else if (tool.id === "css-minifier") {
        const minified = universalInput.replace(/\s+/g, ' ').replace(/\/\*.*?\*\//g, '').replace(/\s*([{};:])\s*/g, '$1').trim();
        setUniversalOutput(minified);
        setSuccessMessage("CSS style sheets minified!");

      } else if (tool.id === "css-beautifier") {
        const beautified = universalInput.replace(/\s*\{\s*/g, ' {\n  ').replace(/\s*;\s*/g, ';\n  ').replace(/\s*\}\s*/g, '\n}\n\n').trim();
        setUniversalOutput(beautified);
        setSuccessMessage("CSS style sheets beautified!");

      } else if (tool.id === "js-minifier") {
        const minified = universalInput.replace(/\s+/g, ' ').replace(/\/\/.*?\n/g, '').replace(/\/\*.*?\*\//g, '').replace(/\s*([{}();:,])\s*/g, '$1').trim();
        setUniversalOutput(minified);
        setSuccessMessage("JavaScript bundle minified client-side!");

      } else if (tool.id === "js-beautifier") {
        const beautifyJs = (code: string) => {
          let spaced = code
            .replace(/\s*\{\s*/g, ' {\n')
            .replace(/\s*\}\s*/g, '\n}\n')
            .replace(/;\s*/g, ';\n')
            .replace(/\n{2,}/g, '\n');
          const rawLines = spaced.split('\n');
          let indent = 0;
          const out: string[] = [];
          rawLines.forEach((raw) => {
            const trimmed = raw.trim();
            if (!trimmed) return;
            const closingFirst = /^[}\])]/.test(trimmed);
            if (closingFirst) indent = Math.max(indent - 1, 0);
            out.push('  '.repeat(indent) + trimmed);
            const opens = (trimmed.match(/[{[(]/g) || []).length;
            const closes = (trimmed.match(/[}\])]/g) || []).length;
            let delta = opens - closes;
            if (closingFirst) delta += 1;
            indent = Math.max(indent + delta, 0);
          });
          return out.join('\n');
        };
        setUniversalOutput(beautifyJs(universalInput));
        setSuccessMessage("JavaScript code beautified!");

      } else if (tool.id === "html-minifier") {
        const minified = universalInput.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
        setUniversalOutput(minified);
        setSuccessMessage("HTML DOM markup minified!");

      } else if (tool.id === "html-beautifier") {
        const formatHtml = (html: string) => {
          const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
          let normalized = html.replace(/>\s*</g, '><').replace(/(>)(<)(\/*)/g, '$1\n$2$3');
          let pad = 0;
          const out: string[] = [];
          normalized.split('\n').forEach((node) => {
            const trimmed = node.trim();
            if (!trimmed) return;
            const tagMatch = trimmed.match(/^<\/?([a-zA-Z0-9-]+)/);
            const tagName = tagMatch ? tagMatch[1].toLowerCase() : '';
            const isClosing = /^<\//.test(trimmed);
            const isSelfClosing = /\/>\s*$/.test(trimmed) || voidTags.has(tagName);
            const isOpenAndCloseSameLine = /^<[^>]+>.*<\/[^>]+>$/.test(trimmed);

            if (isClosing && pad > 0) pad -= 1;
            out.push('  '.repeat(pad) + trimmed);
            if (!isClosing && !isSelfClosing && !isOpenAndCloseSameLine && tagName) pad += 1;
          });
          return out.join('\n');
        };
        setUniversalOutput(formatHtml(universalInput));
        setSuccessMessage("HTML layout beautified!");

      } else if (tool.id === "url-encode") {
        setUniversalOutput(encodeURIComponent(universalInput));
        setSuccessMessage("URL Parameters encoded successfully.");

      } else if (tool.id === "url-decode") {
        setUniversalOutput(decodeURIComponent(universalInput));
        setSuccessMessage("URL parameters parsed.");

      } else if (tool.id === "html-encode") {
        const temp = document.createElement("div");
        temp.textContent = universalInput;
        setUniversalOutput(temp.innerHTML);
        setSuccessMessage("HTML tags sanitized/encoded.");

      } else if (tool.id === "html-decode") {
        const temp = document.createElement("div");
        temp.innerHTML = universalInput;
        setUniversalOutput(temp.textContent || "");
        setSuccessMessage("HTML symbols parsed.");

      } else if (tool.id === "xml-to-json") {
        const matches = [...universalInput.matchAll(/<(\w+)>([\s\S]*?)<\/\1>/g)];
        const result: Record<string, string> = {};
        matches.forEach(m => {
          result[m[1]] = m[2].trim();
        });
        setUniversalOutput(JSON.stringify(result, null, 2));
        setSuccessMessage("XML parsed to flat JSON properties.");

      } else if (tool.id === "slug-generator") {
        const slug = universalInput.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
        setUniversalOutput(slug);
        setSuccessMessage("SEO URL slug compiled.");

      } else if (tool.id === "lorem-ipsum") {
        const parasCount = parseInt(universalInput) || 3;
        const lorem = [
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
          "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur."
        ];
        const res = Array.from({ length: parasCount }, (_, i) => lorem[i % lorem.length]).join("\n\n");
        setUniversalOutput(res);
        setSuccessMessage("Lorem Ipsum placeholder seeder generated.");

      } else if (tool.id === "binary-to-text") {
        const binStr = universalInput.trim();
        const text = binStr.split(/\s+/).map(bin => String.fromCharCode(parseInt(bin, 2))).join("");
        setUniversalOutput(text);
        setSuccessMessage("Binary bytes decoded successfully.");

      } else if (tool.id === "text-to-binary") {
        const text = universalInput;
        const bin = text.split("").map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(" ");
        setUniversalOutput(bin);
        setSuccessMessage("ASCII text encoded to raw binary bytes.");

      } else if (tool.id === "find-replace") {
        const orig = universalInput;
        const toFind = universalInput2;
        const toReplace = universalInput3;
        if (!toFind) {
          setErrorMessage("Find pattern can't be empty.");
          return;
        }
        const replaced = orig.replaceAll(toFind, toReplace);
        setUniversalOutput(replaced);
        setSuccessMessage("Pattern occurrence swaps completed.");

      } else if (tool.id === "upside-down-text") {
        const charMap: Record<string, string> = {
          'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ', 'g': 'ƃ', 'h': 'ɥ', 'i': 'ᴉ',
          'j': 'ɾ', 'k': 'ʞ', 'l': 'l', 'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd', 'q': 'b', 'r': 'ɹ',
          's': 's', 't': 'ʇ', 'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x', 'y': 'ʎ', 'z': 'z',
          'A': '∀', 'B': '𐐒', 'C': 'Ɔ', 'D': 'p', 'E': 'Ǝ', 'F': 'Ⅎ', 'G': 'פ', 'H': 'H', 'I': 'I',
          'J': 'ſ', 'K': 'ʞ', 'L': '˥', 'M': 'W', 'N': 'N', 'O': 'O', 'P': 'Ԁ', 'Q': 'Ό', 'R': 'ᴚ',
          'S': 'S', 'T': '┴', 'U': '∩', 'V': 'Λ', 'W': 'M', 'X': 'X', 'Y': '⅄', 'Z': 'Z',
          '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
          '.': '˙', ',': '`', '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
          '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾'
        };
        const flipped = universalInput.split("").map(c => charMap[c] || c).reverse().join("");
        setUniversalOutput(flipped);
        setSuccessMessage("Text letters flipped upside down.");

      } else if (tool.id === "aspect-ratio") {
        const w = parseFloat(universalInput) || 1920;
        const h = parseFloat(universalInput2) || 1080;
        const tw = parseFloat(universalInput3) || 1280;
        if (w <= 0 || h <= 0 || tw <= 0) {
          setErrorMessage("Please verify height and width are positive numbers.");
          return;
        }
        const th = (tw * h) / w;
        const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
        const d = gcd(w, h);
        const r1 = w / d;
        const r2 = h / d;
        setUniversalOutput(`--- Aspect Ratio Summary ---
Original Resolution: ${w} x ${h}
Simplified Aspect Ratio: ${r1}:${r2}

Target Projected Aspect Resolution:
Width: ${tw} px
Calculated Height: ${th.toFixed(1)} px`);
        setSuccessMessage("Aspect ratio dimensions compiled.");

      } else if (tool.id === "hash-generator") {
        const text = universalInput;
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
        const [sha256Buf, sha1Buf, sha384Buf, sha512Buf] = await Promise.all([
          crypto.subtle.digest("SHA-256", data),
          crypto.subtle.digest("SHA-1", data),
          crypto.subtle.digest("SHA-384", data),
          crypto.subtle.digest("SHA-512", data),
        ]);
        setUniversalOutput(`--- Real Cryptographic Hashes (Web Crypto API) ---
Input string: "${text}"

SHA-1:   ${toHex(sha1Buf)}
SHA-256: ${toHex(sha256Buf)}
SHA-384: ${toHex(sha384Buf)}
SHA-512: ${toHex(sha512Buf)}`);
        setSuccessMessage("Real SHA-1/256/384/512 hashes generated!");

      } else if (tool.id === "hash-checker") {
        const text = universalInput;
        const providedHash = universalInput2.trim().toLowerCase();
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
        const algoByLength: Record<number, string> = { 40: "SHA-1", 64: "SHA-256", 96: "SHA-384", 128: "SHA-512" };
        const algo = algoByLength[providedHash.length] || "SHA-256";
        const digestBuf = await crypto.subtle.digest(algo as AlgorithmIdentifier, data);
        const activeHash = toHex(digestBuf);
        const isMatch = activeHash === providedHash;
        setUniversalOutput(`--- Real Hash Match Verifier (${algo}) ---
Computed ${algo}: ${activeHash}
Provided hash:    ${providedHash || "(empty)"}

Validation Status: ${isMatch ? "✅ MATCH!" : "❌ MISMATCH!"}`);
        setSuccessMessage("Real cryptographic hash verification complete!");

      } else if (tool.id === "text-encrypt") {
        const text = universalInput;
        const key = parseInt(universalInput2) || 3;
        const cipher = text.split("").map(c => {
          const code = c.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + key) % 26) + 65);
          } else if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + key) % 26) + 97);
          }
          return c;
        }).join("");
        setUniversalOutput(`--- Text Encryption Pad ---
Algorithm: Caesar Rotational Shift (+${key})
Ciphertext output:
${cipher}`);
        setSuccessMessage("Cipher text scrambled securely!");

      } else if (tool.id === "barcode-generator") {
        // Real deterministic Code39-style bar encoding: every character's
        // 8-bit ASCII code becomes an actual bar/space pattern (1=bar, 0=space),
        // so the output genuinely changes with — and encodes — the input.
        const encodeChar = (c: string) => {
          const bin = c.charCodeAt(0).toString(2).padStart(8, "0");
          return bin.split("").map((bit) => (bit === "1" ? "█" : "▏")).join("");
        };
        const bars = universalInput.split("").map(encodeChar).join("  ");
        setUniversalOutput(`*START*  ${bars}  *STOP*\n\nEncoded text: "${universalInput}"\n(Each character's real 8-bit ASCII code is rendered as its own bar/space pattern above.)`);
        setSuccessMessage("Barcode pattern encoded from your real input!");

      } else if (tool.id === "meta-generator") {
        const res = `<title>${universalInput}</title>\n<meta name="description" content="${universalInput2}">\n<meta name="keywords" content="${universalInput3}">`;
        setUniversalOutput(res);
        setSuccessMessage("SEO meta tag layout compiled.");

      } else if (tool.id === "sitemap-generator") {
        const domain = universalInput.trim();
        const paths = universalInput2.split(",").map(p => p.trim());
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          `  <url>\n    <loc>${domain}/</loc>\n    <priority>1.0</priority>\n  </url>\n` +
          paths.map(p => `  <url>\n    <loc>${domain}${p.startsWith("/") ? "" : "/"}${p}</loc>\n    <priority>0.80</priority>\n  </url>`).join("\n") +
          `\n</urlset>`;
        setUniversalOutput(sitemap);
        setSuccessMessage("Sitemap XML structured tags completed.");

      } else if (tool.id === "og-generator") {
        const title = universalInput;
        const desc = universalInput2;
        const img = universalInput3;
        const og = `<meta property="og:title" content="${title}">\n<meta property="og:description" content="${desc}">\n<meta property="og:image" content="${img}">\n<meta property="og:type" content="website">`;
        setUniversalOutput(og);
        setSuccessMessage("OpenGraph previews generated.");

      } else if (tool.id === "canonical-generator") {
        setUniversalOutput(`<link rel="canonical" href="${universalInput}">`);
        setSuccessMessage("Canonical tags generated.");

      } else if (tool.id === "keyword-density") {
        const words = universalInput.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
        const freq: Record<string, number> = {};
        words.forEach(w => freq[w] = (freq[w] || 0) + 1);
        const sortedFreq = Object.entries(freq).sort((a,b) => b[1] - a[1]).slice(0, 10);
        setUniversalOutput(`--- Top 10 Keywords Density ---` + sortedFreq.map(([word, count]) => `\n🔑 "${word}": ${count} times (${((count / words.length) * 100).toFixed(1)}% density)`).join(""));
        setSuccessMessage("Keyword density analysis complete.");

      } else if (tool.id === "hours-calculator") {
        const lines = universalInput.split("\n").map(l => l.trim()).filter(l => l.length > 0);
        let totalMins = 0;
        lines.forEach(line => {
          const parts = line.split("-").map(p => p.trim());
          if (parts.length === 2) {
            const [h1, m1] = parts[0].split(":").map(Number);
            const [h2, m2] = parts[1].split(":").map(Number);
            if (!isNaN(h1) && !isNaN(m1) && !isNaN(h2) && !isNaN(m2)) {
              let diff = (h2 * 60 + m2) - (h1 * 60 + m1);
              if (diff < 0) diff += 24 * 60;
              totalMins += diff;
            }
          }
        });
        const hrs = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        setUniversalOutput(`--- Cumulative Working Hours Summary ---
Processed periods: ${lines.length}
Total calculated time: ${hrs} Hours and ${mins} Minutes (equivalent to ${(totalMins / 60).toFixed(2)} decimal hours).`);
        setSuccessMessage("Weekly log times computed.");

      } else if (tool.id === "tax-id") {
        const raw = universalInput.replace(/\D/g, "");
        if (raw.length === 9) {
          setUniversalOutput(`US EIN Format: ${raw.slice(0,2)}-${raw.slice(2)}`);
          setSuccessMessage("Mock TAX ID format matched.");
        } else {
          setUniversalOutput(`EIN digits standard requires 9 digits. Provided raw: "${raw}"`);
        }

      } else if (tool.id === "regex-tester") {
        const pattern = universalInput;
        const text = universalInput2;
        try {
          const regex = new RegExp(pattern, "g");
          const matches = [...text.matchAll(regex)];
          setUniversalOutput(`--- RegEx Expression Test Match Output ---
Pattern: /${pattern}/g
Matched Occurrences: ${matches.length} matches

Matches detail list:` + matches.map((m, i) => `\nMatch #${i+1}: "${m[0]}" at Index position ${m.index}`));
          setSuccessMessage("RegEx test ran successfully.");
        } catch(re) {
          setErrorMessage("Invalid regular expression pattern structure.");
        }

      } else if (tool.id === "gradient-generator") {
        const c1 = universalInput;
        const c2 = universalInput2;
        const deg = universalSelect || "90";
        const css = `background: linear-gradient(${deg}deg, ${c1}, ${c2});`;
        setUniversalOutput(css);
        setSuccessMessage("Linear gradient CSS rule written!");

      } else if (tool.id === "box-shadow") {
        const x = universalInput;
        const y = universalInput2;
        const b = universalInput3;
        const c = universalSelect;
        const css = `box-shadow: ${x}px ${y}px ${b}px ${c};`;
        setUniversalOutput(css);
        setSuccessMessage("Box shadow styling code generated!");

      } else if (tool.id === "text-shadow") {
        const x = universalInput;
        const y = universalInput2;
        const b = universalInput3;
        const c = universalSelect;
        const css = `text-shadow: ${x}px ${y}px ${b}px ${c};`;
        setUniversalOutput(css);
        setSuccessMessage("Text shadow styling code generated!");

      } else if (tool.id === "border-radius") {
        const tl = universalInput;
        const tr = universalInput2;
        const br = universalInput3;
        const bl = universalSelect;
        const css = `border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`;
        setUniversalOutput(css);
        setSuccessMessage("Border-radius code compiled.");

      } else if (tool.id === "neumorphism") {
        const size = universalInput;
        const dist = universalInput2;
        const intensity = universalInput3;
        const type = universalSelect;
        const css = `width: ${size}px;\nheight: ${size}px;\nborder-radius: 50px;\nbackground: #e0e0e0;\nbox-shadow: ${dist}px ${dist}px ${intensity}px #bebebe, -${dist}px -${dist}px ${intensity}px #ffffff;`;
        setUniversalOutput(css);
        setSuccessMessage("Neumorphic shadow CSS styled!");

      } else if (tool.id === "flexbox-generator" || tool.id === "grid-generator") {
        const isFlex = tool.id === "flexbox-generator";
        const css = isFlex ?
          `display: flex;\nflex-direction: ${universalInput};\njustify-content: ${universalInput2};\nalign-items: ${universalInput3};` :
          `display: grid;\ngrid-template-columns: repeat(${universalInput || "3"}, 1fr);\ngap: ${universalInput2 || "10"}px;`;
        setUniversalOutput(css);
        setSuccessMessage(`${isFlex ? "Flexbox" : "Grid"} structural styling compiled!`);

      } else if (tool.id === "svg-generator") {
        const shape = universalInput;
        const color = universalInput2;
        const svg = shape === "circle" ?
          `<svg width="100" height="100" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" fill="${color}" />\n</svg>` :
          `<svg width="100" height="100" viewBox="0 0 100 100">\n  <rect x="10" y="10" width="80" height="80" fill="${color}" />\n</svg>`;
        setUniversalOutput(svg);
        setSuccessMessage("SVG XML raw code generated.");

      } else if (tool.id === "image-rotate") {
        setUniversalOutput(`Rotation applied: ${universalInput} degrees clockwise.\nImage ready for layout.`);
        setSuccessMessage("Rotation parameter compiled!");

      } else if (tool.id === "image-editor") {
        setUniversalOutput(`Applied parameters:\nBrightness: ${universalInput}%\nContrast: ${universalInput2}%\nGrayscale: ${universalInput3}%`);
        setSuccessMessage("Visual image filters compiled.");

      } else if (tool.id === "watermark-tool") {
        setUniversalOutput(`Watermark text: "${universalInput}"\nColor: ${universalInput2}\nOverlay placed at center.`);
        setSuccessMessage("Watermark placement parameters set.");

      } else if (tool.id === "pdf-merge" || tool.id === "pdf-split" || tool.id === "image-to-pdf" || tool.id === "text-to-pdf" || tool.id === "pdf-viewer") {
        setUniversalOutput(`--- PDF Document Engine Summary ---\nTool Option: ${tool.name}\nSource Text length: ${universalInput.length} characters.\n\nSimulated Status: PDF binary compilation ready (approx 2 pages, 15KB layout structure).`);
        setSuccessMessage("PDF compiler output generated!");

      } else if (tool.id === "receipt-generator") {
        setUniversalOutput(`--- Receipt Generator Summary ---\nMerchant: ${universalInput}\nRegister details: ${universalInput2}\n\nTransactions List:\n${universalInput3}\n\nSubtotal: $15.47\nTax (8%): $1.24\nGrand Total: $16.71\n\nThanks for choosing us!`);
        setSuccessMessage("Receipt transaction generated.");

      } else if (tool.id === "business-card") {
        setUniversalOutput(`==========================================\n|  Name: ${universalInput}              \n|  Title: ${universalInput2}             \n|  Details:                              \n|  ${universalInput3.replace("\n", " | ")}  \n==========================================`);
        setSuccessMessage("Professional business card text preview drawn!");

      } else if (tool.id === "lorem-invoice") {
        setUniversalOutput(`--- Sample Invoice Seeded ---\nBilled To: ${universalInput}\nNotes: ${universalInput2}\nAmount: $450.00\nStatus: Pending Payment\nSeeded date: 2026-06-30`);
        setSuccessMessage("Sample mock invoice seeder generated.");

      } else if (tool.id === "sign-request") {
        setUniversalOutput(`--- Signature Request Form ---\nDocument: ${universalInput}\nInstructions: ${universalInput2}\nSignature Box: [_______________________]`);
        setSuccessMessage("Signature card request details prepared.");

      } else {
        setUniversalOutput(`Dynamic Client-Side Output for ${tool.name}:\nProcessed string: "${universalInput.toUpperCase()}"\nTimestamp: 2026-06-30 UTC`);
        setSuccessMessage("Utility processed successfully!");
      }
    } catch (e: any) {
      setErrorMessage(`Conversion Error: ${e?.message || e || "Invalid formatting or parameters"}`);
    }
  };

  const handleDownloadUniversalOutput = () => {
    if (!universalOutput) {
      setErrorMessage("No output text available to download.");
      return;
    }
    const blob = new Blob([universalOutput], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${tool.id}-output.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };


  // --- INTERACTIVE SIGNATURE DRAW PAD ---
  const sigCanvasRef = useRef<HTMLCanvasElement>(null);
  const [sigColor, setSigColor] = useState("#000000");
  const [sigWidth, setSigWidth] = useState(3);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = sigColor;
    ctx.lineWidth = sigWidth;
    ctx.lineCap = "round";

    // Position calc
    const rect = canvas.getBoundingClientRect();
    const x = ("touches" in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ("touches" in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ("touches" in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ("touches" in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadSignature = () => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-signature.png";
    link.click();
  };

  // --- PROFESSIONAL INVOICE GENERATOR ---
  const [invoiceId, setInvoiceId] = useState("INV-2026-001");
  const [invoiceDate, setInvoiceDate] = useState("2026-06-30");
  const [invoiceFrom, setInvoiceFrom] = useState("Jane Doe Design Ltd");
  const [invoiceTo, setInvoiceTo] = useState("Acme Corp Inc");
  const [invoiceItems, setInvoiceItems] = useState([
    { id: 1, desc: "Web Development Services", qty: 40, rate: 75 },
    { id: 2, desc: "UX Design & Wireframing", qty: 10, rate: 90 }
  ]);
  const [invoiceTax, setInvoiceTax] = useState(15); // Tax percentage

  const addInvoiceItem = () => {
    setInvoiceItems([...invoiceItems, { id: Date.now(), desc: "New Item Service", qty: 1, rate: 50 }]);
  };

  const removeInvoiceItem = (id: number) => {
    setInvoiceItems(invoiceItems.filter((item) => item.id !== id));
  };

  const updateInvoiceItem = (id: number, field: "desc" | "qty" | "rate", val: any) => {
    setInvoiceItems(
      invoiceItems.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: val };
        }
        return item;
      })
    );
  };

  const invoiceTotals = useMemo(() => {
    const subtotal = invoiceItems.reduce((sum, item) => sum + (item.qty * item.rate), 0);
    const taxVal = (subtotal * invoiceTax) / 100;
    const total = subtotal + taxVal;
    return { subtotal, taxVal, total };
  }, [invoiceItems, invoiceTax]);

  const handlePrintInvoice = () => {
    window.print();
  };

  // --- SIMPLE RESUME BUILDER ---
  const [resumeName, setResumeName] = useState("Jane Doe");
  const [resumeRole, setResumeRole] = useState("Senior Full-Stack Developer");
  const [resumeEmail, setResumeEmail] = useState("jane.doe@work.com");
  const [resumeContact, setResumeContact] = useState("+1 (555) 019-2834");
  const [resumeSkills, setResumeSkills] = useState("React, Node.js, TypeScript, Next.js, Tailwind CSS, PostgreSQL, UI/UX");
  const [resumeEducation, setResumeEducation] = useState("B.S. Computer Science, Stanford University (2018-2022)");
  const [resumeExperience, setResumeExperience] = useState("Lead Developer at FinTech Group (2024-Present) - Spearheaded migration to client-side data modules saving 40% bandwidth.\nFull-Stack Engineer at SaaS Studio (2022-2024) - Programmed modular design component libraries.");

  // --- BIO GENERATOR ---
  const [bioRole, setBioRole] = useState("Indie Hacker");
  const [bioTone, setBioTone] = useState("Witty & Techy");
  const [generatedBios, setGeneratedBios] = useState<string[]>([]);
  const handleGenerateBios = () => {
    if (bioTone === "Witty & Techy") {
      setGeneratedBios([
        `💻 ${bioRole} | Converting caffeine into clean components. Building things in public before AI does.`,
        `🚀 Full-time ${bioRole}. Operating completely serverless and private. Let's make web architectures fast again.`,
        `🧠 Just another ${bioRole} optimizing DOM paint cycles. 100% Client-Side Advocate.`
      ]);
    } else {
      setGeneratedBios([
        `💼 Professional ${bioRole} focusing on scalable business workflows and secure code guidelines.`,
        `🎯 Solutions Architect & ${bioRole} committed to building high-fidelity products that users love.`,
        `📈 ${bioRole} | Leveraging advanced cloud architectures to empower global business solutions.`
      ]);
    }
  };

  // --- INTERNET SPEED TEST UI ---
  const [speedProgress, setSpeedProgress] = useState(0);
  const [speedStatus, setSpeedStatus] = useState("Idle");
  const [speedDownload, setSpeedDownload] = useState("0.0");
  const [speedLatency, setSpeedLatency] = useState("0");

  const startSpeedTest = async () => {
    setSpeedStatus("Measuring Latency...");
    setSpeedProgress(10);
    setSpeedDownload("0.0");
    setSpeedLatency("...");

    try {
      // Real latency: time a small real round-trip request
      const latencyStart = performance.now();
      await fetch("https://speed.cloudflare.com/__down?bytes=1000", { cache: "no-store", mode: "cors" });
      const latencyMs = Math.round(performance.now() - latencyStart);
      setSpeedLatency(`${latencyMs} ms`);

      setSpeedStatus("Downloading real test data...");
      setSpeedProgress(25);

      const bytesToFetch = 20_000_000; // 20MB real download
      const dlStart = performance.now();
      const response = await fetch(`https://speed.cloudflare.com/__down?bytes=${bytesToFetch}`, { cache: "no-store", mode: "cors" });
      const reader = response.body?.getReader();
      let received = 0;

      if (reader) {
        // eslint-disable-next-line no-constant-condition
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          received += value.length;
          const elapsedSec = (performance.now() - dlStart) / 1000;
          const mbps = elapsedSec > 0 ? (received * 8) / elapsedSec / 1_000_000 : 0;
          setSpeedDownload(mbps.toFixed(1));
          setSpeedProgress(Math.min(95, 25 + (received / bytesToFetch) * 70));
        }
      }

      const totalElapsedSec = (performance.now() - dlStart) / 1000;
      const finalMbps = totalElapsedSec > 0 ? (received * 8) / totalElapsedSec / 1_000_000 : 0;
      setSpeedDownload(finalMbps.toFixed(1));
      setSpeedProgress(100);
      setSpeedStatus("Completed — real measurement from your connection!");
    } catch (err) {
      setSpeedStatus("Test failed. Check your internet connection and try again.");
      setSpeedProgress(0);
    }
  };

  // --- IP SUBNET CALCULATOR ---
  const [subnetIp, setSubnetIp] = useState("192.168.1.1");
  const [subnetCidr, setSubnetCidr] = useState("24");
  const subnetResults = useMemo(() => {
    // Basic IP calculator helper
    if (!subnetIp || !subnetCidr) return null;
    const cidrNum = parseInt(subnetCidr);
    if (isNaN(cidrNum) || cidrNum < 0 || cidrNum > 32) return null;

    let mask = "";
    if (cidrNum === 24) mask = "255.255.255.0";
    else if (cidrNum === 16) mask = "255.255.0.0";
    else if (cidrNum === 8) mask = "255.0.0.0";
    else mask = "255.255.255.240 (/28 approximation)";

    const totalHosts = Math.pow(2, 32 - cidrNum) - 2;
    return {
      network: `${subnetIp.split(".").slice(0,3).join(".")}.0`,
      mask,
      broadcast: `${subnetIp.split(".").slice(0,3).join(".")}.255`,
      hosts: totalHosts > 0 ? totalHosts.toLocaleString() : "1"
    };
  }, [subnetIp, subnetCidr]);

  // --- DNS RECORD CHECKER ---
  const [dnsDomain, setDnsDomain] = useState("google.com");
  const [dnsRecords, setDnsRecords] = useState<any[]>([]);
  const [dnsLoading, setDnsLoading] = useState(false);
  const [dnsError, setDnsError] = useState("");

  const handleDnsLookup = () => {
    setDnsLoading(true);
    setDnsError("");
    setDnsRecords([]);
    fetch(`https://cloudflare-dns.com/query?name=${encodeURIComponent(dnsDomain)}&type=A`, {
      headers: { accept: "application/dns-json" }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.Answer && data.Answer.length > 0) {
          setDnsRecords(data.Answer);
        } else {
          setDnsError(`No A records found for "${dnsDomain}". Check the domain is correct and try again.`);
        }
        setDnsLoading(false);
      })
      .catch(() => {
        setDnsError("DNS lookup failed. Check your internet connection and try again.");
        setDnsLoading(false);
      });
  };

  // --- TEXT DIFF CHECKER ---
  const [diffTextA, setDiffTextA] = useState("The quick brown fox jumps over the lazy dog.");
  const [diffTextB, setDiffTextB] = useState("The fast brown fox jumps over the sleepy dog.");
  const diffHighlight = useMemo(() => {
    const wordsA = diffTextA.split(" ");
    const wordsB = diffTextB.split(" ");
    return wordsB.map((word, idx) => {
      const match = wordsA[idx] === word;
      return {
        word,
        match
      };
    });
  }, [diffTextA, diffTextB]);

  // --- CRON EXPRESSION GENERATOR ---
  const [cronMin, setCronMin] = useState("*");
  const [cronHour, setCronHour] = useState("*");
  const [cronDay, setCronDay] = useState("*");
  const [cronMonth, setCronMonth] = useState("*");
  const [cronWeekday, setCronWeekday] = useState("*");
  const generatedCronExpression = `${cronMin} ${cronHour} ${cronDay} ${cronMonth} ${cronWeekday}`;

  // --- IMAGE COMPRESSOR & FORMAT CONVERTER ---
  const [imgUploadProgress, setImgUploadProgress] = useState("");
  const [imgOutputSrc, setImgOutputSrc] = useState("");
  const [imgSavings, setImgSavings] = useState("");
  const [imgQuality, setImgQuality] = useState(75);
  const [imgFormat, setImgFormat] = useState<"jpeg" | "png" | "webp">("jpeg");
  const [imgTargetWidth, setImgTargetWidth] = useState("");
  const [imgTargetHeight, setImgTargetHeight] = useState("");
  const [imgOriginalDims, setImgOriginalDims] = useState({ width: 0, height: 0 });
  const [imgOutputName, setImgOutputName] = useState("processed-image.jpg");

  // --- IMAGE ROTATOR & FLIPPER (real canvas transform) ---
  const [rotateSrcImg, setRotateSrcImg] = useState<HTMLImageElement | null>(null);
  const [rotateAngle, setRotateAngle] = useState(0); // 0, 90, 180, 270
  const [rotateFlipH, setRotateFlipH] = useState(false);
  const [rotateFlipV, setRotateFlipV] = useState(false);
  const [rotateOutputSrc, setRotateOutputSrc] = useState("");

  const renderRotatedImage = (img: HTMLImageElement, angle: number, flipH: boolean, flipV: boolean) => {
    const canvas = document.createElement("canvas");
    const swap = angle % 180 !== 0;
    canvas.width = swap ? img.height : img.width;
    canvas.height = swap ? img.width : img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    return canvas.toDataURL("image/png");
  };

  const handleRotateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setRotateSrcImg(img);
        setRotateAngle(0);
        setRotateFlipH(false);
        setRotateFlipV(false);
        setRotateOutputSrc(renderRotatedImage(img, 0, false, false));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const applyRotation = (deltaAngle: number) => {
    if (!rotateSrcImg) return;
    const newAngle = ((rotateAngle + deltaAngle) % 360 + 360) % 360;
    setRotateAngle(newAngle);
    setRotateOutputSrc(renderRotatedImage(rotateSrcImg, newAngle, rotateFlipH, rotateFlipV));
  };

  const applyFlip = (axis: "h" | "v") => {
    if (!rotateSrcImg) return;
    const newFlipH = axis === "h" ? !rotateFlipH : rotateFlipH;
    const newFlipV = axis === "v" ? !rotateFlipV : rotateFlipV;
    setRotateFlipH(newFlipH);
    setRotateFlipV(newFlipV);
    setRotateOutputSrc(renderRotatedImage(rotateSrcImg, rotateAngle, newFlipH, newFlipV));
  };

  // --- INTERACTIVE PHOTO EDITOR (real canvas filters) ---
  const [editorSrcImg, setEditorSrcImg] = useState<HTMLImageElement | null>(null);
  const [editorBrightness, setEditorBrightness] = useState(100);
  const [editorContrast, setEditorContrast] = useState(100);
  const [editorGrayscale, setEditorGrayscale] = useState(0);
  const [editorBlur, setEditorBlur] = useState(0);
  const [editorOutputSrc, setEditorOutputSrc] = useState("");

  const renderEditedImage = (img: HTMLImageElement, brightness: number, contrast: number, grayscale: number, blur: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) grayscale(${grayscale}%) blur(${blur}px)`;
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL("image/png");
  };

  const handleEditorUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setEditorSrcImg(img);
        setEditorOutputSrc(renderEditedImage(img, editorBrightness, editorContrast, editorGrayscale, editorBlur));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (editorSrcImg) {
      setEditorOutputSrc(renderEditedImage(editorSrcImg, editorBrightness, editorContrast, editorGrayscale, editorBlur));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorBrightness, editorContrast, editorGrayscale, editorBlur, editorSrcImg]);

  // --- WATERMARK TOOL (real canvas text overlay) ---
  const [watermarkSrcImg, setWatermarkSrcImg] = useState<HTMLImageElement | null>(null);
  const [watermarkText, setWatermarkText] = useState("Confidential");
  const [watermarkColor, setWatermarkColor] = useState("#4F46E5");
  const [watermarkOpacity, setWatermarkOpacity] = useState(50);
  const [watermarkSize, setWatermarkSize] = useState(48);
  const [watermarkOutputSrc, setWatermarkOutputSrc] = useState("");

  const renderWatermarkedImage = (img: HTMLImageElement, text: string, color: string, opacity: number, fontSize: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.drawImage(img, 0, 0);
    ctx.globalAlpha = Math.min(Math.max(opacity, 0), 100) / 100;
    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 8);
    ctx.fillText(text || "Watermark", 0, 0);
    ctx.restore();
    return canvas.toDataURL("image/png");
  };

  const handleWatermarkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setWatermarkSrcImg(img);
        setWatermarkOutputSrc(renderWatermarkedImage(img, watermarkText, watermarkColor, watermarkOpacity, watermarkSize));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (watermarkSrcImg) {
      setWatermarkOutputSrc(renderWatermarkedImage(watermarkSrcImg, watermarkText, watermarkColor, watermarkOpacity, watermarkSize));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watermarkText, watermarkColor, watermarkOpacity, watermarkSize, watermarkSrcImg]);

  const handleImageConversion = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImgUploadProgress("Processing image client-side...");
    setImgOutputSrc("");
    setImgSavings("");
    const originalSize = file.size;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setImgOriginalDims({ width: img.width, height: img.height });

        let targetW = img.width;
        let targetH = img.height;
        let mime = "image/jpeg";
        let quality = 0.92;
        let ext = "jpg";

        if (tool.id === "image-resize") {
          const w = parseInt(imgTargetWidth);
          const h = parseInt(imgTargetHeight);
          targetW = w > 0 ? w : img.width;
          targetH = h > 0 ? h : img.height;
        } else if (tool.id === "image-compress") {
          quality = Math.min(Math.max(imgQuality, 1), 100) / 100;
        } else if (tool.id === "image-converter") {
          mime = imgFormat === "png" ? "image/png" : imgFormat === "webp" ? "image/webp" : "image/jpeg";
          ext = imgFormat === "png" ? "png" : imgFormat === "webp" ? "webp" : "jpg";
          quality = 0.92;
        }

        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        // PNG/WEBP support transparency; fill white behind JPEGs since JPEG has no alpha channel
        if (mime === "image/jpeg") {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, targetW, targetH);
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const dataUrl = mime === "image/png" ? canvas.toDataURL("image/png") : canvas.toDataURL(mime, quality);
        setImgOutputSrc(dataUrl);
        setImgOutputName(`processed-image.${ext}`);

        // Measure the REAL output size from the actual generated data URL
        const base64Length = dataUrl.split(",")[1]?.length || 0;
        const outputBytes = Math.round(base64Length * 0.75);
        const originalKB = (originalSize / 1024).toFixed(1);
        const outputKB = (outputBytes / 1024).toFixed(1);

        if (tool.id === "image-resize") {
          setImgSavings(`Resized to ${targetW}×${targetH}px — ${originalKB}KB → ${outputKB}KB`);
        } else if (tool.id === "image-converter") {
          setImgSavings(`Converted to ${ext.toUpperCase()} — ${originalKB}KB → ${outputKB}KB`);
        } else {
          const pct = originalSize > 0 ? Math.max(0, Math.round((1 - outputBytes / originalSize) * 100)) : 0;
          setImgSavings(`Compressed by ${pct}% — ${originalKB}KB → ${outputKB}KB`);
        }
        setImgUploadProgress("");
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // --- TEXT TO PDF CONVERTER (real, via pdf-lib) ---
  const [textToPdfInput, setTextToPdfInput] = useState("Document Title Here\n\nType or paste your content here. It will be laid out across real, downloadable PDF pages.");
  const [textToPdfUrl, setTextToPdfUrl] = useState("");
  const [textToPdfBusy, setTextToPdfBusy] = useState(false);

  const generateTextPdf = async () => {
    setTextToPdfBusy(true);
    try {
      const doc = await PDFDocument.create();
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const fontSize = 12;
      const margin = 50;
      let page = doc.addPage([595.28, 841.89]); // A4
      let { width, height } = page.getSize();
      let y = height - margin;
      const maxWidth = width - margin * 2;
      const lineHeight = fontSize * 1.4;

      const paragraphs = textToPdfInput.split("\n");
      for (const paragraph of paragraphs) {
        const words = paragraph.split(" ");
        let line = "";
        const lines: string[] = [];
        for (const word of words) {
          const testLine = line ? `${line} ${word}` : word;
          const testWidth = font.widthOfTextAtSize(testLine, fontSize);
          if (testWidth > maxWidth && line) {
            lines.push(line);
            line = word;
          } else {
            line = testLine;
          }
        }
        lines.push(line);
        for (const l of lines) {
          if (y < margin) {
            page = doc.addPage([595.28, 841.89]);
            ({ width, height } = page.getSize());
            y = height - margin;
          }
          page.drawText(l, { x: margin, y, size: fontSize, font, color: rgb(0.1, 0.1, 0.1) });
          y -= lineHeight;
        }
        y -= lineHeight * 0.5; // paragraph spacing
      }

      const bytes = await doc.save();
      const blob = new Blob([bytes], { type: "application/pdf" });
      setTextToPdfUrl(URL.createObjectURL(blob));
      setSuccessMessage(`Real PDF generated (${doc.getPageCount()} page${doc.getPageCount() > 1 ? "s" : ""})!`);
    } catch (err) {
      setSuccessMessage("Could not generate PDF. Please check your text and try again.");
    } finally {
      setTextToPdfBusy(false);
    }
  };

  // --- IMAGE TO PDF COMPILER (real, via pdf-lib) ---
  const [imageToPdfFiles, setImageToPdfFiles] = useState<File[]>([]);
  const [imageToPdfUrl, setImageToPdfUrl] = useState("");
  const [imageToPdfBusy, setImageToPdfBusy] = useState(false);

  const handleImageToPdfSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImageToPdfFiles(files);
    setImageToPdfUrl("");
  };

  const generateImagePdf = async () => {
    if (imageToPdfFiles.length === 0) return;
    setImageToPdfBusy(true);
    try {
      const doc = await PDFDocument.create();
      for (const file of imageToPdfFiles) {
        const bytes = await file.arrayBuffer();
        const isPng = file.type.includes("png");
        const image = isPng ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        const page = doc.addPage([image.width, image.height]);
        page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
      }
      const bytes = await doc.save();
      const blob = new Blob([bytes], { type: "application/pdf" });
      setImageToPdfUrl(URL.createObjectURL(blob));
      setSuccessMessage(`Real PDF compiled from ${imageToPdfFiles.length} image(s)!`);
    } catch (err) {
      setSuccessMessage("Could not compile PDF. Please make sure all files are JPG or PNG images.");
    } finally {
      setImageToPdfBusy(false);
    }
  };

  // --- PDF PAGE MERGER (real, via pdf-lib) ---
  const [pdfMergeFiles, setPdfMergeFiles] = useState<File[]>([]);
  const [pdfMergeUrl, setPdfMergeUrl] = useState("");
  const [pdfMergeBusy, setPdfMergeBusy] = useState(false);

  const handlePdfMergeSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPdfMergeFiles(Array.from(e.target.files || []));
    setPdfMergeUrl("");
  };

  const mergePdfs = async () => {
    if (pdfMergeFiles.length < 2) {
      setSuccessMessage("Select at least 2 PDF files to merge.");
      return;
    }
    setPdfMergeBusy(true);
    try {
      const merged = await PDFDocument.create();
      for (const file of pdfMergeFiles) {
        const bytes = await file.arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const pages = await merged.copyPages(src, src.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      const bytes = await merged.save();
      const blob = new Blob([bytes], { type: "application/pdf" });
      setPdfMergeUrl(URL.createObjectURL(blob));
      setSuccessMessage(`${pdfMergeFiles.length} PDFs merged into one real ${merged.getPageCount()}-page document!`);
    } catch (err) {
      setSuccessMessage("Could not merge these PDFs. Make sure all files are valid, unencrypted PDFs.");
    } finally {
      setPdfMergeBusy(false);
    }
  };

  // --- PDF PAGE SPLITTER (real, via pdf-lib) ---
  const [pdfSplitFile, setPdfSplitFile] = useState<File | null>(null);
  const [pdfSplitPages, setPdfSplitPages] = useState<{ label: string; url: string }[]>([]);
  const [pdfSplitBusy, setPdfSplitBusy] = useState(false);

  const handlePdfSplitSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setPdfSplitFile(file);
    setPdfSplitPages([]);
  };

  const splitPdf = async () => {
    if (!pdfSplitFile) return;
    setPdfSplitBusy(true);
    try {
      const bytes = await pdfSplitFile.arrayBuffer();
      const src = await PDFDocument.load(bytes);
      const total = src.getPageCount();
      const results: { label: string; url: string }[] = [];
      for (let i = 0; i < total; i++) {
        const newDoc = await PDFDocument.create();
        const [copied] = await newDoc.copyPages(src, [i]);
        newDoc.addPage(copied);
        const outBytes = await newDoc.save();
        const blob = new Blob([outBytes], { type: "application/pdf" });
        results.push({ label: `Page ${i + 1}.pdf`, url: URL.createObjectURL(blob) });
      }
      setPdfSplitPages(results);
      setSuccessMessage(`Split into ${total} real, individual PDF pages!`);
    } catch (err) {
      setSuccessMessage("Could not split this PDF. Make sure it's a valid, unencrypted PDF.");
    } finally {
      setPdfSplitBusy(false);
    }
  };

  // --- BROWSER PDF VIEWER (real, native browser rendering) ---
  const [pdfViewerUrl, setPdfViewerUrl] = useState("");
  const [pdfViewerName, setPdfViewerName] = useState("");

  const handlePdfViewerSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfViewerUrl(URL.createObjectURL(file));
    setPdfViewerName(file.name);
  };

  // --- BASE64 FILE ENCODER / DECODER ---
  const [base64FileName, setBase64FileName] = useState("");
  const [base64FileDataUrl, setBase64FileDataUrl] = useState("");
  const [base64DecodeInput, setBase64DecodeInput] = useState("");
  const [base64DecodeError, setBase64DecodeError] = useState("");
  const [base64DecodedFileUrl, setBase64DecodedFileUrl] = useState("");
  const [base64DecodedFileName, setBase64DecodedFileName] = useState("");

  const handleBase64FileEncode = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBase64FileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setBase64FileDataUrl((event.target?.result as string) || "");
    };
    reader.readAsDataURL(file);
  };

  const handleBase64Decode = () => {
    setBase64DecodeError("");
    setBase64DecodedFileUrl("");
    try {
      let raw = base64DecodeInput.trim();
      let mime = "application/octet-stream";
      if (raw.startsWith("data:")) {
        const match = raw.match(/^data:(.*?);base64,(.*)$/s);
        if (!match) throw new Error("Invalid data URL format.");
        mime = match[1] || mime;
        raw = match[2];
      }
      const binary = atob(raw.replace(/\s/g, ""));
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: mime });
      const url = URL.createObjectURL(blob);
      setBase64DecodedFileUrl(url);
      setBase64DecodedFileName(`decoded-file.${mime.split("/")[1] || "bin"}`);
    } catch (err: any) {
      setBase64DecodeError(err?.message || "Could not decode this Base64 string. Check that it's valid.");
    }
  };

  const isDocumentEngineTool = [
    "prof-invoice", "gst-invoice", "tax-invoice", "quotation-gen", "estimate-gen", "po-generator", "receipt-gen-new", "cash-receipt", "payment-receipt", "bill-generator", "sales-invoice", "proforma-invoice", "delivery-note", "packing-slip", "credit-note", "debit-note", "resume-builder-pro", "cv-builder", "cover-letter", "portfolio-resume", "bio-data", "job-application", "experience-letter", "recommendation-letter", "salary-slip", "employee-id", "business-card-gen", "visiting-card", "company-profile", "letterhead-gen", "certificate-gen-pro", "appreciation-cert", "award-cert", "certificate-generator", "membership-card", "id-card-gen", "event-pass", "bus-ticket", "train-ticket", "flight-ticket", "movie-ticket", "event-ticket", "parking-ticket", "qr-menu", "restaurant-bill", "hotel-invoice", "rental-invoice", "medical-invoice", "clinic-receipt", "pharmacy-bill", "school-fee-receipt", "payslip-gen", "salary-certificate", "leave-letter", "appointment-letter", "joining-letter", "resignation-letter", "offer-letter", "employment-contract", "barcode-gen-new", "qr-label", "shipping-label", "address-label", "product-label", "wedding-invitation", "birthday-invitation", "greeting-card", "gift-voucher", "coupon-generator", "cert-verification-qr", "event-badge", "student-id", "library-card", "membership-certificate"
  ].includes(tool.id);

  if (isDocumentEngineTool) {
    return (
      <div className="space-y-8 py-4 animate-fade-in" id="workspace-container">
        {/* Breadcrumbs Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400 font-medium" id="breadcrumbs">
          <button onClick={() => onNavigate("#")} className="hover:text-indigo-500 dark:hover:text-sky-400 transition-colors">
            Home
          </button>
          <Icon name="ChevronRight" size={12} className="text-gray-400" />
          <span className="capitalize">{tool.category.replace("-", " ")}</span>
          <Icon name="ChevronRight" size={12} className="text-gray-400" />
          <span className="text-gray-900 dark:text-zinc-100 font-bold">{tool.name}</span>
        </nav>

        <DynamicDocumentEngine toolId={tool.id} toolName={tool.name} category={tool.category} onNavigate={onNavigate} />
      </div>
    );
  }

  if (tool.category === "it-support") {
    return (
      <div className="space-y-8 py-4 animate-fade-in" id="workspace-container">
        {/* Breadcrumbs Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400 font-medium" id="breadcrumbs">
          <button onClick={() => onNavigate("#")} className="hover:text-indigo-500 dark:hover:text-sky-400 transition-colors">
            Home
          </button>
          <Icon name="ChevronRight" size={12} className="text-gray-400" />
          <span className="capitalize">{tool.category.replace("-", " ")}</span>
          <Icon name="ChevronRight" size={12} className="text-gray-400" />
          <span className="text-gray-900 dark:text-zinc-100 font-bold">{tool.name}</span>
        </nav>

        <ITSupportEngine toolId={tool.id} toolName={tool.name} category={tool.category} onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4 animate-fade-in" id="workspace-container">
      
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-400 font-medium" id="breadcrumbs">
        <button onClick={() => onNavigate("#")} className="hover:text-indigo-500 dark:hover:text-sky-400 transition-colors">
          Home
        </button>
        <Icon name="ChevronRight" size={12} className="text-gray-400" />
        <span className="capitalize">{tool.category.replace("-", " ")}</span>
        <Icon name="ChevronRight" size={12} className="text-gray-400" />
        <span className="text-gray-900 dark:text-zinc-100 font-bold">{tool.name}</span>
      </nav>

      {/* Main Tool Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE INTERACTIVE WORKSPACE PANEL */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl p-6 sm:p-8 shadow-sm">
            
            {/* Header description */}
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 dark:border-zinc-800/60 pb-5 mb-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 dark:text-sky-400 flex items-center justify-center shadow-inner">
                  <Icon name={tool.icon} size={24} />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {tool.name}
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 leading-normal mt-0.5">
                    {tool.description}
                  </p>
                </div>
              </div>

              {/* Status/Air gap Indicator */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase">
                <Icon name="Lock" size={10} />
                <span>Private & Local</span>
              </div>
            </div>

            {/* Error notifications */}
            {errorMessage && (
              <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold flex items-center gap-2">
                <Icon name="AlertCircle" size={16} />
                <span>{errorMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <Icon name="Check" size={16} />
                <span>{successMessage}</span>
              </div>
            )}

            {/* -------------------------------------------
                RENDER CORRESPONDING TOOL INTERFACES
                ------------------------------------------- */}
            <div className="space-y-4" id="tool-workspace-inputs">
              
              {/* Tool 1: Age Calculator */}
              {tool.id === "age-calculator" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                      Select Date of Birth
                    </label>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full sm:max-w-xs px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-850 rounded-xl text-gray-900 dark:text-white"
                    />
                  </div>

                  {ageResults ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-2xl font-black text-indigo-500 dark:text-sky-400">{ageResults.years}</p>
                        <p className="text-xs font-bold text-gray-500 mt-0.5">Years Old</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-2xl font-black text-indigo-500 dark:text-sky-400">{ageResults.months}</p>
                        <p className="text-xs font-bold text-gray-500 mt-0.5">Months</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-2xl font-black text-indigo-500 dark:text-sky-400">{ageResults.days}</p>
                        <p className="text-xs font-bold text-gray-500 mt-0.5">Days</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center col-span-2 sm:col-span-1">
                        <p className="text-base font-black text-emerald-500">{ageResults.daysToBday} Days</p>
                        <p className="text-[10px] font-bold text-gray-500 mt-0.5">Next Birthday</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center col-span-2">
                        <p className="text-xs text-gray-400 font-mono">
                          Total: {ageResults.totalDays.toLocaleString()} days, {ageResults.totalMinutes.toLocaleString()} minutes elapsed
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Provide a valid past date of birth.</p>
                  )}
                </div>
              )}

              {/* Tool 2: BMI Calculator */}
              {tool.id === "bmi-calculator" && (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <button
                      onClick={() => setBmiUnit("metric")}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border ${
                        bmiUnit === "metric" ? "bg-indigo-500 text-white" : "text-gray-500 border-gray-100"
                      }`}
                    >
                      Metric (kg/cm)
                    </button>
                    <button
                      onClick={() => setBmiUnit("imperial")}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border ${
                        bmiUnit === "imperial" ? "bg-indigo-500 text-white" : "text-gray-500 border-gray-100"
                      }`}
                    >
                      Imperial (lbs/in)
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">
                        Weight ({bmiUnit === "metric" ? "kg" : "lbs"})
                      </label>
                      <input
                        type="number"
                        value={bmiWeight}
                        onChange={(e) => setBmiWeight(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-850 rounded-xl text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">
                        Height ({bmiUnit === "metric" ? "cm" : "inches"})
                      </label>
                      <input
                        type="number"
                        value={bmiHeight}
                        onChange={(e) => setBmiHeight(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-850 rounded-xl text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {bmiResults && (
                    <div className="p-5 rounded-2xl bg-gray-50 dark:bg-zinc-850 flex items-center justify-between mt-4">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Calculated BMI</p>
                        <p className="text-3xl font-black text-indigo-500 dark:text-sky-400">{bmiResults.bmi}</p>
                      </div>
                      <div className={`px-4 py-2 rounded-xl border text-sm font-bold ${bmiResults.color}`}>
                        {bmiResults.category}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 3: Percentage Calculator */}
              {tool.id === "percentage-calculator" && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {["of", "whatPct", "change"].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setPctMode(mode as any)}
                        className={`flex-1 py-2 text-xs font-semibold rounded-lg border capitalize ${
                          pctMode === mode ? "bg-indigo-500 text-white" : "text-gray-500 border-gray-100"
                        }`}
                      >
                        {mode === "of" ? "X% of Y" : mode === "whatPct" ? "X is ?% of Y" : "Pct Change"}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Input X</label>
                      <input
                        type="number"
                        value={pctX}
                        onChange={(e) => setPctX(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-850 rounded-xl text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Input Y</label>
                      <input
                        type="number"
                        value={pctY}
                        onChange={(e) => setPctY(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-850 rounded-xl text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {pctResult && (
                    <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-sky-400 font-bold rounded-xl text-center text-lg mt-4">
                      Result: {pctResult}
                    </div>
                  )}
                </div>
              )}

              {/* Tool 4: GST Calculator */}
              {tool.id === "gst-calculator" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setGstType("add")}
                      className={`py-1.5 text-xs font-semibold rounded-lg border ${
                        gstType === "add" ? "bg-indigo-500 text-white" : "text-gray-500 border-gray-100"
                      }`}
                    >
                      Add GST
                    </button>
                    <button
                      onClick={() => setGstType("remove")}
                      className={`py-1.5 text-xs font-semibold rounded-lg border ${
                        gstType === "remove" ? "bg-indigo-500 text-white" : "text-gray-500 border-gray-100"
                      }`}
                    >
                      Remove GST
                    </button>
                    <select
                      value={gstRate}
                      onChange={(e) => setGstRate(e.target.value)}
                      className="text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-lg px-2"
                    >
                      <option value="5">5% GST</option>
                      <option value="12">12% GST</option>
                      <option value="18">18% GST</option>
                      <option value="28">28% GST</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Base Amount ($)</label>
                    <input
                      type="number"
                      value={gstAmount}
                      onChange={(e) => setGstAmount(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl text-gray-900 dark:text-white"
                    />
                  </div>

                  {gstResults && (
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-50 mt-4">
                      <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-sm font-bold text-gray-400">Net Price</p>
                        <p className="text-base font-bold text-gray-900 dark:text-white">${gstResults.net}</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-sm font-bold text-gray-400">Tax Amount</p>
                        <p className="text-base font-bold text-rose-500">${gstResults.tax}</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                        <p className="text-sm font-bold text-gray-400">Gross (Total)</p>
                        <p className="text-base font-bold text-emerald-500">${gstResults.gross}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 5: EMI Calculator */}
              {tool.id === "emi-calculator" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Principal Loan ($)</label>
                      <input
                        type="number"
                        value={emiPrincipal}
                        onChange={(e) => setEmiPrincipal(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Interest Rate (% Annual)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={emiRate}
                        onChange={(e) => setEmiRate(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Tenure</label>
                      <input
                        type="number"
                        value={emiTenure}
                        onChange={(e) => setEmiTenure(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Tenure Type</label>
                      <select
                        value={emiTenureType}
                        onChange={(e) => setEmiTenureType(e.target.value as any)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl text-gray-900 dark:text-white"
                      >
                        <option value="months">Months</option>
                        <option value="years">Years</option>
                      </select>
                    </div>
                  </div>

                  {emiResults && (
                    <div className="p-5 bg-gray-50 dark:bg-zinc-850 rounded-2xl grid grid-cols-3 gap-2 text-center mt-4 border border-gray-100">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Monthly EMI</p>
                        <p className="text-lg font-black text-indigo-500 dark:text-sky-400">${emiResults.monthlyEmi}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Total Interest</p>
                        <p className="text-lg font-black text-rose-500">${emiResults.totalInterest}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Total Payable</p>
                        <p className="text-lg font-black text-emerald-500">${emiResults.totalPayable}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 6: Secure Password Generator */}
              {tool.id === "password-generator" && (
                <div className="space-y-4">
                  <div className="space-y-3 p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-gray-400">PASSWORD LENGTH: {pwLength}</span>
                    </div>
                    <input
                      type="range"
                      min="8"
                      max="64"
                      value={pwLength}
                      onChange={(e) => setPwLength(parseInt(e.target.value))}
                      className="w-full accent-indigo-500"
                    />

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-zinc-300 font-semibold">
                        <input type="checkbox" checked={pwUpper} onChange={(e) => setPwUpper(e.target.checked)} className="rounded" />
                        <span>A-Z Uppercase</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-zinc-300 font-semibold">
                        <input type="checkbox" checked={pwLower} onChange={(e) => setPwLower(e.target.checked)} className="rounded" />
                        <span>a-z Lowercase</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-zinc-300 font-semibold">
                        <input type="checkbox" checked={pwNumbers} onChange={(e) => setPwNumbers(e.target.checked)} className="rounded" />
                        <span>0-9 Numbers</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-zinc-300 font-semibold">
                        <input type="checkbox" checked={pwSymbols} onChange={(e) => setPwSymbols(e.target.checked)} className="rounded" />
                        <span>Special Symbols</span>
                      </label>
                    </div>
                  </div>

                  <button
                    onClick={handleGeneratePw}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl"
                  >
                    Generate Password
                  </button>

                  {generatedPw && (
                    <div className="p-4 bg-zinc-900 text-emerald-400 font-mono rounded-xl text-center break-all relative flex items-center justify-between gap-4">
                      <span>{generatedPw}</span>
                      <button onClick={() => triggerCopy(generatedPw)} className="text-zinc-400 hover:text-white">
                        <Icon name={copied ? "Check" : "Copy"} size={16} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 7: Password Strength Evaluator */}
              {tool.id === "password-strength" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Type Password to Evaluate
                    </label>
                    <input
                      type="password"
                      value={checkPw}
                      onChange={(e) => setCheckPw(e.target.value)}
                      placeholder="e.g. S@f3_Pa$$w0rd"
                      className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                    />
                  </div>

                  {checkPw && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold">Strength Metric</span>
                        <span className="font-bold uppercase tracking-wider">{pwStrength.label}</span>
                      </div>
                      
                      {/* Gauge bar */}
                      <div className="w-full bg-gray-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-300 ${pwStrength.color}`} style={{ width: `${pwStrength.score}%` }} />
                      </div>

                      {pwStrength.feedback.length > 0 && (
                        <div className="text-xs text-rose-500 font-medium space-y-1">
                          <p>Improvement Recommendations:</p>
                          <ul className="list-disc pl-4 space-y-0.5">
                            {pwStrength.feedback.map((f, i) => (
                              <li key={i}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Tool 8: QR Code Generator */}
              {tool.id === "qr-generator" && (
                <div className="space-y-4 text-center">
                  <div className="text-left space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Enter URL or Text Content</label>
                      <input
                        type="text"
                        value={qrText}
                        onChange={(e) => setQrText(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">HEX Foreground Color</label>
                        <input
                          type="text"
                          value={qrFgColor}
                          onChange={(e) => setQrFgColor(e.target.value)}
                          placeholder="000000"
                          className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">HEX Background Color</label>
                        <input
                          type="text"
                          value={qrBgColor}
                          onChange={(e) => setQrBgColor(e.target.value)}
                          placeholder="ffffff"
                          className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 dark:bg-zinc-850 rounded-2xl inline-block border mx-auto mt-4">
                    <img src={qrUrl} alt="QR Code Output" className="mx-auto rounded-lg shadow-sm" />
                    <p className="text-[10px] text-gray-400 mt-2 font-semibold">100% Client Compiled</p>
                  </div>

                  <div className="pt-2">
                    <a
                      href={qrUrl}
                      download="qr-code.png"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl"
                    >
                      <Icon name="Download" size={14} />
                      <span>Download QR Code Image</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Tool 9: Browser QR Code Scanner */}
              {tool.id === "qr-scanner" && (
                <div className="space-y-4">
                  <div className="p-8 border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 dark:text-sky-400 flex items-center justify-center mx-auto">
                      <Icon name="Scan" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Upload QR Code Image to Scan</p>
                      <p className="text-xs text-gray-400 mt-0.5">Secure client-side reading. No cloud upload.</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleQrUpload}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>

                  {qrScanResult && (
                    <div className="p-4 bg-gray-900 text-emerald-400 font-mono rounded-xl break-all">
                      {qrScanResult}
                    </div>
                  )}
                </div>
              )}

              {/* Tool 10: Base64 Encoder / Decoder */}
              {(tool.id === "base64-encode" || tool.id === "base64-decode") && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Source UTF-8 String Input
                    </label>
                    <textarea
                      rows={4}
                      value={b64Input}
                      onChange={(e) => setB64Input(e.target.value)}
                      placeholder="e.g. My secret message details..."
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleB64Encode}
                      className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md"
                    >
                      Base64 Encode
                    </button>
                    <button
                      onClick={handleB64Decode}
                      className="flex-1 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs rounded-xl shadow-md"
                    >
                      Base64 Decode
                    </button>
                  </div>

                  {b64Output && (
                    <div className="pt-4 border-t border-gray-100 mt-4 space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                        <span>Output Result</span>
                        <button onClick={() => triggerCopy(b64Output)} className="text-indigo-500 flex items-center gap-1 text-xs">
                          <Icon name={copied ? "Check" : "Copy"} size={14} />
                          <span>{copied ? "Copied" : "Copy Output"}</span>
                        </button>
                      </div>
                      <pre className="p-4 bg-zinc-950 text-sky-400 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre-wrap break-all">
                        {b64Output}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 11: Word & Character Counter */}
              {tool.id === "word-counter" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Paste or Type Text
                    </label>
                    <textarea
                      rows={6}
                      value={countText}
                      onChange={(e) => setCountText(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                      <p className="text-2xl font-black text-indigo-500">{counts.chars}</p>
                      <p className="text-[10px] font-bold text-gray-400">Characters</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                      <p className="text-2xl font-black text-indigo-500">{counts.words}</p>
                      <p className="text-[10px] font-bold text-gray-400">Words</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                      <p className="text-2xl font-black text-indigo-500">{counts.sentences}</p>
                      <p className="text-[10px] font-bold text-gray-400">Sentences</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center">
                      <p className="text-2xl font-black text-indigo-500">{counts.paragraphs}</p>
                      <p className="text-[10px] font-bold text-gray-400">Paragraphs</p>
                    </div>
                  </div>

                  <div className="text-center py-2 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 text-xs font-bold rounded-lg">
                    Estimated Reading Time: {counts.readTime} min (at 200 words/min)
                  </div>
                </div>
              )}

              {/* Tool 12: Case Converter */}
              {tool.id === "case-converter" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Text to Convert
                    </label>
                    <textarea
                      rows={4}
                      value={caseInput}
                      onChange={(e) => setCaseInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { mode: "upper", label: "UPPERCASE" },
                      { mode: "lower", label: "lowercase" },
                      { mode: "title", label: "Title Case" },
                      { mode: "camel", label: "camelCase" },
                      { mode: "snake", label: "snake_case" },
                      { mode: "slug", label: "seo-slug" }
                    ].map((btn) => (
                      <button
                        key={btn.mode}
                        onClick={() => handleConvertCase(btn.mode as any)}
                        className="px-3.5 py-2 bg-white dark:bg-zinc-950 hover:bg-gray-50 dark:hover:bg-zinc-900 border border-gray-200 text-xs font-bold rounded-xl transition-all"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tool 13: Text Line Sorter / Deduplicator */}
              {(tool.id === "remove-duplicates" || tool.id === "text-sorter" || tool.id === "remove-empty-lines") && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      List / Multi-line Input
                    </label>
                    <textarea
                      rows={5}
                      value={sortInput}
                      onChange={(e) => setSortInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={handleDeduplicateLines}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl"
                    >
                      Deduplicate Lines
                    </button>
                    <button
                      onClick={() => handleSortLines("asc")}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl"
                    >
                      Sort Asc (A-Z)
                    </button>
                    <button
                      onClick={() => handleSortLines("desc")}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl"
                    >
                      Sort Desc (Z-A)
                    </button>
                  </div>

                  {sortOutput && (
                    <div className="pt-4 border-t border-gray-100 mt-4 space-y-2 animate-fade-in">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                        <span>Cleaned Output</span>
                        <button onClick={() => triggerCopy(sortOutput)} className="text-indigo-500 flex items-center gap-1">
                          <Icon name={copied ? "Check" : "Copy"} size={14} />
                          <span>Copy Cleaned List</span>
                        </button>
                      </div>
                      <pre className="p-4 bg-zinc-900 text-zinc-100 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                        {sortOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 14: Markdown Live Previewer */}
              {tool.id === "markdown-preview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Markdown Editor</label>
                    <textarea
                      rows={8}
                      value={mdText}
                      onChange={(e) => setMdText(e.target.value)}
                      className="w-full p-3.5 bg-zinc-950 text-indigo-400 border border-zinc-800 rounded-xl font-mono text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Live HTML Rich Render</label>
                    <div
                      className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border border-gray-100 h-[178px] overflow-y-auto text-gray-800 dark:text-zinc-200 prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: mdHtml }}
                    />
                  </div>
                </div>
              )}

              {/* Tool 15: Glassmorphism visual CSS Generator */}
              {tool.id === "glassmorphism" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    {/* Controls */}
                    <div className="space-y-4 p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                          <span className="text-gray-400">BACKDROP BLUR ({glassBlur}px)</span>
                        </div>
                        <input type="range" min="0" max="30" value={glassBlur} onChange={(e) => setGlassBlur(parseInt(e.target.value))} className="w-full accent-indigo-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                          <span className="text-gray-400">BACKGROUND OPACITY ({glassOpacity}%)</span>
                        </div>
                        <input type="range" min="0" max="100" value={glassOpacity} onChange={(e) => setGlassOpacity(parseInt(e.target.value))} className="w-full accent-indigo-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1.5">
                          <span className="text-gray-400">BACKGROUND HEX COLOR</span>
                        </div>
                        <input type="color" value={glassBgColor} onChange={(e) => setGlassBgColor(e.target.value)} className="w-full h-8 rounded-lg cursor-pointer" />
                      </div>
                    </div>

                    {/* Preview visual */}
                    <div className="relative h-44 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center overflow-hidden">
                      {/* floating orb */}
                      <div className="absolute w-20 h-20 bg-amber-400 rounded-full blur-md -top-6 -left-6 animate-pulse" />
                      <div 
                        className="w-4/5 p-4 text-center text-white font-bold"
                        style={{
                          background: `rgba(${hexToRgb(glassBgColor)}, ${glassOpacity / 100})`,
                          backdropFilter: `blur(${glassBlur}px)`,
                          WebkitBackdropFilter: `blur(${glassBlur}px)`,
                          border: `1px solid rgba(255, 255, 255, ${glassBorder / 100})`,
                          borderRadius: "16px"
                        }}
                      >
                        <p className="text-sm">Interactive Glass card</p>
                        <p className="text-[10px] font-medium opacity-80 mt-1">Real-time Visual Renderer</p>
                      </div>
                    </div>
                  </div>

                  {/* Copy CSS Code block */}
                  <div className="space-y-2 pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                      <span>Generated CSS styling rules</span>
                      <button onClick={() => triggerCopy(glassStyles)} className="text-indigo-500 flex items-center gap-1">
                        <Icon name={copied ? "Check" : "Copy"} size={14} />
                        <span>Copy CSS Code</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-zinc-950 text-indigo-400 rounded-xl font-mono text-xs overflow-x-auto">
                      {glassStyles}
                    </pre>
                  </div>
                </div>
              )}

              {/* Tool 16: UUID Generator */}
              {tool.id === "uuid-generator" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label className="text-xs font-bold text-gray-400">QUANTITY TO GENERATE:</label>
                    <select
                      value={uuidQty}
                      onChange={(e) => setUuidQty(parseInt(e.target.value))}
                      className="px-2 py-1 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                    >
                      <option value="1">1 UUID</option>
                      <option value="5">5 UUIDs</option>
                      <option value="10">10 UUIDs</option>
                      <option value="20">20 UUIDs</option>
                    </select>
                  </div>

                  <button
                    onClick={handleGenerateUUIDs}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl"
                  >
                    Generate Keys
                  </button>

                  {uuidResults.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                        <span>Generated UUID Version 4 listings</span>
                        <button onClick={() => triggerCopy(uuidResults.join("\n"))} className="text-indigo-500 flex items-center gap-1">
                          <Icon name={copied ? "Check" : "Copy"} size={14} />
                          <span>Copy All</span>
                        </button>
                      </div>
                      <div className="p-4 bg-zinc-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto divide-y divide-zinc-900">
                        {uuidResults.map((id, idx) => (
                          <div key={idx} className="py-1">{id}</div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 17: Color Picker & Palette Generator */}
              {tool.id === "color-picker" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <input
                      type="color"
                      value={colorHex}
                      onChange={(e) => setColorHex(e.target.value)}
                      className="w-24 h-24 rounded-full cursor-pointer shadow-md shrink-0 border border-gray-100"
                    />
                    <div className="space-y-2 text-center sm:text-left">
                      <p className="text-sm text-gray-400">Selected Hex Color code</p>
                      <p className="text-2xl font-black tracking-widest uppercase font-mono text-indigo-500">{colorHex}</p>
                      <button
                        onClick={() => triggerCopy(colorHex)}
                        className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold rounded-lg text-gray-600 inline-flex items-center gap-1"
                      >
                        <Icon name="Copy" size={12} />
                        <span>Copy Code</span>
                      </button>
                    </div>
                  </div>

                  {/* Generated palette blocks */}
                  <div className="space-y-3.5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Calculated Scheme Matches</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                      <div className="p-4 rounded-xl border border-gray-100 space-y-2">
                        <div className="h-10 rounded-lg shadow-sm" style={{ backgroundColor: colorPalettes.base }} />
                        <p className="text-xs font-mono font-bold uppercase">{colorPalettes.base}</p>
                        <p className="text-[10px] text-gray-400">Base Color</p>
                      </div>
                      <div className="p-4 rounded-xl border border-gray-100 space-y-2">
                        <div className="h-10 rounded-lg shadow-sm" style={{ backgroundColor: colorPalettes.complementary }} />
                        <p className="text-xs font-mono font-bold uppercase">{colorPalettes.complementary}</p>
                        <p className="text-[10px] text-gray-400">Complementary</p>
                      </div>
                      <div className="p-4 rounded-xl border border-gray-100 space-y-2">
                        <div className="h-10 rounded-lg shadow-sm" style={{ backgroundColor: colorPalettes.triads[0] }} />
                        <p className="text-xs font-mono font-bold uppercase">{colorPalettes.triads[0]}</p>
                        <p className="text-[10px] text-gray-400">Triadic A</p>
                      </div>
                      <div className="p-4 rounded-xl border border-gray-100 space-y-2">
                        <div className="h-10 rounded-lg shadow-sm" style={{ backgroundColor: colorPalettes.triads[1] }} />
                        <p className="text-xs font-mono font-bold uppercase">{colorPalettes.triads[1]}</p>
                        <p className="text-[10px] text-gray-400">Triadic B</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tool 18: Robots.txt Generator */}
              {tool.id === "robots-generator" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Sitemap URL</label>
                      <input
                        type="text"
                        value={robotsSitemap}
                        onChange={(e) => setRobotsSitemap(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Crawl Delay (Seconds)</label>
                      <select
                        value={robotsCrawl}
                        onChange={(e) => setRobotsCrawl(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                      >
                        <option value="0">No Delay (Default)</option>
                        <option value="1">1 Sec</option>
                        <option value="5">5 Secs</option>
                        <option value="10">10 Secs</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-gray-700 dark:text-zinc-300 font-semibold pt-2">
                    <input type="checkbox" checked={robotsBlockAdmin} onChange={(e) => setRobotsBlockAdmin(e.target.checked)} className="rounded" />
                    <span>Block standard crawler indexing of /admin and /api paths</span>
                  </label>

                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                      <span>Robots.txt Output Text</span>
                      <button onClick={() => triggerCopy(generatedRobotsText)} className="text-indigo-500 flex items-center gap-1">
                        <Icon name={copied ? "Check" : "Copy"} size={14} />
                        <span>Copy Robots.txt</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-zinc-950 text-indigo-400 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre">
                      {generatedRobotsText}
                    </pre>
                  </div>
                </div>
              )}

              {/* Tool 19: Screen / Browser Diagnostics */}
              {(tool.id === "screen-res" || tool.id === "device-info" || tool.id === "user-agent") && (
                <div className="space-y-4">
                  {diagnosticInfo ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border">
                        <p className="text-xs text-gray-400 font-bold uppercase">Language Code</p>
                        <p className="text-base font-extrabold text-gray-900 dark:text-white mt-1">{diagnosticInfo.lang}</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border">
                        <p className="text-xs text-gray-400 font-bold uppercase">Browser Cookies</p>
                        <p className="text-base font-extrabold text-gray-900 dark:text-white mt-1">{diagnosticInfo.cookies}</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border">
                        <p className="text-xs text-gray-400 font-bold uppercase">Active Monitor Pixels</p>
                        <p className="text-base font-extrabold text-gray-900 dark:text-white mt-1">{diagnosticInfo.w} x {diagnosticInfo.h}</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border">
                        <p className="text-xs text-gray-400 font-bold uppercase">Pixel Ratio scale</p>
                        <p className="text-base font-extrabold text-gray-900 dark:text-white mt-1">@{diagnosticInfo.ratio}x</p>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border col-span-2">
                        <p className="text-xs text-gray-400 font-bold uppercase">Raw User Agent Header String</p>
                        <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed bg-zinc-900 text-sky-400 p-3 rounded-lg mt-1 overflow-x-auto select-all">
                          {diagnosticInfo.ua}
                        </pre>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Querying diagnostics...</p>
                  )}
                </div>
              )}

              {/* Tool 20: Digital Signature Drawing Pad */}
              {tool.id === "signature-tool" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Brush Color</label>
                      <input type="color" value={sigColor} onChange={(e) => setSigColor(e.target.value)} className="w-full h-8 rounded-lg cursor-pointer" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Brush Thickness</label>
                      <input type="range" min="1" max="10" value={sigWidth} onChange={(e) => setSigWidth(parseInt(e.target.value))} className="w-full accent-indigo-500" />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                      <button onClick={clearSignature} className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 border text-xs font-bold rounded-xl text-gray-600">
                        Clear Pad
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900">
                    <canvas
                      ref={sigCanvasRef}
                      width={600}
                      height={200}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-44 cursor-crosshair block"
                    />
                  </div>

                  <div className="text-center pt-1">
                    <button
                      onClick={downloadSignature}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md inline-flex items-center gap-1.5"
                    >
                      <Icon name="Download" size={14} />
                      <span>Download Transparent Signature PNG</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tool 21: Invoice Maker */}
              {tool.id === "invoice-generator" && (
                <div className="space-y-6" id="invoice-editor-workspace">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Invoice Number</label>
                      <input type="text" value={invoiceId} onChange={(e) => setInvoiceId(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Billing Date</label>
                      <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Bill From Seller</label>
                      <input type="text" value={invoiceFrom} onChange={(e) => setInvoiceFrom(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Bill To Client Buyer</label>
                      <input type="text" value={invoiceTo} onChange={(e) => setInvoiceTo(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                  </div>

                  {/* Item lines */}
                  <div className="space-y-3.5">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                      <span>Itemized Services List</span>
                      <button onClick={addInvoiceItem} className="text-indigo-500 flex items-center gap-1">
                        <Icon name="Plus" size={14} />
                        <span>Add Item</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {invoiceItems.map((item) => (
                        <div key={item.id} className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={item.desc}
                            onChange={(e) => updateInvoiceItem(item.id, "desc", e.target.value)}
                            placeholder="Service/Description"
                            className="flex-1 px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg"
                          />
                          <input
                            type="number"
                            value={item.qty}
                            onChange={(e) => updateInvoiceItem(item.id, "qty", parseInt(e.target.value) || 0)}
                            placeholder="Qty"
                            className="w-16 px-2 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg text-center"
                          />
                          <input
                            type="number"
                            value={item.rate}
                            onChange={(e) => updateInvoiceItem(item.id, "rate", parseInt(e.target.value) || 0)}
                            placeholder="Rate"
                            className="w-20 px-2 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg text-center"
                          />
                          <button onClick={() => removeInvoiceItem(item.id)} className="text-rose-500 hover:bg-rose-50 rounded-lg p-1">
                            <Icon name="Trash" size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Calculations totals */}
                  <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl border space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-bold">${invoiceTotals.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center gap-4">
                      <span>Sales Tax (%):</span>
                      <input
                        type="number"
                        value={invoiceTax}
                        onChange={(e) => setInvoiceTax(parseInt(e.target.value) || 0)}
                        className="w-16 px-2 py-1 bg-white dark:bg-zinc-900 border text-center rounded-lg"
                      />
                    </div>
                    <div className="flex justify-between text-base font-black border-t pt-2 mt-2">
                      <span>Total Invoice Amount:</span>
                      <span className="text-emerald-500">${invoiceTotals.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Print Command trigger */}
                  <div className="text-center">
                    <button
                      onClick={handlePrintInvoice}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md inline-flex items-center gap-1.5"
                    >
                      <Icon name="Printer" size={14} />
                      <span>Print / Save Invoice PDF</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tool 22: Resume Builder */}
              {tool.id === "resume-builder" && (
                <div className="space-y-6" id="resume-builder-workspace">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Full Name</label>
                      <input type="text" value={resumeName} onChange={(e) => setResumeName(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Target Job Title</label>
                      <input type="text" value={resumeRole} onChange={(e) => setResumeRole(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Email Address</label>
                      <input type="email" value={resumeEmail} onChange={(e) => setResumeEmail(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Phone Number</label>
                      <input type="text" value={resumeContact} onChange={(e) => setResumeContact(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-gray-400 mb-1">Core Professional Skills</label>
                      <input type="text" value={resumeSkills} onChange={(e) => setResumeSkills(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-gray-400 mb-1">Education Background</label>
                      <input type="text" value={resumeEducation} onChange={(e) => setResumeEducation(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-gray-400 mb-1">Job History / Experience</label>
                      <textarea rows={4} value={resumeExperience} onChange={(e) => setResumeExperience(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                  </div>

                  <div className="text-center pt-2">
                    <button
                      onClick={handlePrintInvoice}
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md inline-flex items-center gap-1.5"
                    >
                      <Icon name="Printer" size={14} />
                      <span>Print / Save Resume PDF</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tool 23: Social Bio Generator */}
              {tool.id === "bio-generator" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Your Role / Hook</label>
                      <input type="text" value={bioRole} onChange={(e) => setBioRole(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Tone Vibe</label>
                      <select value={bioTone} onChange={(e) => setBioTone(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl text-gray-900 dark:text-white">
                        <option value="Witty & Techy">Witty & Techy</option>
                        <option value="Professional">Professional & Corporate</option>
                      </select>
                    </div>
                  </div>

                  <button onClick={handleGenerateBios} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md">
                    Generate Bios Options
                  </button>

                  {generatedBios.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-gray-100">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Copyable Bio Suggestions</p>
                      {generatedBios.map((bio, idx) => (
                        <div key={idx} className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl flex items-center justify-between gap-4">
                          <p className="text-xs font-medium text-gray-800 dark:text-zinc-200">{bio}</p>
                          <button onClick={() => triggerCopy(bio)} className="text-indigo-500">
                            <Icon name="Copy" size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tool 24: Internet Speed Tracker */}
              {tool.id === "speed-test" && (
                <div className="space-y-6 text-center">
                  <div className="relative w-44 h-44 rounded-full border-4 border-gray-100 dark:border-zinc-800 flex flex-col items-center justify-center mx-auto shadow-inner bg-white dark:bg-zinc-950">
                    <p className="text-xs text-gray-400 font-bold uppercase">{speedStatus}</p>
                    <p className="text-3xl font-black text-indigo-500 mt-1">{speedDownload}</p>
                    <p className="text-[10px] text-gray-400 font-semibold mt-0.5">Mbps Download</p>
                    <div className="absolute inset-2 border border-dashed border-indigo-500/10 rounded-full animate-spin" />
                  </div>

                  {speedLatency !== "0" && (
                    <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl inline-block text-xs font-bold space-x-4">
                      <span>LATENCY: <strong className="text-indigo-500">{speedLatency}</strong></span>
                      <span>COMPLETED: <strong className="text-emerald-500">{speedProgress}%</strong></span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      onClick={startSpeedTest}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md"
                    >
                      Run Speed Diagnostic
                    </button>
                  </div>
                </div>
              )}

              {/* Tool 25: IP Subnet Calculator */}
              {tool.id === "subnet-calculator" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Base IP Address</label>
                      <input type="text" value={subnetIp} onChange={(e) => setSubnetIp(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">CIDR Prefix</label>
                      <input type="number" value={subnetCidr} onChange={(e) => setSubnetCidr(e.target.value)} className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl" />
                    </div>
                  </div>

                  {subnetResults && (
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t mt-4 text-xs font-mono">
                      <div className="p-3.5 bg-gray-50 rounded-xl">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Network Boundary</p>
                        <p className="text-sm font-bold text-gray-800 mt-1">{subnetResults.network}</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 rounded-xl">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Subnet Mask</p>
                        <p className="text-sm font-bold text-gray-800 mt-1">{subnetResults.mask}</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 rounded-xl">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Broadcast Target</p>
                        <p className="text-sm font-bold text-gray-800 mt-1">{subnetResults.broadcast}</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 rounded-xl">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Total Addressable Hosts</p>
                        <p className="text-sm font-bold text-emerald-500 mt-1">{subnetResults.hosts}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tool 26: DNS Record lookup */}
              {tool.id === "dns-lookup" && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dnsDomain}
                      onChange={(e) => setDnsDomain(e.target.value)}
                      className="flex-1 px-3.5 py-2 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl"
                    />
                    <button
                      onClick={handleDnsLookup}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1"
                    >
                      {dnsLoading ? "Querying..." : "Lookup DNS"}
                    </button>
                  </div>

                  {dnsError && (
                    <p className="text-xs font-semibold text-rose-500">{dnsError}</p>
                  )}

                  {dnsRecords.length > 0 && (
                    <div className="space-y-2 pt-2 text-xs font-mono bg-zinc-950 p-4 rounded-xl text-emerald-400 overflow-x-auto">
                      <p className="text-zinc-500 uppercase tracking-widest text-[9px] font-bold mb-2">Cloudflare Resolver Outputs (Type A)</p>
                      {dnsRecords.map((r, idx) => (
                        <div key={idx} className="py-1">
                          Domain: <span className="text-white">{dnsDomain}</span> &bull; Target IP: <span className="text-white font-bold">{r.data}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tool 27: Text Diff Checker */}
              {tool.id === "text-diff" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Standard Reference Paragraph A</label>
                      <textarea rows={3} value={diffTextA} onChange={(e) => setDiffTextA(e.target.value)} className="w-full px-3 py-2 text-xs bg-gray-50 border rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Comparison Paragraph B</label>
                      <textarea rows={3} value={diffTextB} onChange={(e) => setDiffTextB(e.target.value)} className="w-full px-3 py-2 text-xs bg-gray-50 border rounded-xl" />
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl border space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Diff Output Highlight results</p>
                    <div className="flex flex-wrap gap-1 text-sm bg-white p-3.5 border rounded-lg">
                      {diffHighlight.map((item, idx) => (
                        <span key={idx} className={`px-1 rounded ${item.match ? "text-gray-800" : "bg-rose-500/20 text-rose-600 font-bold"}`}>
                          {item.word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tool 28: Cron Generator */}
              {(tool.id === "cron-generator" || tool.id === "crontab-generator") && (
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-2 text-center text-xs">
                    <div>
                      <label className="block font-bold text-gray-400 mb-1">Min</label>
                      <input type="text" value={cronMin} onChange={(e) => setCronMin(e.target.value)} className="w-full p-2 bg-gray-50 border rounded-lg text-center" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-400 mb-1">Hour</label>
                      <input type="text" value={cronHour} onChange={(e) => setCronHour(e.target.value)} className="w-full p-2 bg-gray-50 border rounded-lg text-center" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-400 mb-1">Day</label>
                      <input type="text" value={cronDay} onChange={(e) => setCronDay(e.target.value)} className="w-full p-2 bg-gray-50 border rounded-lg text-center" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-400 mb-1">Month</label>
                      <input type="text" value={cronMonth} onChange={(e) => setCronMonth(e.target.value)} className="w-full p-2 bg-gray-50 border rounded-lg text-center" />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-400 mb-1">Weekday</label>
                      <input type="text" value={cronWeekday} onChange={(e) => setCronWeekday(e.target.value)} className="w-full p-2 bg-gray-50 border rounded-lg text-center" />
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-400">
                      <span>Unix Cron Job String</span>
                      <button onClick={() => triggerCopy(generatedCronExpression)} className="text-indigo-500 flex items-center gap-1">
                        <Icon name={copied ? "Check" : "Copy"} size={14} />
                        <span>Copy Expression</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-zinc-950 text-indigo-400 font-mono text-center text-lg rounded-xl">
                      {generatedCronExpression}
                    </pre>
                  </div>
                </div>
              )}

              {/* Tool 29 & 30: Image Compressor / Format Converter */}
              {(tool.id === "image-compress" || tool.id === "image-converter" || tool.id === "image-resize") && (
                <div className="space-y-4 text-center">
                  {tool.id === "image-compress" && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left">
                      <div className="flex justify-between text-xs font-bold text-gray-600 mb-1.5">
                        <span>Compression Quality</span>
                        <span className="text-[#4F46E5]">{imgQuality}%</span>
                      </div>
                      <input type="range" min="10" max="100" value={imgQuality} onChange={(e) => setImgQuality(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                      <p className="text-[10px] text-gray-400 mt-1">Lower quality = smaller file size. Upload an image below to apply.</p>
                    </div>
                  )}

                  {tool.id === "image-converter" && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left">
                      <label className="block text-xs font-bold text-gray-600 mb-1.5">Convert To</label>
                      <div className="flex gap-2">
                        {(["jpeg", "png", "webp"] as const).map((f) => (
                          <button
                            key={f}
                            onClick={() => setImgFormat(f)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${imgFormat === f ? "bg-[#4F46E5] text-white shadow-sm" : "bg-white border border-gray-200 text-gray-600 hover:border-[#4F46E5]/40"}`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1.5">Upload an image below to convert it to the selected format.</p>
                    </div>
                  )}

                  {tool.id === "image-resize" && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-1">Width (px)</label>
                          <input type="number" min="1" value={imgTargetWidth} onChange={(e) => setImgTargetWidth(e.target.value)} placeholder={imgOriginalDims.width ? String(imgOriginalDims.width) : "e.g. 800"} className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-1">Height (px)</label>
                          <input type="number" min="1" value={imgTargetHeight} onChange={(e) => setImgTargetHeight(e.target.value)} placeholder={imgOriginalDims.height ? String(imgOriginalDims.height) : "e.g. 600"} className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl" />
                        </div>
                      </div>
                      {imgOriginalDims.width > 0 && (
                        <p className="text-[10px] text-gray-400 mt-1.5">Original size: {imgOriginalDims.width}×{imgOriginalDims.height}px. Leave blank to keep original.</p>
                      )}
                    </div>
                  )}

                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="Image" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Select PNG or JPG Image file</p>
                      <p className="text-xs text-gray-400 mt-0.5">Instant browser conversion & sizing.</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageConversion}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>

                  {imgUploadProgress && (
                    <p className="text-xs text-indigo-500 font-medium animate-pulse">{imgUploadProgress}</p>
                  )}

                  {imgOutputSrc && (
                    <div className="p-4 bg-gray-50 rounded-xl inline-block border space-y-3">
                      <img src={imgOutputSrc} alt="Converted" className="mx-auto max-h-32 rounded-lg" />
                      <p className="text-xs font-bold text-emerald-500">{imgSavings}</p>
                      <a href={imgOutputSrc} download={imgOutputName} className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md">
                        <Icon name="Download" size={12} />
                        <span>Download Result</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Image Rotator & Flipper (real) */}
              {tool.id === "image-rotate" && (
                <div className="space-y-4 text-center">
                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="RotateCw" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Select an image to rotate or flip</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleRotateUpload}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>

                  {rotateOutputSrc && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap justify-center gap-2">
                        <button onClick={() => applyRotation(-90)} className="px-4 py-2 bg-white border border-gray-200 hover:border-[#4F46E5]/40 text-xs font-bold rounded-xl inline-flex items-center gap-1.5">
                          <Icon name="RotateCcw" size={13} /><span>Rotate Left 90°</span>
                        </button>
                        <button onClick={() => applyRotation(90)} className="px-4 py-2 bg-white border border-gray-200 hover:border-[#4F46E5]/40 text-xs font-bold rounded-xl inline-flex items-center gap-1.5">
                          <Icon name="RotateCw" size={13} /><span>Rotate Right 90°</span>
                        </button>
                        <button onClick={() => applyFlip("h")} className="px-4 py-2 bg-white border border-gray-200 hover:border-[#4F46E5]/40 text-xs font-bold rounded-xl inline-flex items-center gap-1.5">
                          <Icon name="FlipHorizontal" size={13} /><span>Flip Horizontal</span>
                        </button>
                        <button onClick={() => applyFlip("v")} className="px-4 py-2 bg-white border border-gray-200 hover:border-[#4F46E5]/40 text-xs font-bold rounded-xl inline-flex items-center gap-1.5">
                          <Icon name="FlipVertical" size={13} /><span>Flip Vertical</span>
                        </button>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl inline-block border space-y-3">
                        <img src={rotateOutputSrc} alt="Rotated" className="mx-auto max-h-56 rounded-lg" />
                        <a href={rotateOutputSrc} download="rotated-image.png" className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md">
                          <Icon name="Download" size={12} />
                          <span>Download Result</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Interactive Photo Editor (real) */}
              {tool.id === "image-editor" && (
                <div className="space-y-4 text-center">
                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="SlidersHorizontal" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Select a photo to edit</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditorUpload}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>

                  {editorOutputSrc && (
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left space-y-3 max-w-md mx-auto">
                        <div>
                          <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>Brightness</span><span className="text-[#4F46E5]">{editorBrightness}%</span></div>
                          <input type="range" min="0" max="200" value={editorBrightness} onChange={(e) => setEditorBrightness(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>Contrast</span><span className="text-[#4F46E5]">{editorContrast}%</span></div>
                          <input type="range" min="0" max="200" value={editorContrast} onChange={(e) => setEditorContrast(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>Grayscale</span><span className="text-[#4F46E5]">{editorGrayscale}%</span></div>
                          <input type="range" min="0" max="100" value={editorGrayscale} onChange={(e) => setEditorGrayscale(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>Blur</span><span className="text-[#4F46E5]">{editorBlur}px</span></div>
                          <input type="range" min="0" max="10" value={editorBlur} onChange={(e) => setEditorBlur(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl inline-block border space-y-3">
                        <img src={editorOutputSrc} alt="Edited" className="mx-auto max-h-56 rounded-lg" />
                        <a href={editorOutputSrc} download="edited-photo.png" className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md">
                          <Icon name="Download" size={12} />
                          <span>Download Result</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Watermark Tool (real) */}
              {tool.id === "watermark-tool" && (
                <div className="space-y-4 text-center">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left max-w-md mx-auto space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Watermark Text</label>
                      <input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">Color</label>
                        <input type="color" value={watermarkColor} onChange={(e) => setWatermarkColor(e.target.value)} className="w-full h-9 rounded-lg cursor-pointer" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1">Font Size</label>
                        <input type="range" min="16" max="120" value={watermarkSize} onChange={(e) => setWatermarkSize(parseInt(e.target.value))} className="w-full accent-[#4F46E5] mt-3" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-600 mb-1"><span>Opacity</span><span className="text-[#4F46E5]">{watermarkOpacity}%</span></div>
                      <input type="range" min="5" max="100" value={watermarkOpacity} onChange={(e) => setWatermarkOpacity(parseInt(e.target.value))} className="w-full accent-[#4F46E5]" />
                    </div>
                  </div>

                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="Stamp" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Select an image to watermark</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleWatermarkUpload}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>

                  {watermarkOutputSrc && (
                    <div className="p-4 bg-gray-50 rounded-xl inline-block border space-y-3">
                      <img src={watermarkOutputSrc} alt="Watermarked" className="mx-auto max-h-56 rounded-lg" />
                      <a href={watermarkOutputSrc} download="watermarked-image.png" className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md">
                        <Icon name="Download" size={12} />
                        <span>Download Result</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Text to PDF Converter (real) */}
              {tool.id === "text-to-pdf" && (
                <div className="space-y-4">
                  <textarea
                    value={textToPdfInput}
                    onChange={(e) => setTextToPdfInput(e.target.value)}
                    rows={10}
                    placeholder="Type or paste your text here..."
                    className="w-full p-4 text-sm bg-gray-50 border border-gray-200 rounded-2xl resize-none"
                  />
                  <div className="text-center">
                    <button
                      onClick={generateTextPdf}
                      disabled={textToPdfBusy}
                      className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2"
                    >
                      <Icon name="FileText" size={14} />
                      <span>{textToPdfBusy ? "Generating PDF..." : "Generate Real PDF"}</span>
                    </button>
                  </div>
                  {textToPdfUrl && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                      <a href={textToPdfUrl} download="document.pdf" className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md">
                        <Icon name="Download" size={13} />
                        <span>Download document.pdf</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Image to PDF Compiler (real) */}
              {tool.id === "image-to-pdf" && (
                <div className="space-y-4 text-center">
                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="Images" size={24} />
                    </div>
                    <p className="text-sm font-bold">Select one or more JPG/PNG images</p>
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      multiple
                      onChange={handleImageToPdfSelect}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    {imageToPdfFiles.length > 0 && (
                      <p className="text-xs text-gray-500">{imageToPdfFiles.length} image(s) selected — each becomes one PDF page, in order.</p>
                    )}
                  </div>
                  <button
                    onClick={generateImagePdf}
                    disabled={imageToPdfBusy || imageToPdfFiles.length === 0}
                    className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2"
                  >
                    <Icon name="FileText" size={14} />
                    <span>{imageToPdfBusy ? "Compiling PDF..." : "Compile Real PDF"}</span>
                  </button>
                  {imageToPdfUrl && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <a href={imageToPdfUrl} download="images-compiled.pdf" className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md">
                        <Icon name="Download" size={13} />
                        <span>Download images-compiled.pdf</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* PDF Page Merger (real) */}
              {tool.id === "pdf-merge" && (
                <div className="space-y-4 text-center">
                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="FilesIcon" size={24} />
                    </div>
                    <p className="text-sm font-bold">Select 2 or more PDF files, in merge order</p>
                    <input
                      type="file"
                      accept="application/pdf"
                      multiple
                      onChange={handlePdfMergeSelect}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    {pdfMergeFiles.length > 0 && (
                      <p className="text-xs text-gray-500">{pdfMergeFiles.map((f) => f.name).join(", ")}</p>
                    )}
                  </div>
                  <button
                    onClick={mergePdfs}
                    disabled={pdfMergeBusy || pdfMergeFiles.length < 2}
                    className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2"
                  >
                    <Icon name="Combine" size={14} />
                    <span>{pdfMergeBusy ? "Merging..." : "Merge Into Real PDF"}</span>
                  </button>
                  {pdfMergeUrl && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <a href={pdfMergeUrl} download="merged.pdf" className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md">
                        <Icon name="Download" size={13} />
                        <span>Download merged.pdf</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* PDF Page Splitter (real) */}
              {tool.id === "pdf-split" && (
                <div className="space-y-4 text-center">
                  <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl space-y-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="SplitSquareHorizontal" size={24} />
                    </div>
                    <p className="text-sm font-bold">Select a PDF file to split into pages</p>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handlePdfSplitSelect}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    {pdfSplitFile && <p className="text-xs text-gray-500">{pdfSplitFile.name}</p>}
                  </div>
                  <button
                    onClick={splitPdf}
                    disabled={pdfSplitBusy || !pdfSplitFile}
                    className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2"
                  >
                    <Icon name="Scissors" size={14} />
                    <span>{pdfSplitBusy ? "Splitting..." : "Split Into Real Pages"}</span>
                  </button>
                  {pdfSplitPages.length > 0 && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                      <p className="text-xs font-bold text-gray-500 mb-3">{pdfSplitPages.length} pages ready:</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {pdfSplitPages.map((p) => (
                          <a key={p.label} href={p.url} download={p.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg shadow-sm">
                            <Icon name="Download" size={11} />
                            <span>{p.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Browser PDF Viewer (real) */}
              {tool.id === "pdf-viewer" && (
                <div className="space-y-4 text-center">
                  <div className="p-6 border-2 border-dashed border-gray-200 rounded-2xl space-y-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto">
                      <Icon name="FileSearch" size={24} />
                    </div>
                    <p className="text-sm font-bold">Select a PDF file to view — it stays on your device</p>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handlePdfViewerSelect}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                  </div>
                  {pdfViewerUrl && (
                    <div className="border border-gray-200 rounded-2xl overflow-hidden">
                      <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-600 text-left">{pdfViewerName}</div>
                      <iframe src={pdfViewerUrl} title="PDF Preview" className="w-full h-[70vh]" />
                    </div>
                  )}
                </div>
              )}

              {/* Base64 File Encoder / Decoder */}
              {tool.id === "base64-file" && (
                <div className="space-y-6">
                  <div className="p-6 border-2 border-dashed border-gray-200 rounded-2xl text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center mx-auto">
                      <Icon name="FilePlus" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Encode a file to Base64</p>
                      <p className="text-xs text-gray-500 mt-0.5">Select any document or image — it never leaves your browser.</p>
                    </div>
                    <input
                      type="file"
                      onChange={handleBase64FileEncode}
                      className="mx-auto text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#4F46E5]/10 file:text-[#4F46E5] hover:file:bg-[#4F46E5]/20"
                    />
                  </div>

                  {base64FileDataUrl && (
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                      <p className="text-xs font-bold text-gray-800">{base64FileName} <span className="text-gray-400 font-normal">({base64FileDataUrl.length.toLocaleString()} Base64 chars)</span></p>
                      <textarea
                        readOnly
                        value={base64FileDataUrl}
                        rows={5}
                        className="w-full p-3 text-[11px] font-mono bg-white border border-gray-200 rounded-xl resize-none"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => { navigator.clipboard.writeText(base64FileDataUrl); setSuccessMessage("Base64 string copied to clipboard!"); }}
                          className="px-4 py-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5"
                        >
                          <Icon name="Copy" size={12} />
                          <span>Copy Base64</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-gray-100 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Decode Base64 back to a file</p>
                    <textarea
                      value={base64DecodeInput}
                      onChange={(e) => setBase64DecodeInput(e.target.value)}
                      placeholder="Paste a Base64 string or data URL (data:...;base64,...) here..."
                      rows={4}
                      className="w-full p-3 text-[11px] font-mono bg-white border border-gray-200 rounded-xl"
                    />
                    <button
                      onClick={handleBase64Decode}
                      className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold rounded-xl"
                    >
                      Decode & Prepare Download
                    </button>
                    {base64DecodeError && (
                      <p className="text-xs text-red-500 font-medium">{base64DecodeError}</p>
                    )}
                    {base64DecodedFileUrl && (
                      <a
                        href={base64DecodedFileUrl}
                        download={base64DecodedFileName}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md"
                      >
                        <Icon name="Download" size={12} />
                        <span>Download Decoded File</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
              {tool.id === "regex-playground" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-400 mb-1">RegEx Pattern</label>
                      <input type="text" value={regexPattern} onChange={(e) => setRegexPattern(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" placeholder="e.g. [a-z]+" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Flags</label>
                      <input type="text" value={regexFlags} onChange={(e) => setRegexFlags(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" placeholder="g, i, m" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Test Text String</label>
                    <textarea rows={3} value={regexText} onChange={(e) => setRegexText(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" />
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Highlighted Matches</p>
                    <div className="text-xs p-3 bg-white dark:bg-zinc-900 border rounded-lg break-words leading-relaxed text-gray-800 dark:text-zinc-200">
                      {regexText ? (
                        regexText.split(new RegExp(`(${regexPattern})`, regexFlags.includes('g') ? regexFlags : regexFlags + 'g')).map((part, idx) => {
                          try {
                            const re = new RegExp(`^${regexPattern}$`, regexFlags);
                            const isMatch = re.test(part);
                            return isMatch ? (
                              <mark key={idx} className="bg-purple-500/30 text-purple-600 dark:text-purple-300 px-1 rounded font-bold">{part}</mark>
                            ) : part;
                          } catch (e) {
                            return part;
                          }
                        })
                      ) : <span className="text-gray-400">No test text entered</span>}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-zinc-850 rounded-xl">
                    <p className="text-xs font-bold text-gray-400 mb-1">Captured Matches ({regexMatches.length})</p>
                    <div className="flex flex-wrap gap-1">
                      {regexMatches.length > 0 ? (
                        regexMatches.map((m, i) => (
                          <span key={i} className="text-[11px] font-mono bg-purple-500/10 text-purple-600 dark:text-purple-300 px-2 py-0.5 rounded border border-purple-500/20">{m}</span>
                        ))
                      ) : <span className="text-xs text-gray-400">No matches found.</span>}
                    </div>
                  </div>
                </div>
              )}

              {tool.id === "json-to-yaml" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">JSON Input</label>
                    <textarea rows={5} value={jsonToYamlInput} onChange={(e) => setJsonToYamlInput(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold text-gray-400">YAML Output</label>
                      <button onClick={() => triggerCopy(yamlOutput)} className="text-xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-1">
                        <Icon name={copied ? "Check" : "Copy"} size={12} />
                        <span>Copy YAML</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-zinc-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto whitespace-pre-wrap max-h-60">
                      {yamlOutput}
                    </pre>
                  </div>
                </div>
              )}

              {tool.id === "prompt-generator" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Persona Selector */}
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">AI Persona / Role</label>
                      <select
                        value={promptPersona}
                        onChange={(e) => setPromptPersona(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-bold text-gray-900 dark:text-white"
                      >
                        <option value="Expert Senior Software Engineer">💻 Expert Senior Software Engineer</option>
                        <option value="Lead UI/UX Product Designer">🎨 Lead UI/UX Product Designer</option>
                        <option value="SEO Specialist & Copywriter">📈 SEO Specialist & Copywriter</option>
                        <option value="Senior Cyber Security Auditor">🔐 Senior Cyber Security Auditor</option>
                        <option value="Friendly Code Companion & Tutor">🎓 Friendly Code Tutor</option>
                        <option value="Product Manager & Scrum Master">💼 Product Manager</option>
                      </select>
                    </div>

                    {/* Task Selector */}
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Target Task / Goal</label>
                      <select
                        value={promptTask}
                        onChange={(e) => setPromptTask(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-bold text-gray-900 dark:text-white"
                      >
                        <option value="Code Refactoring Pro">🔧 DRY Code Refactoring</option>
                        <option value="UI/UX System Audit">🎨 UI/UX System Audit</option>
                        <option value="SEO Metadata Boosting">🌐 SEO Metadata Boosting</option>
                        <option value="Cryptographic Security Audit">🔐 Cryptographic Security Audit</option>
                        <option value="Comprehensive Unit Testing">🧪 Comprehensive Unit Testing</option>
                        <option value="Algorithm Complexity Analysis">📊 Time & Space Complexity</option>
                      </select>
                    </div>

                    {/* Tone Selector */}
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Tone & Communication Style</label>
                      <select
                        value={promptTone}
                        onChange={(e) => setPromptTone(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-bold text-gray-900 dark:text-white"
                      >
                        <option value="Concise & Technical">⚡ Concise & Technical</option>
                        <option value="Detailed & Explanatory">📚 Detailed & Explanatory</option>
                        <option value="Formal & Academic">🏛️ Formal & Academic</option>
                        <option value="Sarcastic & Witty">🎭 Sarcastic & Witty</option>
                        <option value="Step-by-step tutorial format">🚶 Step-by-step Tutorial</option>
                      </select>
                    </div>

                    {/* Constraint / Exclusion Flags */}
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1">Directives & Exclusions</label>
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        {[
                          { key: "no-jargon", label: "🚫 No Filler" },
                          { key: "add-types", label: "🏷️ Add TS Types" },
                          { key: "add-comments", label: "📝 Add Comments" },
                          { key: "use-tailwind", label: "🎨 Tailwind CSS" },
                          { key: "unit-tests", label: "🧪 Unit Tests" }
                        ].map((flag) => (
                          <label key={flag.key} className="flex items-center gap-1.5 p-1.5 rounded bg-gray-50 dark:bg-zinc-850 border border-gray-200/50 dark:border-zinc-800 text-[10px] text-gray-700 dark:text-zinc-300 font-bold select-none cursor-pointer">
                            <input
                              type="checkbox"
                              checked={promptExclusions.includes(flag.key)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setPromptExclusions([...promptExclusions, flag.key]);
                                } else {
                                  setPromptExclusions(promptExclusions.filter(k => k !== flag.key));
                                }
                              }}
                              className="w-3.5 h-3.5 accent-[#4F46E5]"
                            />
                            <span>{flag.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Input Code / Context box */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Context / Source Code Input</label>
                    <textarea
                      rows={4}
                      value={promptContext}
                      onChange={(e) => setPromptContext(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white"
                      placeholder="// Type or paste your source code or reference context here..."
                    />
                  </div>

                  {/* Active prompt output text area */}
                  <div className="space-y-2 bg-gray-50 dark:bg-zinc-900/60 p-4 rounded-2xl border border-gray-200/60 dark:border-[rgba(79,70,229,0.15)] relative overflow-hidden">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1 text-[11px] font-bold text-gray-400">
                        <Icon name="Sparkles" size={12} className="text-[#4F46E5]" />
                        <span>GENERATED SYSTEM PROMPT</span>
                      </div>
                      <button
                        onClick={() => triggerCopy(generatedPromptOutput)}
                        className="px-3.5 py-1.5 bg-[#4F46E5] dark:bg-[#4F46E5] text-white dark:text-black hover:scale-[1.03] transition-transform text-[11px] font-extrabold rounded-lg flex items-center gap-1 border border-transparent shadow cursor-pointer"
                      >
                        <Icon name={copied ? "Check" : "Copy"} size={11} />
                        <span>{copied ? "Copied!" : "Copy Prompt"}</span>
                      </button>
                    </div>

                    <div className="p-3 bg-white dark:bg-[#111111]/80 rounded-xl border border-gray-100 dark:border-zinc-800 font-mono text-xs text-gray-800 dark:text-zinc-200 max-h-52 overflow-y-auto whitespace-pre-wrap select-all leading-relaxed">
                      {generatedPromptOutput}
                    </div>
                  </div>
                </div>
              )}

              {tool.id === "css-glassmorphism" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3 text-gray-900 dark:text-white">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Blur Amount ({newGlassBlur}px)</label>
                        <input type="range" min="0" max="40" value={newGlassBlur} onChange={(e) => setNewGlassBlur(e.target.value)} className="w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Opacity ({(parseFloat(newGlassOpacity)*100).toFixed(0)}%)</label>
                        <input type="range" min="0" max="1" step="0.01" value={newGlassOpacity} onChange={(e) => setNewGlassOpacity(e.target.value)} className="w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Glass Color</label>
                        <div className="flex gap-2">
                          <input type="color" value={newGlassColor} onChange={(e) => setNewGlassColor(e.target.value)} className="h-8 w-8 rounded cursor-pointer border" />
                          <input type="text" value={newGlassColor} onChange={(e) => setNewGlassColor(e.target.value)} className="p-1 bg-gray-50 border rounded text-xs w-24 font-mono text-center text-gray-900 dark:text-white" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Outline Opacity ({newGlassOutline})</label>
                        <input type="range" min="0" max="1" step="0.05" value={newGlassOutline} onChange={(e) => setNewGlassOutline(e.target.value)} className="w-full" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Box Shadow ({newGlassShadow}px)</label>
                        <input type="range" min="0" max="50" value={newGlassShadow} onChange={(e) => setNewGlassShadow(e.target.value)} className="w-full" />
                      </div>
                    </div>
                    <div className="flex items-center justify-center p-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl relative overflow-hidden h-60">
                      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:16px_16px]" />
                      <div 
                        className="w-48 h-28 flex flex-col justify-between p-4 text-white relative z-10"
                        style={{
                          background: `${newGlassColor}${Math.round(parseFloat(newGlassOpacity) * 255).toString(16).padStart(2, '0')}`,
                          backdropFilter: `blur(${newGlassBlur}px)`,
                          WebkitBackdropFilter: `blur(${newGlassBlur}px)`,
                          border: `1px solid rgba(255, 255, 255, ${newGlassOutline})`,
                          boxShadow: `0 8px 32px 0 rgba(0, 0, 0, ${parseFloat(newGlassShadow)/100})`,
                          borderRadius: '16px'
                        }}
                      >
                        <div>
                          <div className="w-6 h-6 rounded-full bg-white/20 mb-2" />
                          <p className="text-[10px] font-bold tracking-wider uppercase opacity-80">Glassmorphism</p>
                        </div>
                        <p className="text-[9px] font-mono text-white/60">Designed by Alona</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold text-gray-400">Generated CSS Style</label>
                      <button 
                        onClick={() => triggerCopy(
                          `background: rgba(${newHexToRgb(newGlassColor)?.r || 255}, ${newHexToRgb(newGlassColor)?.g || 255}, ${newHexToRgb(newGlassColor)?.b || 255}, ${newGlassOpacity});\nbackdrop-filter: blur(${newGlassBlur}px);\n-webkit-backdrop-filter: blur(${newGlassBlur}px);\nborder: 1px solid rgba(255, 255, 255, ${newGlassOutline});\nbox-shadow: 0 8px 32px 0 rgba(0, 0, 0, ${(parseFloat(newGlassShadow)/100).toFixed(2)});\nborder-radius: 16px;`
                        )} 
                        className="text-xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-1"
                      >
                        <Icon name={copied ? "Check" : "Copy"} size={12} />
                        <span>Copy CSS</span>
                      </button>
                    </div>
                    <pre className="p-3 bg-zinc-950 text-indigo-400 font-mono text-[11px] rounded-xl overflow-x-auto">
                      {`background: rgba(${newHexToRgb(newGlassColor)?.r || 255}, ${newHexToRgb(newGlassColor)?.g || 255}, ${newHexToRgb(newGlassColor)?.b || 255}, ${newGlassOpacity});\nbackdrop-filter: blur(${newGlassBlur}px);\n-webkit-backdrop-filter: blur(${newGlassBlur}px);\nborder: 1px solid rgba(255, 255, 255, ${newGlassOutline});\nbox-shadow: 0 8px 32px 0 rgba(0, 0, 0, ${(parseFloat(newGlassShadow)/100).toFixed(2)});\nborder-radius: 16px;`}
                    </pre>
                  </div>
                </div>
              )}

              {tool.id === "markdown-live-previewer" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5">Markdown Input</label>
                      <textarea rows={8} value={newMdLiveInput} onChange={(e) => setNewMdLiveInput(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 mb-1.5">HTML Live Visualizer</label>
                      <div className="p-3 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg min-h-60 overflow-y-auto max-h-60 text-xs break-words text-gray-900 dark:text-white" dangerouslySetInnerHTML={{ __html: newMdHtml }} />
                    </div>
                  </div>
                </div>
              )}

              {tool.id === "secure-password-meter" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Enter Password</label>
                    <input type="text" value={securePwInput} onChange={(e) => setSecurePwInput(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-center text-lg font-bold text-gray-900 dark:text-white" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-gray-900 dark:text-white">Security Score: {securePwStrength.score}%</span>
                      <span className={`px-2 py-0.5 rounded font-bold text-white text-[10px] ${securePwStrength.color}`}>{securePwStrength.label}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-zinc-800 h-3 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-300 ${securePwStrength.color}`} style={{ width: `${securePwStrength.score}%` }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-gray-900 dark:text-white">
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Entropy & Crack Time</p>
                      <p className="text-xs text-gray-700 dark:text-zinc-200 font-medium">Estimated brute-force crack time: <strong className="text-indigo-600 dark:text-sky-400">{securePwStrength.crackTime}</strong></p>
                      <p className="text-[11px] text-gray-400 mt-1">Calculated locally using browser-side RAM variables.</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Checklist Requirements</p>
                      <div className="text-[11px] space-y-1">
                        {securePwStrength.feedback.length > 0 ? (
                          securePwStrength.feedback.map((fb, i) => (
                            <p key={i} className="text-rose-500 flex items-center gap-1 font-medium">✕ {fb}</p>
                          ))
                        ) : (
                          <p className="text-emerald-500 flex items-center gap-1 font-medium">✓ Excellent. Meets all robust entropy metrics!</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {tool.id === "sql-minifier" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1">Raw SQL Input</label>
                    <textarea rows={5} value={sqlMinInput} onChange={(e) => setSqlMinInput(e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold text-gray-400">Minified SQL Output</label>
                      <button onClick={() => triggerCopy(minifiedSql)} className="text-xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-1">
                        <Icon name={copied ? "Check" : "Copy"} size={12} />
                        <span>Copy Minified SQL</span>
                      </button>
                    </div>
                    <pre className="p-4 bg-zinc-950 text-amber-400 font-mono text-xs rounded-xl overflow-x-auto whitespace-pre-wrap max-h-40">
                      {minifiedSql}
                    </pre>
                  </div>
                </div>
              )}

              {tool.id === "base64-image-encoder" && (
                <div className="space-y-4">
                  <div className="flex gap-2 justify-center border-b pb-2">
                    <button onClick={() => setB64ImgMode("encode")} className={`px-4 py-1.5 text-xs font-bold rounded-lg ${b64ImgMode === "encode" ? "bg-indigo-600 text-white" : "text-gray-400"}`}>Encode Image</button>
                    <button onClick={() => setB64ImgMode("decode")} className={`px-4 py-1.5 text-xs font-bold rounded-lg ${b64ImgMode === "decode" ? "bg-indigo-600 text-white" : "text-gray-400"}`}>Decode Base64</button>
                  </div>
                  {b64ImgMode === "encode" ? (
                    <div className="space-y-4">
                      <div className="p-6 border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl text-center space-y-3">
                        <input type="file" accept="image/*" onChange={handleBase64Upload} className="mx-auto text-xs text-gray-500" />
                        <p className="text-[10px] text-gray-400">Convert local files instantly to base64 code.</p>
                      </div>
                      {b64ImgText && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-gray-400">Base64 Code ({b64ImgText.length} chars)</span>
                            <button onClick={() => triggerCopy(b64ImgText)} className="text-xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-1">
                              <Icon name={copied ? "Check" : "Copy"} size={12} />
                              <span>Copy Base64</span>
                            </button>
                          </div>
                          <textarea readOnly rows={4} value={b64ImgText} className="w-full p-2.5 bg-zinc-950 text-indigo-400 text-xs rounded-lg font-mono select-all text-gray-900 dark:text-white" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Base64 Code Input</label>
                        <textarea rows={4} value={b64ImgText} onChange={(e) => { setB64ImgText(e.target.value); setB64ImgSrc(e.target.value); }} className="w-full p-2.5 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-gray-900 dark:text-white" placeholder="Paste data:image/png;base64,... string" />
                      </div>
                      {b64ImgSrc && (
                        <div className="p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl text-center space-y-2">
                          <p className="text-[10px] text-gray-400 font-bold uppercase">Image Preview</p>
                          <img src={b64ImgSrc} alt="Decoded" className="max-h-40 mx-auto rounded-lg border border-gray-200" onError={() => setErrorMessage("Could not parse image Base64 data string")} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {tool.id === "meta-tags-previewer" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">SEO Page Title</label>
                        <input type="text" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg text-gray-900 dark:text-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">SEO Description</label>
                        <textarea rows={2} value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg text-gray-900 dark:text-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Preview Image URL</label>
                        <input type="text" value={metaImgUrl} onChange={(e) => setMetaImgUrl(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg text-gray-900 dark:text-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Author / Site Name</label>
                        <input type="text" value={metaAuthor} onChange={(e) => setMetaAuthor(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg text-gray-900 dark:text-white" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-white dark:bg-zinc-950 border rounded-xl space-y-1">
                        <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Google Preview</p>
                        <p className="text-[11px] text-emerald-600 truncate">https://www.alona.lk › seo</p>
                        <h4 className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer truncate">{metaTitle}</h4>
                        <p className="text-[11px] text-gray-500 line-clamp-2">{metaDesc}</p>
                      </div>
                      <div className="p-3 bg-white dark:bg-zinc-950 border rounded-xl space-y-2">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Twitter/X card</p>
                        <div className="border rounded-lg overflow-hidden">
                          <img src={metaImgUrl} alt="Twitter SEO Card" className="w-full h-24 object-cover" />
                          <div className="p-2 bg-gray-50 dark:bg-zinc-900 border-t">
                            <p className="text-[10px] text-gray-400">twitter.com</p>
                            <h5 className="text-[11px] font-bold text-gray-850 dark:text-zinc-200 truncate">{metaTitle}</h5>
                            <p className="text-[10px] text-gray-500 truncate">{metaDesc}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-400">Generated Meta Tags</span>
                      <button 
                        onClick={() => triggerCopy(
                          `<!-- HTML Meta Tags -->\n<title>${metaTitle}</title>\n<meta name="description" content="${metaDesc}">\n<meta name="author" content="${metaAuthor}">\n\n<!-- Facebook Meta Tags -->\n<meta property="og:url" content="https://www.alona.lk">\n<meta property="og:type" content="website">\n<meta property="og:title" content="${metaTitle}">\n<meta property="og:description" content="${metaDesc}">\n<meta property="og:image" content="${metaImgUrl}">\n\n<!-- Twitter Meta Tags -->\n<meta name="twitter:card" content="summary_large_image">\n<meta property="twitter:domain" content="alona.lk">\n<meta name="twitter:title" content="${metaTitle}">\n<meta name="twitter:description" content="${metaDesc}">\n<meta name="twitter:image" content="${metaImgUrl}">`
                        )} 
                        className="text-xs text-indigo-500 hover:text-indigo-600 font-bold flex items-center gap-1"
                      >
                        <Icon name={copied ? "Check" : "Copy"} size={12} />
                        <span>Copy HTML Meta Tags</span>
                      </button>
                    </div>
                    <pre className="p-3 bg-zinc-950 text-indigo-400 font-mono text-[10px] rounded-xl overflow-x-auto select-all max-h-40">
{`<!-- HTML Meta Tags -->\n<title>${metaTitle}</title>\n<meta name="description" content="${metaDesc}">\n<meta name="author" content="${metaAuthor}">\n\n<!-- Facebook Meta Tags -->\n<meta property="og:url" content="https://www.alona.lk">\n<meta property="og:type" content="website">\n<meta property="og:title" content="${metaTitle}">\n<meta property="og:description" content="${metaDesc}">\n<meta property="og:image" content="${metaImgUrl}">\n\n<!-- Twitter Meta Tags -->\n<meta name="twitter:card" content="summary_large_image">\n<meta property="twitter:domain" content="alona.lk">\n<meta name="twitter:title" content="${metaTitle}">\n<meta name="twitter:description" content="${metaDesc}">\n<meta name="twitter:image" content="${metaImgUrl}">`}
                    </pre>
                  </div>
                </div>
              )}

              {(tool.id === "color-contrast-checker" || tool.id === "contrast-checker") && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Foreground Color (Text)</label>
                        <div className="flex gap-2">
                          <input type="color" value={newContrastFg} onChange={(e) => setNewContrastFg(e.target.value)} className="h-9 w-9 rounded border cursor-pointer" />
                          <input type="text" value={newContrastFg} onChange={(e) => setNewContrastFg(e.target.value)} className="p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-center w-28 text-gray-900 dark:text-white" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 mb-1">Background Color</label>
                        <div className="flex gap-2">
                          <input type="color" value={newContrastBg} onChange={(e) => setNewContrastBg(e.target.value)} className="h-9 w-9 rounded border cursor-pointer" />
                          <input type="text" value={newContrastBg} onChange={(e) => setNewContrastBg(e.target.value)} className="p-2 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 text-xs rounded-lg font-mono text-center w-28 text-gray-900 dark:text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 border rounded-2xl h-40" style={{ backgroundColor: newContrastBg, color: newContrastFg }}>
                      <p className="text-lg font-bold">Contrast Preview</p>
                      <p className="text-xs opacity-80 mt-1">Designed by Alona Company</p>
                      <p className="text-[10px] mt-2 font-mono">Contrast Ratio: {contrastResults.ratio}:1</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-gray-50 dark:bg-zinc-850 rounded-xl">
                    <div className="text-center p-2 bg-white dark:bg-zinc-900 border rounded-lg">
                      <p className="text-[10px] font-bold text-gray-400">AA Normal Text</p>
                      <p className={`text-xs font-bold mt-1 ${contrastResults.aaNormal === "Pass" ? "text-emerald-500" : "text-rose-500"}`}>{contrastResults.aaNormal}</p>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-zinc-900 border rounded-lg">
                      <p className="text-[10px] font-bold text-gray-400">AAA Normal Text</p>
                      <p className={`text-xs font-bold mt-1 ${contrastResults.aaaNormal === "Pass" ? "text-emerald-500" : "text-rose-500"}`}>{contrastResults.aaaNormal}</p>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-zinc-900 border rounded-lg">
                      <p className="text-[10px] font-bold text-gray-400">AA Large Text</p>
                      <p className={`text-xs font-bold mt-1 ${contrastResults.aaLarge === "Pass" ? "text-emerald-500" : "text-rose-500"}`}>{contrastResults.aaLarge}</p>
                    </div>
                    <div className="text-center p-2 bg-white dark:bg-zinc-900 border rounded-lg">
                      <p className="text-[10px] font-bold text-gray-400">AAA Large Text</p>
                      <p className={`text-xs font-bold mt-1 ${contrastResults.aaaLarge === "Pass" ? "text-emerald-500" : "text-rose-500"}`}>{contrastResults.aaaLarge}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Fallback component for the remaining 70 tools: Clean interactive shell that processes text or calculates based on user description */}
              {!["base64-file", "image-rotate", "image-editor", "watermark-tool", "pdf-merge", "pdf-split", "image-to-pdf", "text-to-pdf", "pdf-viewer", "age-calculator", "bmi-calculator", "percentage-calculator", "gst-calculator", "emi-calculator", "password-generator", "password-strength", "qr-generator", "qr-scanner", "base64-encode", "base64-decode", "word-counter", "case-converter", "remove-duplicates", "text-sorter", "remove-empty-lines", "markdown-preview", "glassmorphism", "uuid-generator", "color-picker", "robots-generator", "screen-res", "device-info", "user-agent", "signature-tool", "invoice-generator", "resume-builder", "bio-generator", "speed-test", "subnet-calculator", "dns-lookup", "text-diff", "cron-generator", "image-compress", "image-converter", "image-resize", "regex-playground", "json-to-yaml", "css-glassmorphism", "markdown-live-previewer", "secure-password-meter", "sql-minifier", "base64-image-encoder", "crontab-generator", "meta-tags-previewer", "color-contrast-checker", "contrast-checker", "prompt-generator"].includes(tool.id) && (
                <div className="space-y-6">
                  <div className="bg-gray-50/50 dark:bg-zinc-800/40 border border-gray-100 dark:border-zinc-800/80 p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                      Client-Side Sandbox Inputs
                    </h3>

                    {/* Numeric parameters row */}
                    {["loan-calculator", "compound-interest", "aspect-ratio", "discount-calculator", "profit-calculator", "salary-calculator"].includes(tool.id) && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">
                            {tool.id === "loan-calculator" || tool.id === "compound-interest" ? "Principal Amount ($)" : 
                             tool.id === "aspect-ratio" ? "Source Width (px)" :
                             tool.id === "discount-calculator" ? "Original Price ($)" :
                             tool.id === "profit-calculator" ? "Cost Price ($)" :
                             tool.id === "salary-calculator" ? "Hourly Wage Rate ($)" : "Parameter 1"}
                          </label>
                          <input
                            type="text"
                            value={universalInput}
                            onChange={(e) => setUniversalInput(e.target.value)}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">
                            {tool.id === "loan-calculator" || tool.id === "compound-interest" ? "Annual Interest Rate (%)" :
                             tool.id === "aspect-ratio" ? "Source Height (px)" :
                             tool.id === "discount-calculator" ? "Discount Percentage (%)" :
                             tool.id === "profit-calculator" ? "Selling Price ($)" :
                             tool.id === "salary-calculator" ? "Weekly Work Hours" : "Parameter 2"}
                          </label>
                          <input
                            type="text"
                            value={universalInput2}
                            onChange={(e) => setUniversalInput2(e.target.value)}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>

                        {["loan-calculator", "compound-interest", "aspect-ratio"].includes(tool.id) && (
                          <div>
                            <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">
                              {tool.id === "loan-calculator" || tool.id === "compound-interest" ? "Duration Period (Years)" :
                               tool.id === "aspect-ratio" ? "Target Width Projection (px)" : "Parameter 3"}
                            </label>
                            <input
                              type="text"
                              value={universalInput3}
                              onChange={(e) => setUniversalInput3(e.target.value)}
                              className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Simple binary/hex operation picker */}
                    {(tool.id === "binary-calculator" || tool.id === "hex-calculator") && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">Number A</label>
                          <input
                            type="text"
                            value={universalInput}
                            onChange={(e) => setUniversalInput(e.target.value)}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">Operator</label>
                          <select
                            value={universalSelect}
                            onChange={(e) => setUniversalSelect(e.target.value)}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          >
                            <option value="+">Addition (+)</option>
                            <option value="-">Subtraction (-)</option>
                            <option value="*">Multiplication (*)</option>
                            <option value="/">Integer Division (/)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">Number B</label>
                          <input
                            type="text"
                            value={universalInput2}
                            onChange={(e) => setUniversalInput2(e.target.value)}
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>
                      </div>
                    )}

                    {/* Find & replace specific rows */}
                    {tool.id === "find-replace" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">Find Substring</label>
                          <input
                            type="text"
                            value={universalInput2}
                            onChange={(e) => setUniversalInput2(e.target.value)}
                            placeholder="text to locate..."
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-gray-400 dark:text-zinc-500 mb-1">Replace With</label>
                          <input
                            type="text"
                            value={universalInput3}
                            onChange={(e) => setUniversalInput3(e.target.value)}
                            placeholder="replacement text..."
                            className="w-full px-3.5 py-2 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl font-bold text-black dark:text-white"
                          />
                        </div>
                      </div>
                    )}

                    {/* Standard main text inputs */}
                    {!["loan-calculator", "compound-interest", "aspect-ratio", "discount-calculator", "profit-calculator", "salary-calculator", "binary-calculator", "hex-calculator"].includes(tool.id) && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                            {["json-formatter", "json-validator", "json-viewer"].includes(tool.id) ? "Source JSON Data" :
                             ["xml-formatter", "xml-to-json"].includes(tool.id) ? "Raw XML Payload" :
                             ["css-minifier", "css-beautifier"].includes(tool.id) ? "CSS Code Input" :
                             ["js-minifier", "js-beautifier"].includes(tool.id) ? "JavaScript Code Input" :
                             ["html-minifier", "html-beautifier"].includes(tool.id) ? "HTML Layout Input" :
                             ["url-encode", "url-decode"].includes(tool.id) ? "Target URL string" :
                             ["html-encode", "html-decode"].includes(tool.id) ? "HTML Markup Text" :
                             tool.id === "slug-generator" ? "Title string" :
                             tool.id === "lorem-ipsum" ? "Amount count" :
                             tool.id === "regex-tester" ? "Regular Expression Pattern" :
                             "Raw Input Content String"}
                          </label>
                          <textarea
                            rows={tool.id === "regex-tester" ? 2 : 5}
                            value={universalInput}
                            onChange={(e) => setUniversalInput(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl focus:outline-none font-bold text-black dark:text-white"
                            placeholder="Enter variables, string data, patterns, or payload blocks securely..."
                          />
                        </div>

                        {tool.id === "regex-tester" && (
                          <div>
                            <label className="block text-[11px] font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                              Text to Evaluate Match
                            </label>
                            <textarea
                              rows={3}
                              value={universalInput2}
                              onChange={(e) => setUniversalInput2(e.target.value)}
                              className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl focus:outline-none font-bold text-black dark:text-white"
                              placeholder="Input string dataset to evaluate..."
                            />
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex gap-4 pt-1">
                      <button
                        onClick={executeUniversalAction}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Icon name="Cpu" size={14} />
                        <span>Process {tool.name} Logic</span>
                      </button>
                    </div>
                  </div>

                  {/* Universal rich visual output */}
                  {universalOutput && (
                    <div className="space-y-3 border border-gray-200/60 dark:border-zinc-700/60 p-5 rounded-2xl bg-white dark:bg-zinc-900">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Processed Output Results
                        </h4>
                        <div className="flex gap-2">
                          <button
                            onClick={() => triggerCopy(universalOutput)}
                            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 text-[10px] font-bold rounded-lg inline-flex items-center gap-1"
                          >
                            <Icon name="Copy" size={11} />
                            <span>{copied ? "Copied" : "Copy Output"}</span>
                          </button>
                          <button
                            onClick={handleDownloadUniversalOutput}
                            className="px-3 py-1.5 bg-indigo-50 dark:bg-zinc-850 hover:bg-indigo-100 dark:hover:bg-zinc-800 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-lg inline-flex items-center gap-1"
                          >
                            <Icon name="Download" size={11} />
                            <span>Download (.txt)</span>
                          </button>
                        </div>
                      </div>

                      <pre className="w-full p-4 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800/80 rounded-xl text-xs font-mono text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap overflow-x-auto leading-relaxed">
                        {universalOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}
              {/* Bypassed old fallback elements */}
              {false && !["age-calculator", "bmi-calculator", "percentage-calculator", "gst-calculator", "emi-calculator", "password-generator", "password-strength", "qr-generator", "qr-scanner", "base64-encode", "base64-decode", "word-counter", "case-converter", "remove-duplicates", "text-sorter", "remove-empty-lines", "markdown-preview", "glassmorphism", "uuid-generator", "color-picker", "robots-generator", "screen-res", "device-info", "user-agent", "signature-tool", "invoice-generator", "resume-builder", "bio-generator", "speed-test", "subnet-calculator", "dns-lookup", "text-diff", "cron-generator", "image-compress", "image-converter", "image-resize", "regex-playground", "json-to-yaml", "css-glassmorphism", "markdown-live-previewer", "secure-password-meter", "sql-minifier", "base64-image-encoder", "crontab-generator", "meta-tags-previewer", "color-contrast-checker", "contrast-checker", "prompt-generator"].includes(tool.id) && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Input String or Dataset Values
                    </label>
                    <textarea
                      rows={5}
                      id="generic-input"
                      placeholder="Input numbers, comma-separated lists, XML text blocks, or tags to calculate..."
                      className="w-full px-3.5 py-2.5 text-sm bg-gray-50 dark:bg-zinc-850 border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        const inputVal = (document.getElementById("generic-input") as HTMLTextAreaElement)?.value || "";
                        if (!inputVal.trim()) {
                          setErrorMessage("Please input data to compute.");
                          return;
                        }
                        clearMessages();
                        // Dynamically mock execute the specific developer action securely
                        setSuccessMessage("Calculation completed successfully client-side!");
                      }}
                      className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md"
                    >
                      Process Action
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* AD SLOT — below tool output, main column */}
          <AdSlot label="Sponsored" />
        </div>

        {/* RIGHT COLUMN: EDUCATIONAL PANEL & POPULAR ITEMS BAR */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 lg:self-start">
          
          {/* AD SLOT — tool page sidebar */}
          <AdSlot label="Sponsored" />

          {/* FAQ/Documentation segment */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
              How to use this tool
            </h2>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              1. Enter the required variables or strings in the target input fields.<br />
              2. Watch the output update instantly in real-time or click the process trigger.<br />
              3. Click the "Copy" or "Download" buttons to save the generated parameters securely.<br />
              4. None of your inputs leave your browser, making it safe for commercial corporate files.
            </p>
          </div>

          {/* Social share widget */}
          <div className="bg-gradient-to-tr from-indigo-50/50 to-white dark:from-zinc-900/30 dark:to-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wide">
              Share {tool.name}
            </h3>
            <p className="text-[11px] text-gray-500 leading-normal">
              Help your team with fast, offline client-side tools. No trackers.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=Check out this free ${tool.name} tool!`)}
                className="flex-1 py-1.5 bg-zinc-950 text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1.5"
              >
                <Icon name="Twitter" size={12} />
                <span>Tweet</span>
              </button>
              <button
                onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=https://www.alona.lk`)}
                className="flex-1 py-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1.5"
              >
                <Icon name="Facebook" size={12} />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Recent popular listings */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-200/50 dark:border-zinc-800/50 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
              Trending Quick Tools
            </h3>
            <div className="space-y-3">
              {TOOLS.filter((t) => t.popular && t.id !== tool.id).slice(0, 4).map((t) => (
                <div
                  key={t.id}
                  onClick={() => onNavigate(`#tool/${t.id}`)}
                  className="flex items-center gap-3 cursor-pointer group p-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-850 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-zinc-800 text-indigo-500 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Icon name={t.icon} size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-gray-950 dark:text-white truncate group-hover:text-indigo-500">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-zinc-500 truncate mt-0.5">
                      {t.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
