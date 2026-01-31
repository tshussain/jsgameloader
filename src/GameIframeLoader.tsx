import { useRef, useEffect, useState } from "react";
import type { FC } from "react";

interface GameIframeLoaderProps {
  htmlContent: string | null;
  width?: number;
  height?: number;
}

export const GameIframeLoader: FC<GameIframeLoaderProps> = ({
  htmlContent,
  width = 800,
  height = 600,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!htmlContent)
      return;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const handle = requestAnimationFrame(() => setBlobUrl(url));

    return () => {
      URL.revokeObjectURL(url);
      requestAnimationFrame(() => setBlobUrl(null));
      cancelAnimationFrame(handle);
    };
  }, [htmlContent]);

  if (!blobUrl) return <div>Loading game...</div>;

  return (
    <iframe
      ref={iframeRef}
      src={blobUrl}
      width={width}
      height={height}
      style={{ border: "none" }}
      sandbox="allow-scripts"
      title="Game"
    />
  );
};