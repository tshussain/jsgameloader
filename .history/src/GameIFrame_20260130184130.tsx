import { useRef, useEffect, useState, useCallback } from "react";
import type { FC } from "react";

interface GameIframeProps {
  htmlContent: string;
  targetWidth: number;   // The width the parent wants
  targetHeight: number;  // The height the parent wants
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
    const handle = requestAnimationFrame(() => setBlobUrl(url));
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

    const w = doc.body.scrollWidth;
    const h = doc.body.scrollHeight;
    setNaturalSize({ w, h });

    const scaleX = targetWidth / w;
    const scaleY = targetHeight / h;
    setScale(Math.min(scaleX, scaleY));
  }, [targetWidth, targetHeight]);


  // Handle iframe load
  const handleLoad = () => {
    computeScale();
    setLoaded(true);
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
      {blobUrl && loaded && (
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
          }}
          sandbox="allow-scripts allow-same-origin"
          title="Game"
        />
      )}
      {!loaded && <div style={{ color: "#fff", textAlign: "center", paddingTop: "50%" }}>Loading...</div>}
    </div>
  );
};