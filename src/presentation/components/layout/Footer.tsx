import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-sm font-semibold mb-3">PDF Tools</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/tools/compress-pdf" className="hover:text-foreground transition-colors">Compress PDF</Link></li>
              <li><Link href="/tools/merge-pdf" className="hover:text-foreground transition-colors">Merge PDF</Link></li>
              <li><Link href="/tools/split-pdf" className="hover:text-foreground transition-colors">Split PDF</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold mb-3">Image Tools</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/tools/compress-image" className="hover:text-foreground transition-colors">Compress Image</Link></li>
              <li><Link href="/tools/resize-image" className="hover:text-foreground transition-colors">Resize Image</Link></li>
              <li><Link href="/tools/color-picker" className="hover:text-foreground transition-colors">Color Picker</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold mb-3">AI Tools</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/tools/remove-background" className="hover:text-foreground transition-colors">Remove Background</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold mb-3">Privacy</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All processing happens in your browser.
              Your files never leave your device.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} 100X Systems. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
