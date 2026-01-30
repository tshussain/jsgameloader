import { useRef, useEffect, useState, useCallback } from "react";
import type { FC } from "react";

interface GameIframeProps {
  htmlContent: string;
  targetWidth: number;
  targetHeight: number;
}

export const GameIframe: FC<GameIframeProps> = ({ htmlContent, targetWidth, targetHeight }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [naturalSize, setNaturalSize] = useState({ w: targetWidth, h: targetHeight });
  const [loaded, setLoaded] = useState(false);

  // Create blob URL from HTML
  useEffect(() => {
    if (!htmlContent) return;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const handle = requestAnimationFrame(() => {
      setBlobUrl(url);
      setLoaded(false);
    });
    return () => {
      URL.revokeObjectURL(url);
      setBlobUrl(null);
      setLoaded(false);
      cancelAnimationFrame(handle);
    };
  }, [htmlContent]);

  // Compute scale based on iframe content
  const computeScale = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc) return;

    // Use requestAnimationFrame to wait for layout to finish
    requestAnimationFrame(() => {
      const w = doc.body.scrollWidth || targetWidth;
      const h = doc.body.scrollHeight || targetHeight;
      setNaturalSize({ w, h });

      const scaleX = targetWidth / w;
      const scaleY = targetHeight / h;
      setScale(Math.min(scaleX, scaleY));
      setLoaded(true);
    });
  }, [targetWidth, targetHeight]);

  // Handle iframe load
  const handleLoad = () => {
    computeScale();
  };

  // Recompute scale on window resize
  useEffect(() => {
    const onResize = () => computeScale();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [computeScale]);

  return (
    <div
      style={{
        width: targetWidth,
        height: targetHeight,
        overflow: "hidden",
        position: "relative",
        background: "#000",
      }}
    >
      {blobUrl ? (
        <iframe
          ref={iframeRef}
          src={blobUrl}
          onLoad={handleLoad}
          style={{
            border: "none",
            width: `${naturalSize.w}px`,
            height: `${naturalSize.h}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            position: "absolute",
            top: 0,
            left: 0,
            visibility: loaded ? "visible" : "hidden" // hide until measured
          }}
          sandbox="allow-scripts"
          title="Game"
        />
      ) : (
        <div
          style={{
            color: "#fff",
            textAlign: "center",
            paddingTop: "50%",
          }}
        >
          Loading...
        </div>
      )}
    </div>
  );
};

