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
    slug: "ssc-upsc-ibps-exam-photo-signature-size-guide-20kb-50kb",
    title: "Passport, Visa & Online Portal Photo Size Guide (2×2 Inch, 35×45 mm & 20KB–50KB)",
    excerpt:
      "Exact pixel dimensions, KB limits, DPI tips, and a step-by-step browser workflow to resize and compress passport photos and signatures without portal rejections.",
    category: "Image Tools",
    readTime: "7 min read",
    updatedAt: "2026-12-05",
    toolHref: "/tools/passport-photo-maker",
    content:
      "Every year, thousands of visa, university, and job applicants lose valuable time—or miss application deadlines—because an online portal rejects their passport photograph or scanned signature with errors like 'File size must be between 20KB and 50KB' or 'Invalid pixel dimensions.' Modern smartphone cameras capture photos at 4MB to 12MB with resolutions above 3000×4000 pixels, which is nearly 100 times larger than most web portals accept.\n\nUnderstanding the Two Rules Portals Check: Almost every government visa, civil service, and university admission portal validates two separate image properties before allowing submission. First is pixel resolution (width × height), and second is disk file size in kilobytes (KB). Compressing a 4000×3000 image down to 35KB without resizing its pixel dimensions first forces extreme JPEG compression, turning facial features and signature ink into blurry blocks. Resizing pixels first and compressing second keeps the photo sharp even at 25KB.\n\nInternational Standard Dimensions: While you should always check the official instructions for your specific application, most global portals follow three standard presets. US & Global Visa / Passport Photograph: 2 × 2 inches (51 × 51 mm or 600 × 600 pixels at 300 DPI), JPG/JPEG format, plain white or off-white background with neutral expression. UK, Schengen / EU, Australia & Asia Standard: 35 × 45 mm (413 × 531 pixels at 300 DPI), or 200 × 230 pixels for compact web portals, typically between 20KB and 50KB. Scanned Signature: 140 × 60 pixels (or 35 × 15 mm), JPG/JPEG format, black or dark blue ink on unruled white paper, file size between 10KB and 20KB.\n\nStep 1 — Crop, Replace Background & Set Dimensions First: Open SnapWorkKit's Passport Size Photo Maker or Image Resizer & Format Converter on your phone or laptop. Upload your portrait photo, select 2×2 inch or 35×45 mm, and choose a clean White or Light Blue background fill. If your signature was saved as a transparent PNG, convert it to JPG—our converter automatically fills transparent areas with a solid white background so black ink never turns into a solid black rectangle.\n\nStep 2 — Compress to an Exact KB Target (20KB or 50KB): Next, open the Image Compressor tool and select your resized JPG. Choose the 20KB preset for signatures or the 50KB preset for passport photographs (or type an exact custom target like 42KB to stay safely inside a 20KB–50KB window). Inspect the live preview carefully: verify that your face, eyes, and signature strokes remain crisp and readable before clicking Download.\n\nCommon Rejection Mistakes to Avoid: Never take a photo of your signature in dim room lighting—grey paper backgrounds consume extra file bytes and reduce contrast. Crop tightly around your signature leaving a thin white margin. Do not rename a .png or .webp file to .jpg manually in your file manager; portals inspect the actual file header and will reject mismatched extensions. Always export a genuine JPG file.\n\nWhy Browser-Based Processing Protects Your Identity: Your passport photo and signature are sensitive personal records. Many free online photo tools upload your files to remote cloud servers where retention policies are unclear. SnapWorkKit performs 100% of resizing, background replacement, format conversion, and KB compression inside your browser's local memory. Your photos never leave your device, work even if you turn off mobile data after loading the page, and leave zero copies on external servers.",
  },
  {
    slug: "how-75-percent-attendance-and-cgpa-calculators-help-planning",
    title: "How to Calculate 75% College Attendance and Safe Skip Count Accurately",
    excerpt:
      "Learn the exact math behind 75% university attendance policies, why recovering from 68% takes more classes than you think, and how to plan upcoming weeks.",
    category: "Student Tools",
    readTime: "6 min read",
    updatedAt: "2026-12-05",
    toolHref: "/tools/attendance-calculator",
    content:
      "In many universities, technical institutes, and degree programs worldwide, maintaining a minimum attendance threshold—commonly 75% or 80%—is mandatory to qualify for final examinations. Yet many students miscalculate how quickly attendance drops and how many consecutive lectures it actually takes to recover once you fall below the requirement.\n\nWhy Attendance Drops Faster Than It Recovers: Suppose a course has completed 40 lectures so far, and you have attended 30 of them. Your attendance is exactly 75% (30 ÷ 40 = 0.75). If you miss just 4 upcoming lectures, your record becomes 30 attended out of 44 total—dropping you to 68.18%. Many students assume attending the next 4 classes will bring them back to 75%. In reality, 34 ÷ 48 is only 70.83%. Because every future class increases both the numerator (attended) and denominator (total conducted), each attended lecture adds only 25% of a lecture toward catching up to a 75% target.\n\nThe Exact Formula for Required Classes: When your current percentage is below 75%, let A equal classes attended and T equal total classes conducted so far. To reach 0.75 after attending X consecutive classes, the equation is (A + X) / (T + X) = 0.75. Solving for X gives: X = ceil((0.75 × T - A) / 0.25), which simplifies to ceil(3 × T - 4 × A). Using our earlier example (A = 30, T = 44): X = (3 × 44) - (4 × 30) = 132 - 120 = 12 consecutive classes needed to reach 75%.\n\nThe Exact Formula for Safe Skips: When your attendance is already above 75%, you can calculate how many upcoming classes you can miss without dropping below 75% using: Safe Skips = floor((A - 0.75 × T) / 0.75), or floor((4 × A - 3 × T) / 3). For example, if you have attended 48 out of 60 classes (80%), you can safely miss floor((192 - 180) / 3) = 4 classes (48 ÷ 64 = 75.00%).\n\nPractical Semester Planning Tips: Track lab sessions and theory lectures separately—many departments enforce attendance independently for labs and lectures. Check your attendance every Friday instead of waiting until the final two weeks of the term when fewer than 12 classes remain on the schedule. Keep a 3% to 5% buffer above your target requirement (aim for 78%–80%) so unexpected illness or travel never puts your exam eligibility at risk.\n\nUse SnapWorkKit's Attendance Calculator to enter your attended and total classes for each subject, test 'what-if' scenarios for upcoming weeks, and pair it with the CGPA & SGPA Calculator to track your overall term standing—all stored privately in your browser.",
  },
  {
    slug: "how-to-merge-pdf-files-privately-in-browser",
    title: "Why Browser-Based PDF Tools Are Safer Than Cloud Uploaders (And How to Merge PDFs Offline)",
    excerpt:
      "Discover what happens when you upload transcripts, resumes, and ID documents to cloud PDF sites, and how client-side processing merges files locally in seconds.",
    category: "PDF Tools",
    readTime: "6 min read",
    updatedAt: "2026-12-05",
    toolHref: "/tools/merge-pdf",
    content:
      "Combining academic transcripts, recommendation letters, ID copies, and resumes into a single PDF file is a routine task for students and professionals worldwide. When searching online for a quick PDF merger, most people click the first cloud tool they see and upload sensitive personal documents without thinking twice.\n\nWhat Happens on Server-Side PDF Websites: Traditional online PDF tools operate on a cloud-upload architecture. When you select three PDFs on your phone or laptop, your browser transmits those files over the internet to a remote server, where backend software merges them and sends back a download link. Even when a website promises automatic deletion after one or two hours, your files pass through network load balancers, temporary disk volumes, and server access logs. On slow mobile data or campus Wi-Fi, uploading a 25MB scanned portfolio also wastes bandwidth and stalls midway.\n\nHow Client-Side Browser Processing Works: SnapWorkKit eliminates the server upload step completely. When you open our Merge PDF or PDF Page Studio tools, your browser loads lightweight JavaScript powered by pdf-lib once. When you select your PDF documents, your device reads the binary bytes directly into local browser memory (RAM), copies and stitches the page trees locally on your CPU, and generates a downloadable file right inside your browser tab. Zero bytes of your PDF ever travel across the network.\n\nStep-by-Step Workflow for Clean Document Packets: First, if your certificates are currently JPG or PNG photos, convert them using Image to PDF Converter. Second, open Merge PDF, select all your documents, and reorder them into the exact sequence requested by your university or recruiter (for example: Cover Letter, Resume, Degree Certificate, Transcripts). Third, if any scanned page is upside down or contains blank backsides, open PDF Page Studio to rotate individual pages 90°/180°, remove blank pages, and stamp clean 'Page X of Y' numbers at the bottom.\n\nVerify It Yourself in Airplane Mode: Because processing happens locally, you can load any SnapWorkKit PDF tool, turn on Airplane Mode or disconnect Wi-Fi, and still merge, split, rotate, and download your PDFs normally. That is true privacy by engineering rather than a policy promise.",
  },
  {
    slug: "gtu-vtu-mumbai-university-cgpa-to-percentage-formula",
    title: "CGPA & GPA to Percentage Conversion Guide Across International Grading Scales",
    excerpt:
      "Understand 10-point and 4.0-point GPA to percentage conversion formulas, worked examples, and how to compute credit-weighted semester GPA accurately.",
    category: "Student Tools",
    readTime: "5 min read",
    updatedAt: "2026-12-05",
    toolHref: "/tools/cgpa-calculator",
    content:
      "When filling out job applications, graduate school admissions, or scholarship forms, students frequently need to convert their cumulative GPA (on a 10-point or 4.0-point scale) into an equivalent percentage. Because universities across countries use different grading multipliers, using the wrong formula can cause discrepancies during transcript verification.\n\nCommon University Conversion Formulas: 10-Point General Multiplier: Many engineering and degree universities use Percentage = CGPA × 9.5 or Percentage = (CGPA - 0.5) × 10. For example, an 8.20 CGPA equals 77.90% under the ×9.5 rule, or 77.00% under the (CGPA - 0.5) × 10 rule. 4.0-Point North American Scale: A 3.7 GPA typically corresponds to roughly 90%–92% (A-), while a 3.0 GPA corresponds to roughly 83%–86% (B), depending on your institution's official transcript legend—always check the back of your grade sheet before submitting.\n\nHow Credit-Weighted SGPA Works: Semester Grade Point Average (SGPA) is not a simple average of course grades; each course is weighted by its academic credits. Multiply each course's credit value by the grade point earned (for example: A+/O = 10, A = 9, B+ = 8), sum all credit points, and divide by total semester credits. Use SnapWorkKit's CGPA & SGPA Calculator to enter your courses and credits and verify both your exact semester GPA and cumulative score instantly.",
  },
  {
    slug: "resize-photos-to-exact-pixels-and-convert-jpg-png-webp",
    title: "How to Resize Photos to Exact Pixels and Convert JPG, PNG, or WebP",
    excerpt:
      "Set exact width and height dimensions like 200×230 or 600×600 pixels for online forms and convert image formats locally without quality loss.",
    category: "Image Tools",
    readTime: "4 min read",
    updatedAt: "2026-11-29",
    toolHref: "/tools/image-resizer-converter",
    content:
      "Online application portals, university admissions, and website builders often require exact pixel dimensions—such as 600 × 600 pixels for 2×2 inch passport photos or 200 × 230 pixels for web uploads—along with a specific file format like JPG or WebP.\n\nWith the Image Resizer & Format Converter, you can pick a ready-made preset or enter custom width and height values with optional aspect-ratio locking. When converting transparent PNG scans into JPG, the tool automatically applies a clean white background so your signature or document never turns black.\n\nBecause rendering happens on an HTML5 Canvas right inside your browser, your personal ID photos never leave your phone or laptop.",
  },
  {
    slug: "how-to-calculate-loan-emi-gst-split-and-sip-returns-accurately",
    title: "How to Calculate Loan EMI, Sales Tax / GST Split, and Compound Investment Returns",
    excerpt:
      "Understand reducing-balance monthly loan payments, inclusive vs. exclusive tax breakdowns, and monthly SIP wealth compounding in seconds.",
    category: "Student Tools",
    readTime: "5 min read",
    updatedAt: "2026-11-29",
    toolHref: "/tools/financial-calculator",
    content:
      "Whether you are comparing student or personal loan options, checking an invoice tax breakdown, or planning monthly savings, quick financial math prevents costly mistakes.\n\nIn the Loan EMI, Tax & SIP Calculator, the Loan EMI tab computes your exact monthly installment, total interest payable, and overall repayment using standard reducing-balance amortization. Switching to the Tax / GST tab lets you either add a tax percentage to a base price or reverse-calculate the net amount from a tax-inclusive total, displaying both net amount and split tax components clearly.\n\nFinally, the SIP tab projects long-term investment corpus growth using monthly compounding so you can see total invested capital versus estimated wealth gain side by side.",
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
    slug: "create-clean-qr-codes-and-strong-passwords-locally",
    title: "Create QR Codes and Strong Passwords Directly in Your Browser",
    excerpt:
      "Generate QR codes and random passwords locally with zero account sign-up.",
    category: "Utilities",
    readTime: "3 min read",
    updatedAt: "2026-11-20",
    toolHref: "/tools/qr-code-generator",
    content:
      "Whether you are sharing a website URL, Wi-Fi details, or creating a new account password, fast browser tools save time.\n\nUse the QR Code Studio to customize colors and download a PNG, or use the Password Generator to create strong credentials locally.",
  },
];