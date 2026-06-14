import type { ToolSeo } from "@/shared/types";

export const seoContent: Record<string, ToolSeo> = {
  "compress-pdf": {
    seoTitle: "Free PDF Compressor Online — Compress PDF Files Securely | 100X Tools",
    seoDescription: "Compress PDF online free without losing quality. Reduce PDF file size for email, web upload, or storage. No uploads, no watermarks, no sign-ups.",
    keywords: ["compress PDF", "PDF compressor", "compress PDF online free", "reduce PDF file size"],
    longDescription: `Looking to compress PDF online free without losing quality? This is the best PDF compressor when you want to compress PDF files directly in your browser. No uploads, no watermarks, no sign-ups.\n\nMost tools that claim to compress PDF documents free force you to upload your files to their servers. When you compress PDF with 100X Tools, all processing happens locally in your browser.\n\nWhether you need to compress PDF small enough for strict upload limits, compress PDF file for email attachments, or compress PDF free without an Adobe subscription — this tool does it in seconds.`,
    howItWorks: [
      { step: "Upload your PDF", detail: "Select or drag your PDF file into the upload area." },
      { step: "Choose compression level", detail: "Select Lossless, Balanced, or Maximum." },
      { step: "Click Compress", detail: "The tool analyzes your PDF and applies the best strategy." },
      { step: "Download your PDF", detail: "Get your compressed PDF instantly." },
    ],
    faq: [
      { q: "How do I compress PDF to a specific size?", a: "Use an iterative approach: start with Lossless and check the result. If still too large, try Balanced or Maximum." },
      { q: "Is this PDF compressor secure?", a: "Yes. All compression runs locally in your browser. Your files are never uploaded." },
      { q: "Can I compress large PDF files?", a: "Yes. Most devices can handle PDFs of several hundred megabytes." },
    ],
    relatedContent: `Need to combine multiple PDFs? Try Merge PDF. For extracting pages, use Split PDF.`,
  },
  "merge-pdf": {
    seoTitle: "Free Merge PDF Tool — Combine PDF Files Online | 100X Tools",
    seoDescription: "Merge multiple PDF files into one document online. Free, private, no uploads. Combine PDFs directly in your browser.",
    keywords: ["merge PDF", "combine PDF", "merge PDF files", "join PDF"],
    longDescription: `Need to merge PDF files into a single document? This free merge PDF tool lets you combine multiple PDFs into one file directly in your browser. No uploads, no accounts.\n\nWhen you merge PDF files with 100X Tools, everything happens locally. Your documents never leave your device.\n\nWhether you need to merge PDF files for a presentation or combine scanned documents into one file, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Drop your PDFs", detail: "Drag two or more PDF files into the upload area." },
      { step: "Review the order", detail: "Files are listed in order. Remove any you don't need." },
      { step: "Click Merge", detail: "All pages combine into a single PDF." },
      { step: "Download", detail: "Your merged PDF is ready." },
    ],
    faq: [
      { q: "How many PDFs can I merge?", a: "There is no limit. You can merge as many PDF files as your browser can handle." },
      { q: "Will merging affect quality?", a: "No. Merging simply combines pages. Each page retains its original quality." },
    ],
    relatedContent: `After merging, compress the result with Compress PDF. Extract pages with Split PDF.`,
  },
  "split-pdf": {
    seoTitle: "Free Split PDF Tool — Extract Pages from PDF Online | 100X Tools",
    seoDescription: "Split PDF online free. Extract specific pages, separate PDF into multiple files. No uploads, no sign-ups.",
    keywords: ["split PDF", "extract PDF pages", "separate PDF", "PDF splitter"],
    longDescription: `Need to extract specific pages from a PDF? This free split PDF tool lets you separate pages from any PDF document directly in your browser.\n\nWhen you split PDF files with 100X Tools, everything happens locally. Your documents never leave your device.\n\nWhether you need to extract a single page or pull out a range of pages, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Upload your PDF", detail: "Drop your PDF file or click to browse." },
      { step: "Enter page ranges", detail: "Type pages: individual (1,3,5) or ranges (1-8)." },
      { step: "Click Extract", detail: "A new PDF with only those pages is generated." },
      { step: "Download", detail: "Your extracted PDF is ready." },
    ],
    faq: [
      { q: "How do I extract specific pages?", a: "Upload your PDF, then enter pages in the text field using commas or dashes." },
      { q: "Will extracted pages keep their quality?", a: "Yes. Extracting pages is a lossless operation." },
    ],
    relatedContent: `After extracting, compress with Compress PDF. Combine with Merge PDF.`,
  },
  "compress-image": {
    seoTitle: "Free Image Compressor — Reduce JPEG, PNG, WebP File Size | 100X Tools",
    seoDescription: "Compress images online free. Reduce JPEG, PNG, WebP file size without losing quality. 100% browser-based.",
    keywords: ["compress image", "image compressor", "reduce image size", "compress JPEG"],
    longDescription: `Looking to compress images without losing quality? This free image compressor reduces JPEG, PNG, and WebP file sizes directly in your browser.\n\nWhen you compress images with 100X Tools, everything happens locally. Your photos never leave your device.\n\nWhether you need to compress images for web uploads or optimize for faster loading, this tool gives you precise control.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop a JPEG, PNG, WebP, or BMP image." },
      { step: "Adjust settings", detail: "Set target size, resolution, quality, and format." },
      { step: "Click Compress", detail: "The tool optimizes your image." },
      { step: "Download", detail: "Get your compressed image." },
    ],
    faq: [
      { q: "What formats are supported?", a: "JPEG, PNG, WebP, and BMP for compression." },
      { q: "How much can I reduce file size?", a: "Most images reduce by 50-80% with default settings." },
    ],
    relatedContent: `For exact dimensions, try Resize Image. Remove backgrounds with Remove Background.`,
  },
  "resize-image": {
    seoTitle: "Free Image Resizer — Resize Photos Online | 100X Tools",
    seoDescription: "Resize images online free to exact pixel dimensions. No uploads, no sign-ups. Fast browser-based resizing.",
    keywords: ["resize image", "image resizer", "resize photo", "change image dimensions"],
    longDescription: `Need to resize an image to exact dimensions? This free image resizer changes the width and height of any photo directly in your browser.\n\nWhether you need to resize images for a website, create thumbnails, or fit platform requirements, this tool handles it in seconds.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop a JPEG, PNG, or WebP image." },
      { step: "Set dimensions", detail: "Enter the target width and height in pixels." },
      { step: "Click Resize", detail: "The tool renders your image at the new dimensions." },
      { step: "Download", detail: "Get your resized image." },
    ],
    faq: [
      { q: "What formats can I resize?", a: "JPEG, PNG, and WebP images." },
      { q: "Will resizing affect quality?", a: "Scaling down usually looks sharp. Scaling up may introduce blur." },
    ],
    relatedContent: `After resizing, compress with Compress Image. Pick colors with Color Picker.`,
  },
  "remove-background": {
    seoTitle: "Free AI Background Remover — Remove Image Background Online | 100X Tools",
    seoDescription: "Remove background from images using AI. Free, private, no uploads. Get transparent PNG backgrounds instantly.",
    keywords: ["remove background", "background remover", "AI background removal", "transparent background"],
    longDescription: `Need to remove the background from a photo? This free AI background remover isolates the subject and creates a transparent PNG — entirely in your browser.\n\nThe neural network (MODNet) processes your image locally. Your photos never leave your device.\n\nWhether you need transparent backgrounds for designs, product photos, or headshots, this tool delivers professional results.`,
    howItWorks: [
      { step: "Upload your photo", detail: "Drop a JPEG, PNG, or WebP image with a clear subject." },
      { step: "AI processes the image", detail: "The neural network identifies the foreground." },
      { step: "Preview the result", detail: "See the subject on a transparent background." },
      { step: "Download PNG", detail: "Get a transparent PNG file." },
    ],
    faq: [
      { q: "How does the AI work?", a: "It uses MODNet, a neural network running in your browser via WebAssembly." },
      { q: "What images work best?", a: "Photos with a clear subject against a contrasting background." },
    ],
    relatedContent: `Resize the result with Resize Image. Compress with Compress Image.`,
  },
  "color-picker": {
    seoTitle: "Free Color Picker from Image — Extract Hex & RGB Colors | 100X Tools",
    seoDescription: "Pick colors from any image online. Extract exact hex and RGB values. Free, private, no uploads.",
    keywords: ["color picker from image", "extract color from image", "hex color picker"],
    longDescription: `Need to extract a specific color from an image? This free color picker lets you upload any image and click anywhere to get its exact hex and RGB values.\n\nEverything happens in your browser. Your images never leave your device.\n\nWhether you need to match a brand color, extract palette colors, or get hex codes for CSS, this tool delivers exact values.`,
    howItWorks: [
      { step: "Upload your image", detail: "Drop any image — photo, screenshot, or design file." },
      { step: "Click to pick", detail: "Click anywhere on the image." },
      { step: "Copy the value", detail: "Get hex (#ff5733) and RGB values." },
      { step: "Pick more colors", detail: "Click additional areas. Last 10 colors saved." },
    ],
    faq: [
      { q: "What formats are supported?", a: "JPEG, PNG, WebP, BMP, GIF, and most browser-supported formats." },
      { q: "How accurate are the colors?", a: "The tool reads the exact pixel value. 100% accurate." },
    ],
    relatedContent: `Resize images with Resize Image. Compress with Compress Image.`,
  },

  // YouTube Tools
  "youtube-thumbnail": {
    seoTitle: "Free YouTube Thumbnail Downloader — Download All Resolutions | 100X Tools",
    seoDescription: "Download YouTube video thumbnails in all resolutions — maxres, HD, medium, and default. Free, no sign-up.",
    keywords: ["youtube thumbnail downloader", "download youtube thumbnail", "youtube thumbnail", "save youtube thumbnail"],
    longDescription: `Need to download a YouTube video thumbnail? This free tool lets you get thumbnails in all available resolutions — from max resolution (1280x720) to default (120x90).\n\nSimply paste the video URL and instantly access all thumbnail versions. Download them directly to your device.\n\nPerfect for content creators, researchers, or anyone who needs a video's thumbnail image.`,
    howItWorks: [
      { step: "Paste the URL", detail: "Copy any YouTube video URL and paste it." },
      { step: "View thumbnails", detail: "All available resolutions appear instantly." },
      { step: "Download", detail: "Click download on the resolution you need." },
    ],
    faq: [
      { q: "What resolutions are available?", a: "Max Resolution (1280x720), HQ (480x360), MQ (320x180), SD (640x480), and Default (120x90)." },
      { q: "Does this work for private videos?", a: "No. Only public videos have accessible thumbnails." },
    ],
    relatedContent: `Extract tags with YouTube Tags Extractor. Get descriptions with YouTube Video Description.`,
  },
  "youtube-tags": {
    seoTitle: "Free YouTube Tags Extractor — Get Video Tags & Keywords | 100X Tools",
    seoDescription: "Extract tags and keywords from any YouTube video. Copy them with one click. Free, instant, no sign-up.",
    keywords: ["youtube tags extractor", "youtube video tags", "youtube keywords", "extract youtube tags"],
    longDescription: `Want to see what tags a YouTube video uses? This free tool extracts all tags and keywords from any public YouTube video.\n\nPaste the video URL, click extract, and get the complete list of tags. Copy them all with one click.\n\nGreat for content creators doing competitive research or SEO analysis.`,
    howItWorks: [
      { step: "Paste the URL", detail: "Copy any YouTube video URL." },
      { step: "Click Extract", detail: "The tool fetches the video's metadata." },
      { step: "Copy tags", detail: "All tags appear. Click Copy All to save them." },
    ],
    faq: [
      { q: "Can I extract tags from any video?", a: "Only public videos with visible tags." },
      { q: "How many tags can I get?", a: "All tags the video has, typically 5-15." },
    ],
    relatedContent: `Download thumbnails with YouTube Thumbnail Downloader.`,
  },
  "youtube-description": {
    seoTitle: "Free YouTube Video Description Extractor | 100X Tools",
    seoDescription: "Extract the full description, links, and metadata from any YouTube video. Free, instant, no sign-up.",
    keywords: ["youtube description extractor", "youtube video description", "extract youtube description"],
    longDescription: `Need to get a YouTube video's full description? This free tool extracts the complete description text including all links and metadata.\n\nPaste the video URL and instantly get the full description. Copy it with one click.\n\nUseful for finding links, timestamps, or reference information from videos.`,
    howItWorks: [
      { step: "Paste the URL", detail: "Copy any YouTube video URL." },
      { step: "Click Extract", detail: "The tool fetches the video description." },
      { step: "Copy", detail: "Copy the full description text." },
    ],
    faq: [
      { q: "Does this get all links?", a: "Yes. The full description text including all URLs is extracted." },
    ],
    relatedContent: `Extract tags with YouTube Tags Extractor.`,
  },
  "youtube-playlist-extractor": {
    seoTitle: "Free YouTube Playlist Extractor — Get All Video Links | 100X Tools",
    seoDescription: "Extract all video links from a YouTube playlist. Copy the entire list at once. Free, instant, no sign-up.",
    keywords: ["youtube playlist extractor", "extract playlist videos", "youtube playlist links"],
    longDescription: `Need to get all video links from a YouTube playlist? This free tool extracts every video URL from any public playlist.\n\nPaste the playlist URL and get a complete list of all videos with titles. Copy all links at once.\n\nPerfect for downloading playlists, creating backups, or cataloging content.`,
    howItWorks: [
      { step: "Paste playlist URL", detail: "The URL should contain ?list=..." },
      { step: "Click Extract", detail: "All videos in the playlist are listed." },
      { step: "Copy All Links", detail: "Get all video URLs at once." },
    ],
    faq: [
      { q: "Does this work with large playlists?", a: "Yes. It extracts all videos regardless of playlist size." },
    ],
    relatedContent: `Get channel videos with YouTube Channel Videos.`,
  },
  "youtube-channel-videos": {
    seoTitle: "Free YouTube Channel Video Lister | 100X Tools",
    seoDescription: "List all videos from a YouTube channel. Browse and copy video URLs. Free, instant, no sign-up.",
    keywords: ["youtube channel videos", "youtube channel video list", "list youtube videos"],
    longDescription: `Want to see all videos from a YouTube channel? This free tool lists the recent videos from any public channel.\n\nPaste the channel URL and get a list of video titles and URLs. Copy all links at once.\n\nGreat for content auditing, competitive analysis, or cataloging a channel's content.`,
    howItWorks: [
      { step: "Paste channel URL", detail: "Use a channel, @handle, or user URL." },
      { step: "Click Get Videos", detail: "Recent videos are listed." },
      { step: "Copy All Links", detail: "Get all video URLs at once." },
    ],
    faq: [
      { q: "How many videos are listed?", a: "The most recent videos from the channel's main page." },
    ],
    relatedContent: `Get channel banners with YouTube Banner Downloader.`,
  },
  "youtube-banner": {
    seoTitle: "Free YouTube Banner & Logo Downloader | 100X Tools",
    seoDescription: "Download a YouTube channel's banner image and profile picture in full resolution. Free, no sign-up.",
    keywords: ["youtube banner downloader", "youtube channel banner", "youtube logo downloader"],
    longDescription: `Need to download a YouTube channel's banner or profile picture? This free tool extracts both images in their original resolution.\n\nPaste the channel URL and get instant access to the banner image and profile picture. Download them directly.\n\nUseful for brand research, presentations, or content creation.`,
    howItWorks: [
      { step: "Paste channel URL", detail: "Use any YouTube channel URL." },
      { step: "Click Get Assets", detail: "The banner and logo are extracted." },
      { step: "Download", detail: "Save either image to your device." },
    ],
    faq: [
      { q: "What resolution are the images?", a: "The original resolution as uploaded by the channel owner." },
    ],
    relatedContent: `List channel videos with YouTube Channel Videos.`,
  },

  // Text/Productivity Tools
  "case-converter": {
    seoTitle: "Free Case Converter — UPPER, lower, Title Case Online | 100X Tools",
    seoDescription: "Convert text between UPPER, lower, Title, and Sentence case. Includes word and character count. Free, instant.",
    keywords: ["case converter", "text case converter", "uppercase lowercase converter", "title case"],
    longDescription: `Need to change text case? This free case converter instantly transforms text between UPPER CASE, lower case, Title Case, Sentence case, and Capitalized Case.\n\nIncludes a live word count, character count, sentence count, and paragraph count.\n\nPerfect for fixing accidental caps lock, formatting titles, or preparing text for different contexts.`,
    howItWorks: [
      { step: "Paste your text", detail: "Enter or paste the text you want to convert." },
      { step: "Choose a case", detail: "Click UPPER, lower, Title, Sentence, or Capitalized." },
      { step: "Copy result", detail: "The converted text appears instantly." },
    ],
    faq: [
      { q: "What cases are supported?", a: "UPPER, lower, Title Case, Sentence case, and Capitalized." },
      { q: "Is there a character limit?", a: "No. Paste as much text as you need." },
    ],
    relatedContent: `Clean up text with Text Cleaner. Generate passwords with Password Generator.`,
  },
  "password-generator": {
    seoTitle: "Free Password Generator — Create Strong, Secure Passwords | 100X Tools",
    seoDescription: "Generate strong, secure passwords with customizable options. Choose length, symbols, and memorable mode. Free.",
    keywords: ["password generator", "secure password", "random password", "password generator online"],
    longDescription: `Need a strong password? This free password generator creates secure, random passwords using your browser's cryptographic random number generator.\n\nChoose between random character passwords or memorable word-based passwords. Customize length, symbols, and numbers.\n\nPasswords are generated locally — nothing is sent to any server.`,
    howItWorks: [
      { step: "Set options", detail: "Choose length, symbols, numbers, and memorable mode." },
      { step: "Generate", detail: "Click to create a new password." },
      { step: "Copy", detail: "One-click copy to clipboard." },
    ],
    faq: [
      { q: "Are the passwords truly random?", a: "Yes. They use the browser's crypto.getRandomValues() API." },
      { q: "What is memorable mode?", a: "Generates passwords using common words separated by dashes, like 'correct-horse-battery-staple'." },
    ],
    relatedContent: `Convert text with Case Converter. Clean text with Text Cleaner.`,
  },
  "text-cleaner": {
    seoTitle: "Free Text Cleaner — Strip Formatting & Fix Text Online | 100X Tools",
    seoDescription: "Strip formatting, fix extra whitespace, and remove special characters from pasted text. Free, instant.",
    keywords: ["text cleaner", "strip formatting", "remove special characters", "clean text online"],
    longDescription: `Pasting text from PDFs or websites and getting ugly formatting? This free text cleaner strips all weird formatting, fixes whitespace, and removes special characters.\n\nChoose from multiple cleaning options: remove extra whitespace, trim lines, remove line breaks, remove empty lines, strip special characters, and convert to lowercase.\n\nAll processing happens in your browser.`,
    howItWorks: [
      { step: "Paste messy text", detail: "Paste text with bad formatting." },
      { step: "Select options", detail: "Choose which cleaning operations to apply." },
      { step: "Copy cleaned text", detail: "The cleaned result appears instantly." },
    ],
    faq: [
      { q: "Can I remove all formatting?", a: "Yes. Enable all options to strip everything down to plain text." },
    ],
    relatedContent: `Convert case with Case Converter. Simplify text with Text Simplifier.`,
  },
  "image-to-pdf": {
    seoTitle: "Free Image to PDF Converter — JPG/PNG to PDF Online | 100X Tools",
    seoDescription: "Convert multiple images (JPG, PNG) into a single PDF document. Free, private, no uploads.",
    keywords: ["image to pdf", "jpg to pdf", "png to pdf", "convert images to pdf"],
    longDescription: `Need to combine multiple images into a single PDF? This free tool converts JPG, PNG, and WebP images into a PDF document — entirely in your browser.\n\nUpload multiple images, reorder them, and download a clean PDF. Perfect for government portals, school submissions, or document organization.\n\nAll processing happens locally. Your images never leave your device.`,
    howItWorks: [
      { step: "Upload images", detail: "Drop multiple JPG, PNG, or WebP files." },
      { step: "Review order", detail: "Images appear in upload order." },
      { step: "Convert", detail: "Click to generate the PDF." },
      { step: "Download", detail: "Get your PDF with all images." },
    ],
    faq: [
      { q: "How many images can I convert?", a: "As many as your browser memory allows. Most devices handle dozens of images." },
      { q: "What image formats are supported?", a: "JPEG, PNG, and WebP." },
    ],
    relatedContent: `Compress the result with Compress PDF. Merge multiple PDFs with Merge PDF.`,
  },
  "invoice-generator": {
    seoTitle: "Free Invoice Generator — Create PDF Invoices Online | 100X Tools",
    seoDescription: "Create professional PDF invoices from a simple form. Download instantly. Free, no sign-up, no watermarks.",
    keywords: ["invoice generator", "create invoice", "pdf invoice", "free invoice maker"],
    longDescription: `Need to create a professional invoice? This free invoice generator lets you fill in a simple form and download a clean PDF invoice.\n\nEnter your details, client information, line items, and notes. The tool generates a professional PDF you can send immediately.\n\nPerfect for freelancers and small businesses who need quick invoices without expensive software.`,
    howItWorks: [
      { step: "Fill in details", detail: "Enter your name, client info, and invoice number." },
      { step: "Add line items", detail: "Describe each item with quantity and rate." },
      { step: "Download PDF", detail: "Get a professional invoice instantly." },
    ],
    faq: [
      { q: "Can I customize the invoice?", a: "You can set all text fields, line items, and notes." },
      { q: "Is there a watermark?", a: "No. The PDF is clean and professional." },
    ],
    relatedContent: `Clean text with Text Cleaner. Convert case with Case Converter.`,
  },
  "social-media-resizer": {
    seoTitle: "Free Social Media Image Resizer — Instagram, LinkedIn, Twitter | 100X Tools",
    seoDescription: "Resize images to perfect dimensions for Instagram, LinkedIn, Twitter, and more. Free, instant, no uploads.",
    keywords: ["social media resizer", "instagram image resizer", "resize for social media", "linkedin image size"],
    longDescription: `Need to resize images for social media? This free tool offers preset dimensions for Instagram posts, stories, LinkedIn, Twitter, Facebook covers, YouTube thumbnails, and profile pictures.\n\nUpload an image, pick a platform, and download the perfectly sized image. The tool centers your image and adds padding as needed.\n\nAll processing happens in your browser.`,
    howItWorks: [
      { step: "Upload image", detail: "Drop any image." },
      { step: "Choose platform", detail: "Select Instagram, LinkedIn, Twitter, etc." },
      { step: "Resize", detail: "The image is cropped and centered." },
      { step: "Download", detail: "Get the perfectly sized image." },
    ],
    faq: [
      { q: "What platforms are supported?", a: "Instagram, LinkedIn, Twitter, Facebook, YouTube, and custom dimensions." },
    ],
    relatedContent: `Compress images with Compress Image. Resize freely with Resize Image.`,
  },

  // AI Tools
  "text-simplifier": {
    seoTitle: "Free AI Text Simplifier — Make Complex Text Simple | 100X Tools",
    seoDescription: "Paste complex text and get a plain-English version anyone can understand. Free AI-powered tool, no sign-up.",
    keywords: ["text simplifier", "simplify text", "plain english", "rewrite text simply"],
    longDescription: `Struggling with complex text? This free AI text simplifier converts technical, legal, or corporate jargon into plain, simple language.\n\nPaste any text and get a version that a 10-year-old can understand. The AI rewrites while preserving the original meaning.\n\nPerfect for understanding contracts, technical docs, or writing clearer emails.`,
    howItWorks: [
      { step: "Paste text", detail: "Enter any complex text." },
      { step: "Click Simplify", detail: "The AI rewrites it in simple language." },
      { step: "Copy result", detail: "Get the simplified version." },
    ],
    faq: [
      { q: "Does it preserve the meaning?", a: "Yes. The AI keeps the core message while simplifying language." },
      { q: "What languages are supported?", a: "Currently English only." },
    ],
    relatedContent: `Shift tone with Tone Shifter. Clean text with Text Cleaner.`,
  },
  "tone-shifter": {
    seoTitle: "Free AI Tone Shifter — Rewrite Messages Professionally | 100X Tools",
    seoDescription: "Rewrite messages to sound Professional, Polite, or Firm. Perfect for work emails. Free AI tool, no sign-up.",
    keywords: ["tone shifter", "rewrite message", "professional email", "change tone of text"],
    longDescription: `Not sure how to phrase a work message? This free AI tone shifter rewrites your text to sound Professional, Polite, or Firm.\n\nPaste your rough draft, pick a tone, and get a polished version. Perfect for emails, customer service responses, or any communication where tone matters.\n\nThe AI keeps your core message while adjusting the语气.`,
    howItWorks: [
      { step: "Paste your message", detail: "Enter the text you want to rewrite." },
      { step: "Choose a tone", detail: "Select Professional, Polite, or Firm." },
      { step: "Rewrite", detail: "The AI generates a new version." },
      { step: "Copy", detail: "Use the rewritten message." },
    ],
    faq: [
      { q: "Which tone should I use?", a: "Professional for business, Polite for customer-facing, Firm for setting boundaries." },
    ],
    relatedContent: `Simplify text with Text Simplifier. Make formulas with Excel Formula Maker.`,
  },
  "excel-formula-maker": {
    seoTitle: "Free AI Excel Formula Maker — Plain English to Spreadsheet Formula | 100X Tools",
    seoDescription: "Describe what you want in plain English. Get a working Excel or Google Sheets formula. Free AI tool.",
    keywords: ["excel formula maker", "spreadsheet formula", "excel formula from text", "vlookup helper"],
    longDescription: `Don't know Excel formulas? This free AI tool converts plain English descriptions into working spreadsheet formulas.\n\nDescribe what you want — like "search for names in column A and return email from column B" — and get the exact formula. Works with Excel and Google Sheets.\n\nPerfect for anyone who uses spreadsheets but struggles with formula syntax.`,
    howItWorks: [
      { step: "Describe what you want", detail: "Write in plain English what the formula should do." },
      { step: "Click Generate", detail: "The AI creates the formula." },
      { step: "Copy formula", detail: "Paste it into your spreadsheet." },
    ],
    faq: [
      { q: "Does it work with Google Sheets too?", a: "Yes. Most formulas are compatible with both Excel and Google Sheets." },
      { q: "What functions are supported?", a: "VLOOKUP, XLOOKUP, SUMIFS, COUNTIFS, IF, and all standard spreadsheet functions." },
    ],
    relatedContent: `Simplify text with Text Simplifier. Shift tone with Tone Shifter.`,
  },
};
