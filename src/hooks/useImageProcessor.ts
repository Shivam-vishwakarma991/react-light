import { useState, useRef, useCallback } from 'react';

interface ImageState {
  image: HTMLImageElement | null;
  fileName: string;
}

interface UseImageProcessorReturn {
  // Image state
  image: HTMLImageElement | null;
  fileName: string;
  
  // Lighting enhancement state
  intensity: number;
  
  // Canvas reference
  canvasRef: React.RefObject<HTMLCanvasElement>;
  
  // Handlers
  handleImageLoad: (image: HTMLImageElement, fileName: string) => void;
  handleIntensityChange: (value: number) => void;
  
  // Computed states
  isImageLoaded: boolean;
}

/**
 * Custom hook to manage image state and processing logic.
 * Coordinates between upload, adjustment, and download operations.
 * 
 * Requirements: 2.5 - Preserve original uploaded image data without modification until download
 */
export function useImageProcessor(): UseImageProcessorReturn {
  // Image state management
  const [imageState, setImageState] = useState<ImageState>({
    image: null,
    fileName: '',
  });
  
  // Lighting enhancement intensity state (0 to 100)
  const [intensity, setIntensity] = useState<number>(0);
  
  // Canvas reference for rendering and export
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  
  // Handle image upload completion
  const handleImageLoad = useCallback((image: HTMLImageElement, fileName: string) => {
    setImageState({
      image,
      fileName,
    });
    // Reset intensity when new image is loaded
    setIntensity(0);
  }, []);
  
  // Handle lighting intensity adjustment
  const handleIntensityChange = useCallback((value: number) => {
    setIntensity(value);
  }, []);
  
  // Computed state for UI controls
  const isImageLoaded = imageState.image !== null;
  
  return {
    // Image state
    image: imageState.image,
    fileName: imageState.fileName,
    
    // Lighting enhancement state
    intensity,
    
    // Canvas reference
    canvasRef,
    
    // Handlers
    handleImageLoad,
    handleIntensityChange,
    
    // Computed states
    isImageLoaded,
  };
}
