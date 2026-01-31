import { useRef, useEffect, useState } from "react";
import type { FC } from "react";

interface GameIframeLoaderProps {
  htmlContent: string | null;
  onSizeChange?: (w: number, h: number) => void;
}

export const GameIframeLoader: FC<GameIframeLoaderProps> = ({ htmlContent, onSizeChange }) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  // Create blob URL from HTML
  useEffect(() => {
    if (!htmlContent) return;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const handle = requestAnimationFrame(() => {
      setBlobUrl(url);
    });

    return () => {
      cancelAnimationFrame(handle);
      URL.revokeObjectURL(url);
      setBlobUrl(null);
    };
  }, [htmlContent]);

  if (!htmlContent) {
    return <div>Please upload a game HTML file.</div>;
  }

const handleIframeLoad = () => {
  const iframe = iframeRef.current;
  if (!iframe || !iframe.contentDocument) return;

  const doc = iframe.contentDocument;
  const body = doc.body;
  const html = doc.documentElement;

  // Reset styles inside the iframe to ensure we get a "natural" measurement
  body.style.margin = "0";
  body.style.padding = "0";
  body.style.display = "inline-block"; // Allows the body to shrink/grow to content
  body.style.overflow = "hidden";
  html.style.overflow = "hidden";

  const updateSize = () => {
    // We measure the children of the body to see how wide they REALLY are
    const children = Array.from(body.children);
    if (children.length === 0) return;

    // Find the right-most edge of any element in the game
    const widths = children.map(child => child.getBoundingClientRect().right);
    const heights = children.map(child => child.getBoundingClientRect().bottom);
    
    const maxWidth = Math.max(...widths, body.scrollWidth);
    const maxHeight = Math.max(...heights, body.scrollHeight);

    iframe.style.width = `${maxWidth}px`;
    iframe.style.height = `${maxHeight}px`;

    onSizeChange?.(maxWidth, maxHeight);
  };

  const observer = new ResizeObserver(updateSize);
  observer.observe(body);
  updateSize();
};

  if (!htmlContent) {
    return <div>Please upload a game HTML file.</div>;
  }

  return blobUrl ? (
    <iframe
      ref={iframeRef}
      src={blobUrl}
      sandbox="allow-scripts allow-same-origin" // 'allow-same-origin' is required to access contentDocument
      style={{
        border: "none",
        display: "block",
        overflow: "hidden", // Prevent container scrollbars
        width: "max-content", // Tells the iframe to be as wide as its internal content
        minWidth: "100%",     // Optional: ensures it's at least as wide as the screen
      }}
      title="Game Runner"
      onLoad={handleIframeLoad}
    />
  ) : (
    <div>Loading game…</div>
  );
};
