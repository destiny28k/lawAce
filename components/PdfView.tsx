"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Shows a PDF inline. Browsers with a built-in PDF viewer (desktop) get it in an iframe;
 * the rest (Android Chrome, most phones) get the pages drawn with PDF.js, rendered as they scroll into view.
 */
export default function PdfView({ src, title }: { src: string; title: string }) {
  // null on the server; on the client, whether the browser can show PDFs itself.
  const native = useSyncExternalStore(noop, () => navigator.pdfViewerEnabled === true, () => null);

  if (native === null) return <div className="pdf-frame" />;
  if (native)
    return (
      <div className="pdf-frame">
        <iframe src={`${src}#view=FitH`} title={title} loading="lazy" />
      </div>
    );
  return <PdfPages src={src} title={title} />;
}

function PdfPages({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const [pages, setPages] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const holder = box.current!;
    let observer: IntersectionObserver | undefined;
    let doc: { destroy(): Promise<void> } | undefined;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
        const pdf = await pdfjs.getDocument({ url: src }).promise;
        doc = pdf;
        if (cancelled) return;
        setPages(pdf.numPages);
        setState("ok");

        const first = await pdf.getPage(1);
        const base = first.getViewport({ scale: 1 });
        const slots: HTMLDivElement[] = [];
        for (let i = 1; i <= pdf.numPages; i++) {
          const slot = document.createElement("div");
          slot.className = "pdf-page";
          slot.style.aspectRatio = `${base.width} / ${base.height}`;
          slot.dataset.page = String(i);
          holder.appendChild(slot);
          slots.push(slot);
        }

        const drawn = new Set<number>();
        observer = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              const n = Number((e.target as HTMLElement).dataset.page);
              if (!e.isIntersecting || drawn.has(n)) continue;
              drawn.add(n);
              pdf.getPage(n).then((page) => {
                if (cancelled) return;
                const slot = e.target as HTMLDivElement;
                const scale = (slot.clientWidth / page.getViewport({ scale: 1 }).width) * Math.min(window.devicePixelRatio || 1, 2);
                const vp = page.getViewport({ scale });
                const canvas = document.createElement("canvas");
                canvas.width = vp.width;
                canvas.height = vp.height;
                slot.style.aspectRatio = `${vp.width} / ${vp.height}`;
                slot.appendChild(canvas);
                page.render({ canvasContext: canvas.getContext("2d")!, viewport: vp });
              });
            }
          },
          { rootMargin: "800px 0px" },
        );
        slots.forEach((s) => observer!.observe(s));
      } catch {
        if (!cancelled) setState("error");
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      doc?.destroy();
      holder.replaceChildren();
    };
  }, [src]);

  return (
    <div className="pdf-pages" aria-label={title}>
      {state === "loading" && <p className="pdf-msg">Loading the PDF…</p>}
      {state === "error" && (
        <p className="pdf-msg">
          Couldn&apos;t show the PDF here. <a href={src}>Open it</a> instead.
        </p>
      )}
      {state === "ok" && <p className="pdf-msg">{pages} pages · scroll to read</p>}
      <div ref={box} />
    </div>
  );
}
