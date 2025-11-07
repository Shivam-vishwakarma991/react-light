/**
 * Clamps a value between a minimum and maximum range
 * @param value - The value to clamp
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns The clamped value
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculates luminance (perceived brightness) from RGB values
 * Uses the standard luminance formula based on human perception
 * @param r - Red channel value (0-255)
 * @param g - Green channel value (0-255)
 * @param b - Blue channel value (0-255)
 * @returns Luminance value (0-1 range)
 */
function calculateLuminance(r: number, g: number, b: number): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/**
 * Applies adaptive lighting enhancement to canvas image data
 * Redistributes light evenly by lifting shadows while preserving highlights
 * @param imageData - The ImageData object from canvas
 * @param intensity - Enhancement intensity value (0 to 100)
 * @returns Modified ImageData with adaptive lighting applied
 */
export function applyBrightness(imageData: ImageData, intensity: number): ImageData {
  const data = imageData.data;
  const normalizedIntensity = intensity / 100; // Convert to 0-1 range

  // Iterate through pixels (RGBA format: 4 values per pixel)
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Calculate luminance (perceived brightness) for this pixel
    const luminance = calculateLuminance(r, g, b);

    // Calculate adaptive boost factor
    // Darker pixels (low luminance) get more boost
    // Brighter pixels (high luminance) get less boost
    const shadowBoost = (1 - luminance) * normalizedIntensity;

    // Apply gamma correction for natural-looking enhancement
    // This creates a smooth curve that prevents over-brightening
    const gammaCorrectedLuminance = Math.pow(luminance, 0.5);
    const enhancementFactor = 1 + (shadowBoost * (1 - gammaCorrectedLuminance));

    // Apply enhancement to each RGB channel
    data[i] = clamp(r * enhancementFactor, 0, 255);         // Red
    data[i + 1] = clamp(g * enhancementFactor, 0, 255);     // Green
    data[i + 2] = clamp(b * enhancementFactor, 0, 255);     // Blue
    // Alpha channel (i+3) remains unchanged
  }

  return imageData;
}
