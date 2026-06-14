import type { ToolSeo } from "@/shared/types";

export const seoContent: Record<string, ToolSeo> = {
  "compress-pdf": {
    seoTitle: "Free PDF Compressor Online — Compress PDF Files Securely | 100X Tools",
    seoDescription: "Compress PDF online free without losing quality. Reduce PDF file size for email, web upload, or storage. No uploads, no watermarks, no sign-ups. 100% browser-based.",
    keywords: ["compress PDF", "PDF compressor", "compress PDF online free", "reduce PDF file size", "PDF compression", "compress PDF to specific size", "free PDF compressor", "shrink PDF"],
    longDescription: `Looking to compress PDF online free without losing quality? This is the best PDF compressor when you want to compress PDF files directly in your browser. No uploads, no watermarks, no sign-ups. Just a fast, privacy-first way to reduce PDF file size as much as you need.

Most tools that claim to compress PDF documents free force you to upload your files to their servers. When you compress PDF with 100X Tools, all processing happens locally in your browser. Your documents never leave your device, making this one of the safest ways to compress PDF file size for email, web upload, or storage.

Whether you need to compress PDF small enough for strict upload limits, compress PDF file for email attachments, or compress PDF free without an Adobe subscription — this tool does it in seconds, completely free.`,
    howItWorks: [
      { step: "Upload your PDF", detail: "Select or drag your PDF file into the upload area. The tool reads your file locally — nothing is sent to a server." },
      { step: "Choose compression level", detail: "Select Lossless (no quality loss, 5-15% savings), Balanced (recommended, 30-70% savings), or Maximum (aggressive, 60-90% savings)." },
      { step: "Click Compress", detail: "The tool analyzes your PDF and applies the best compression strategy. Text-heavy documents use structural optimization; image-heavy documents get re-encoded." },
      { step: "Download your PDF", detail: "Get your compressed PDF instantly. Check the file size reduction and download when satisfied." },
    ],
    faq: [
      { q: "How do I compress PDF to a specific size like 100KB or 1MB?", a: "Use an iterative approach: start with Lossless compression and check the result. If still too large, try Balanced or Maximum. Repeat until you hit your target size. This method lets you compress PDF to exact size requirements while keeping the best possible quality." },
      { q: "Can I compress PDF while keeping the same quality?", a: "Yes. Use the Lossless compression level. This setting preserves readability and visual quality while still shrinking the file by 5-15%. For text-heavy documents, you will often see significant reductions with minimal visible quality loss." },
      { q: "Is this PDF compressor secure and safe?", a: "Absolutely. All compression runs locally in your browser. Your files are never uploaded or stored on any server. This makes it one of the most secure ways to reduce PDF file size, especially for confidential or sensitive documents." },
      { q: "Does this tool offer extreme compression?", a: "Yes. The Maximum compression level provides aggressive compression, reducing file sizes by up to 60-90%. This is perfect when you need the smallest possible PDF for email attachments or websites with strict upload limits." },
      { q: "Can I compress large PDF files?", a: "Yes. Because compression happens in your browser, you can compress large PDF files as long as your device has enough memory. Most modern devices can handle PDFs of several hundred megabytes." },
      { q: "How is this different from Adobe Acrobat Pro?", a: "Adobe Acrobat Pro costs $22.99/month and requires an account. This tool is free, requires no signup, and processes files entirely in your browser. For compression-only tasks, this is faster, free, and more private." },
      { q: "What types of PDFs compress best?", a: "Image-heavy PDFs (scanned documents, photo books) compress the most — often 40-90%. Text-heavy PDFs (reports, documents) compress less — typically 10-30%. Already-optimized PDFs may only reduce by 2-10%." },
      { q: "Will compression affect my PDF quality?", a: "It depends on the preset. Lossless keeps identical quality. Balanced applies slight image re-encoding that is usually imperceptible. Maximum reduces quality noticeably but saves the most space." },
    ],
    relatedContent: `Need to combine multiple PDFs instead? Try our Merge PDF tool to join files together. If you only need certain pages, use Split PDF to extract them. For images, our Compress Image tool reduces photo file sizes while preserving quality.`,
  },

  "merge-pdf": {
    seoTitle: "Free Merge PDF Tool — Combine PDF Files Online | 100X Tools",
    seoDescription: "Merge multiple PDF files into one document online. Free, private, no uploads. Combine PDFs directly in your browser with our fast merge tool.",
    keywords: ["merge PDF", "combine PDF", "merge PDF files", "join PDF", "merge multiple PDFs", "PDF merger", "combine PDF online free", "put PDFs together"],
    longDescription: `Need to merge PDF files into a single document? This free merge PDF tool lets you combine multiple PDFs into one file directly in your browser. No uploads, no accounts, no watermarks. Just drag, drop, and merge.

When you merge PDF files with 100X Tools, everything happens locally. Your documents never leave your device, making this the safest way to combine PDFs — especially for contracts, reports, or sensitive business documents.

Whether you need to merge PDF files for a presentation, combine scanned documents into one file, or organize multiple reports into a single attachment, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Drop your PDFs", detail: "Drag two or more PDF files into the upload area. You can also click to browse and select files." },
      { step: "Review the order", detail: "Files are listed in the order they will be merged. Remove any you don't need by clicking remove." },
      { step: "Click Merge", detail: "The tool combines all pages from every PDF into a single document. Pages maintain their original order." },
      { step: "Download", detail: "Your merged PDF is ready to download. All pages from all files are now in one document." },
    ],
    faq: [
      { q: "How many PDFs can I merge at once?", a: "There is no limit. You can merge as many PDF files as your browser can handle. Most modern browsers can process dozens of files simultaneously." },
      { q: "Will merging affect the quality of my PDFs?", a: "No. Merging simply combines pages from multiple PDFs into one. Each page retains its original quality, formatting, and content exactly as it was." },
      { q: "Can I reorder files before merging?", a: "Files merge in the order they are listed. You can remove files you don't need. For full reordering, merge in the sequence you need." },
      { q: "Is my data safe when merging PDFs?", a: "Yes. All processing happens in your browser. Your files are never uploaded to any server. We cannot see or access your documents." },
      { q: "Can I merge password-protected PDFs?", a: "If the PDF has an owner password that restricts editing, the tool may not be able to merge it. Remove the password first, then merge." },
      { q: "What is the maximum file size?", a: "There is no hard limit. The tool works with any size PDF that your device memory can handle. Most devices handle files of several hundred megabytes." },
    ],
    relatedContent: `After merging, you might want to compress the result — try Compress PDF to reduce the combined file size. If you need to extract specific pages from a merged document, use Split PDF.`,
  },

  "split-pdf": {
    seoTitle: "Free Split PDF Tool — Extract Pages from PDF Online | 100X Tools",
    seoDescription: "Split PDF online free. Extract specific pages, separate PDF into multiple files. No uploads, no sign-ups. Fast and private PDF splitting in your browser.",
    keywords: ["split PDF", "extract PDF pages", "separate PDF", "cut PDF", "split PDF into pages", "PDF splitter", "extract pages from PDF free", "divide PDF"],
    longDescription: `Need to extract specific pages from a PDF? This free split PDF tool lets you separate pages from any PDF document directly in your browser. No uploads, no accounts, no watermarks. Just upload, select pages, and download.

When you split PDF files with 100X Tools, everything happens locally. Your documents never leave your device. This is the safest way to extract pages — especially for contracts, legal documents, or confidential reports.

Whether you need to extract a single page, pull out a range of pages, or divide a large PDF into smaller files, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Upload your PDF", detail: "Drop your PDF file or click to browse. The tool reads it locally and shows the total page count." },
      { step: "Enter page ranges", detail: "Type the pages you want: individual pages (1,3,5) or ranges (1-8). Combine both: 1,3,5-8,12." },
      { step: "Click Extract", detail: "The tool creates a new PDF containing only the pages you selected." },
      { step: "Download", detail: "Your extracted PDF is ready. It contains only the pages you specified." },
    ],
    faq: [
      { q: "How do I extract specific pages from a PDF?", a: "Upload your PDF, then enter the pages you want in the text field. Use commas for individual pages (1,3,5) or dashes for ranges (1-8). You can combine both formats." },
      { q: "Can I split a PDF into multiple files?", a: "Currently, you can extract one set of pages at a time. To split into multiple files, run the tool multiple times with different page ranges." },
      { q: "Will the extracted pages keep their quality?", a: "Yes. Extracting pages is a lossless operation. Each page retains its original quality, formatting, and content exactly as it was in the original PDF." },
      { q: "Is this tool private and secure?", a: "Yes. All processing happens in your browser. Your PDF is never uploaded to any server. We cannot see or access your documents." },
      { q: "Can I extract pages from a large PDF?", a: "Yes. The tool works with any size PDF that your device memory can handle. Large PDFs may take a moment to load." },
      { q: "What if I enter invalid page numbers?", a: "The tool will show an error if no valid pages are found. Double-check your page numbers against the total page count shown after upload." },
    ],
    relatedContent: `After extracting pages, you might want to compress them — try Compress PDF. If you need to combine your extracted pages with other PDFs, use Merge PDF.`,
  },

  "compress-image": {
    seoTitle: "Free Image Compressor — Reduce JPEG, PNG, WebP File Size | 100X Tools",
    seoDescription: "Compress images online free. Reduce JPEG, PNG, WebP file size without losing quality. Adjust quality, resolution, and format. 100% browser-based, no uploads.",
    keywords: ["compress image", "image compressor", "reduce image size", "compress JPEG", "compress PNG", "compress WebP", "image compression online free", "shrink photo"],
    longDescription: `Looking to compress images without losing quality? This free image compressor reduces JPEG, PNG, and WebP file sizes directly in your browser. No uploads, no watermarks, no sign-ups. Just fast, private image compression with full control over quality and resolution.

When you compress images with 100X Tools, everything happens locally. Your photos never leave your device. This is the safest way to optimize images — especially for personal photos, business documents, or sensitive content.

Whether you need to compress images for web uploads, reduce photo sizes for email, or optimize images for faster website loading, this tool gives you precise control over the output.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop a JPEG, PNG, WebP, or BMP image. The tool reads it locally — nothing is sent to a server." },
      { step: "Adjust settings", detail: "Set target file size, max resolution, quality percentage, and output format. Toggle EXIF preservation and resolution locking." },
      { step: "Click Compress", detail: "The tool optimizes your image using the settings you chose. A before/after comparison shows the result." },
      { step: "Download", detail: "Get your compressed image. Check the file size reduction and download when satisfied." },
    ],
    faq: [
      { q: "What image formats are supported?", a: "The tool supports JPEG, PNG, WebP, and BMP for compression. You can output to JPEG, PNG, or WebP regardless of the input format." },
      { q: "How much can I reduce image file size?", a: "It depends on your settings. With default settings, most images reduce by 50-80%. Lowering quality or resolution further can achieve 90%+ reduction." },
      { q: "Will compression affect image quality?", a: "Lower quality settings produce smaller files but may show artifacts. The default 80% quality is usually indistinguishable from the original. Use the before/after comparison to judge." },
      { q: "Can I compress images without resizing?", a: "Yes. Check the 'Keep original dimensions' option. This compresses by reducing quality only, preserving the exact pixel dimensions." },
      { q: "Is my data safe?", a: "Yes. All compression happens in your browser. Your images are never uploaded to any server. We cannot see or access your files." },
      { q: "What is the maximum file size?", a: "The tool accepts images up to 20MB. Larger images may be compressed by the browser's memory limits." },
    ],
    relatedContent: `After compressing, you might need to resize — try Resize Image for exact pixel dimensions. For removing backgrounds from photos, use Remove Background. Need to compress a PDF with images? Try Compress PDF.`,
  },

  "resize-image": {
    seoTitle: "Free Image Resizer — Resize Photos Online | 100X Tools",
    seoDescription: "Resize images online free to exact pixel dimensions. Change width and height of JPEG, PNG, WebP photos. No uploads, no sign-ups. Fast browser-based resizing.",
    keywords: ["resize image", "image resizer", "resize photo", "change image dimensions", "scale image", "resize JPEG", "resize PNG", "image resize online free"],
    longDescription: `Need to resize an image to exact dimensions? This free image resizer changes the width and height of any photo directly in your browser. No uploads, no accounts, no watermarks. Just set your target dimensions and download.

When you resize images with 100X Tools, everything happens locally. Your photos never leave your device. This is the fastest way to resize — especially for profile photos, thumbnails, web assets, or social media.

Whether you need to resize images for a website, create thumbnails, adjust photos for print, or fit specific platform requirements, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop a JPEG, PNG, or WebP image. The tool reads it locally." },
      { step: "Set dimensions", detail: "Enter the target width and height in pixels. The tool will scale your image to these exact dimensions." },
      { step: "Click Resize", detail: "The tool renders your image at the new dimensions using canvas scaling." },
      { step: "Download", detail: "Get your resized image at the exact dimensions you specified." },
    ],
    faq: [
      { q: "What image formats can I resize?", a: "JPEG, PNG, and WebP images are supported. The output format matches the input format." },
      { q: "Will resizing affect quality?", a: "Scaling down usually looks sharp. Scaling up may introduce blur or pixelation depending on how much you enlarge. For best results, resize to smaller dimensions." },
      { q: "Can I maintain the aspect ratio?", a: "Currently, you enter width and height separately. To maintain ratio, calculate the proportional dimensions yourself before entering them." },
      { q: "What is the maximum dimension?", a: "There is no hard limit. The tool uses canvas rendering which supports very large dimensions, though extremely large images may slow down your browser." },
      { q: "Is my data safe?", a: "Yes. All processing happens in your browser. Your images are never uploaded to any server." },
    ],
    relatedContent: `After resizing, you might want to compress the result — try Compress Image to reduce file size. For removing backgrounds, use Remove Background. Need to pick colors from your resized image? Try Color Picker.`,
  },

  "remove-background": {
    seoTitle: "Free AI Background Remover — Remove Image Background Online | 100X Tools",
    seoDescription: "Remove background from images using AI. Free, private, no uploads. Get transparent PNG backgrounds instantly. Works with people, products, and objects.",
    keywords: ["remove background", "background remover", "AI background removal", "transparent background", "remove image background free", "cut out image", "background eraser"],
    longDescription: `Need to remove the background from a photo? This free AI background remover isolates the subject and creates a transparent PNG — entirely in your browser. No uploads, no accounts, no watermarks. The AI model runs on your device.

When you remove backgrounds with 100X Tools, the neural network (MODNet) processes your image locally. Your photos never leave your device. This is the safest way to remove backgrounds — especially for personal photos, product images, or professional headshots.

Whether you need transparent backgrounds for design projects, product photos for e-commerce, or clean headshots for profiles, this tool delivers professional results in seconds.`,
    howItWorks: [
      { step: "Upload your photo", detail: "Drop a JPEG, PNG, or WebP image with a clear subject (person, object, product). The AI model loads in your browser." },
      { step: "AI processes the image", detail: "The neural network analyzes your photo and identifies the foreground subject versus the background. This takes 1-5 seconds." },
      { step: "Preview the result", detail: "See the subject isolated on a transparent checkerboard background. The AI handles hair, edges, and complex outlines." },
      { step: "Download PNG", detail: "Get a transparent PNG file ready for use in designs, presentations, or profiles." },
    ],
    faq: [
      { q: "How does the AI background removal work?", a: "It uses MODNet, a neural network that runs entirely in your browser via WebAssembly. The model is downloaded once and cached — subsequent uses are instant. No data is sent to any server." },
      { q: "What types of images work best?", a: "Photos with a clear subject (person, product, object) against a contrasting background work best. The AI handles hair, clothing edges, and complex outlines well." },
      { q: "What if the result isn't perfect?", a: "Complex backgrounds or subjects that blend with the background may produce imperfect results. Try a photo with more contrast between subject and background." },
      { q: "What format is the output?", a: "The output is a transparent PNG file. This preserves the transparency and works in most design tools, presentation software, and web applications." },
      { q: "Is my photo uploaded anywhere?", a: "No. The AI model runs entirely in your browser. Your photo is never uploaded to any server. Everything happens on your device." },
      { q: "Does it work on mobile?", a: "Yes. The tool works on mobile browsers. Processing may be slower on older devices due to the AI computation requirements." },
    ],
    relatedContent: `After removing the background, you might want to resize the result — try Resize Image. For compressing the output, use Compress Image. Need to pick colors from your image? Try Color Picker.`,
  },

  "color-picker": {
    seoTitle: "Free Color Picker from Image — Extract Hex & RGB Colors | 100X Tools",
    seoDescription: "Pick colors from any image online. Extract exact hex and RGB values by clicking on photos. Free, private, no uploads. Perfect for designers and developers.",
    keywords: ["color picker from image", "extract color from image", "hex color picker", "RGB color picker", "image color picker free", "get color code from photo", "color extractor"],
    longDescription: `Need to extract a specific color from an image? This free color picker lets you upload any image and click anywhere to get its exact hex and RGB values. No uploads, no accounts, no signups. Just upload, click, and copy.

When you pick colors with 100X Tools, everything happens in your browser. Your images never leave your device. This is the fastest way to extract colors — especially for design projects, brand matching, or web development.

Whether you need to match a brand color from a logo, extract palette colors from a photo, or get precise hex codes for CSS, this tool delivers exact values in seconds.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop any image — a photo, screenshot, logo, or design file. The tool reads it locally." },
      { step: "Click to pick", detail: "Click anywhere on the image. The tool reads the exact pixel color at that point." },
      { step: "Copy the value", detail: "Get the hex (#ff5733) and RGB (rgb(255, 87, 51)) values. Click copy to save to your clipboard." },
      { step: "Pick more colors", detail: "Click additional areas to build a palette. Your last 10 picked colors are saved." },
    ],
    faq: [
      { q: "What image formats are supported?", a: "JPEG, PNG, WebP, BMP, GIF, and most other formats supported by your browser. Any image you can view in a browser can be used." },
      { q: "How accurate are the colors?", a: "The tool reads the exact pixel value at the point you click. Colors are 100% accurate to the image data. Note that JPEG compression may introduce slight color variations." },
      { q: "Can I pick colors from a specific area?", a: "Click on the exact pixel you want. For averaged colors from an area, you would need to use a different tool. This tool picks single-pixel accuracy." },
      { q: "What color formats are provided?", a: "The tool provides both hex (#rrggbb) and RGB (rgb(r, g, b)) formats. These are the most commonly used formats for web development and design." },
      { q: "Is my image uploaded anywhere?", a: "No. The entire process happens in your browser. Your image is never uploaded to any server." },
      { q: "Can I use this for design work?", a: "Yes. The exact hex and RGB values are perfect for matching colors in Figma, Photoshop, CSS, or any design tool." },
    ],
    relatedContent: `After picking colors, you might want to resize your image — try Resize Image. For compressing images, use Compress Image. Need to remove the background? Try Remove Background.`,
  },
};
