import type { FC } from "react";
import { GameIframeLoader } from "./GameIframeLoader"

interface GameIframeScalerProps {
  htmlContent: string;
  containerWidth: number;
  containerHeight: number;
  gameWidth: number;
  gameHeight: number;
}

export const GameIframeScaler: FC<GameIframeScalerProps> = ({
  htmlContent,
  containerWidth,
  containerHeight,
  gameWidth,
  gameHeight,
}) => {
  const scaleX = containerWidth / gameWidth;
  const scaleY = containerHeight / gameHeight;
  const scale = Math.min(scaleX, scaleY);

  return (
    <div style={{ width: containerWidth, height: containerHeight, overflow: "hidden", position: "relative" }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <GameIframeLoader htmlContent={htmlContent} width={gameWidth} height={gameHeight} />
      </div>
    </div>
  );
};
