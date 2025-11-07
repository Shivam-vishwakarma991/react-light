import React, { useEffect, useRef, type RefObject } from 'react';
import { applyBrightness } from '../utils/imageProcessing';
import './ImageCanvas.css';

interface ImageCanvasProps {
  image: HTMLImageElement | null;
  intensity: number;
  canvasRef: RefObject<HTMLCanvasElement>;
}

export const ImageCanvas: React.FC<ImageCanvasProps> = ({ image, intensity, canvasRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const originalImageDataRef = useRef<ImageData | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastIntensityRef = useRef<number>(0);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Set up canvas and draw initial image
  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Calculate canvas dimensions maintaining aspect ratio
    const container = containerRef.current;
    if (!container) return;

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const imageAspect = image.width / image.height;
    const containerAspect = containerWidth / containerHeight;

    let drawWidth, drawHeight;
    if (imageAspect > containerAspect) {
      // Image is wider than container
      drawWidth = containerWidth;
      drawHeight = containerWidth / imageAspect;
    } else {
      // Image is taller than container
      drawHeight = containerHeight;
      drawWidth = containerHeight * imageAspect;
    }

    // Set canvas size to match display size for crisp rendering
    canvas.width = drawWidth;
    canvas.height = drawHeight;

    // Draw the original image
    ctx.drawImage(image, 0, 0, drawWidth, drawHeight);

    // Store original image data for lighting adjustments
    originalImageDataRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    lastIntensityRef.current = 0;

  }, [image, canvasRef]);

  // Handle responsive canvas sizing
  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const container = containerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const imageAspect = image.width / image.height;
      const containerAspect = containerWidth / containerHeight;

      let drawWidth, drawHeight;
      if (imageAspect > containerAspect) {
        drawWidth = containerWidth;
        drawHeight = containerWidth / imageAspect;
      } else {
        drawHeight = containerHeight;
        drawWidth = containerHeight * imageAspect;
      }

      canvas.width = drawWidth;
      canvas.height = drawHeight;

      // Redraw image
      ctx.drawImage(image, 0, 0, drawWidth, drawHeight);

      // Update stored image data
      originalImageDataRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Reapply current intensity
      if (lastIntensityRef.current !== 0) {
        applyIntensityToCanvas(lastIntensityRef.current);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [image, canvasRef]);

  // Apply lighting enhancement to canvas
  const applyIntensityToCanvas = (intensityValue: number) => {
    if (!canvasRef.current || !originalImageDataRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Create a copy of the original image data
    const imageData = ctx.createImageData(originalImageDataRef.current);
    imageData.data.set(originalImageDataRef.current.data);

    // Apply adaptive lighting enhancement
    applyBrightness(imageData, intensityValue);

    // Put the adjusted image data back to canvas
    ctx.putImageData(imageData, 0, 0);
  };

  // Handle intensity changes with debouncing and requestAnimationFrame
  useEffect(() => {
    if (!image || !originalImageDataRef.current) return;

    // Clear any pending debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Debounce intensity changes (50ms)
    debounceTimerRef.current = setTimeout(() => {
      // Cancel any pending animation frame
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      // Use requestAnimationFrame for smooth updates
      animationFrameRef.current = requestAnimationFrame(() => {
        applyIntensityToCanvas(intensity);
        lastIntensityRef.current = intensity;
        animationFrameRef.current = null;
      });
    }, 50);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [intensity, image]);

  return (
    <div ref={containerRef} className="image-canvas-container">
      <canvas ref={canvasRef} className="image-canvas" />
      {!image && (
        <div className="canvas-placeholder">
          <p>Upload an image to get started</p>
        </div>
      )}
    </div>
  );
};
