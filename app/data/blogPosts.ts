export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  updatedAt: string;
  toolHref: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-merge-pdf-files-privately-in-browser",
    title: "How to Merge PDF Files Privately in Your Browser",
    excerpt:
      "Combine multiple PDF documents into a single file locally without uploading sensitive files to external servers.",
    category: "PDF Tools",
    readTime: "4 min read",
    updatedAt: "2026-11-20",
    toolHref: "/tools/merge-pdf",
    content:
      "Merging reports, assignments, receipts, or application documents into one PDF is a daily task for students, freelancers, and office teams.\n\nBecause SnapWorkKit runs PDF processing in your browser with pdf-lib, your selected PDFs stay on your device rather than being uploaded to a third-party server.\n\nArrange your files in the order you want, run the merge tool, and download the combined PDF immediately.",
  },
  {
    slug: "compress-images-for-forms-and-web-without-losing-clarity",
    title: "How to Compress Images Cleanly Without Losing Readability",
    excerpt:
      "Reduce image file size for uploads, web pages, and sharing while keeping text and details clear.",
    category: "Image Tools",
    readTime: "4 min read",
    updatedAt: "2026-11-20",
    toolHref: "/tools/image-compressor",
    content:
      "Large photos and scans can slow down uploads or hit strict size limits on portals and forms.\n\nUse the Image Compressor to lower file size locally in your browser and inspect the output size before downloading.\n\nAlways verify that small text, IDs, or fine details remain legible—especially when compressing near a strict size cap.",
  },
  {
    slug: "resize-photos-to-exact-pixels-and-convert-jpg-png-webp",
    title: "How to Resize Photos to Exact Pixels and Convert JPG, PNG, or WebP",
    excerpt:
      "Set exact width and height dimensions like 200x230 or 140x60 pixels for online forms and convert image formats locally without quality loss.",
    category: "Image Tools",
    readTime: "4 min read",
    updatedAt: "2026-11-29",
    toolHref: "/tools/image-resizer-converter",
    content:
      "Online exam portals, university admissions, and website builders often require exact pixel dimensions—such as 200 × 230 pixels for passport photos or 140 × 60 pixels for signatures—along with a specific file extension like JPG or WebP.\n\nWith the Image Resizer & Format Converter, you can pick a ready-made form preset or enter custom width and height values with optional aspect-ratio locking. When converting transparent PNG scans into JPG, the tool automatically applies a clean white background so your signature or document never turns black.\n\nBecause rendering happens on an HTML5 Canvas right inside your browser, your personal ID photos never leave your phone or laptop.",
  },
  {
    slug: "how-to-calculate-loan-emi-gst-split-and-sip-returns-accurately",
    title: "How to Calculate Loan EMI, GST (CGST/SGST) Split, and SIP Returns",
    excerpt:
      "Understand reducing-balance loan EMIs, inclusive vs. exclusive GST breakdowns, and monthly SIP wealth compounding in seconds.",
    category: "Student Tools",
    readTime: "5 min read",
    updatedAt: "2026-11-29",
    toolHref: "/tools/financial-calculator",
    content:
      "Whether you are comparing education or personal loan options, checking an invoice tax breakdown, or planning monthly savings, quick financial math prevents costly mistakes.\n\nIn the EMI, GST & SIP Calculator, the Loan EMI tab computes your exact monthly installment, total interest payable, and overall repayment using standard reducing-balance amortization. Switching to the GST tab lets you either add 5%, 12%, 18%, or 28% GST to a base price or reverse-calculate the net amount from a GST-inclusive bill, automatically splitting tax equally into CGST and SGST.\n\nFinally, the SIP tab projects long-term mutual fund corpus growth using monthly compounding so you can see total invested capital versus estimated wealth gain side by side.",
  },
  {
    slug: "how-75-percent-attendance-and-cgpa-calculators-help-planning",
    title: "How Attendance and CGPA Calculators Help Semester Planning",
    excerpt:
      "Track your current percentage, plan upcoming classes, and check semester grades in seconds.",
    category: "Student Tools",
    readTime: "3 min read",
    updatedAt: "2026-11-20",
    toolHref: "/tools/attendance-calculator",
    content:
      "Keeping track of attendance and semester grades manually across multiple subjects gets error-prone late in the term.\n\nWith the Attendance Calculator, you can check your current percentage, see how many classes you need to attend or can safely skip, and project upcoming lectures.\n\nPair it with the CGPA Calculator to review your academic standing across semesters.",
  },
  {
    slug: "encode-base64-urls-and-compare-text-diffs-privately-in-browser",
    title: "Encode Base64, Clean URLs, and Compare Text Diffs Without Server Uploads",
    excerpt:
      "Safely encode UTF-8 strings, generate Base64 Data URIs from images, and spot line-by-line code or text changes locally.",
    category: "Developer Tools",
    readTime: "4 min read",
    updatedAt: "2026-11-29",
    toolHref: "/tools/base64-url-encoder",
    content:
      "Developers and students frequently paste API payloads, configuration snippets, or draft assignments into online encoders and diff checkers—unaware that many websites log pasted text on remote servers.\n\nSnapWorkKit's Base64 & URL Encoder / Decoder uses browser-native UTF-8 byte encoding so emojis, JSON strings, and local images convert cleanly into Base64 or Data URIs on your own device. You can also pair it with the Text Case Converter & Diff Checker to format variable names or compare two versions of a file line-by-line with zero network calls.",
  },
  {
    slug: "create-clean-qr-codes-and-strong-passwords-locally",
    title: "Create QR Codes and Strong Passwords Directly in Your Browser",
    excerpt:
      "Generate QR codes and random passwords locally with zero account sign-up.",
    category: "Utilities",
    readTime: "3 min read",
    updatedAt: "2026-11-20",
    toolHref: "/tools/qr-code-generator",
    content:
      "Whether you are sharing a website URL, Wi-Fi details, or creating a new account password, fast browser tools save time.\n\nUse the QR Code Generator to customize colors and download a PNG, or use the Password Generator to create strong credentials locally.",
  },
];