import React, { useState, useEffect, useRef, useMemo } from "react";
import Icon from "./Icon";

interface DocumentEngineProps {
  toolId: string;
  toolName: string;
  category: string;
  onNavigate: (path: string) => void;
}

// Map toolId to archetype and default fields
interface ToolConfig {
  archetype: "financial" | "document" | "card" | "certificate" | "ticket" | "marketing";
  icon: string;
  fields: { key: string; label: string; type: "text" | "number" | "date" | "textarea" | "select"; default: any; options?: string[] }[];
}

const TOOL_CONFIGS: Record<string, ToolConfig> = {
  // Financial tools (1-16, 44-50)
  "prof-invoice": {
    archetype: "financial",
    icon: "ReceiptText",
    fields: [
      { key: "company", label: "Company Name", type: "text", default: "Apex Consulting Ltd" },
      { key: "client", label: "Client Name", type: "text", default: "Acme Corporation" },
      { key: "invoiceNum", label: "Invoice Number", type: "text", default: "INV-2026-001" },
      { key: "date", label: "Billing Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Due Date", type: "date", default: "2026-07-15" },
      { key: "taxRate", label: "Sales Tax (%)", type: "number", default: 10 },
      { key: "discount", label: "Discount ($)", type: "number", default: 50 },
      { key: "itemsRaw", label: "Items (Description:Qty:Rate, one per line)", type: "textarea", default: "Enterprise Architecture Consulting:1:1500\nAPI Development:12:120\nReact Front-end Implementation:24:95" },
      { key: "notes", label: "Terms & Notes", type: "textarea", default: "Thank you for your business. Payment due within 15 days." }
    ]
  },
  "gst-invoice": {
    archetype: "financial",
    icon: "Calculator",
    fields: [
      { key: "company", label: "Seller Name & Address", type: "text", default: "Alpha Traders (GSTIN: 27AAAAA1111A1Z1)" },
      { key: "client", label: "Buyer Name & Address", type: "text", default: "Omega Logistics (GSTIN: 27BBBBB2222B2Z2)" },
      { key: "invoiceNum", label: "Invoice Number", type: "text", default: "GST-2026-104" },
      { key: "date", label: "Invoice Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "GST Rate (%)", type: "number", default: 18 },
      { key: "discount", label: "Discount ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Items (Description:Qty:Rate, one per line)", type: "textarea", default: "Hardware components:5:120\nMaintenance Service:1:450" },
      { key: "notes", label: "GST Declaration", type: "textarea", default: "GST is charged under reverse charge mechanisms where applicable." }
    ]
  },
  "tax-invoice": {
    archetype: "financial",
    icon: "Receipt",
    fields: [
      { key: "company", label: "Tax Entity Name", type: "text", default: "Superstore Distributors Ltd" },
      { key: "client", label: "Taxpayer / Client", type: "text", default: "Global Tech Systems" },
      { key: "invoiceNum", label: "Tax Invoice No", type: "text", default: "TX-9482" },
      { key: "date", label: "Issue Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "VAT/Tax Rate (%)", type: "number", default: 15 },
      { key: "discount", label: "Discount ($)", type: "number", default: 100 },
      { key: "itemsRaw", label: "Items (Description:Qty:Rate, one per line)", type: "textarea", default: "Cloud Server Access:1:1200\nDatabase Hosting:1:400" },
      { key: "notes", label: "Tax Statement", type: "textarea", default: "This is a certified tax document issued client-side." }
    ]
  },
  "quotation-gen": {
    archetype: "financial",
    icon: "FileSignature",
    fields: [
      { key: "company", label: "Sender Business", type: "text", default: "Creative Design Agency" },
      { key: "client", label: "Target Prospect", type: "text", default: "Innovate Startup Inc" },
      { key: "invoiceNum", label: "Quotation Reference", type: "text", default: "QT-2026-77" },
      { key: "date", label: "Quotation Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Validity Period", type: "text", default: "30 Days from date of issue" },
      { key: "taxRate", label: "Est. Tax Rate (%)", type: "number", default: 8 },
      { key: "discount", label: "Promo Discount ($)", type: "number", default: 200 },
      { key: "itemsRaw", label: "Estimated Line Items (Desc:Qty:Rate)", type: "textarea", default: "Logo & Brand Identity Pack:1:1500\nUI/UX Mobile Design:2:1200\nLanding Page Prototype:1:800" },
      { key: "notes", label: "Project Assumptions", type: "textarea", default: "Pricing is estimated and subject to change upon finalizing final requirements backlog." }
    ]
  },
  "estimate-gen": {
    archetype: "financial",
    icon: "ClipboardCheck",
    fields: [
      { key: "company", label: "Contractor Name", type: "text", default: "Prime Build & Renovations" },
      { key: "client", label: "Property Owner", type: "text", default: "Robert Miller" },
      { key: "invoiceNum", label: "Estimate ID", type: "text", default: "EST-8032" },
      { key: "date", label: "Estimate Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Est. Timeline", type: "text", default: "3-4 Weeks" },
      { key: "taxRate", label: "Tax (%)", type: "number", default: 5 },
      { key: "discount", label: "Seasonal Discount ($)", type: "number", default: 150 },
      { key: "itemsRaw", label: "Estimates (Desc:Qty:Rate)", type: "textarea", default: "Premium Wall Paint Material:1:650\nLabor Workhours:40:45\nFixtures & Trims:1:350" },
      { key: "notes", label: "Estimate Disclaimer", type: "textarea", default: "This is a rough cost estimate. Final billing will reflect actual materials expended." }
    ]
  },
  "po-generator": {
    archetype: "financial",
    icon: "ShoppingBag",
    fields: [
      { key: "company", label: "Purchasing Entity", type: "text", default: "Matrix Tech Labs" },
      { key: "client", label: "Supplier / Vendor", type: "text", default: "Silicon Hardware Supply" },
      { key: "invoiceNum", label: "PO Number", type: "text", default: "PO-77492-AM" },
      { key: "date", label: "PO Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Delivery Due Date", type: "date", default: "2026-07-20" },
      { key: "taxRate", label: "Surcharge / Tax (%)", type: "number", default: 0 },
      { key: "discount", label: "Sponsor Code Discount ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Supplies Ordered (Desc:Qty:Rate)", type: "textarea", default: "Development Testbeds:5:420\nFibre Optic Cables (meters):200:4\nServer Rack Cabinets:2:850" },
      { key: "notes", label: "Shipping Instructions", type: "textarea", default: "Deliver to Loading Dock 3. Include PO invoice copies on all exterior box labeling." }
    ]
  },
  "receipt-gen-new": {
    archetype: "financial",
    icon: "Receipt",
    fields: [
      { key: "company", label: "Issued By", type: "text", default: "Speedy Car Wash & Repair" },
      { key: "client", label: "Customer Name", type: "text", default: "Helena Rostova" },
      { key: "invoiceNum", label: "Receipt Number", type: "text", default: "REC-94038" },
      { key: "date", label: "Transaction Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Service Tax (%)", type: "number", default: 6 },
      { key: "discount", label: "Voucher Applied ($)", type: "number", default: 10 },
      { key: "itemsRaw", label: "Purchases (Desc:Qty:Rate)", type: "textarea", default: "Full Synthetic Oil Change:1:89\nPremium Wheel Alignment:1:120\nExterior Hydro Polish:1:45" },
      { key: "notes", label: "Payment Status", type: "textarea", default: "PAID IN FULL via Credit Card terminal ending in *8402. Thank you!" }
    ]
  },
  "cash-receipt": {
    archetype: "financial",
    icon: "Coins",
    fields: [
      { key: "company", label: "Received From (Payer)", type: "text", default: "David Sterling" },
      { key: "client", label: "Received By (Payee)", type: "text", default: "Urban Apartments Landlord" },
      { key: "invoiceNum", label: "Cash Receipt Ref", type: "text", default: "CR-1049" },
      { key: "date", label: "Payment Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Tax / Fees (%)", type: "number", default: 0 },
      { key: "discount", label: "Deductions ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Cash Items (Desc:Qty:Rate)", type: "textarea", default: "Monthly Rent Payment (Unit 4B):1:1250\nMaintenance Reserve Fee:1:50" },
      { key: "notes", label: "Payment Type", type: "textarea", default: "Received Cash Amount Hand-delivered. Signed tenant copy issued immediately." }
    ]
  },
  "payment-receipt": {
    archetype: "financial",
    icon: "CreditCard",
    fields: [
      { key: "company", label: "Recipient Business", type: "text", default: "Everlast Fitness Center" },
      { key: "client", label: "Member Name", type: "text", default: "Arthur Pendragon" },
      { key: "invoiceNum", label: "Payment Ref ID", type: "text", default: "PAY-29401" },
      { key: "date", label: "Payment Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Processing Fee (%)", type: "number", default: 2 },
      { key: "discount", label: "Referral Rebate ($)", type: "number", default: 20 },
      { key: "itemsRaw", label: "Charge Details (Desc:Qty:Rate)", type: "textarea", default: "Annual Gold Membership Subscription:1:599\nPersonal Trainer Coaching Pack:5:60" },
      { key: "notes", label: "Transaction Statement", type: "textarea", default: "Your account balance is updated. Next renewal invoice on 2027-07-01." }
    ]
  },
  "bill-generator": {
    archetype: "financial",
    icon: "FileText",
    fields: [
      { key: "company", label: "Billing Provider", type: "text", default: "National Power & Water Grid" },
      { key: "client", label: "Consumer Name", type: "text", default: "Jonathan Harker" },
      { key: "invoiceNum", label: "Consumer Bill No", type: "text", default: "UTIL-80492" },
      { key: "date", label: "Statement Period", type: "text", default: "June 2026" },
      { key: "dueDate", label: "Payment Deadline", type: "date", default: "2026-07-25" },
      { key: "taxRate", label: "Utility Tax (%)", type: "number", default: 4 },
      { key: "discount", label: "Green Subsidy Credit ($)", type: "number", default: 15 },
      { key: "itemsRaw", label: "Usage Breakdown (Desc:Qty:Rate)", type: "textarea", default: "Electricity Consumed (kWh):380:0.18\nWater Usage (liters):1400:0.02\nSewer Grid Maintenance Base Fee:1:25" },
      { key: "notes", label: "Auto-pay warning", type: "textarea", default: "If registered for Direct Debit, funds will be auto-withdrawn on the payment deadline." }
    ]
  },
  "sales-invoice": {
    archetype: "financial",
    icon: "ShoppingBag",
    fields: [
      { key: "company", label: "Merchant Seller", type: "text", default: "Swift Electro Retailers" },
      { key: "client", label: "Client Customer", type: "text", default: "Clara Oswald" },
      { key: "invoiceNum", label: "Sales Invoice No", type: "text", default: "SLS-2026-45" },
      { key: "date", label: "Sales Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Sales Tax (%)", type: "number", default: 8.5 },
      { key: "discount", label: "Promo Discount ($)", type: "number", default: 80 },
      { key: "itemsRaw", label: "Items Sold (Desc:Qty:Rate)", type: "textarea", default: "4K UltraHD Smart TV:1:899\nSoundbar Audio System:1:250\nHDMI 2.1 Braided Cables:3:15" },
      { key: "notes", label: "Warranty Notice", type: "textarea", default: "Electronics are covered under 1-year local merchant warranty terms." }
    ]
  },
  "proforma-invoice": {
    archetype: "financial",
    icon: "FileClock",
    fields: [
      { key: "company", label: "Shipper / Exporter", type: "text", default: "Continental Machinery Export Ltd" },
      { key: "client", label: "Consignee / Importer", type: "text", default: "Sora Global Logistics S.A." },
      { key: "invoiceNum", label: "Proforma Invoice Ref", type: "text", default: "PROF-EX-992" },
      { key: "date", label: "Date of Issue", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Import Duty / Tax (%)", type: "number", default: 12 },
      { key: "discount", label: "Bulk Partner Rebate ($)", type: "number", default: 500 },
      { key: "itemsRaw", label: "Pending Shipments (Desc:Qty:Rate)", type: "textarea", default: "High-Load Hydraulic Pumps:2:4500\nPneumatic Pressure Valves:10:220\nSteel Gaskets Box:5:180" },
      { key: "notes", label: "Shipping Terms", type: "textarea", default: "Proforma invoice for customs valuation declarations under CIF terms." }
    ]
  },
  "delivery-note": {
    archetype: "financial",
    icon: "Truck",
    fields: [
      { key: "company", label: "Dispatch Warehouse", type: "text", default: "Fulfillment Hub West" },
      { key: "client", label: "Delivery Recipient", type: "text", default: "Bruce Wayne" },
      { key: "invoiceNum", label: "Delivery Note No", type: "text", default: "DN-49201" },
      { key: "date", label: "Dispatch Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Courier Name", type: "text", default: "Federal Cargo Express" },
      { key: "taxRate", label: "Value Calculation (Dummy Tax %)", type: "number", default: 0 },
      { key: "discount", label: "Value Adjustments ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Dispatched Goods (Desc:Qty:UnitWeight)", type: "textarea", default: "Heavy-Duty Battery Cells:20:12\nTitanium Alloy Plates:5:35\nCarbon Fiber Reinforced Shells:2:8" },
      { key: "notes", label: "Recipient Notice", type: "textarea", default: "Please sign and return copy to driver after inspecting quantity accuracy." }
    ]
  },
  "packing-slip": {
    archetype: "financial",
    icon: "Package",
    fields: [
      { key: "company", label: "Shipper Seller", type: "text", default: "Retro Apparel Studio" },
      { key: "client", label: "Customer Ship-To", type: "text", default: "Gwen Stacy" },
      { key: "invoiceNum", label: "Packing Slip ID", type: "text", default: "PS-83204" },
      { key: "date", label: "Order Ship Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Customer Order ID", type: "text", default: "ORD-940382" },
      { key: "taxRate", label: "Weight Check (Dummy %)", type: "number", default: 0 },
      { key: "discount", label: "Adjustments ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Items Packed (Desc:Qty:Sizing)", type: "textarea", default: "Retro Denim Jacket Classic:1:0\nStriped Punk Canvas Shoes:1:0\nGraphic Vintage T-Shirts (L):3:0" },
      { key: "notes", label: "Returns Info", type: "textarea", default: "Packed securely by Operator #12. Keep this slip for warranty or size return claims." }
    ]
  },
  "credit-note": {
    archetype: "financial",
    icon: "BadgeMinus",
    fields: [
      { key: "company", label: "Creditor Provider", type: "text", default: "Luxe Furnishings House" },
      { key: "client", label: "Customer Named", type: "text", default: "Diana Prince" },
      { key: "invoiceNum", label: "Credit Note Ref", type: "text", default: "CRN-3012" },
      { key: "date", label: "Credit Issue Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Tax Refund Rate (%)", type: "number", default: 10 },
      { key: "discount", label: "Restocking Fee Deduction ($)", type: "number", default: 25 },
      { key: "itemsRaw", label: "Credits Applied (Desc:Qty:Rate)", type: "textarea", default: "Returned Velvet Sofa Cushion:2:80\nReturned Brass Lampstand (Damaged):1:150" },
      { key: "notes", label: "Rent / Credit Policy", type: "textarea", default: "This amount will be deducted directly from your subsequent store accounts invoice balance." }
    ]
  },
  "debit-note": {
    archetype: "financial",
    icon: "BadgePlus",
    fields: [
      { key: "company", label: "Issuer Business", type: "text", default: "Apex Machining Co" },
      { key: "client", label: "Client Charged", type: "text", default: "Vanguard Tooling Industries" },
      { key: "invoiceNum", label: "Debit Note Ref", type: "text", default: "DBN-1042" },
      { key: "date", label: "Debit Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Surcharge Tax (%)", type: "number", default: 12 },
      { key: "discount", label: "Waived Fees ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Debit Adjustments (Desc:Qty:Rate)", type: "textarea", default: "Undercharged Invoice #8409:1:420\nAdditional Alloy Surcharge Fee:1:180" },
      { key: "notes", label: "Reason for Debit", type: "textarea", default: "Issued to correct pricing understatement on original billing invoice lines." }
    ]
  },

  // Resumes & Letters (17-25, 51-58)
  "resume-builder-pro": {
    archetype: "document",
    icon: "FileUser",
    fields: [
      { key: "company", label: "Full Name", type: "text", default: "Alexander Wright" },
      { key: "client", label: "Title / Profession", type: "text", default: "Lead Solutions Architect" },
      { key: "invoiceNum", label: "Contact Details", type: "text", default: "alex.wright@gmail.com | (555) 019-3829 | San Francisco, CA" },
      { key: "date", label: "Skills (Comma Separated)", type: "text", default: "System Architecture, React, Node.js, GraphQL, AWS Cloud, Kubernetes" },
      { key: "dueDate", label: "Education", type: "text", default: "B.S. in Computer Science - Stanford University (2018)" },
      { key: "itemsRaw", label: "Professional Experience (Details)", type: "textarea", default: "Senior Software Engineer @ Tech Solutions (2022 - Present)\n- Built secure low-latency client APIs for 1M+ active users\n- Streamlined multi-tenant databases saving $20k monthly\n\nFull-Stack Dev @ WebApp Systems (2018 - 2022)\n- Managed UI layout conversion from monolithic code to React SPA frameworks" },
      { key: "notes", label: "Professional Summary", type: "textarea", default: "Driven, result-oriented Software Architect with 8+ years designing scalable cloud backends and responsive frontends. Proven track record leading agile developer circles." }
    ]
  },
  "cv-builder": {
    archetype: "document",
    icon: "FileCheck",
    fields: [
      { key: "company", label: "Full CV Name", type: "text", default: "Dr. Evelyn Cartwright" },
      { key: "client", label: "Academic / Research Field", type: "text", default: "Associate Professor of Bioinformatics" },
      { key: "invoiceNum", label: "Contact & Portfolio Link", type: "text", default: "e.cartwright@university.edu | www.cartwrightbio.org" },
      { key: "date", label: "Primary Research Core", type: "text", default: "Genomic sequencing, statistical modeling, R, Python, machine learning models" },
      { key: "dueDate", label: "Academic Background", type: "text", default: "Ph.D. in Biostatistics - Johns Hopkins University (2015)" },
      { key: "itemsRaw", label: "Publications & Experience", type: "textarea", default: "Research Fellow @ Biotech Lab (2018 - Present)\n- Published 14 peer-reviewed articles regarding sequence clusters\n- Secured $2M NIH development grant\n\nPostdoctoral Researcher @ State University (2015 - 2018)" },
      { key: "notes", label: "Research Statement", type: "textarea", default: "Dedicated bioinformatics scientist specializing in developing scalable algorithms for high-throughput genomic data interpretation. Committed to mentorship and scientific instruction." }
    ]
  },
  "cover-letter": {
    archetype: "document",
    icon: "MailOpen",
    fields: [
      { key: "company", label: "Sender Name & Contact", type: "text", default: "Peter Parker\nQueens, NY | peter.parker@dailybugle.com" },
      { key: "client", label: "Recipient / Hiring Manager", type: "text", default: "Director of Communications\nOsCorp Technologies" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Application for Senior Photojournalist Role" },
      { key: "date", label: "Letter Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Cover Letter Body", type: "textarea", default: "Dear Hiring Team,\n\nI am writing to express my strong interest in the Senior Photojournalist vacancy at OsCorp. With over five years of active field photography experience reporting in high-stakes environments, I possess a unique knack for capturing stories that matter.\n\nMy work requires speed, absolute precision under pressure, and creative layout structures. I am excited at the prospect of bringing this unique narrative vision to your corporate PR catalog. Thank you for your time and evaluation." }
    ]
  },
  "portfolio-resume": {
    archetype: "document",
    icon: "FolderGit2",
    fields: [
      { key: "company", label: "Creative Portfolio Name", type: "text", default: "Luna Lovegood" },
      { key: "client", label: "Artistic Specialty", type: "text", default: "Interactive UI/UX Designer & Vector Artist" },
      { key: "invoiceNum", label: "Dribbble / GitHub / Site", type: "text", default: "luna.design | github.com/luna-ux" },
      { key: "date", label: "Tools Stack", type: "text", default: "Figma, Adobe Illustrator, CSS Motion, Tailwind CSS, Spline 3D" },
      { key: "dueDate", label: "Key Achievements", type: "text", default: "Redesigned FinTech dashboard boosting client signups by 40%." },
      { key: "itemsRaw", label: "Active Project Showcases", type: "textarea", default: "Omni-Wallet Crypto App UI\n- High-fidelity visual mockup of user ledger screens\n- Micro-animations and dark neon glassmorphism layout\n\nEcoGrid Dashboard Layout\n- Minimalist admin panel tracking local solar grids" },
      { key: "notes", label: "Creative Philosophy", type: "textarea", default: "I design intuitive interactive layouts where beauty matches accessibility rules. I craft experiences that make technical data simple." }
    ]
  },
  "bio-data": {
    archetype: "document",
    icon: "FileHeart",
    fields: [
      { key: "company", label: "Applicant Name", type: "text", default: "Rohan Sharma" },
      { key: "client", label: "Key Purpose", type: "text", default: "Personal Bio-Data Profile" },
      { key: "invoiceNum", label: "Contact Phone & Address", type: "text", default: "rohan.sharma@gmail.com | New Delhi, India" },
      { key: "date", label: "Date of Birth / Age", type: "text", default: "1998-05-14 (28 Years)" },
      { key: "dueDate", label: "Languages / Passions", type: "text", default: "English, Hindi, Sanskrit | Hiking, Chess, Blogging" },
      { key: "itemsRaw", label: "Family / Background Specs", type: "textarea", default: "Father: Retired Civil Engineer\nMother: Associate High School Principal\nSiblings: 1 Younger Sister (Software Engineer)" },
      { key: "notes", label: "Personal Objectives", type: "textarea", default: "Humble, dedicated professional seeking a lifelong partnership aligned with cultural values, mutual respect, and academic aspirations." }
    ]
  },
  "job-application": {
    archetype: "document",
    icon: "FileSpreadsheet",
    fields: [
      { key: "company", label: "Applicant Personal Info", type: "text", default: "Jessica Jones | (555) 018-4920" },
      { key: "client", label: "Prospective Employer", type: "text", default: "HR Department, Stark Tech Group" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Formal Job Application: Security Analyst" },
      { key: "date", label: "Submission Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Application Statement", type: "textarea", default: "Dear Recruitment Council,\n\nPlease accept this formal application for the Security Analyst vacancy. With my rich background in digital threat management, network scanning, and server audits, I am eager to join your team.\n\nI confirm all certifications in my CV are valid. I am available for interviews immediately." }
    ]
  },
  "experience-letter": {
    archetype: "document",
    icon: "Briefcase",
    fields: [
      { key: "company", label: "Employer Organization", type: "text", default: "Zeta Digital Services Corp" },
      { key: "client", label: "Employee Name", type: "text", default: "Timothy Vance" },
      { key: "invoiceNum", label: "Employee ID", type: "text", default: "EMP-948" },
      { key: "date", label: "Date of Release", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Tenure Period", type: "text", default: "2022-03-01 to 2026-06-30" },
      { key: "notes", label: "Certificate of Experience", type: "textarea", default: "To Whom It May Concern,\n\nThis is to certify that Timothy Vance has served at Zeta Digital Services Corp as a Senior Database Administrator for over four years. During his tenure, his performance was consistently outstanding.\n\nHe has shown stellar problem-solving capability and strong work ethics. We wish him the absolute best in all future career undertakings." }
    ]
  },
  "recommendation-letter": {
    archetype: "document",
    icon: "Award",
    fields: [
      { key: "company", label: "Recommender (Name & Role)", type: "text", default: "Dr. Alistair Sterling\nDean of Engineering, Tech Academy" },
      { key: "client", label: "Candidate Recommendation For", type: "text", default: "Lucas Vane" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Letter of Academic Recommendation" },
      { key: "date", label: "Date of Recommendation", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Recommendation Body", type: "textarea", default: "Dear Admissions Panel,\n\nI am writing to highly recommend Lucas Vane for your Graduate Computer Engineering framework. As his supervisor during his capstone project on cloud neural engines, I have seen firsthand his intellectual curiosity and analytical precision.\n\nHe possesses rare focus and is a cooperative peer. He has my highest endorsement without any reservations." }
    ]
  },
  "salary-slip": {
    archetype: "financial",
    icon: "Coins",
    fields: [
      { key: "company", label: "Company Employer", type: "text", default: "Sterling FinTech Solutions" },
      { key: "client", label: "Employee Name", type: "text", default: "Matthew Murdock" },
      { key: "invoiceNum", label: "Salary Slip ID", type: "text", default: "SLIP-JUN-2026" },
      { key: "date", label: "Pay Period", type: "text", default: "June 2026" },
      { key: "taxRate", label: "Tax Deduction (%)", type: "number", default: 12 },
      { key: "discount", label: "Health Ins. Deduction ($)", type: "number", default: 150 },
      { key: "itemsRaw", label: "Earnings Components (Desc:Qty:Rate)", type: "textarea", default: "Basic Salary:1:5400\nHouse Rent Allowance (HRA):1:1200\nSpecial Travel Allowance:1:350\nPerformance Bonus:1:800" },
      { key: "notes", label: "Disbursement Info", type: "textarea", default: "Funds wired directly to registered banking account ending in *9024." }
    ]
  },
  "employee-id": {
    archetype: "card",
    icon: "Contact",
    fields: [
      { key: "company", label: "Company Name", type: "text", default: "Apex Cybernetics" },
      { key: "client", label: "Employee Name", type: "text", default: "Marcus Wright" },
      { key: "invoiceNum", label: "Employee ID No", type: "text", default: "ID-9048-AX" },
      { key: "date", label: "Department", type: "text", default: "Special R&D Projects" },
      { key: "dueDate", label: "Issue & Expiry Dates", type: "text", default: "ISSUED: 01/2026 • EXPIRES: 01/2031" },
      { key: "notes", label: "Back Instructions", type: "textarea", default: "If found, please return to: Apex Cybernetics, 100 Innovation Blvd, Suite 400. This card is proprietary asset of the company." }
    ]
  },

  // Cards & Passes (26-36, 70-72)
  "business-card-gen": {
    archetype: "card",
    icon: "Contact2",
    fields: [
      { key: "company", label: "Brand / Studio", type: "text", default: "Stellar Creative Lab" },
      { key: "client", label: "Your Full Name", type: "text", default: "Bruce Banner" },
      { key: "invoiceNum", label: "Corporate Title", type: "text", default: "Principal Nuclear Biologist" },
      { key: "date", label: "Email & Phone", type: "text", default: "bruce.banner@stellar.com | (555) 492-3012" },
      { key: "dueDate", label: "HQ Address", type: "text", default: "Tech Tower, Floor 45, SFO" },
      { key: "notes", label: "Motto / Logo Text", type: "textarea", default: "Precision • Bio-Defense • Scaled Systems" }
    ]
  },
  "visiting-card": {
    archetype: "card",
    icon: "UserSquare",
    fields: [
      { key: "company", label: "Independent Shop", type: "text", default: "Oakwood Bespoke Furniture" },
      { key: "client", label: "Artisan Woodworker", type: "text", default: "Ron Swanson" },
      { key: "invoiceNum", label: "Contact Details", type: "text", default: "ron.oakwood@pawnee.gov | (555) 902-1200" },
      { key: "date", label: "Specialty", type: "text", default: "Hand-carved premium timber, dining tables, cabin design" },
      { key: "dueDate", label: "Workplace Address", type: "text", default: "Cabin 3, Pine Ridge Road, Pawnee, IN" },
      { key: "notes", label: "Slogan", type: "textarea", default: "Zero metal screws. Built to survive centuries." }
    ]
  },
  "company-profile": {
    archetype: "document",
    icon: "Building2",
    fields: [
      { key: "company", label: "Company Profile Title", type: "text", default: "Vanguard Global Industries" },
      { key: "client", label: "Industry Core", type: "text", default: "AI Grid Management & Logistics" },
      { key: "invoiceNum", label: "Headquarters", type: "text", default: "Vanguard Tower, Suite 10, SFO" },
      { key: "date", label: "Founded Year", type: "text", default: "Est. 2018 | 500+ global workforce" },
      { key: "dueDate", label: "Company Mission", type: "text", default: "Automating heavy industrial infrastructures through local agent neural networks." },
      { key: "itemsRaw", label: "Milestones / Service Stack", type: "textarea", default: "High-Load Machine Schedulers\nSmart Grid load optimization\nAutomated delivery logistics controllers" },
      { key: "notes", label: "Executive Statement", type: "textarea", default: "Vanguard is committed to reducing corporate energy footprints. Our local-first container pipelines ensure complete security compliance." }
    ]
  },
  "letterhead-gen": {
    archetype: "document",
    icon: "FileHeart",
    fields: [
      { key: "company", label: "Header Business Details", type: "text", default: "STARK ENTERPRISES INC • 10880 MALIBU ROAD, CA" },
      { key: "client", label: "Recipient / Address", type: "text", default: "To Whom It May Concern" },
      { key: "invoiceNum", label: "Official Ref ID", type: "text", default: "REF-STARK-2026-94" },
      { key: "date", label: "Document Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Letterhead Body", type: "textarea", default: "Write your official memo letter details here...\n\nWe confirm Stark Enterprises maintains the highest engineering compliance benchmarks. None of your data leaks out of local preview nodes." }
    ]
  },
  "certificate-gen-pro": {
    archetype: "certificate",
    icon: "Award",
    fields: [
      { key: "company", label: "Issuer Title", type: "text", default: "Tech Academy of Science" },
      { key: "client", label: "Recipient Name", type: "text", default: "Tony Stark" },
      { key: "invoiceNum", label: "Achievement Title", type: "text", default: "Certificate of Cloud Mastery" },
      { key: "date", label: "Date of Award", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Presenter Signature Title", type: "text", default: "Dr. Hank Pym (Lead Investigator)" },
      { key: "notes", label: "Certificate Statement", type: "textarea", default: "For successfully mastering multi-threaded system pipelines and demonstrating absolute excellence in client-side server deployment loops." }
    ]
  },
  "appreciation-cert": {
    archetype: "certificate",
    icon: "Award",
    fields: [
      { key: "company", label: "Organization Name", type: "text", default: "Red Cross Volunteer Services" },
      { key: "client", label: "Awarded To", type: "text", default: "Barry Allen" },
      { key: "invoiceNum", label: "Certificate of Appreciation", type: "text", default: "Outstanding Volunteer Contribution" },
      { key: "date", label: "Issue Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Director Title", type: "text", default: "Iris West (Managing Director)" },
      { key: "notes", label: "Appreciation Statement", type: "textarea", default: "For your rapid, selfless volunteer work during the local rehabilitation drives. Your speed and dedication saved countess program hours." }
    ]
  },
  "award-cert": {
    archetype: "certificate",
    icon: "Award",
    fields: [
      { key: "company", label: "Host Institution", type: "text", default: "Global Design Summit" },
      { key: "client", label: "Award Laureate", type: "text", default: "Miles Morales" },
      { key: "invoiceNum", label: "Award Category", type: "text", default: "Innovative Vector Stylist of the Year" },
      { key: "date", label: "Gala Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Head Judge Name", type: "text", default: "Gwen Stacy (Chief Curator)" },
      { key: "notes", label: "Award Citation", type: "textarea", default: "Presented for pioneering vibrant, high-contrast urban vector illustrations and demonstrating exceptional visual layout harmony." }
    ]
  },
  "membership-card": {
    archetype: "card",
    icon: "UserCheck",
    fields: [
      { key: "company", label: "Club Name", type: "text", default: "The Cosmopolitan Club" },
      { key: "client", label: "Member Name", type: "text", default: "Steven Rogers" },
      { key: "invoiceNum", label: "Membership No", type: "text", default: "MEM-1941-AX" },
      { key: "date", label: "Tier Status", type: "text", default: "Elite Lifetime Charter Member" },
      { key: "dueDate", label: "Valid Thru", type: "text", default: "NEVER EXPIRES" },
      { key: "notes", label: "Terms of Use", type: "textarea", default: "This membership card is non-transferable. Entitles holder to priority lounge ingress, dining discounts, and guest invitation access." }
    ]
  },
  "id-card-gen": {
    archetype: "card",
    icon: "Contact",
    fields: [
      { key: "company", label: "Authority Agency", type: "text", default: "National Security Agency" },
      { key: "client", label: "Personnel Name", type: "text", default: "Natasha Romanoff" },
      { key: "invoiceNum", label: "Badge Index ID", type: "text", default: "NSA-AGENT-007" },
      { key: "date", label: "Clearance Level", type: "text", default: "Level 10 Classified Access" },
      { key: "dueDate", label: "Expiry Date", type: "text", default: "06/2030" },
      { key: "notes", label: "Confidentiality Warning", type: "textarea", default: "This card holds high-clearance cryptokeys. Unauthorized duplicate attempts are detected instantly." }
    ]
  },
  "event-pass": {
    archetype: "card",
    icon: "Ticket",
    fields: [
      { key: "company", label: "Mega Fest", type: "text", default: "HyperCon Tech Festival 2026" },
      { key: "client", label: "Pass Holder Name", type: "text", default: "Clark Kent" },
      { key: "invoiceNum", label: "Pass ID Ref", type: "text", default: "PASS-VIP-9024" },
      { key: "date", label: "Access Level", type: "text", default: "VIP ALL-ACCESS PASSPORT" },
      { key: "dueDate", label: "Dates of Event", type: "text", default: "July 12th - 15th, 2026" },
      { key: "notes", label: "Gate Notice", type: "textarea", default: "Scan barcode at Hall C VIP terminal. Includes access to backstage interview pods and free lounge buffet rails." }
    ]
  },

  // Tickets (37-42)
  "bus-ticket": {
    archetype: "ticket",
    icon: "Bus",
    fields: [
      { key: "company", label: "Transit Operator", type: "text", default: "Greyhound Intercity" },
      { key: "client", label: "Passenger Name", type: "text", default: "Wade Wilson" },
      { key: "invoiceNum", label: "Ticket Number", type: "text", default: "BUS-80324-X" },
      { key: "date", label: "Departure Date", type: "date", default: "2026-07-10" },
      { key: "dueDate", label: "From / Origin", type: "text", default: "New York Port Authority" },
      { key: "itemsRaw", label: "To / Destination", type: "text", default: "Boston South Station" },
      { key: "notes", label: "Seat & Schedule Details", type: "textarea", default: "SEAT: 14B | DEPART TIME: 08:30 | PLATFORM: 4A" }
    ]
  },
  "train-ticket": {
    archetype: "ticket",
    icon: "Train",
    fields: [
      { key: "company", label: "Rail Network", type: "text", default: "Amtrak Acela Express" },
      { key: "client", label: "Passenger Name", type: "text", default: "Sherlock Holmes" },
      { key: "invoiceNum", label: "Booking Reference", type: "text", default: "PNR-RAIL-8402" },
      { key: "date", label: "Travel Date", type: "date", default: "2026-07-15" },
      { key: "dueDate", label: "Origin Station", type: "text", default: "London Baker Street" },
      { key: "itemsRaw", label: "Destination Station", type: "text", default: "Edinburgh Waverley" },
      { key: "notes", label: "Coach & Seat Details", type: "textarea", default: "COACH: C4 | SEAT: 221B (First Class Window) | DEPARTS: 14:15" }
    ]
  },
  "flight-ticket": {
    archetype: "ticket",
    icon: "Plane",
    fields: [
      { key: "company", label: "Airline Carrier", type: "text", default: "Apex Airways" },
      { key: "client", label: "Passenger Name", type: "text", default: "Hal Jordan" },
      { key: "invoiceNum", label: "E-Ticket PNR Ref", type: "text", default: "APX-FLY-772" },
      { key: "date", label: "Flight Date", type: "date", default: "2026-07-18" },
      { key: "dueDate", label: "Departure Airport (From)", type: "text", default: "LAX - Los Angeles" },
      { key: "itemsRaw", label: "Arrival Airport (To)", type: "text", default: "HND - Tokyo Haneda" },
      { key: "notes", label: "Boarding & Seat details", type: "textarea", default: "SEAT: 01A | CLASS: First Suite | BOARDING: 10:45 | GATE: G12" }
    ]
  },
  "movie-ticket": {
    archetype: "ticket",
    icon: "Film",
    fields: [
      { key: "company", label: "Cinema Complex", type: "text", default: "Neon Cyber Theater" },
      { key: "client", label: "Movie Title", type: "text", default: "Blade Runner 2049 (IMAX 3D)" },
      { key: "invoiceNum", label: "Order Receipt No", type: "text", default: "MOV-84920" },
      { key: "date", label: "Show Date", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Cinema Hall", type: "text", default: "Hall 3 (Strobe Laser System)" },
      { key: "itemsRaw", label: "Showtime Slot", type: "text", default: "21:30 (Late Night)" },
      { key: "notes", label: "Seat Coordinates", type: "textarea", default: "ROW: J | SEATS: 18, 19 (Comfort Recliners) | TICKET TYPE: Adult" }
    ]
  },
  "event-ticket": {
    archetype: "ticket",
    icon: "Music",
    fields: [
      { key: "company", label: "Concert Arena", type: "text", default: "Madison Square Garden" },
      { key: "client", label: "Performer / Event", type: "text", default: "DaFT PuNK Alive Reunion" },
      { key: "invoiceNum", label: "Ticket ID No", type: "text", default: "TKT-DP-991" },
      { key: "date", label: "Concert Date", type: "date", default: "2026-10-31" },
      { key: "dueDate", label: "Access Tier", type: "text", default: "General Admission Arena Pit" },
      { key: "itemsRaw", label: "Doors Open Time", type: "text", default: "18:00 (6:00 PM)" },
      { key: "notes", label: "Safety Warning", type: "textarea", default: "ID matches ticket name. Strobe light effect warnings in active operation throughout performance." }
    ]
  },
  "parking-ticket": {
    archetype: "ticket",
    icon: "SquarePower",
    fields: [
      { key: "company", label: "Parking Operator", type: "text", default: "Metro Safe Parking Corp" },
      { key: "client", label: "Vehicle Plate", type: "text", default: "BAT-991-CA" },
      { key: "invoiceNum", label: "Ticket Slip Ref", type: "text", default: "PK-10492" },
      { key: "date", label: "Entry Timestamp", type: "text", default: "2026-07-01 18:32" },
      { key: "dueDate", label: "Parking Bay Code", type: "text", default: "Bay B4, Level -2" },
      { key: "itemsRaw", label: "Charge Tier", type: "text", default: "$4.00 per Hour flat" },
      { key: "notes", label: "Security warning", type: "textarea", default: "Keep this ticket slip out of direct dashboard heat. Do not leave valuables inside car cabin." }
    ]
  },

  // Restaurants, Medical & Schools (43-50)
  "qr-menu": {
    archetype: "marketing",
    icon: "QrCode",
    fields: [
      { key: "company", label: "Restaurant Name", type: "text", default: "The Neon Bistro" },
      { key: "client", label: "Cuisine Category", type: "text", default: "Gourmet Fusion & Artisan Cocktails" },
      { key: "invoiceNum", label: "Menu QR Content Link", type: "text", default: "https://the-neon-bistro.com/menu" },
      { key: "date", label: "Active Promos", type: "text", default: "15% OFF your first mobile ordering checkout!" },
      { key: "notes", label: "Featured House Items", type: "textarea", default: "🔥 Truffle Fries with Parmesan - $12\n🍔 Classic Wagyu Neon Burger - $18\n🍹 Mint-Matcha Mojito Refresher - $9" }
    ]
  },
  "restaurant-bill": {
    archetype: "financial",
    icon: "Utensils",
    fields: [
      { key: "company", label: "Bistro Name & Table", type: "text", default: "Le Parisien Diner (Table 12)" },
      { key: "client", label: "Guest Server", type: "text", default: "Pierre Dubois" },
      { key: "invoiceNum", label: "Bill Reference", type: "text", default: "DINE-84930" },
      { key: "date", label: "Dining Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "VAT Tax (%)", type: "number", default: 12 },
      { key: "discount", label: "Complimentary Starter ($)", type: "number", default: 15 },
      { key: "itemsRaw", label: "Dishes Ordered (Desc:Qty:Rate)", type: "textarea", default: "French Onion Soup Classic:2:14\nFilet Mignon Medium-Rare:1:42\nArtisanal Cheese Platter:1:25\nCabernet Sauvignon Glass:2:12" },
      { key: "notes", label: "Gratuity Note", type: "textarea", default: "18% Gratuity is recommended for your server. Pierre thanks you!" }
    ]
  },
  "hotel-invoice": {
    archetype: "financial",
    icon: "Hotel",
    fields: [
      { key: "company", label: "Resort Hotel", type: "text", default: "Grand Sunset Horizon Resort" },
      { key: "client", label: "Guest Name", type: "text", default: "Arthur Dent" },
      { key: "invoiceNum", label: "Folio Bill ID", type: "text", default: "FOLIO-10492" },
      { key: "date", label: "Checkout Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Tourism Levy / Tax (%)", type: "number", default: 8 },
      { key: "discount", label: "Loyalty Member Credit ($)", type: "number", default: 100 },
      { key: "itemsRaw", label: "Stays & Dining (Desc:Qty:Rate)", type: "textarea", default: "Sunset Suite Room (Nights):3:250\nIn-Room Service Dinner:1:65\nSpa Massage Sessions:2:90" },
      { key: "notes", label: "Hotel Check-out Policy", type: "textarea", default: "Hope you enjoyed your stay. Next booking loyalty discounts are ready on your account portal." }
    ]
  },
  "rental-invoice": {
    archetype: "financial",
    icon: "KeyRound",
    fields: [
      { key: "company", label: "Leasing Broker", type: "text", default: "Summit Property Management" },
      { key: "client", label: "Tenant Name", type: "text", default: "Harvey Specter" },
      { key: "invoiceNum", label: "Lease Invoice No", type: "text", default: "RENT-490382" },
      { key: "date", label: "Due Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Late Surcharge Fee (%)", type: "number", default: 0 },
      { key: "discount", label: "Deduction Adjustment ($)", type: "number", default: 0 },
      { key: "itemsRaw", label: "Rental Charges (Desc:Qty:Rate)", type: "textarea", default: "Monthly Penthouse Apartment Lease:1:3200\nCovered Garage Bay Allocation:2:150\nUtility Grid Maintenance Surcharge:1:80" },
      { key: "notes", label: "Lease Notice", type: "textarea", default: "Rent must reach broker banking pipelines within 5 days of statement due date." }
    ]
  },
  "medical-invoice": {
    archetype: "financial",
    icon: "HeartPulse",
    fields: [
      { key: "company", label: "Hospital / Medical Center", type: "text", default: "Metropolis General Hospital" },
      { key: "client", label: "Patient Name", type: "text", default: "Stephen Strange" },
      { key: "invoiceNum", label: "Medical Billing Folio", type: "text", default: "MED-84920" },
      { key: "date", label: "Treatment Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Medical Tax Surcharge (%)", type: "number", default: 5 },
      { key: "discount", label: "Insurance Cover payout ($)", type: "number", default: 1200 },
      { key: "itemsRaw", label: "Treatments & Labs (Desc:Qty:Rate)", type: "textarea", default: "Emergency Room Base Triage:1:450\nDetailed MRI Brain Scanning:1:850\nIV Antibiotics Medication Pack:2:120" },
      { key: "notes", label: "Insurance Claims Notice", type: "textarea", default: "Co-pay settled. Stark Medical insurance approved direct clearing on remaining balances." }
    ]
  },
  "clinic-receipt": {
    archetype: "financial",
    icon: "Stethoscope",
    fields: [
      { key: "company", label: "Clinic Practice", type: "text", default: "Dermatology Care Specialists" },
      { key: "client", label: "Patient Name", type: "text", default: "Selina Kyle" },
      { key: "invoiceNum", label: "Clinic Receipt No", type: "text", default: "CLIN-10492" },
      { key: "date", label: "Consult Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Consumable Surcharge (%)", type: "number", default: 0 },
      { key: "discount", label: "Deductions ($)", type: "number", default: 15 },
      { key: "itemsRaw", label: "Clinical Services (Desc:Qty:Rate)", type: "textarea", default: "Doctor Specialist Consult:1:120\nTargeted Laser Treatment Session:1:250\nSoothing Post-Laser Gels:2:35" },
      { key: "notes", label: "Payment Status", type: "textarea", default: "Thank you for visiting. Check-up appointment scheduled for 2026-08-01." }
    ]
  },
  "pharmacy-bill": {
    archetype: "financial",
    icon: "Pill",
    fields: [
      { key: "company", label: "Apothecary / Pharmacy", type: "text", default: "Green Cross Wellness Pharmacy" },
      { key: "client", label: "Prescription Patient", type: "text", default: "Luke Skywalker" },
      { key: "invoiceNum", label: "Rx Bill ID", type: "text", default: "RX-4920" },
      { key: "date", label: "Dispense Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Prescription Tax (%)", type: "number", default: 2.5 },
      { key: "discount", label: "State Subsidy Rebate ($)", type: "number", default: 35 },
      { key: "itemsRaw", label: "Medicines Dispensed (Desc:Qty:Rate)", type: "textarea", default: "Lantus Insulin Vial 10ml:2:75\nDisposable Syringe Pack (100s):1:18\nMulti-Vitamin Mineral Supplements:1:32" },
      { key: "notes", label: "Rx Warnings", type: "textarea", default: "Take insulin medication strictly as prescribed by clinical doctor. Keep refrigerated." }
    ]
  },
  "school-fee-receipt": {
    archetype: "financial",
    icon: "GraduationCap",
    fields: [
      { key: "company", label: "Educational School", type: "text", default: "Xavier's School for Gifted Youngsters" },
      { key: "client", label: "Student Name", type: "text", default: "Jean Grey" },
      { key: "invoiceNum", label: "Term Receipt ID", type: "text", default: "SCH-TERM1-2026" },
      { key: "date", label: "Paid Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Facility Fee Rate (%)", type: "number", default: 0 },
      { key: "discount", label: "Academic Scholarship ($)", type: "number", default: 1500 },
      { key: "itemsRaw", label: "Fee Components (Desc:Qty:Rate)", type: "textarea", default: "Advanced Physics Tuition (Term 1):1:4500\nLab Material Surcharge:1:350\nOn-Campus Dorm Room Fee:1:1200" },
      { key: "notes", label: "Receipt Statement", type: "textarea", default: "Tuition fee is settled in full. Term 2 invoices will issue on 2026-12-01." }
    ]
  },

  // HR Letters & Labels & Invitations (51-68, 69, 73)
  "payslip-gen": {
    archetype: "financial",
    icon: "FileHeart",
    fields: [
      { key: "company", label: "Employer Corporate", type: "text", default: "Apex Cyber Security Ltd" },
      { key: "client", label: "Employee Named", type: "text", default: "John Diggle" },
      { key: "invoiceNum", label: "Payslip Number", type: "text", default: "PAYSLIP-0948" },
      { key: "date", label: "Disbursal Date", type: "date", default: "2026-07-01" },
      { key: "taxRate", label: "Tax Deduction Rate (%)", type: "number", default: 15 },
      { key: "discount", label: "Provident Fund Deduction ($)", type: "number", default: 220 },
      { key: "itemsRaw", label: "Earnings Components (Desc:Qty:Rate)", type: "textarea", default: "Base Developer Wages:1:6800\nSpecial Security On-Call Allowance:1:1500\nWellness & Travel Surcharge:1:350" },
      { key: "notes", label: "HR Statement", type: "textarea", default: "Private earnings summary. Maintain secure discretion on corporate files." }
    ]
  },
  "salary-certificate": {
    archetype: "document",
    icon: "Award",
    fields: [
      { key: "company", label: "Employer Enterprise", type: "text", default: "Vanguard Engineering Labs" },
      { key: "client", label: "Target Employee", type: "text", default: "Peter Parker" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Certificate of Employment & Salary" },
      { key: "date", label: "Date of Issue", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Certificate Statement", type: "textarea", default: "To Whom It May Concern,\n\nThis is to certify that Peter Parker is employed with Vanguard Engineering Labs as a Full-time Senior Researcher since March 2022.\n\nHis gross monthly salary is $8,500.00. This certificate is issued upon his explicit request for loan evaluation purposes." }
    ]
  },
  "leave-letter": {
    archetype: "document",
    icon: "Mail",
    fields: [
      { key: "company", label: "Your Name & Department", type: "text", default: "Wally West (Core Networks Team)" },
      { key: "client", label: "Manager Name & Title", type: "text", default: "Cisco Ramon (Head of Infrastructure)" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Application for Annual Planned Vacation Leave" },
      { key: "date", label: "Submission Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Letter details", type: "textarea", default: "Dear Cisco,\n\nI am writing to request a planned annual vacation leave of 10 business days starting from 2026-08-01. I plan to return to active duties on 2026-08-15.\n\nI have delegated active server alerts monitoring tasks to timothy. My system setups are backup cloned. I hope you approve this leave request. Thank you." }
    ]
  },
  "appointment-letter": {
    archetype: "document",
    icon: "FileSignature",
    fields: [
      { key: "company", label: "Company Employer", type: "text", default: "Stark Tech Industries" },
      { key: "client", label: "Selected Candidate", type: "text", default: "Stephen Strange" },
      { key: "invoiceNum", label: "Reference ID", type: "text", default: "APT-STARK-804" },
      { key: "date", label: "Appointment Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Offer & Appointment Details", type: "textarea", default: "Dear Stephen,\n\nWe are delighted to formally offer you the position of Principal Clinical Consultant at Stark Tech Industries. Your work commences on 2026-08-01.\n\nYour annual base remuneration is set at $180,000.00. Please sign and return the copy of this appointment letter before July 15th as confirmation." }
    ]
  },
  "joining-letter": {
    archetype: "document",
    icon: "FileUser",
    fields: [
      { key: "company", label: "Your Full Name", type: "text", default: "Carol Danvers" },
      { key: "client", label: "Target Organization", type: "text", default: "HR Department, Alpha Air Force Academy" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Formal Duty Joining Report" },
      { key: "date", label: "Joining Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Joining letter details", type: "textarea", default: "Dear Hiring Council,\n\nI am writing to report my active joining at the academy today as Senior Flight Instructor, in reference to your appointment letter #AFA-904. I accept all core guidelines and terms.\n\nI look forward to training the next cadre of pilots." }
    ]
  },
  "resignation-letter": {
    archetype: "document",
    icon: "LogOut",
    fields: [
      { key: "company", label: "Your Name & Title", type: "text", default: "Wade Wilson (Junior Quality Analyst)" },
      { key: "client", label: "Manager Name & Company", type: "text", default: "Francis Freeman (Apex Tooling Group)" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Notice of Resignation" },
      { key: "date", label: "Resignation Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Resignation details", type: "textarea", default: "Francis,\n\nPlease accept this as formal notice of my resignation from Apex Tooling. My last operational workday is set for 2026-07-31.\n\nI appreciate the learning curve I faced here. I will hand over all my test script portfolios before my departure. I wish you and the team maximum success." }
    ]
  },
  "offer-letter": {
    archetype: "document",
    icon: "Handshake",
    fields: [
      { key: "company", label: "Company Branding", type: "text", default: "Quantum Compute Labs Ltd" },
      { key: "client", label: "Candidate Name", type: "text", default: "Jean Grey" },
      { key: "invoiceNum", label: "Subject", type: "text", default: "Formal Offer of Employment" },
      { key: "date", label: "Offer Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Offer letter details", type: "textarea", default: "Dear Jean,\n\nWe are excited to invite you to join Quantum Compute Labs as a Lead Physicist. This position reports directly to the Principal Researcher.\n\nWe offer basic salary package of $14,500.00 monthly with fully paid family health protection. We would be absolutely thrilled to have you lead our quantum gate development loops. Looking forward to your positive confirmation." }
    ]
  },
  "employment-contract": {
    archetype: "document",
    icon: "Briefcase",
    fields: [
      { key: "company", label: "Employer Firm", type: "text", default: "Stark Tech Enterprises S.A." },
      { key: "client", label: "Employee Name", type: "text", default: "Peter Parker" },
      { key: "invoiceNum", label: "Contract Reference ID", type: "text", default: "CON-STARK-2026" },
      { key: "date", label: "Contract Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Contractual Agreements", type: "textarea", default: "This employment contract establishes Peter Parker as full-time Research Assistant starting July 15th, 2026.\n\n1. Standard Workweek: 40 hours per week.\n2. Intellectual Property: All visual layouts, code modules, and device designs created belong strictly to Stark Tech Enterprises.\n3. Confidentiality: Employee agrees to complete non-disclosure of Stark container systems. Violation results in legal enforcement." }
    ]
  },
  "barcode-gen-new": {
    archetype: "marketing",
    icon: "Barcode",
    fields: [
      { key: "company", label: "Seller Brand", type: "text", default: "Superstore Retailers" },
      { key: "client", label: "Product SKU Description", type: "text", default: "Wireless Noise-Canceling Headphones v4" },
      { key: "invoiceNum", label: "Barcode Core (Digits/Code)", type: "text", default: "748201948301" },
      { key: "date", label: "Batch Reference", type: "text", default: "BATCH-2026-AX" },
      { key: "notes", label: "Pricing Tags", type: "text", default: "MSRP: $149.00 • Made Client-Side" }
    ]
  },
  "qr-label": {
    archetype: "marketing",
    icon: "QrCode",
    fields: [
      { key: "company", label: "Brand Label", type: "text", default: "Matrix Tech Laboratories" },
      { key: "client", label: "Product Asset", type: "text", default: "Test Server Rack Node #2B" },
      { key: "invoiceNum", label: "QR Asset URL / Text", type: "text", default: "https://matrix-labs.com/assets/rack-2b" },
      { key: "date", label: "Safety Status", type: "text", default: "ONLINE • CLEARANCE LEVEL 1" },
      { key: "notes", label: "Warning Details", type: "textarea", default: "High electrical current risk. Scan QR code client-side to inspect daily temperature diagnostic logs." }
    ]
  },
  "shipping-label": {
    archetype: "marketing",
    icon: "Truck",
    fields: [
      { key: "company", label: "Shipper (From Address)", type: "text", default: "Fulfillment Center North\n100 Logistics Way, Chicago, IL" },
      { key: "client", label: "Consignee (Ship-To Address)", type: "text", default: "Diana Prince\n750 Museum Blvd, Paris, France" },
      { key: "invoiceNum", label: "Tracking Number ID", type: "text", default: "TRK-FEDEX-948201" },
      { key: "date", label: "Shipping Date", type: "date", default: "2026-07-01" },
      { key: "notes", label: "Package Specs", type: "text", default: "WEIGHT: 4.5 lbs • SERVICE: Priority Air Freight" }
    ]
  },
  "address-label": {
    archetype: "marketing",
    icon: "Mail",
    fields: [
      { key: "company", label: "Sender Name", type: "text", default: "Stark Tower Mailroom\nMalibu, CA" },
      { key: "client", label: "Addressee Name & Location", type: "text", default: "Bruce Wayne\nWayne Manor, Gotham City, NJ" },
      { key: "invoiceNum", label: "Zip / Postal Code", type: "text", default: "07001" },
      { key: "date", label: "Handling Note", type: "text", default: "URGENT HAND-DELIVER ONLY" },
      { key: "notes", label: "Delivery Note", type: "text", default: "Leave with butler Alfred if master is unavailable." }
    ]
  },
  "product-label": {
    archetype: "marketing",
    icon: "Tag",
    fields: [
      { key: "company", label: "Company Brand", type: "text", default: "Celestial Brew Distillery" },
      { key: "client", label: "Product Title", type: "text", default: "Premium Botanical Tonic" },
      { key: "invoiceNum", label: "QR / Scan Ref", type: "text", default: "SKU-CELEST-BOT" },
      { key: "date", label: "Product Subtitle", type: "text", default: "Cold-pressed • Organic • 100% Client Created" },
      { key: "notes", label: "Ingredients details", type: "textarea", default: "Ingredients: Carbonated Spring Water, Natural Quinine Essence, Elderflower Petal Extract, Pure Cane Sugar." }
    ]
  },
  "wedding-invitation": {
    archetype: "marketing",
    icon: "Heart",
    fields: [
      { key: "company", label: "Couple Names", type: "text", default: "Emma & Michael" },
      { key: "client", label: "Guest Greeting", type: "text", default: "We cordially invite you to celebrate our union!" },
      { key: "invoiceNum", label: "Ceremony Venue", type: "text", default: "The Grand Pavilion, Napa Valley, CA" },
      { key: "date", label: "Celebration Date", type: "date", default: "2026-09-18" },
      { key: "dueDate", label: "Timings", type: "text", default: "Reception starts at 16:00 (4:00 PM)" },
      { key: "notes", label: "RSVP Guidelines", type: "textarea", default: "Please register your RSVP details before August 1st via email or physical cards." }
    ]
  },
  "birthday-invitation": {
    archetype: "marketing",
    icon: "Cake",
    fields: [
      { key: "company", label: "Host Name", type: "text", default: "Peter Parker" },
      { key: "client", label: "Invitation Slogan", type: "text", default: "Celebrating My 21st Birthday Bash!" },
      { key: "invoiceNum", label: "Party Location", type: "text", default: "Queens Arcade Lounge, NY" },
      { key: "date", label: "Party Date", type: "date", default: "2026-08-10" },
      { key: "dueDate", label: "Timing", type: "text", default: "7:00 PM onwards" },
      { key: "notes", label: "Dress Code & Theme", type: "textarea", default: "Retro arcade vibes. Free game coins, pizza buffet and pop-sodas are served all night." }
    ]
  },
  "greeting-card": {
    archetype: "marketing",
    icon: "Sparkles",
    fields: [
      { key: "company", label: "Greeting Header", type: "text", default: "Season's Greetings!" },
      { key: "client", label: "To / Recipient Name", type: "text", default: "Dear Friend" },
      { key: "invoiceNum", label: "Closing Slogan", type: "text", default: "Warmest Wishes for Health & Joy" },
      { key: "date", label: "Signature", type: "text", default: "With Love, The Stark Family" },
      { key: "notes", label: "Card Personal Message", type: "textarea", default: "Wishing you a stellar year ahead! May all your client-side front-ends build green and your algorithms compute with maximum efficiency." }
    ]
  },
  "gift-voucher": {
    archetype: "marketing",
    icon: "Gift",
    fields: [
      { key: "company", label: "Store Brand", type: "text", default: "Cosmic Audio Emporium" },
      { key: "client", label: "Gift Voucher Value", type: "text", default: "$150.00" },
      { key: "invoiceNum", label: "Voucher Code Reference", type: "text", default: "GIFT-COSMIC-84920" },
      { key: "date", label: "Expiry Date", type: "date", default: "2027-01-01" },
      { key: "notes", label: "Usage Terms", type: "textarea", default: "Redeemable at any physical or digital storefront. Coupon holds no active cash refund options." }
    ]
  },
  "coupon-generator": {
    archetype: "marketing",
    icon: "Ticket",
    fields: [
      { key: "company", label: "Promo Sponsor", type: "text", default: "Hyper Gaming Hub" },
      { key: "client", label: "Coupon Promo Code", type: "text", default: "HYPER-PLAY-30" },
      { key: "invoiceNum", label: "Discount Value", type: "text", default: "30% OFF ALL ACCESSORIES" },
      { key: "date", label: "Valid Till", type: "date", default: "2026-12-31" },
      { key: "notes", label: "Usage Policy", type: "textarea", default: "Enter promo code HYPER-PLAY-30 during mobile grid checkout. Valid on active headsets and gamepads." }
    ]
  },
  "cert-verification-qr": {
    archetype: "marketing",
    icon: "QrCode",
    fields: [
      { key: "company", label: "Verifying Board", type: "text", default: "National Cybersecurity Council" },
      { key: "client", label: "Certified Professional", type: "text", default: "Sarah Connor" },
      { key: "invoiceNum", label: "Certificate Serial Ref", type: "text", default: "CERT-SEC-9902" },
      { key: "date", label: "Verification QR URL", type: "text", default: "https://verify-board.gov/certs/9902" },
      { key: "notes", label: "Verification Notice", type: "textarea", default: "This certificate is fully registered in government ledger databases. Scan QR code client-side to verify active security credentials." }
    ]
  },
  "event-badge": {
    archetype: "card",
    icon: "Contact",
    fields: [
      { key: "company", label: "Summit Event", type: "text", default: "SaaS Builders Conference 2026" },
      { key: "client", label: "Attendee Name", type: "text", default: "Tony Stark" },
      { key: "invoiceNum", label: "Registration No", type: "text", default: "REG-94820" },
      { key: "date", label: "Access Tier", type: "text", default: "PLATINUM SPEAKER" },
      { key: "dueDate", label: "Venue Details", type: "text", default: "Silicon Dome Hall 1, SFO" },
      { key: "notes", label: "Badge guidelines", type: "textarea", default: "Wear this badge visually at all times. Entitles speaker to backstage catering and lounge pods ingress." }
    ]
  },
  "student-id": {
    archetype: "card",
    icon: "GraduationCap",
    fields: [
      { key: "company", label: "University Name", type: "text", default: "Empire State University" },
      { key: "client", label: "Student Name", type: "text", default: "Peter Parker" },
      { key: "invoiceNum", label: "Student ID Number", type: "text", default: "ESU-ST-83204" },
      { key: "date", label: "Academic Course", type: "text", default: "B.Sc. in Physics & Biophysics" },
      { key: "dueDate", label: "Valid Academic Year", type: "text", default: "2025 - 2029" },
      { key: "notes", label: "Back Warning", type: "textarea", default: "Proprietary card. If found, please drop at: ESU Office of Student Registration, NY. Library card access enabled." }
    ]
  },
  "library-card": {
    archetype: "card",
    icon: "BookOpen",
    fields: [
      { key: "company", label: "Library Association", type: "text", default: "Central City Library Grid" },
      { key: "client", label: "Cardholder Member", type: "text", default: "Barry Allen" },
      { key: "invoiceNum", label: "Library Card No", type: "text", default: "LIB-CC-80492" },
      { key: "date", label: "Access Tier", type: "text", default: "Premium Researcher Account" },
      { key: "dueDate", label: "Expiry Date", type: "text", default: "12/2030" },
      { key: "notes", label: "Borrowing Terms", type: "textarea", default: "Limit of 10 concurrent volume rentals. Late fee is $0.25 per day per volume book. Return books on time." }
    ]
  },
  "membership-certificate": {
    archetype: "certificate",
    icon: "Award",
    fields: [
      { key: "company", label: "Professional Body", type: "text", default: "IEEE Computer Society" },
      { key: "client", label: "Elected Member", type: "text", default: "Tony Stark" },
      { key: "invoiceNum", label: "Membership Honor Title", type: "text", default: "Senior Fellow Charter Membership" },
      { key: "date", label: "Date of Induction", type: "date", default: "2026-07-01" },
      { key: "dueDate", label: "Elected Board President", type: "text", default: "Vint Cerf (Senior Committee)" },
      { key: "notes", label: "Membership Statement", type: "textarea", default: "Elected for exceptional engineering contributions to decentralized system architectures and maintaining active community leadership guidelines." }
    ]
  }
};

// "Award Certificate Maker" reuses the award-cert template/archetype.
TOOL_CONFIGS["certificate-generator"] = TOOL_CONFIGS["award-cert"];

export default function DynamicDocumentEngine({ toolId, toolName, category, onNavigate }: DocumentEngineProps) {
  const config = TOOL_CONFIGS[toolId];
  if (!config) return <p className="text-sm text-gray-400 p-6">Loading or unsupported tool configuration...</p>;

  // Form State
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [logoFile, setLogoFile] = useState<string | null>(null);
  const [typedSignature, setTypedSignature] = useState("");
  const [sigType, setSigType] = useState<"type" | "draw">("type");
  const [selectedTemplate, setSelectedTemplate] = useState<"neon" | "corporate" | "minimal" | "regal">("neon");
  const [selectedFont, setSelectedFont] = useState<"font-sans" | "font-serif" | "font-mono" | "font-sans uppercase tracking-wider">("font-sans");
  const [themeColor, setThemeColor] = useState("#4F46E5"); // Neon Green default
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaved, setIsSaved] = useState(false);

  // Drawing Canvas ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Initialize form default values
  useEffect(() => {
    const saved = localStorage.getItem(`free_tools_save_${toolId}`);
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
        return;
      } catch (e) {}
    }
    // Set default data
    const defaults: Record<string, any> = {};
    config.fields.forEach(f => {
      defaults[f.key] = f.default;
    });
    setFormData(defaults);
    setTypedSignature("Timothy Vance");
  }, [toolId]);

  // Handle value change & validation
  const handleFieldChange = (key: string, value: any) => {
    const updated = { ...formData, [key]: value };
    setFormData(updated);
    localStorage.setItem(`free_tools_save_${toolId}`, JSON.stringify(updated));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);

    // Validate
    if (!value && value !== 0) {
      setErrors(prev => ({ ...prev, [key]: "This parameter cannot be empty." }));
    } else {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const resetForm = () => {
    localStorage.removeItem(`free_tools_save_${toolId}`);
    const defaults: Record<string, any> = {};
    config.fields.forEach(f => {
      defaults[f.key] = f.default;
    });
    setFormData(defaults);
    setLogoFile(null);
    setTypedSignature("Timothy Vance");
    setErrors({});
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  // Image Upload handler
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLogoFile(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Canvas Drawing Actions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = themeColor;
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
  };

  // Calculated Fields for Financial Archetype
  const calculatedFinancials = useMemo(() => {
    if (config.archetype !== "financial") return { items: [], subtotal: 0, tax: 0, total: 0 };
    const raw = formData.itemsRaw || "";
    const lines = raw.split("\n").filter(Boolean);
    let subtotal = 0;
    const items = lines.map((line: string, idx: number) => {
      const parts = line.split(":");
      const desc = parts[0] || `Service Item #${idx + 1}`;
      const qty = parseInt(parts[1]) || 1;
      const rate = parseFloat(parts[2]) || 0;
      const total = qty * rate;
      subtotal += total;
      return { desc, qty, rate, total };
    });

    const taxPercent = parseFloat(formData.taxRate) || 0;
    const discountVal = parseFloat(formData.discount) || 0;
    const tax = subtotal * (taxPercent / 100);
    const total = subtotal + tax - discountVal;

    return { items, subtotal, tax, total };
  }, [formData.itemsRaw, formData.taxRate, formData.discount, config.archetype]);

  // Handle printing
  const handlePrint = () => {
    window.print();
  };

  // Generate PNG via canvas
  const handleDownloadPNG = () => {
    const link = document.createElement("a");
    link.download = `${toolId}-document.png`;
    
    // Create offscreen canvas
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fill background
    ctx.fillStyle = selectedTemplate === "neon" ? "#09090b" : "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render generic printable template content onto offscreen canvas simply
    ctx.fillStyle = selectedTemplate === "neon" ? "#4F46E5" : "#111111";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(toolName.toUpperCase(), 50, 80);

    ctx.strokeStyle = themeColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    ctx.fillStyle = selectedTemplate === "neon" ? "#a1a1aa" : "#4b5563";
    ctx.font = "20px sans-serif";
    
    let y = 160;
    config.fields.forEach(f => {
      if (f.key !== "itemsRaw") {
        ctx.fillText(`${f.label}: ${formData[f.key] || ""}`, 50, y);
        y += 45;
      }
    });

    if (config.archetype === "financial" && calculatedFinancials.items.length > 0) {
      y += 20;
      ctx.fillText("ITEMIZED PARTICULARS:", 50, y);
      y += 40;
      calculatedFinancials.items.forEach((item: any) => {
        ctx.fillText(`- ${item.desc} (${item.qty} x $${item.rate}) = $${item.total}`, 70, y);
        y += 35;
      });
      y += 30;
      ctx.fillText(`Subtotal: $${calculatedFinancials.subtotal.toFixed(2)}`, 50, y);
      y += 35;
      ctx.fillText(`Total Amount: $${calculatedFinancials.total.toFixed(2)}`, 50, y);
    }

    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="space-y-6" id="dynamic-document-builder">
      {/* Visual Workspace Headers */}
      <div className="no-print flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-[#4F46E5]/10 to-indigo-500/10 text-[#4F46E5] border border-[#4F46E5]/20">
              <Icon name={config.icon} size={20} />
            </span>
            <h1 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">{toolName}</h1>
          </div>
          <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1 font-semibold">
            Category: {category.toUpperCase()} • 100% Client-Side Compiler
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={resetForm}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all"
          >
            <Icon name="RotateCcw" size={13} />
            <span>Reset Data</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black rounded-xl flex items-center gap-1.5 transition-all shadow-md hover:scale-[1.02]"
          >
            <Icon name="Printer" size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* EDITING FORM PANEL (Left Column) */}
        <div className="no-print lg:col-span-5 space-y-5 bg-white dark:bg-zinc-900 border border-gray-200/60 dark:border-zinc-800/80 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 flex items-center gap-1">
              <Icon name="PenTool" size={13} />
              <span>Customize Parameters</span>
            </h2>
            {isSaved && (
              <span className="text-[10px] text-emerald-500 font-extrabold flex items-center gap-0.5 animate-pulse">
                <Icon name="CheckCircle" size={10} />
                <span>Saved Locally</span>
              </span>
            )}
          </div>

          <div className="space-y-4">
            {/* Template & Theme selectors */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Aestetic Frame</label>
                <select
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value as any)}
                  className="w-full px-3 py-1.5 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                >
                  <option value="neon">Neon Modern</option>
                  <option value="corporate">Classic Corporate</option>
                  <option value="minimal">Minimalist Slate</option>
                  <option value="regal">Golden Regal</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Document Font</label>
                <select
                  value={selectedFont}
                  onChange={(e) => setSelectedFont(e.target.value as any)}
                  className="w-full px-3 py-1.5 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                >
                  <option value="font-sans">Inter Sans</option>
                  <option value="font-serif">Playfair Serif</option>
                  <option value="font-mono">JetBrains Mono</option>
                  <option value="font-sans uppercase tracking-wider">Outfit Display</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 items-center">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Primary Theme Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={themeColor}
                    onChange={(e) => setThemeColor(e.target.value)}
                    className="h-8 w-8 rounded cursor-pointer border border-gray-200 dark:border-zinc-800"
                  />
                  <input
                    type="text"
                    value={themeColor}
                    onChange={(e) => setThemeColor(e.target.value)}
                    className="flex-1 text-center font-mono text-xs p-1 bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Custom Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="w-full text-[10px] text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-[#4F46E5]/10 file:text-[#4F46E5] hover:file:bg-[#4F46E5]/20 cursor-pointer"
                />
              </div>
            </div>

            {/* Dynamic Input Fields */}
            <div className="space-y-3.5 border-t border-gray-100 dark:border-zinc-800/80 pt-4">
              {config.fields.map(f => (
                <div key={f.key}>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[11px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wide">
                      {f.label}
                    </label>
                    {errors[f.key] && (
                      <span className="text-[9px] text-rose-500 font-bold">{errors[f.key]}</span>
                    )}
                  </div>

                  {f.type === "textarea" ? (
                    <textarea
                      rows={f.key === "itemsRaw" ? 4 : 3}
                      value={formData[f.key] || ""}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder={`Enter ${f.label.toLowerCase()} details...`}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none font-bold text-gray-800 dark:text-white leading-relaxed"
                    />
                  ) : f.type === "select" ? (
                    <select
                      value={formData[f.key] || ""}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                    >
                      {f.options?.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={f.type}
                      value={formData[f.key] || ""}
                      onChange={(e) => handleFieldChange(f.key, f.type === "number" ? parseFloat(e.target.value) || 0 : e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Signature Management */}
            <div className="border-t border-gray-100 dark:border-zinc-800/80 pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wide">Verification Signature</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSigType("type")}
                    className={`px-2 py-0.5 text-[10px] font-bold rounded ${sigType === "type" ? "bg-[#4F46E5] text-black" : "bg-gray-100 dark:bg-zinc-800 text-gray-400"}`}
                  >
                    Type
                  </button>
                  <button
                    onClick={() => setSigType("draw")}
                    className={`px-2 py-0.5 text-[10px] font-bold rounded ${sigType === "draw" ? "bg-[#4F46E5] text-black" : "bg-gray-100 dark:bg-zinc-800 text-gray-400"}`}
                  >
                    Draw
                  </button>
                </div>
              </div>

              {sigType === "type" ? (
                <input
                  type="text"
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  placeholder="Type signature name..."
                  className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-zinc-850 border border-gray-200 dark:border-zinc-800 rounded-xl font-bold text-gray-800 dark:text-white"
                />
              ) : (
                <div className="space-y-2">
                  <div className="border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-950">
                    <canvas
                      ref={canvasRef}
                      width={300}
                      height={80}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-20 cursor-crosshair block"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={clearCanvas}
                      className="text-[10px] text-zinc-400 hover:text-white font-bold flex items-center gap-0.5"
                    >
                      <Icon name="Trash" size={11} />
                      <span>Clear Canvas</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COMPREHENSIVE HIGH-QUALITY DOCUMENT PREVIEW (Right Column) */}
        <div className="lg:col-span-7 space-y-4 print:col-span-12">
          <div className="no-print flex justify-between items-center px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 flex items-center gap-1">
              <Icon name="Eye" size={13} />
              <span>Real-Time A4 Auto Preview</span>
            </h3>
            <button
              onClick={handleDownloadPNG}
              className="text-xs text-[#4F46E5] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <Icon name="Download" size={12} />
              <span>Download Image (.png)</span>
            </button>
          </div>

          {/* Core high-quality document preview layout frame */}
          <div
            id="printable-a4-document-container"
            style={{
              borderColor: selectedTemplate === "neon" ? themeColor : undefined,
              boxShadow: selectedTemplate === "neon" ? `0 10px 30px rgba(0,0,0,0.4)` : undefined
            }}
            className={`printable-document w-full min-h-[600px] rounded-2xl border p-8 relative overflow-hidden transition-all duration-300 ${selectedFont} ${
              selectedTemplate === "neon" ? "bg-zinc-950 text-white border-zinc-800" :
              selectedTemplate === "minimal" ? "bg-white text-zinc-900 border-zinc-200 shadow-lg" :
              selectedTemplate === "regal" ? "bg-stone-50 text-amber-950 border-amber-300 shadow-xl" :
              "bg-white text-zinc-900 border-zinc-300 shadow-md"
            }`}
          >
            {/* Template Accents */}
            {selectedTemplate === "neon" && (
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#4F46E5]/10 to-indigo-600/10 blur-xl rounded-full" />
            )}
            {selectedTemplate === "regal" && (
              <div className="absolute inset-0 border-8 border-double border-amber-200/50 m-2 pointer-events-none" />
            )}

            {/* Document Header */}
            <div className="flex justify-between items-start border-b pb-5" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
              <div className="space-y-1">
                {logoFile ? (
                  <img src={logoFile} alt="Brand Logo" className="max-h-12 max-w-28 rounded-lg mb-2 object-contain" />
                ) : (
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#4F46E5] mb-2" style={{ color: themeColor }}>
                    <Icon name={config.icon} size={15} />
                    <span>{formData.company || "Apex Brand"}</span>
                  </div>
                )}
                <h1 className="text-xl font-extrabold tracking-tight" style={{ color: selectedTemplate === "neon" ? themeColor : undefined }}>
                  {toolName.toUpperCase()}
                </h1>
                <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold">
                  VALIDATED DOCUMENT • SECURE NO-CLOUD LOGS
                </p>
              </div>

              <div className="text-right text-[10px] text-gray-500 dark:text-zinc-400 space-y-1 font-semibold font-mono">
                <p>DOC ID: {formData.invoiceNum || "DOC-80492"}</p>
                <p>DATE: {formData.date || "2026-07-01"}</p>
                {formData.dueDate && <p>EXPIRY/DUE: {formData.dueDate}</p>}
              </div>
            </div>

            {/* Archetype Specific Rendering */}

            {/* 1. FINANCIAL ARCHETYPE */}
            {config.archetype === "financial" && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <h4 className="font-bold text-[10px] text-gray-400 uppercase tracking-wider mb-1">Billing From:</h4>
                    <p className="font-extrabold text-gray-800 dark:text-zinc-200 leading-relaxed">{formData.company}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] text-gray-400 uppercase tracking-wider mb-1">Billing To:</h4>
                    <p className="font-extrabold text-gray-800 dark:text-zinc-200 leading-relaxed">{formData.client}</p>
                  </div>
                </div>

                {/* Items Table */}
                <div className="space-y-2">
                  <div className="grid grid-cols-12 text-[10px] font-bold text-gray-400 uppercase tracking-wider pb-1.5 border-b" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
                    <span className="col-span-7">Description / Particulars</span>
                    <span className="col-span-1 text-center">Qty</span>
                    <span className="col-span-2 text-right">Rate</span>
                    <span className="col-span-2 text-right">Amount</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {calculatedFinancials.items.map((item: any, idx: number) => (
                      <div key={idx} className="grid grid-cols-12 font-medium">
                        <span className="col-span-7 font-semibold text-gray-800 dark:text-zinc-200">{item.desc}</span>
                        <span className="col-span-1 text-center font-bold text-gray-500">{item.qty}</span>
                        <span className="col-span-2 text-right font-bold text-gray-500">${item.rate.toFixed(2)}</span>
                        <span className="col-span-2 text-right font-extrabold text-gray-900 dark:text-zinc-100">${item.total.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calculations summary */}
                <div className="border-t pt-4 text-xs font-semibold space-y-1.5 ml-auto w-56 text-right" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Subtotal:</span>
                    <span className="font-bold">${calculatedFinancials.subtotal.toFixed(2)}</span>
                  </div>
                  {calculatedFinancials.tax > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Added Tax ({formData.taxRate}%):</span>
                      <span className="font-bold">${calculatedFinancials.tax.toFixed(2)}</span>
                    </div>
                  )}
                  {parseFloat(formData.discount) > 0 && (
                    <div className="flex justify-between text-rose-500">
                      <span>Deductions / Discount:</span>
                      <span className="font-bold">-${parseFloat(formData.discount).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black pt-2 border-t" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
                    <span>Total Amount:</span>
                    <span style={{ color: themeColor }}>${calculatedFinancials.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. DOCUMENT ARCHETYPE */}
            {config.archetype === "document" && (
              <div className="mt-6 space-y-5 text-xs leading-relaxed">
                <div className="grid grid-cols-2 gap-4 border-b pb-4" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
                  <div>
                    <h4 className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Issued By:</h4>
                    <pre className="font-bold whitespace-pre-wrap font-sans text-gray-800 dark:text-zinc-200 mt-0.5">{formData.company}</pre>
                  </div>
                  {formData.client && (
                    <div>
                      <h4 className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Attention To:</h4>
                      <pre className="font-bold whitespace-pre-wrap font-sans text-gray-800 dark:text-zinc-200 mt-0.5">{formData.client}</pre>
                    </div>
                  )}
                </div>

                {formData.itemsRaw && (
                  <div className="p-3.5 bg-gray-50 dark:bg-zinc-900 rounded-xl space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Primary Metrics / Core:</h4>
                    <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-gray-700 dark:text-zinc-200">{formData.itemsRaw}</pre>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Main Documentation Body:</h4>
                  <p className="font-medium text-gray-800 dark:text-zinc-200 leading-relaxed whitespace-pre-wrap">{formData.notes}</p>
                </div>
              </div>
            )}

            {/* 3. CARD ARCHETYPE */}
            {config.archetype === "card" && (
              <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-6">
                {/* Front Side */}
                <div className="w-72 h-44 border border-zinc-800 rounded-2xl p-4 relative overflow-hidden bg-zinc-900 text-white flex flex-col justify-between shadow-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-wider text-indigo-400" style={{ color: themeColor }}>{formData.company}</p>
                      <h4 className="text-sm font-extrabold mt-1">{formData.client}</h4>
                      <p className="text-[10px] text-gray-400 font-semibold mt-0.5">{formData.invoiceNum}</p>
                    </div>
                    <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-[#4F46E5]/20" style={{ borderColor: themeColor }}>
                      <Icon name={config.icon} size={18} className="text-[#4F46E5]" style={{ color: themeColor }} />
                    </div>
                  </div>

                  <div className="flex justify-between items-end border-t border-zinc-800 pt-2 text-[9px] text-zinc-400 font-bold">
                    <div>
                      <p className="uppercase tracking-widest text-[8px] text-gray-500">Department</p>
                      <p className="text-white mt-0.5">{formData.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="uppercase tracking-widest text-[8px] text-gray-500">Validity period</p>
                      <p className="text-white mt-0.5">{formData.dueDate || "Charter"}</p>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="w-72 h-44 border border-zinc-800 rounded-2xl p-4 bg-zinc-950 text-white flex flex-col justify-between shadow-lg">
                  <div className="space-y-1.5 text-[9px] text-zinc-400 leading-normal">
                    <p className="font-bold text-white uppercase tracking-wider text-[8px]">Terms & Usage Conditions:</p>
                    <p className="whitespace-pre-wrap">{formData.notes}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-900 pt-2">
                    <div className="w-20 h-6 bg-white rounded-sm flex items-center justify-center p-1">
                      {/* Simulated barcode */}
                      <div className="w-full h-full flex gap-0.5 items-stretch">
                        {[2,1,3,1,2,3,1,2,1,3,2,1].map((w, i) => (
                          <div key={i} className="bg-black" style={{ flexGrow: w }} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[8px] font-mono text-zinc-500">SECURE CHIP RFID ACTIVE</p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. CERTIFICATE ARCHETYPE */}
            {config.archetype === "certificate" && (
              <div className="mt-8 text-center space-y-6">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">This honors certificate is awarded to</p>
                  <h2 className="text-2xl font-black italic tracking-wide" style={{ color: themeColor }}>{formData.client}</h2>
                </div>

                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-200">{formData.invoiceNum}</h3>
                  <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap">{formData.notes}</p>
                </div>

                <div className="pt-6 grid grid-cols-2 gap-4 text-xs font-semibold text-center border-t border-zinc-200 dark:border-zinc-800">
                  <div>
                    <p className="text-gray-400 font-bold uppercase text-[9px]">Presenter / Authority</p>
                    <p className="text-gray-800 dark:text-white mt-1">{formData.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-bold uppercase text-[9px]">Date of Certification</p>
                    <p className="text-gray-800 dark:text-white mt-1">{formData.date}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 5. TICKET ARCHETYPE */}
            {config.archetype === "ticket" && (
              <div className="mt-6 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col md:flex-row bg-zinc-900 text-white text-xs">
                {/* Main Body */}
                <div className="flex-1 p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-[#4F46E5] text-[9px] font-bold rounded" style={{ color: themeColor }}>
                      {formData.company}
                    </span>
                    <span className="font-mono text-[9px] font-bold text-zinc-500">{formData.invoiceNum}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[8px] text-zinc-500 uppercase font-black">Passenger Name</p>
                      <p className="font-extrabold text-white">{formData.client}</p>
                    </div>
                    <div>
                      <p className="text-[8px] text-zinc-500 uppercase font-black">Departure Date</p>
                      <p className="font-extrabold text-white">{formData.date}</p>
                    </div>
                    <div>
                      <p className="text-[8px] text-zinc-500 uppercase font-black">Origin Station (From)</p>
                      <p className="font-extrabold text-white">{formData.dueDate}</p>
                    </div>
                    <div>
                      <p className="text-[8px] text-zinc-500 uppercase font-black">Destination (To)</p>
                      <p className="font-extrabold text-white">{formData.itemsRaw}</p>
                    </div>
                  </div>
                </div>

                {/* Stub */}
                <div className="w-full md:w-44 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-zinc-800 p-5 bg-zinc-950 flex flex-col justify-between items-center text-center">
                  <div className="space-y-1">
                    <p className="text-[8px] text-zinc-500 font-black uppercase">Boarding Details</p>
                    <p className="font-mono text-[10px] text-zinc-200 leading-normal whitespace-pre-wrap">{formData.notes}</p>
                  </div>

                  {/* Simulated QR block */}
                  <div className="w-14 h-14 bg-white p-1 rounded-md mt-4 flex flex-wrap">
                    {Array.from({ length: 49 }).map((_, idx) => (
                      <div key={idx} className="w-[14%] h-[14%]" style={{ backgroundColor: (idx * 17) % 3 === 0 ? "#000" : "#fff" }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 6. MARKETING / OTHER ARCHETYPE */}
            {config.archetype === "marketing" && (
              <div className="mt-6 space-y-5 text-center">
                <div className="max-w-md mx-auto p-4 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/60 space-y-3">
                  <h4 className="text-sm font-black tracking-widest text-[#4F46E5] uppercase" style={{ color: themeColor }}>
                    {formData.client}
                  </h4>
                  {formData.dueDate && (
                    <p className="text-xs font-mono font-bold text-rose-500">VALID TILL: {formData.dueDate}</p>
                  )}
                  {formData.notes && (
                    <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap font-medium">
                      {formData.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center space-y-2">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Scan to Redeems / Verify</p>
                  
                  {/* Digital QR Render */}
                  <div className="w-20 h-20 bg-white p-1.5 rounded-lg shadow-sm flex flex-wrap">
                    {Array.from({ length: 64 }).map((_, idx) => (
                      <div key={idx} className="w-2.5 h-2.5" style={{ backgroundColor: (idx * 23) % 4 === 0 ? "#000" : "#fff" }} />
                    ))}
                  </div>
                  <p className="text-[9px] font-mono font-bold text-zinc-500 select-all">{formData.invoiceNum}</p>
                </div>
              </div>
            )}

            {/* Document Signature Signoff (Visible on all printable views except Cards) */}
            {config.archetype !== "card" && (
              <div className="mt-8 flex justify-end">
                <div className="w-48 text-center space-y-1 border-t pt-2" style={{ borderColor: selectedTemplate === "neon" ? "#27272a" : "#e4e4e7" }}>
                  {sigType === "type" ? (
                    <p className="text-sm italic font-extrabold tracking-wider" style={{ fontFamily: "serif", color: themeColor }}>
                      {typedSignature || "Authorized Seal"}
                    </p>
                  ) : (
                    <div className="h-8 flex items-center justify-center">
                      <p className="text-[9px] text-zinc-500">Handwritten Ink Signature</p>
                    </div>
                  )}
                  <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Authorized Signoff</p>
                </div>
              </div>
            )}

            {/* Print Footer Details */}
            <div className="absolute bottom-2 left-8 right-8 flex justify-between items-center text-[8px] text-zinc-500 font-bold uppercase tracking-wider">
              <span>Alona</span>
              <span>100% Secure Offline sandbox</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
