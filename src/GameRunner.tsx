import { useState } from "react";
import type { FC } from "react";
import { GameIframeLoader } from "./GameIframeLoader"
// import { GameIframeScaler } from "./GameIframeScaler"
import { GameFileLoader } from "./GameFileLoader"

// /** --------------------------------
//  * 1️⃣ Sub-composable: Load HTML file from user
//  * -------------------------------- */
// interface GameFileLoaderProps {
//   onFileLoaded: (htmlContent: string) => void;
// }

// export const GameFileLoader: FC<GameFileLoaderProps> = ({ onFileLoaded }) => {
//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = () => {
//       const htmlText = reader.result as string;
//       onFileLoaded(htmlText);
//     };
//     reader.readAsText(file);
//   };

//   return (
//     <div>
//       <input type="file" accept=".html" onChange={handleFileChange} />
//     </div>
//   );
// };

/** --------------------------------
 * 2️⃣ Sub-composable: Run an iframe from HTML string
 * -------------------------------- */
// interface GameIframeProps {
//   htmlContent: string | null;
//   width?: number;
//   height?: number;
// }

// export const GameIframe: FC<GameIframeProps> = ({
//   htmlContent,
//   width = 800,
//   height = 600,
// }) => {
//   const iframeRef = useRef<HTMLIFrameElement | null>(null);
//   const [blobUrl, setBlobUrl] = useState<string | null>(null);

//   useEffect(() => {
//     if (!htmlContent)
//       return;

//     const blob = new Blob([htmlContent], { type: "text/html" });
//     const url = URL.createObjectURL(blob);

//     const handle = requestAnimationFrame(() => setBlobUrl(url));

//     return () => {
//       URL.revokeObjectURL(url);
//       requestAnimationFrame(() => setBlobUrl(null));
//       cancelAnimationFrame(handle);
//     };
//   }, [htmlContent]);

//   if (!htmlContent) return <div>Please upload a game HTML file.</div>;

//   return blobUrl ? (
//     <iframe
//       ref={iframeRef}
//       src={blobUrl}
//       width={width}
//       height={height}
//       sandbox="allow-scripts"
//       title="Game Runner"
//     />
//   ) : (
//     <div>Loading game...</div>
//   );
// };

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
          <GameIframeLoader htmlContent={htmlContent} />
        </div>
      )}
    </div>
  );
};
