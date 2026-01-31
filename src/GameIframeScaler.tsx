import { useRef, useState, useLayoutEffect } from "react";
import { GameIframeLoader } from "./GameIframeLoader";

interface ScalerProps {
  htmlContent: string;
  maxWidth?: number; // Optional: hard limit
}

export const GameIframeScaler = ({ htmlContent, maxWidth }: ScalerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gameSize, setGameSize] = useState({ w: 0, h: 0 });
  const [containerWidth, setContainerWidth] = useState(0);

  // We use useLayoutEffect to measure the container BEFORE the paint.
  // This prevents the "flash" of a full-sized game before it shrinks.
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    const obs = new ResizeObserver(measure);
    obs.observe(containerRef.current);
    measure(); // Initial measurement

    return () => obs.disconnect();
  }, []);

  // Determine the effective boundary (the smaller of the prop or the actual container)
  const effectiveMaxWidth = maxWidth ? Math.min(maxWidth, containerWidth) : containerWidth;

  // Scaling math
  const scale = (gameSize.w > 0 && effectiveMaxWidth > 0 && gameSize.w > effectiveMaxWidth)
    ? effectiveMaxWidth / gameSize.w
    : 1;

  return (
    <div 
        ref={containerRef} 
        style={{ 
        width: "100%", 
        overflow: "hidden", 
        height: gameSize.h > 0 ? `${gameSize.h * scale}px` : "auto",
        display: "flex",           // Add this
        justifyContent: "center"   // Add this
        }}
    >
        <div
        style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center", // Change 'left' to 'center'
            width: gameSize.w ? `${gameSize.w}px` : "auto",
            height: gameSize.h ? `${gameSize.h}px` : "auto",
            flexShrink: 0                  // Ensures flexbox doesn't squish the game
        }}
        >
        <GameIframeLoader 
            htmlContent={htmlContent} 
            onSizeChange={(w, h) => setGameSize({ w, h })} 
        />
        </div>
    </div>
    );
};