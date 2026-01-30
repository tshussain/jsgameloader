import { useRef, useEffect, useState } from "react";
import type { FC } from "react";

interface GameIframeProps {
  htmlContent: string; // the HTML blob string
  width?: number;      // optional max width for container
  height?: number;     // optional max height for container
}

export const GameIframe: FC<GameIframeProps> = ({ htmlContent, width = 800, height = 600 }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // create blob URL
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!htmlContent) return;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const handle = requestAnimationFrame(() => setBlobUrl(url));
    return () => {
      URL.revokeObjectURL(url);
      setBlobUrl(null);
      cancelAnimationFrame(handle);
    };
  }, [htmlContent]);

  // update scale when container resizes
  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      const scaleX = container.clientWidth / width;
      const scaleY = container.clientHeight / height;
      setScale(Math.min(scaleX, scaleY));
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [width, height]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {blobUrl && (
        <iframe
          ref={iframeRef}
          src={blobUrl}
          style={{
            width: `${width}px`,
            height: `${height}px`,
            border: "none",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          sandbox="allow-scripts"
          title="Game"
        />
      )}
    </div>
  );
};
