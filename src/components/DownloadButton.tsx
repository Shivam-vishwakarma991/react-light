import { useState, type RefObject } from 'react';
import './DownloadButton.css';

interface DownloadButtonProps {
  canvasRef: RefObject<HTMLCanvasElement>;
  originalFileName: string;
  disabled: boolean;
}

export default function DownloadButton({
  canvasRef,
  originalFileName,
  disabled,
}: DownloadButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (!canvasRef.current || disabled) return;

    setIsExporting(true);
    setError(null);

    try {
      await downloadCanvasImage(canvasRef.current, originalFileName);
    } catch (err) {
      // Retry once on failure
      try {
        await downloadCanvasImage(canvasRef.current, originalFileName);
      } catch (retryErr) {
        setError('Failed to download image. Please try again.');
        console.error('Download error:', retryErr);
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="download-button-container">
      <button
        onClick={handleDownload}
        disabled={disabled || isExporting}
        className="download-button"
      >
        {isExporting ? 'Exporting...' : 'Download Enhanced Image'}
      </button>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

async function downloadCanvasImage(
  canvas: HTMLCanvasElement,
  originalFileName: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    // Set timeout to ensure export completes within 3 seconds
    const timeout = setTimeout(() => {
      reject(new Error('Export timeout exceeded'));
    }, 3000);

    canvas.toBlob(
      (blob) => {
        clearTimeout(timeout);

        if (!blob) {
          reject(new Error('Failed to create image blob'));
          return;
        }

        // Generate filename with pattern "enhanced-[original-filename].png"
        const fileName = generateEnhancedFileName(originalFileName);

        // Create download link and trigger download
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up the object URL
        URL.revokeObjectURL(url);

        resolve();
      },
      'image/png'
    );
  });
}

function generateEnhancedFileName(originalFileName: string): string {
  // Remove extension from original filename
  const nameWithoutExt = originalFileName.replace(/\.[^/.]+$/, '');
  return `enhanced-${nameWithoutExt}.png`;
}
