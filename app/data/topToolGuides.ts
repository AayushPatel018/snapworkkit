export type TopToolSlug =
  | "merge-pdf"
  | "pdf-compressor"
  | "image-compressor"
  | "passport-photo-maker"
  | "background-remover"
  | "image-resizer-converter"
  | "attendance-calculator"
  | "cgpa-calculator";

export interface ToolGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ToolGuideFaq {
  question: string;
  answer: string;
}

export interface TopToolGuide {
  name: string;
  category: string;
  howItWorksSteps: string[];
  sections: ToolGuideSection[];
  faqs: ToolGuideFaq[];
}

export const TOP_TOOL_GUIDES: Record<TopToolSlug, TopToolGuide> = {
  "merge-pdf": {
    name: "Merge PDF",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Click the upload area or drag and drop two or more PDF files from your phone or computer.",
      "Reorder the selected documents using the up and down controls until they match the sequence you want.",
      "Press the merge button to combine every page into a single PDF inside your browser tab.",
      "Download the combined PDF immediately—no files are uploaded to any external server.",
    ],
    sections: [
      {
        heading: "Why Combine PDFs Locally in the Browser?",
        paragraphs: [
          "Students, job applicants, and office teams routinely need to bundle mark sheets, ID proofs, invoices, or assignment chapters into one document before uploading to a portal.",
          "Because SnapWorkKit merges PDFs client-side using your device memory, sensitive documents like Aadhaar scans, bank statements, and college transcripts never leave your browser.",
        ],
        bullets: [
          "Zero server uploads or cloud storage queues.",
          "No watermarks, page limits from paid tiers, or forced sign-ups.",
          "Preserves original text clarity, links, and page orientation.",
        ],
      },
      {
        heading: "Tips for Clean Combined PDFs",
        paragraphs: [
          "Before merging, check that every source file is unlocked. Password-protected PDFs cannot be read in the browser until you remove the password with your PDF viewer.",
          "If the final merged PDF exceeds an exam portal or email attachment limit, run it through the PDF Compressor right after downloading.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are my PDF files uploaded to a server when merging?",
        answer:
          "No. All PDF combining happens inside your browser tab using client-side JavaScript. Your files stay on your device.",
      },
      {
        question: "Is there a watermark added to the merged PDF?",
        answer:
          "No. The output PDF contains only the pages you selected, with no added branding or watermarks.",
      },
      {
        question: "Can I change the order of PDFs before merging?",
        answer:
          "Yes. You can reorder the uploaded files before clicking merge so cover pages, certificates, and appendices appear in the right sequence.",
      },
      {
        question: "Does Merge PDF work on mobile browsers?",
        answer:
          "Yes. It runs in modern Chrome, Edge, Safari, and Firefox browsers on both Android/iOS phones and desktop computers.",
      },
      {
        question: "Why did a PDF fail to load?",
        answer:
          "The most common reason is a password-protected or corrupted PDF. Remove password protection first and try again.",
      },
    ],
  },
  "pdf-compressor": {
    name: "PDF Compressor",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Select the PDF document you want to shrink from your device.",
      "Choose your preferred compression level based on whether you need higher visual clarity or a smaller file size.",
      "Run the compression process inside your browser and compare the original and reduced sizes.",
      "Download the smaller PDF once it meets your portal or email size limit.",
    ],
    sections: [
      {
        heading: "Meeting Portal and Email File-Size Limits",
        paragraphs: [
          "Indian university portals, scholarship forms, and government recruitment sites frequently cap PDF uploads at 100 KB, 200 KB, 500 KB, or 1 MB.",
          "Compressing a scanned document reduces unnecessary image weight while keeping text legible enough for verification.",
        ],
        bullets: [
          "Use medium compression for mark sheets, resumes, and ID proofs so small numbers stay sharp.",
          "Use stronger compression only for image-heavy brochures or multi-page scans.",
          "Always preview the downloaded PDF before submitting it on an official portal.",
        ],
      },
      {
        heading: "When Compression Works Best",
        paragraphs: [
          "Scanned PDFs made from high-resolution phone photos usually shrink significantly. PDFs that already contain mostly plain text and vector fonts are often already compact and may see smaller reductions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does compressing a PDF reduce text sharpness?",
        answer:
          "Text stays crisp in most text-based PDFs. In scanned PDFs made from photos, aggressive compression lowers image resolution slightly to hit smaller sizes.",
      },
      {
        question: "Is my document kept private during compression?",
        answer:
          "Yes. Processing runs locally inside your browser tab without uploading the PDF to a remote server.",
      },
      {
        question: "Why did my PDF size barely change?",
        answer:
          "If a PDF is already heavily optimized or contains only simple text, there is very little extra data left to strip.",
      },
      {
        question: "Can I compress a password-protected PDF?",
        answer:
          "No. Unlock the PDF first so the browser can read and re-save its pages.",
      },
      {
        question: "Should I check the file before uploading to an exam portal?",
        answer:
          "Yes. Open the compressed PDF at 100% zoom to confirm names, roll numbers, and signatures remain clear.",
      },
    ],
  },
  "image-compressor": {
    name: "Image Compressor",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Upload a JPG, PNG, or WebP image from your phone gallery or computer.",
      "Set your target file size (for example 20 KB or 50 KB) or adjust the quality slider.",
      "Wait a moment while your browser compresses the image locally.",
      "Check the final KB size and preview clarity before downloading.",
    ],
    sections: [
      {
        heading: "Built for Exam Forms and Fast Websites",
        paragraphs: [
          "Competitive exam portals like SSC, UPSC, IBPS, and state recruitment sites enforce strict KB ranges for passport photos (often 20 KB to 50 KB) and signatures (often 10 KB to 20 KB).",
          "Compressing locally lets you dial in the exact size quickly without uploading personal photos to unknown third-party websites.",
        ],
        bullets: [
          "Ideal for passport photos, scanned signatures, and thumb impressions.",
          "Useful for bloggers and developers speeding up page load times.",
          "Shows before-and-after file size so you know it fits the portal limit.",
        ],
      },
      {
        heading: "Choosing JPG vs. PNG vs. WebP",
        paragraphs: [
          "JPG works best for photographs and reaches small KB limits easily. PNG is better for sharp graphics or transparent backgrounds, while WebP offers strong compression for modern web pages.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I compress an exam photo to 20 KB–50 KB?",
        answer:
          "Yes. Set your target size or lower the quality slightly, then verify that the final output falls inside the exact range listed in your exam notification.",
      },
      {
        question: "Are my photos uploaded anywhere?",
        answer:
          "No. Compression runs directly in your browser using client-side libraries.",
      },
      {
        question: "Will compressing a signature make it blurry?",
        answer:
          "If you keep the photo tightly cropped on a clean white background with good lighting, signatures remain sharp even at 10 KB to 20 KB.",
      },
      {
        question: "Why is PNG larger than JPG?",
        answer:
          "PNG uses lossless compression, which preserves every pixel. Converting a photo to JPG usually yields a much smaller file.",
      },
      {
        question: "Can I also change pixel dimensions?",
        answer:
          "Yes. Use the Image Resizer & Converter tool if a portal specifies exact pixel width and height.",
      },
    ],
  },
  "passport-photo-maker": {
    name: "Passport Photo Maker",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Upload a clear, front-facing portrait taken in even lighting against a plain wall.",
      "Pick the passport or exam photo size preset required by your application.",
      "Align your face inside the crop guide so both eyes and shoulders are centered.",
      "Download the single digital photo or a print-ready sheet for A4 / 4x6 photo paper.",
    ],
    sections: [
      {
        heading: "Simple Framing Rules That Prevent Rejections",
        paragraphs: [
          "Most online applications reject photos because of dark shadows, tilted heads, busy backgrounds, or incorrect aspect ratios.",
          "Before downloading, stand facing a window or bright tube light, look straight into the camera, and keep both ears and shoulders visible.",
        ],
        bullets: [
          "Avoid harsh shadows behind your head or on one side of your face.",
          "Keep a neutral expression with no caps or tinted glasses.",
          "Verify whether your form asks for a white or light-colored background.",
        ],
      },
      {
        heading: "Printing Sheets vs. Online Uploads",
        paragraphs: [
          "For online portals, export the single cropped photo and run it through the Image Compressor if needed to hit KB limits. For offline submissions, export the tiled sheet and print it at 100% scale without 'fit to page' shrinking.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are my personal photos sent to a server?",
        answer:
          "No. Cropping, alignment, and sheet generation happen locally inside your browser.",
      },
      {
        question: "What background works best for passport photos?",
        answer:
          "A plain white or off-white wall with even lighting produces the cleanest result for most Indian and international forms.",
      },
      {
        question: "Can I use a phone selfie?",
        answer:
          "A rear-camera photo taken by someone else from about 4–5 feet away looks more natural and avoids wide-angle distortion.",
      },
      {
        question: "How do I hit a 20 KB–50 KB limit after cropping?",
        answer:
          "Download the cropped photo and open it in SnapWorkKit's Image Compressor to reduce it to your exact KB limit.",
      },
      {
        question: "Should I check my official notification for exact dimensions?",
        answer:
          "Yes. Always cross-check pixel dimensions, DPI, and KB size against the official recruitment or passport portal guidelines.",
      },
    ],
  },
  "background-remover": {
    name: "AI Background Remover",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Upload a photo with a clear subject—portraits, products, or logos work best.",
      "On your first run, allow the browser to download the open-source ONNX AI model (~42 MB) once from the CDN.",
      "Wait a few seconds while your device detects the subject and removes the background locally.",
      "Preview the transparent cutout and download it as a PNG.",
    ],
    sections: [
      {
        heading: "Private On-Device AI Without Uploading Photos",
        paragraphs: [
          "Unlike cloud background removers that send your images to remote GPU servers, SnapWorkKit runs the segmentation model directly inside your browser.",
          "After the first-time ~42 MB model download finishes, your browser caches it locally so future cutouts start faster without re-downloading.",
        ],
        bullets: [
          "Transparent PNG output ready for presentations, resumes, and product listings.",
          "Best accuracy when the subject contrasts clearly with the background.",
          "Higher-end devices process images faster because computation runs on your own hardware.",
        ],
      },
      {
        heading: "Tips for Cleaner Edges",
        paragraphs: [
          "Good lighting and a simple backdrop help the AI separate hair, shoulders, and glasses cleanly. If your subject blends into a similarly colored wall, try brightening the photo slightly before running it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does the first run take longer?",
        answer:
          "On the first use, your browser downloads an open-source ONNX AI model (~42 MB) and caches it locally. Subsequent runs skip that download.",
      },
      {
        question: "Are my photos uploaded to any AI server?",
        answer:
          "No. Only the static model file is downloaded once; your actual photo is processed strictly inside your browser tab.",
      },
      {
        question: "What file format does it export?",
        answer:
          "It exports a PNG image with a transparent background so you can layer it onto any color or design.",
      },
      {
        question: "Does it work well on phones?",
        answer:
          "Yes, though older phones with limited RAM may take longer to run the model compared to a laptop or desktop browser.",
      },
      {
        question: "Can I use it for passport photo backgrounds?",
        answer:
          "Yes. Export the transparent cutout and place it on a plain white background in your editor or passport photo workflow.",
      },
    ],
  },
  "image-resizer-converter": {
    name: "Image Resizer & Converter",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Upload any JPG, PNG, or WebP image from your device.",
      "Enter the exact width and height in pixels (keep aspect ratio locked to avoid stretching).",
      "Choose your output format—JPG, PNG, or WebP—and adjust quality if needed.",
      "Download the resized and converted image immediately.",
    ],
    sections: [
      {
        heading: "Resize to Exact Pixels Without Distortion",
        paragraphs: [
          "Online forms, social media thumbnails, and web layouts often require exact pixel dimensions such as 200x230 px, 1200x630 px, or 1080x1080 px.",
          "Locking the aspect ratio ensures faces, text, and product shapes never look stretched or squished.",
        ],
        bullets: [
          "Convert between JPG, PNG, and WebP right in the browser.",
          "Fast batch-free workflow with no login or daily limit.",
          "Useful alongside the Image Compressor when a form specifies both pixels and KB.",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens if I unlock the aspect ratio?",
        answer:
          "The image will stretch or compress to force the exact width and height you typed. Keep it locked unless you specifically need non-proportional scaling.",
      },
      {
        question: "Which format should I pick for exam portals?",
        answer:
          "Most Indian exam portals require JPG/JPEG for photos and signatures. Double-check the official instructions before uploading.",
      },
      {
        question: "Is WebP better for websites?",
        answer:
          "Yes. WebP usually produces smaller file sizes than JPG and PNG at comparable visual quality, which improves website load speed.",
      },
      {
        question: "Are my images uploaded to a server?",
        answer:
          "No. Resizing and format conversion run inside your browser tab.",
      },
      {
        question: "Does enlarging a small image add real detail?",
        answer:
          "No. Upscaling makes the canvas larger in pixels, which can look softer if the original image was very small.",
      },
    ],
  },
  "attendance-calculator": {
    name: "Attendance Calculator",
    category: "EducationalApplication",
    howItWorksSteps: [
      "Enter the total number of classes held so far.",
      "Enter how many of those classes you have attended.",
      "Set your college's required attendance target (commonly 75%).",
      "Read your current percentage plus how many classes you must attend next—or can safely miss.",
    ],
    sections: [
      {
        heading: "How the 75% Attendance Rule Works",
        paragraphs: [
          "Most Indian universities and colleges require students to maintain at least 75% attendance to sit for semester exams without condonation fees or detention.",
          "Your current percentage is simply (Attended Classes ÷ Total Classes) × 100. Knowing how many consecutive lectures are needed to recover helps you plan lab sessions and internal exams without guesswork.",
        ],
        bullets: [
          "Track overall semester attendance or check individual subjects separately.",
          "Leave a 2%–5% buffer above 75% for unexpected illness or travel.",
          "Always confirm official records with your college ERP portal.",
        ],
      },
    ],
    faqs: [
      {
        question: "How is attendance percentage calculated?",
        answer:
          "Divide the number of classes you attended by the total number of classes conducted, then multiply by 100.",
      },
      {
        question: "What if my college requires 80% instead of 75%?",
        answer:
          "Simply change the target percentage field to 80% (or whatever minimum your department follows) to get updated projections.",
      },
      {
        question: "Does this account for medical leave?",
        answer:
          "Medical leave rules vary by university. Add approved medical credits only if your college explicitly counts them in your ERP.",
      },
      {
        question: "Are my numbers saved online?",
        answer:
          "No. Calculations run locally inside your browser tab and are not sent to any server.",
      },
      {
        question: "Should I check lab and theory separately?",
        answer:
          "Yes. Many universities require 75% separately in theory lectures and practical labs.",
      },
    ],
  },
  "cgpa-calculator": {
    name: "CGPA & SGPA Calculator",
    category: "EducationalApplication",
    howItWorksSteps: [
      "Enter each subject's credit weight and grade points (or semester SGPAs and total credits).",
      "Add or remove rows to match the exact number of courses in your semester.",
      "View your calculated SGPA or CGPA instantly as you type.",
      "If you need an approximate percentage, check your university's official conversion formula.",
    ],
    sections: [
      {
        heading: "Why Credit Weighting Matters",
        paragraphs: [
          "A simple average of grades is inaccurate when subjects carry different credits. A 4-credit core subject influences your SGPA twice as much as a 2-credit elective or lab.",
          "Credit-weighted calculation multiplies each grade point by its subject credits, sums those values, and divides by total credits.",
        ],
        bullets: [
          "Formula: SGPA = Σ (Credits × Grade Points) ÷ Σ Credits.",
          "Use exact credits printed on your university syllabus or mark sheet.",
          "Percentage conversion rules (like × 9.5 or × 10) differ across universities—always verify with your institution.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between SGPA and CGPA?",
        answer:
          "SGPA measures your grade point average for one semester, while CGPA combines performance across multiple semesters weighted by total credits.",
      },
      {
        question: "Does multiplying CGPA by 9.5 work for every university?",
        answer:
          "No. Some boards and universities use 9.5, while others use (CGPA − 0.5) × 10 or a custom formula. Always follow your university's official conversion circular.",
      },
      {
        question: "Are my grades stored anywhere?",
        answer:
          "No. All calculations happen locally in your browser without sending data to a server.",
      },
      {
        question: "Can I include lab or project credits?",
        answer:
          "Yes. Add them as separate rows with their assigned credit values and grade points.",
      },
      {
        question: "Why might my result differ slightly from my mark sheet?",
        answer:
          "Check rounding rules, audit/non-credit courses, and exact credit values listed by your university examination cell.",
      },
    ],
  },
};
