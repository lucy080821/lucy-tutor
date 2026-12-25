// jspdf + html-to-image are loaded lazily inside exportNodeToPDF so pages that only *offer* a PDF
// export button do not ship these libraries in their initial bundle.

const PAGE_WIDTH = 800;
const PAGE_HEIGHT = 1131; // matches TuitionInvoice's A4-ish page size at 800px width

/** PDF luôn in nền sáng: ảnh chụp lấy màu đang hiển thị nên tạm tắt giao diện tối trong lúc chụp. */
export async function inLightTheme<T>(work: () => Promise<T>): Promise<T> {
  const root = document.documentElement;
  const dark = root.classList.contains("dark");
  root.classList.remove("dark");
  try { return await work(); } finally { if (dark) root.classList.add("dark"); }
}

// Renders a DOM node (typically a hidden report component, ref'd like TuitionInvoice) to a
// multi-page PDF. Content taller than one page is split across additional pages, since practice
// reports (essays, transcripts) can run much longer than a single-page invoice.
export async function exportNodeToPDF(node: HTMLElement, filename: string) {
  const [{ default: jsPDF }, { toPng }] = await Promise.all([import("jspdf"), import("html-to-image")]);
  const dataUrl = await inLightTheme(() => toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: "#ffffff" }));

  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = dataUrl;
  });

  const imgHeight = (img.height / img.width) * PAGE_WIDTH;
  const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [PAGE_WIDTH, PAGE_HEIGHT] });

  let position = 0;
  let heightLeft = imgHeight;
  pdf.addImage(dataUrl, "PNG", 0, position, PAGE_WIDTH, imgHeight);
  heightLeft -= PAGE_HEIGHT;

  while (heightLeft > 0) {
    position -= PAGE_HEIGHT;
    pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pdf.addImage(dataUrl, "PNG", 0, position, PAGE_WIDTH, imgHeight);
    heightLeft -= PAGE_HEIGHT;
  }

  pdf.save(filename);
}

// Each node = exactly one PDF page (A4-ish, PAGE_WIDTH x PAGE_HEIGHT). Used for printable layouts
// such as flashcards, where slicing one tall image across pages (exportNodeToPDF) would cut cards in half.
export async function exportPagesToPDF(nodes: HTMLElement[], filename: string) {
  if (!nodes.length) return;
  const [{ default: jsPDF }, { toPng }] = await Promise.all([import("jspdf"), import("html-to-image")]);
  const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [PAGE_WIDTH, PAGE_HEIGHT] });
  const images = await inLightTheme(async () => {
    const out: string[] = [];
    for (const node of nodes) out.push(await toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: "#ffffff" }));
    return out;
  });
  for (let i = 0; i < images.length; i++) {
    if (i > 0) pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pdf.addImage(images[i], "PNG", 0, 0, PAGE_WIDTH, PAGE_HEIGHT);
  }
  pdf.save(filename);
}
