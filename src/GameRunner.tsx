import { useState } from "react";
import type { FC } from "react";
// import { GameIframeLoader } from "./GameIframeLoader"
import { GameIframeScaler } from "./GameIframeScaler"
import { GameFileLoader } from "./GameFileLoader"


/** --------------------------------
 * 3️⃣ Main composable: orchestrates loader + iframe
 * -------------------------------- */
interface GameRunnerProps {
  width?: number;
  height?: number;
}

export const GameRunner: FC<GameRunnerProps> = () => {
  const [htmlContent, setHtmlContent] = useState<string | null>(null);

  return (
    <div>
      {/* 1️⃣ Upload / load HTML file OR 2️⃣ Display iframe for the game */}
      {htmlContent === null ? (
        <GameFileLoader onFileLoaded={setHtmlContent} />
      ) : (
        <div style={{ marginTop: "20px" }}>
          <GameIframeScaler htmlContent={htmlContent} maxWidth={600} />
        </div>
      )}
    </div>
  );
};
