import type { ToolGuideContent } from "@/app/components/ToolGuideSection";

export type TopToolSlug =
  | "merge-pdf"
  | "pdf-compressor"
  | "image-compressor"
  | "passport-photo-maker"
  | "background-remover"
  | "image-resizer-converter"
  | "attendance-calculator"
  | "cgpa-calculator";

export const TOP_TOOL_GUIDES: Record<TopToolSlug, ToolGuideContent> = {
  "merge-pdf": {
    slug: "merge-pdf",
    name: "Merge PDF Online",
    description:
      "Combine multiple PDF documents into a single file in your chosen page order locally in your browser without uploading files.",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Click or drag two or more PDF files into the dropzone above. You can add college assignments, scanned certificates, or invoice PDFs in any order.",
      "Use the Move Up or Move Down controls to arrange the exact sequence in which documents should appear in the combined file.",
      "Click Merge PDFs to assemble the document inside your browser memory using pdf-lib, then download the finished PDF immediately.",
    ],
    sections: [
      {
        heading: "Why Local Browser PDF Merging Matters for Sensitive Documents",
        paragraphs: [
          "Most online PDF joiners upload your mark sheets, bank statements, Aadhaar copies, or legal agreements to a remote cloud server before stitching them together. Even when a provider promises automatic deletion after an hour, your unencrypted documents still travel across third-party infrastructure.",
          "SnapWorkKit performs the entire merge operation inside your browser tab using client-side JavaScript and WebAssembly. Your source PDFs are read as local ArrayBuffers, copied page-by-page into a new PDFDocument instance, and exported directly as a local Blob URL. Nothing is transmitted over the network.",
        ],
      },
      {
        heading: "Preparing Documents for Indian University & Government Portals",
        paragraphs: [
          "Admission portals, scholarship applications, and job recruitment forms frequently ask candidates to upload a single combined PDF containing their photo ID, 10th and 12th mark sheets, degree certificates, and category proof under a strict size limit (often 1 MB to 5 MB).",
        ],
        bullets: [
          "Convert phone photos of certificates first using Image to PDF Converter so every page shares consistent portrait orientation.",
          "Arrange documents in the exact checklist order requested by the application form to avoid verification rejections.",
          "If the merged file exceeds the portal upload cap, pass the final PDF through PDF Compressor or compress the source scans before merging.",
        ],
      },
      {
        heading: "Handling Password-Protected or Mixed-Size PDFs",
        paragraphs: [
          "Client-side PDF libraries cannot decrypt owner-locked or password-protected bank e-statements without the opening password. If a PDF fails to load with an encryption notice, open it in your browser print dialog, save an unlocked copy, and then merge it cleanly. Mixing A4 documents with Letter-sized pages works seamlessly because each page retains its original media box dimensions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a limit on how many PDF files I can merge at once?",
        answer:
          "There is no artificial file count cap. On modern laptops you can combine 20 or more PDFs effortlessly, while on budget smartphones keeping total combined input under 50 MB ensures smooth browser memory performance.",
      },
      {
        question: "Does merging PDFs reduce text sharpness or clickable links?",
        answer:
          "No. Vector text, fonts, and embedded images are copied losslessly from each source page without rasterizing or re-encoding.",
      },
      {
        question: "Why did my bank statement PDF fail to merge?",
        answer:
          "Bank and Aadhaar PDFs are usually encrypted with a password. Unlock the PDF first by printing it to a new PDF in your browser, then merge the unlocked file.",
      },
      {
        question: "Can I reorder pages inside a single PDF as well?",
        answer:
          "Yes. If you want to drag, rotate, delete, or reorder individual pages rather than whole files, open PDF Page Studio.",
      },
      {
        question: "Are my merged documents stored on SnapWorkKit servers?",
        answer:
          "Never. All file reading and merging happens strictly in your device RAM and clears as soon as you close or refresh the browser tab.",
      },
    ],
    relatedTools: [
      { label: "PDF Page Studio", href: "/tools/pdf-page-studio" },
      { label: "PDF Compressor", href: "/tools/pdf-compressor" },
      { label: "Image to PDF", href: "/tools/image-to-pdf" },
    ],
  },

  "pdf-compressor": {
    slug: "pdf-compressor",
    name: "PDF Compressor",
    description:
      "Reduce PDF file size locally in your browser by optimizing object streams and stripping redundant metadata without uploading.",
    category: "UtilitiesApplication",
    howItWorksSteps: [
      "Select or drop the PDF file you want to shrink into the file picker above.",
      "Click Compress PDF to rewrite the PDF structure using compressed object streams and strip bloated document metadata.",
      "Compare the before-and-after byte size and download the optimized PDF directly to your device.",
    ],
    sections: [
      {
        heading: "How Structural PDF Compression Works (And What It Cannot Do)",
        paragraphs: [
          "PDF files grow bloated for two very different reasons: structural overhead (uncompressed cross-reference tables, duplicate font dictionaries, incremental edit histories, and heavy XML metadata) or uncompressed high-resolution raster images embedded inside pages.",
          "SnapWorkKit uses lossless structural optimization via pdf-lib with object stream compression enabled. This keeps every character of vector text, line art, and signature crisp at infinite zoom—it never blurs your document by converting pages into low-resolution JPEGs.",
        ],
        bullets: [
          "Best results: PDFs exported from Microsoft Word, Google Docs, LibreOffice, or browser Print-to-PDF that contain incremental save bloat.",
          "Limited reduction: PDFs created from raw 12-megapixel phone camera scans where 95% of the file size sits inside embedded JPEG streams.",
          "Honest reporting: If a PDF is already structurally compact, the tool reports the exact percentage saved instead of degrading readability.",
        ],
      },
      {
        heading: "How to Shrink Scanned PDFs Under 200 KB or 500 KB",
        paragraphs: [
          "When an Indian exam or scholarship portal demands a scanned certificate PDF under 200 KB and structural compression alone only trims 5–10%, the bottleneck is the camera photo resolution inside the PDF. Instead of forcing aggressive lossy re-encoding on text, run your scan photos through Image Compressor (set to 80–120 KB per page) and then combine them with Image to PDF Converter. You get predictable file size and sharp, readable text.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will compressing a PDF make my text blurry or unreadable?",
        answer:
          "No. SnapWorkKit optimizes PDF object streams and metadata structurally without rasterizing vector fonts into blurry images.",
      },
      {
        question: "Why did my scanned PDF only shrink by a small percentage?",
        answer:
          "Scanned PDFs store almost all their bytes inside embedded camera photos. Compress the individual scan images with Image Compressor first, then convert them to PDF.",
      },
      {
        question: "Can I compress a password-protected PDF?",
        answer:
          "Encrypted PDFs cannot be rewritten unless unlocked first. Save an unencrypted copy via your PDF viewer before compressing.",
      },
      {
        question: "Is there any daily limit or watermark added to compressed PDFs?",
        answer:
          "No. You can compress unlimited PDFs for free with zero watermarks and zero server uploads.",
      },
      {
        question: "Does PDF Compressor work on iPhone Safari and Android Chrome?",
        answer:
          "Yes. Everything runs natively in mobile browsers using standard JavaScript without needing an app install.",
      },
    ],
    relatedTools: [
      { label: "Image Compressor", href: "/tools/image-compressor" },
      { label: "Image to PDF", href: "/tools/image-to-pdf" },
      { label: "Merge PDF", href: "/tools/merge-pdf" },
    ],
  },

  "image-compressor": {
    slug: "image-compressor",
    name: "Image Compressor (20 KB, 50 KB & 100 KB Modes)",
    description:
      "Compress JPG, PNG, and WebP photos to exact portal targets like 20 KB, 50 KB, or 100 KB locally in your browser.",
    category: "MultimediaApplication",
    howItWorksSteps: [
      "Upload your JPG, PNG, or WebP image from your phone gallery or desktop folder.",
      "Choose a target preset (20 KB for signatures, 50 KB for passport photos, 100 KB for documents) or set a custom quality/size target.",
      "Review the exact output KB and preview clarity, then download the compressed file immediately.",
    ],
    sections: [
      {
        heading: "Meeting Strict KB Limits on Indian Exam & Job Portals",
        paragraphs: [
          "Government recruitment and entrance exam portals—including SSC, UPSC, IBPS, RRB, NTA JEE/NEET, and state PSC forms—enforce tight upload windows such as 20 KB to 50 KB for candidate photographs and 10 KB to 20 KB for scanned signatures. Standard phone cameras capture 3 MB to 8 MB photos at 4000×3000 pixels, which portals immediately reject.",
          "SnapWorkKit uses iterative browser-side compression (browser-image-compression) in a background Web Worker so your phone screen stays responsive while searching for the highest visual quality that fits beneath your chosen KB ceiling.",
        ],
      },
      {
        heading: "Why Pixel Dimensions Matter When Targeting 20 KB or 50 KB",
        paragraphs: [
          "Even at low JPEG quality, a 4000-pixel-wide image contains 12 million pixels and cannot physically fit inside 20 KB without severe block artifacts. If the compressor warns that the closest achievable size is slightly above your target KB, resize the pixel width first—for example, 200×230 px for exam photos or 140×60 px for signatures—and then compress again.",
        ],
        bullets: [
          "Passport/Exam Photo: 200×230 px or 35×45 mm at 20 KB – 50 KB (JPG).",
          "Candidate Signature: 140×60 px or 3.5×1.5 cm on plain white paper at 10 KB – 20 KB (JPG).",
          "Web & Blog Graphics: Convert PNG screenshots to WebP at 80% quality to cut file size by 60–80%.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I compress a photo under 50 KB without making my face blurry?",
        answer:
          "Crop close to your head and shoulders first using Passport Photo Maker, then compress to 50 KB. Removing unnecessary background pixels lets the encoder spend more bits on facial clarity.",
      },
      {
        question: "Why did the output file stop at 24 KB when I asked for 20 KB?",
        answer:
          "Your source resolution is too high for a 20 KB file budget. Reduce the pixel width in Image Resizer first, then compress to 20 KB cleanly.",
      },
      {
        question: "Which format compresses smaller: JPG, PNG, or WebP?",
        answer:
          "WebP produces the smallest files for web use, while JPG is required by almost all Indian government and university upload portals.",
      },
      {
        question: "Are my personal photos or signatures uploaded to any cloud server?",
        answer:
          "No. Compression runs 100% locally inside your browser using HTML5 Canvas and Web Workers.",
      },
      {
        question: "Can I compress a scanned signature on white paper?",
        answer:
          "Yes. Sign with black or dark blue ink on unruled white paper, crop tightly around the signature, and use the 20 KB preset.",
      },
    ],
    relatedTools: [
      { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" },
      { label: "Image Resizer & Converter", href: "/tools/image-resizer-converter" },
      { label: "AI Background Remover", href: "/tools/background-remover" },
    ],
  },

  "passport-photo-maker": {
    slug: "passport-photo-maker",
    name: "Passport Size Photo Maker",
    description:
      "Create 35x45 mm India/Schengen, 2x2 inch US/OCI, and 200x230 px exam passport photos with printable 4x6 sheets locally.",
    category: "MultimediaApplication",
    howItWorksSteps: [
      "Select a clear front-facing portrait photo taken in even lighting against a plain wall.",
      "Pick the exact standard preset—India/UK/Schengen (35×45 mm), US/OCI (2×2 inch), or SSC/UPSC Exam (200×230 px)—and align your eyes inside the crop guide.",
      "Choose a clean white, light blue, or off-white background if needed, then download either a single digital photo or a multi-copy printable sheet.",
    ],
    sections: [
      {
        heading: "Official Passport & Exam Photo Dimensions Reference",
        paragraphs: [
          "Different portals reject photos when aspect ratios or pixel dimensions do not match official specifications. SnapWorkKit calculates exact pixel dimensions at 300 DPI so both digital uploads and studio prints match physical millimeter requirements.",
        ],
        bullets: [
          "Indian Passport Seva / UK / Europe (Schengen): 35 × 45 mm (413 × 531 pixels at 300 DPI), plain white or light background.",
          "US Visa / US Passport / Indian OCI Card: 2 × 2 inches / 51 × 51 mm (600 × 600 pixels at 300 DPI), pure white background.",
          "SSC / UPSC / IBPS / RRB Online Forms: 3.5 × 4.5 cm or 200 × 230 pixels, JPG format between 20 KB and 50 KB.",
        ],
      },
      {
        heading: "Tips for Passing Automated Portal Photo Validation",
        paragraphs: [
          "Modern recruitment portals run automated face-detection checks before accepting your form. Stand facing a window so light falls evenly across both sides of your face without harsh shadows behind your ears. Keep a neutral expression, remove tinted glasses, and ensure your head occupies roughly 70–80% of the vertical frame height.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size is required for Indian Passport Seva online upload?",
        answer:
          "Indian Passport Seva accepts 35×45 mm (413×531 px at 300 DPI) or 2×2 inch square photos with a plain white background and clear frontal view.",
      },
      {
        question: "Can I print multiple passport photos on a single 4x6 photo sheet?",
        answer:
          "Yes. Export the multi-photo print sheet layout and print it at 100% scale (no fit-to-page) on standard 4×6 inch glossy photo paper at any local print shop.",
      },
      {
        question: "How do I change a messy room background to plain white?",
        answer:
          "Run your selfie through AI Background Remover first to get a clean transparent cutout, then place it on a pure white background in Passport Photo Maker.",
      },
      {
        question: "Does this tool store my biometric face photo?",
        answer:
          "Never. Cropping, DPI scaling, and sheet generation happen locally inside your browser.",
      },
      {
        question: "What if the resulting passport photo is larger than 50 KB?",
        answer:
          "Download the single passport JPG and run it through Image Compressor with the 50 KB preset before uploading to your exam portal.",
      },
    ],
    relatedTools: [
      { label: "AI Background Remover", href: "/tools/background-remover" },
      { label: "Image Compressor", href: "/tools/image-compressor" },
      { label: "Image Resizer & Converter", href: "/tools/image-resizer-converter" },
    ],
  },

  "background-remover": {
    slug: "background-remover",
    name: "AI Background Remover",
    description:
      "Remove image backgrounds locally in your browser using an on-device ONNX neural model and export transparent PNGs or solid-color JPGs.",
    category: "MultimediaApplication",
    howItWorksSteps: [
      "Select a portrait, product photo, or signature image (JPG, PNG, or WebP) from your device.",
      "Allow the open-source ONNX segmentation model (~42 MB) to download once into your browser cache on first run.",
      "Preview the cutout, switch between transparent PNG or a solid white/blue background, and download the result.",
    ],
    sections: [
      {
        heading: "How On-Device AI Background Removal Protects Your Privacy",
        paragraphs: [
          "Traditional background-removal websites upload your private portraits and ID photos to cloud GPU servers. SnapWorkKit reverses that model: instead of sending your image to a server, your browser downloads the quantized ONNX segmentation weights (~42 MB) once and executes inference locally via WebAssembly.",
          "After the first download completes, the model files remain stored in your browser Cache Storage so future cutouts start faster and work even offline. Your image pixels never leave your phone or laptop.",
        ],
      },
      {
        heading: "Best Practices for Clean Edges & Smooth Mobile Performance",
        paragraphs: [
          "AI segmentation performs best when there is clear contrast between the foreground subject and background—such as a person standing in front of a wall or a product on a table. On smartphones with 4 GB RAM, ultra-large 12MP–48MP photos are automatically downscaled to a safe working resolution so the browser tab never runs out of memory.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does the first image take 10–20 seconds while the next takes 2 seconds?",
        answer:
          "On your first run, your browser downloads the ~42 MB AI model weights from the CDN and caches them locally. Every subsequent image reuses the cached model immediately.",
      },
      {
        question: "Is my photo uploaded to a server during AI processing?",
        answer:
          "No. Only the public AI model weights are fetched once; your photo stays strictly inside your device memory.",
      },
      {
        question: "Can I replace the removed background with white for a passport photo?",
        answer:
          "Yes. Export a transparent PNG and open Passport Photo Maker to place your cutout on a crisp white or light blue background.",
      },
      {
        question: "Why did processing fail on a very large 20 MB phone photo?",
        answer:
          "High-resolution RAW/HEIC exports can exhaust mobile browser WebAssembly memory. Resize the photo to 1600 px width in Image Resizer first and try again.",
      },
      {
        question: "Does it work on hair, glasses, and product edges?",
        answer:
          "Yes. The IS-Net segmentation architecture handles hair strands, eyeglasses, and e-commerce product contours cleanly when lighting is even.",
      },
    ],
    relatedTools: [
      { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" },
      { label: "Image Compressor", href: "/tools/image-compressor" },
      { label: "Image Resizer & Converter", href: "/tools/image-resizer-converter" },
    ],
  },

  "image-resizer-converter": {
    slug: "image-resizer-converter",
    name: "Image Resizer & Format Converter",
    description:
      "Resize images by exact pixel dimensions or percentage and convert between JPG, PNG, and WebP locally in your browser.",
    category: "MultimediaApplication",
    howItWorksSteps: [
      "Drop any JPG, PNG, WebP, or GIF image into the workspace.",
      "Enter exact target width and height in pixels (with optional aspect-ratio lock) and pick your output format (JPG, PNG, or WebP).",
      "Click Resize & Convert to render via HTML5 Canvas and download the new file.",
    ],
    sections: [
      {
        heading: "Exact Pixel Resizing vs. File Size Compression",
        paragraphs: [
          "Resizing changes the physical pixel grid (width × height) of an image, whereas compression adjusts encoding quality within the same dimensions. Both work together: resizing a 4000×3000 px phone photo down to 1200×900 px immediately removes 91% of raw pixel data before compression even begins.",
        ],
        bullets: [
          "Lock Aspect Ratio: Prevents stretched faces or squashed logos by automatically computing height from your chosen width.",
          "PNG to JPG Conversion: Replaces transparent pixels with a clean white background so dark signatures do not turn black on exam portals.",
          "JPG/PNG to WebP: Ideal for developers and bloggers optimizing Core Web Vitals (LCP).",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens to transparent areas when converting PNG to JPG?",
        answer:
          "Because JPG does not support alpha transparency, SnapWorkKit fills transparent areas with solid white so logos and signatures stay readable.",
      },
      {
        question: "Will enlarging a small image make it sharper?",
        answer:
          "Standard browser canvas upscaling interpolates pixels smoothly, but it cannot invent missing detail from a low-resolution thumbnail.",
      },
      {
        question: "How do I resize an image to exact 200x230 pixels for an exam form?",
        answer:
          "Uncheck aspect ratio lock only if your photo is already cropped close to 4:4.6 ratio, enter 200 width and 230 height, and export as JPG.",
      },
      {
        question: "Are my images uploaded anywhere during format conversion?",
        answer:
          "No. Decoding and Canvas re-encoding happen 100% locally in your browser.",
      },
      {
        question: "Which format should I choose for website hero banners?",
        answer:
          "Choose WebP at 1200–1600 px width for the fastest mobile page load and smallest file size.",
      },
    ],
    relatedTools: [
      { label: "Image Compressor", href: "/tools/image-compressor" },
      { label: "Passport Photo Maker", href: "/tools/passport-photo-maker" },
      { label: "Image to PDF", href: "/tools/image-to-pdf" },
    ],
  },

  "attendance-calculator": {
    slug: "attendance-calculator",
    name: "75% Attendance Calculator",
    description:
      "Calculate how many college lectures you can safely bunk or must attend consecutively to maintain 75% (or custom) attendance.",
    category: "EducationalApplication",
    howItWorksSteps: [
      "Enter the total number of classes conducted so far and the number of classes you have attended.",
      "Select your university's minimum attendance requirement (75% is standard across AICTE/UGC colleges, or set 65% / 80% / 85%).",
      "Read your current percentage, safe-to-skip class allowance, or exact recovery streak needed.",
    ],
    sections: [
      {
        heading: "Exact Formulas Behind Safe Bunks & Recovery Classes",
        paragraphs: [
          "College attendance rules create two distinct scenarios depending on whether you are currently above or below your target threshold T (for example, T = 0.75 for 75%):",
        ],
        bullets: [
          "When Current Attendance >= Target (Safe Zone): Maximum classes you can skip B satisfies A / (N + B) >= T, which simplifies to B = floor((A - T × N) / T).",
          "When Current Attendance < Target (Recovery Zone): Consecutive classes you must attend R satisfies (A + R) / (N + R) >= T, which simplifies to R = ceil((T × N - A) / (1 - T)).",
          "Notice the asymmetry: at 75% requirement, missing 1 class requires attending 3 consecutive classes just to break even.",
        ],
      },
      {
        heading: "Practical Tips for Semester Planning",
        paragraphs: [
          "Track lab sessions and theory lectures separately if your institute enforces subject-wise 75% eligibility rather than aggregate semester attendance. Always keep a 2–3 lecture buffer for unexpected illness, train delays, or medical emergencies near exam form submission dates.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many classes do I need to attend to recover from 65% to 75%?",
        answer:
          "If 40 classes have been held and you attended 26 (65%), you must attend ceil((0.75×40 - 26) / 0.25) = 16 consecutive classes without missing one to reach 75%.",
      },
      {
        question: "Why does missing one class hurt 75% attendance so much?",
        answer:
          "Because 75% is a 3:1 ratio of attended to missed lectures. Every single absence requires three future attended lectures to restore a 75% average.",
      },
      {
        question: "Does this work for 80% or 85% attendance rules?",
        answer:
          "Yes. You can adjust the target attendance percentage to match any college, university, or medical council requirement.",
      },
      {
        question: "What happens if total classes entered is zero?",
        answer:
          "The calculator safely handles zero inputs without division-by-zero errors and prompts you to enter at least 1 conducted class.",
      },
      {
        question: "Is my attendance data saved on any server?",
        answer:
          "No. All calculations happen instantly inside your browser.",
      },
    ],
    relatedTools: [
      { label: "CGPA & SGPA Calculator", href: "/tools/cgpa-calculator" },
      { label: "Percentage Calculator", href: "/tools/percentage-calculator" },
      { label: "Age Calculator", href: "/tools/age-calculator" },
    ],
  },

  "cgpa-calculator": {
    slug: "cgpa-calculator",
    name: "CGPA & SGPA Calculator",
    description:
      "Compute credit-weighted SGPA, cumulative CGPA across semesters, and CGPA-to-percentage conversion locally.",
    category: "EducationalApplication",
    howItWorksSteps: [
      "Add your subjects with each course's credit weight and grade point (on a 10-point or 4-point scale).",
      "View your credit-weighted SGPA immediately as you add or edit courses.",
      "Use the CGPA-to-Percentage converter with your university's official multiplier (9.5 for CBSE/UGC standard, or 10.0 for GTU/VTU rules).",
    ],
    sections: [
      {
        heading: "How Credit-Weighted SGPA & CGPA Are Calculated",
        paragraphs: [
          "University SGPA (Semester Grade Point Average) is never a simple arithmetic average of grade points—a 4-credit core lab carries twice the weight of a 2-credit elective. The exact formula is SGPA = Sum(Credit_i × GradePoint_i) / Sum(Credit_i).",
          "Similarly, Cumulative CGPA across multiple semesters weights each semester's SGPA by the total credits earned in that semester rather than averaging SGPAs equally.",
        ],
      },
      {
        heading: "CGPA to Percentage Conversion Rules Across Indian Universities",
        paragraphs: [
          "Always check the back of your university mark sheet before entering a percentage on job or GATE/CAT applications, because Indian universities use different conversion formulas:",
        ],
        bullets: [
          "CBSE & Standard UGC 10-Point Scale: Percentage = CGPA × 9.5 (e.g., 8.4 CGPA = 79.8%).",
          "GTU (Gujarat Technological University): Percentage = (CGPA - 0.5) × 10 (e.g., 8.4 CGPA = 79.0%).",
          "VTU / Anna University / Mumbai University: Check specific ordinance tables; several technical universities use (CGPA - 0.75) × 10 or direct × 10.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I convert 8.5 CGPA to percentage?",
        answer:
          "Under the standard 9.5 multiplier (CBSE/UGC), 8.5 × 9.5 = 80.75%. Under GTU's (CGPA - 0.5) × 10 rule, 8.5 CGPA equals 80.0%.",
      },
      {
        question: "Why is credit-weighted CGPA different from a simple average?",
        answer:
          "Higher-credit theory and project courses contribute more grade points to the numerator and denominator than 1-credit audit or seminar courses.",
      },
      {
        question: "Does this support both 10-point and 4-point GPA scales?",
        answer:
          "Yes. Because SGPA is a weighted ratio of grade points to credits, the calculation works accurately for 10-point Indian scales as well as 4.0 international scales.",
      },
      {
        question: "Should I include failed or backlog courses in credit totals?",
        answer:
          "Most universities count registered credits with 0 grade points until the backlog is cleared, at which point the new grade point replaces 0.",
      },
      {
        question: "Are my grades stored anywhere?",
        answer:
          "No. Everything runs locally in your browser with zero account sign-up.",
      },
    ],
    relatedTools: [
      { label: "75% Attendance Calculator", href: "/tools/attendance-calculator" },
      { label: "Percentage Calculator", href: "/tools/percentage-calculator" },
      { label: "Financial EMI & SIP Calculator", href: "/tools/financial-calculator" },
    ],
  },
};