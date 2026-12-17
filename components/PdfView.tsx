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

type Pdf = { numPages: number; getPage(n: number): Promise<any>; destroy(): Promise<void> }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** One page at a time, with Prev / Next and swipe. Neighbouring pages are pre-drawn so turning is instant. */
function PdfPages({ src, title }: { src: string; title: string }) {
  const [pdf, setPdf] = useState<Pdf | null>(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const cache = useRef(new Map<number, Promise<HTMLCanvasElement>>());
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    let doc: Pdf | undefined;
    let cancelled = false;
    const store = cache.current;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
        doc = (await pdfjs.getDocument({ url: src }).promise) as unknown as Pdf;
        if (cancelled) doc.destroy();
        else setPdf(doc);
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
      store.clear();
      doc?.destroy();
    };
  }, [src]);

  useEffect(() => {
    if (!pdf || !stage.current) return;
    const width = stage.current.clientWidth;
    const draw = (n: number) => {
      if (n < 1 || n > pdf.numPages) return;
      if (!cache.current.has(n))
        cache.current.set(
          n,
          pdf.getPage(n).then(async (pg) => {
            const scale = (width / pg.getViewport({ scale: 1 }).width) * Math.min(window.devicePixelRatio || 1, 2);
            const vp = pg.getViewport({ scale });
            const c = document.createElement("canvas");
            c.width = vp.width;
            c.height = vp.height;
            await pg.render({ canvasContext: c.getContext("2d")!, viewport: vp }).promise;
            return c;
          }),
        );
      return cache.current.get(n)!;
    };
    let live = true;
    draw(page)?.then((c) => live && stage.current?.replaceChildren(c));
    draw(page + 1);
    draw(page - 1);
    return () => {
      live = false;
    };
  }, [pdf, page]);

  if (error)
    return (
      <p className="pdf-msg">
        Couldn&apos;t show the PDF here. <a href={src}>Open it</a> instead.
      </p>
    );

  const total = pdf?.numPages ?? 0;
  const go = (d: number) => setPage((p) => Math.min(Math.max(1, p + d), total || 1));

  return (
    <div className="pdf-pages" aria-label={title}>
      <div
        className="pdf-page"
        ref={stage}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {!pdf && <p className="pdf-msg">Loading the PDF…</p>}
      </div>
      <div className="pdf-nav">
        <button onClick={() => go(-1)} disabled={page <= 1} aria-label="Previous page">‹ Prev</button>
        <span>{total ? `Page ${page} of ${total}` : "…"}</span>
        <button onClick={() => go(1)} disabled={!total || page >= total} aria-label="Next page">Next ›</button>
      </div>
    </div>
  );
}
