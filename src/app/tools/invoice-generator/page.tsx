"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/presentation/components/composite/ToolPageLayout";
import { tools } from "@/application/constants/tools";
import { downloadBlob } from "@/lib/utils";

const tool = tools.find((t) => t.slug === "invoice-generator")!;

interface InvoiceData {
  fromName: string;
  fromEmail: string;
  toName: string;
  toEmail: string;
  invoiceNumber: string;
  date: string;
  items: { description: string; quantity: number; rate: number }[];
  notes: string;
}

export default function InvoiceGeneratorPage() {
  const [data, setData] = useState<InvoiceData>({
    fromName: "",
    fromEmail: "",
    toName: "",
    toEmail: "",
    invoiceNumber: `INV-${Date.now().toString(36).toUpperCase()}`,
    date: new Date().toISOString().split("T")[0],
    items: [{ description: "", quantity: 1, rate: 0 }],
    notes: "",
  });

  const updateItem = (index: number, field: string, value: string | number) => {
    const newItems = [...data.items];
    (newItems[index] as any)[field] = value;
    setData({ ...data, items: newItems });
  };

  const addItem = () => {
    setData({ ...data, items: [...data.items, { description: "", quantity: 1, rate: 0 }] });
  };

  const removeItem = (index: number) => {
    if (data.items.length <= 1) return;
    setData({ ...data, items: data.items.filter((_, i) => i !== index) });
  };

  const total = data.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);

  const generatePDF = useCallback(async () => {
    const { PDFDocument, rgb, StandardFonts } = await import("pdf-lib");
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdf.embedFont(StandardFonts.HelveticaBold);

    const page = pdf.addPage([612, 792]);
    let y = 720;

    page.drawText("INVOICE", { x: 50, y, font: boldFont, size: 24 });
    y -= 30;
    page.drawText(`#${data.invoiceNumber}`, { x: 50, y, font, size: 12, color: rgb(0.4, 0.4, 0.4) });
    page.drawText(`Date: ${data.date}`, { x: 400, y, font, size: 10 });
    y -= 40;

    page.drawText("From:", { x: 50, y, font: boldFont, size: 10 });
    y -= 15;
    page.drawText(data.fromName || "Your Name", { x: 50, y, font, size: 10 });
    y -= 12;
    page.drawText(data.fromEmail || "your@email.com", { x: 50, y, font, size: 10, color: rgb(0.4, 0.4, 0.4) });
    y -= 30;

    page.drawText("To:", { x: 50, y, font: boldFont, size: 10 });
    y -= 15;
    page.drawText(data.toName || "Client Name", { x: 50, y, font, size: 10 });
    y -= 12;
    page.drawText(data.toEmail || "client@email.com", { x: 50, y, font, size: 10, color: rgb(0.4, 0.4, 0.4) });
    y -= 40;

    // Table header
    page.drawText("Description", { x: 50, y, font: boldFont, size: 10 });
    page.drawText("Qty", { x: 350, y, font: boldFont, size: 10 });
    page.drawText("Rate", { x: 420, y, font: boldFont, size: 10 });
    page.drawText("Amount", { x: 500, y, font: boldFont, size: 10 });
    y -= 5;
    page.drawLine({ start: { x: 50, y }, end: { x: 560, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
    y -= 20;

    for (const item of data.items) {
      const amount = item.quantity * item.rate;
      page.drawText(item.description || "Item", { x: 50, y, font, size: 10 });
      page.drawText(String(item.quantity), { x: 360, y, font, size: 10 });
      page.drawText(`$${item.rate.toFixed(2)}`, { x: 420, y, font, size: 10 });
      page.drawText(`$${amount.toFixed(2)}`, { x: 500, y, font, size: 10 });
      y -= 20;
    }

    y -= 10;
    page.drawLine({ start: { x: 50, y }, end: { x: 560, y }, thickness: 1, color: rgb(0.8, 0.8, 0.8) });
    y -= 20;
    page.drawText("Total:", { x: 420, y, font: boldFont, size: 12 });
    page.drawText(`$${total.toFixed(2)}`, { x: 500, y, font: boldFont, size: 12 });

    if (data.notes) {
      y -= 40;
      page.drawText("Notes:", { x: 50, y, font: boldFont, size: 10 });
      y -= 15;
      page.drawText(data.notes, { x: 50, y, font, size: 10, color: rgb(0.4, 0.4, 0.4) });
    }

    const pdfBytes = await pdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    downloadBlob(blob, `invoice-${data.invoiceNumber}.pdf`);
  }, [data, total]);

  return (
    <ToolPageLayout tool={tool}>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Your name</label>
              <input
                type="text"
                value={data.fromName}
                onChange={(e) => setData({ ...data, fromName: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Your email</label>
              <input
                type="email"
                value={data.fromEmail}
                onChange={(e) => setData({ ...data, fromEmail: e.target.value })}
                placeholder="john@example.com"
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Client name</label>
              <input
                type="text"
                value={data.toName}
                onChange={(e) => setData({ ...data, toName: e.target.value })}
                placeholder="Client Inc."
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Client email</label>
              <input
                type="email"
                value={data.toEmail}
                onChange={(e) => setData({ ...data, toEmail: e.target.value })}
                placeholder="client@example.com"
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Invoice number</label>
              <input
                type="text"
                value={data.invoiceNumber}
                onChange={(e) => setData({ ...data, invoiceNumber: e.target.value })}
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Date</label>
              <input
                type="date"
                value={data.date}
                onChange={(e) => setData({ ...data, date: e.target.value })}
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6 space-y-3">
          <p className="text-sm font-medium">Line items</p>
          {data.items.map((item, i) => (
            <div key={i} className="flex gap-2 items-start">
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateItem(i, "description", e.target.value)}
                placeholder="Description"
                className="flex-1 bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(i, "quantity", Number(e.target.value))}
                className="w-16 bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
              <input
                type="number"
                value={item.rate}
                onChange={(e) => updateItem(i, "rate", Number(e.target.value))}
                placeholder="0.00"
                className="w-24 bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30"
              />
              <button
                onClick={() => removeItem(i)}
                className="text-muted-foreground hover:text-foreground text-sm px-2"
              >
                ×
              </button>
            </div>
          ))}
          <button onClick={addItem} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            + Add item
          </button>
        </div>

        <div className="glass rounded-xl p-4">
          <textarea
            value={data.notes}
            onChange={(e) => setData({ ...data, notes: e.target.value })}
            placeholder="Notes (optional)"
            className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-foreground/30 h-20 resize-none"
          />
        </div>

        <div className="glass rounded-xl p-4 flex items-center justify-between">
          <p className="text-sm font-medium">Total: ${total.toFixed(2)}</p>
          <button
            onClick={generatePDF}
            className="bg-foreground text-background rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-foreground/90 transition-all"
          >
            Download PDF
          </button>
        </div>
      </div>
    </ToolPageLayout>
  );
}
