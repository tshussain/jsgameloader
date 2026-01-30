import type { FC, ChangeEvent } from "react";

/** --------------------------------
 * 1️⃣ Sub-composable: Load HTML file from user
 * -------------------------------- */
interface GameFileLoaderProps {
  onFileLoaded: (htmlContent: string) => void;
}

export const GameFileLoader: FC<GameFileLoaderProps> = ({ onFileLoaded }) => {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const htmlText = reader.result as string;
      onFileLoaded(htmlText);
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <input type="file" accept=".html" onChange={handleFileChange} />
    </div>
  );
};