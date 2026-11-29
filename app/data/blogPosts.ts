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