import { useRef, useEffect, useState } from "react";
import type { FC } from "react";

interface GameIframeProps {
  htmlContent: string | null;
  width?: number;
  height?: number;
}

export const GameIframe: FC<GameIframeProps> = ({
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

  if (!htmlContent) return <div>Please upload a game HTML file.</div>;

  return blobUrl ? (
    <iframe
      ref={iframeRef}
      src={blobUrl}
      width={width}
      height={height}
      sandbox="allow-scripts"
      title="Game Runner"
    />
  ) : (
    <div>Loading game...</div>
  );
};