# Design Document: Image Lighting Editor

## Overview

The Image Lighting Editor is a minimal single-page React application that enables users to upload low-light images, adjust lighting parameters interactively, and download enhanced results. For simplicity and minimal dependencies, we'll use HTML5 Canvas API for image rendering and manipulation rather than react-three-fiber, as Canvas provides direct pixel manipulation capabilities ideal for image processing.

## Architecture

### Technology Stack
- **React 18+**: UI framework for component-based architecture
- **HTML5 Canvas API**: Image rendering and pixel manipulation
- **Vite**: Build tool and development server for fast iteration
- **TypeScript**: Type safety and better developer experience

### Application Structure
```
src/
├── components/
│   ├── ImageUploader.tsx      # File upload interface
│   ├── ImageCanvas.tsx         # Canvas rendering component
│   ├── LightingControls.tsx    # Brightness/lighting sliders
│   └── DownloadButton.tsx      # Image export functionality
├── hooks/
│   └── useImageProcessor.ts    # Image processing logic
├── utils/
│   └── imageProcessing.ts      # Canvas manipulation utilities
├── App.tsx                     # Main application component
└── main.tsx                    # Application entry point
```

## Components and Interfaces

### 1. App Component
Main container that orchestrates the application flow and manages global state.

**State:**
- `originalImage: HTMLImageElement | null` - The uploaded image
- `intensity: number` - Current lighting enhancement intensity (0 to 100)
- `canvasRef: RefObject<HTMLCanvasElement>` - Reference to canvas element

**Responsibilities:**
- Coordinate data flow between child components
- Manage application state
- Handle image upload completion

### 2. ImageUploader Component
Handles file selection and validation.

**Props:**
```typescript
interface ImageUploaderProps {
  onImageLoad: (image: HTMLImageElement) => void;
  disabled: boolean;
}
```

**Responsibilities:**
- Render file input with drag-and-drop support
- Validate file types (JPEG, PNG, WebP)
- Load image and pass to parent component
- Display error messages for invalid files

### 3. ImageCanvas Component
Renders the image with applied lighting adjustments.

**Props:**
```typescript
interface ImageCanvasProps {
  image: HTMLImageElement | null;
  intensity: number;
  canvasRef: RefObject<HTMLCanvasElement>;
}
```

**Responsibilities:**
- Draw original image to canvas
- Apply adaptive lighting enhancement to pixel data in real-time
- Maintain aspect ratio
- Handle canvas resizing for responsive layout

### 4. LightingControls Component
Provides UI for adjusting lighting parameters.

**Props:**
```typescript
interface LightingControlsProps {
  intensity: number;
  onIntensityChange: (value: number) => void;
  disabled: boolean;
}
```

**Responsibilities:**
- Render slider input for lighting enhancement intensity control
- Display current intensity value
- Emit changes to parent component

### 5. DownloadButton Component
Handles image export functionality.

**Props:**
```typescript
interface DownloadButtonProps {
  canvasRef: RefObject<HTMLCanvasElement>;
  originalFileName: string;
  disabled: boolean;
}
```

**Responsibilities:**
- Convert canvas to blob
- Trigger download with proper filename
- Provide visual feedback during export

## Data Models

### ImageState
```typescript
interface ImageState {
  original: HTMLImageElement | null;
  fileName: string;
  width: number;
  height: number;
}
```

### LightingParameters
```typescript
interface LightingParameters {
  intensity: number; // 0 to 100 (enhancement intensity)
}
```

## Image Processing Algorithm

### Adaptive Lighting Enhancement
The lighting enhancement will redistribute light evenly across the image by lifting shadows while preserving highlights, using a combination of techniques:

1. **Get image data from canvas**: `ctx.getImageData()`
2. **Analyze luminance distribution**: Calculate brightness histogram to identify shadow and highlight regions
3. **Apply adaptive tone mapping**:
   - For each pixel, calculate its luminance (perceived brightness)
   - Apply shadow lifting: Boost darker pixels more than brighter pixels
   - Apply highlight preservation: Reduce enhancement for already bright pixels
   - Use a curve that smoothly transitions between shadow and highlight regions
4. **Enhancement formula**:
   ```
   // Calculate luminance (0-1 range)
   luminance = (0.299 * R + 0.587 * G + 0.114 * B) / 255
   
   // Calculate adaptive boost factor based on luminance
   // Darker pixels get more boost, brighter pixels get less
   shadowBoost = (1 - luminance) * intensity
   
   // Apply gamma correction for natural-looking enhancement
   enhancementFactor = 1 + (shadowBoost * (1 - luminance^0.5))
   
   // Apply to each RGB channel
   newR = clamp(R * enhancementFactor, 0, 255)
   newG = clamp(G * enhancementFactor, 0, 255)
   newB = clamp(B * enhancementFactor, 0, 255)
   ```
5. **Put modified image data back**: `ctx.putImageData()`

### Performance Optimization
- Use `requestAnimationFrame` for smooth updates
- Debounce slider changes (50ms) to reduce processing frequency
- Process at original resolution but display scaled for large images
- Cache luminance calculations when possible

## Error Handling

### File Upload Errors
- **Invalid file type**: Display user-friendly message listing supported formats
- **File too large**: Set 10MB limit, show error if exceeded
- **Load failure**: Handle image load errors gracefully

### Canvas Errors
- **Canvas not supported**: Display fallback message for old browsers
- **Memory errors**: Catch and display error for extremely large images

### Download Errors
- **Blob creation failure**: Retry once, then show error message
- **Browser download blocked**: Provide instructions to user

## Testing Strategy

### Unit Tests (Optional)
- Image processing utility functions
- Brightness calculation logic
- File validation functions

### Integration Tests (Optional)
- Upload → Display → Adjust → Download flow
- Error handling scenarios
- Responsive layout behavior

### Manual Testing Focus
- Test with various image formats and sizes
- Verify brightness adjustments are visually correct
- Test download functionality across browsers
- Verify responsive behavior on mobile devices

## UI/UX Design

### Layout
```
┌─────────────────────────────────────┐
│         Image Lighting Editor        │
├─────────────────────────────────────┤
│                                      │
│     [Upload Image Button/Area]      │
│                                      │
│  ┌────────────────────────────────┐ │
│  │                                │ │
│  │      Canvas Display Area       │ │
│  │                                │ │
│  └────────────────────────────────┘ │
│                                      │
│  Light Enhancement: [0] ●────── [100]  │
│                                      │
│        [Download Enhanced Image]     │
│                                      │
└─────────────────────────────────────┘
```

### Visual Feedback
- Disabled states for controls when no image loaded
- Loading indicator during image processing
- Hover states for interactive elements
- Real-time preview updates

## Implementation Notes

### Why Canvas over R3F?
- Canvas API is simpler for 2D image manipulation
- No need for 3D rendering capabilities
- Smaller bundle size
- Direct pixel access for brightness adjustments
- Faster development for MVP

### Browser Compatibility
- Target modern browsers (Chrome, Firefox, Safari, Edge)
- Canvas API is widely supported
- File API for uploads is standard

### Future Enhancements (Out of Scope for MVP)
- Additional adjustments (contrast, saturation, shadows)
- Multiple lighting points
- Undo/redo functionality
- Image comparison slider
- Batch processing
