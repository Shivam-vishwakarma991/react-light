# Implementation Plan

- [x] 1. Initialize React project with Vite and TypeScript
  - Create new Vite project with React-TypeScript template
  - Configure TypeScript with strict mode
  - Set up basic project structure with src folders (components, hooks, utils)
  - _Requirements: 4.1_

- [x] 2. Implement image processing utilities
  - [x] 2.1 Create imageProcessing.ts utility file
    - Write function to apply brightness adjustment to canvas pixel data
    - Implement clamp function to keep RGB values within 0-255 range
    - Add function to calculate adjusted pixel values based on brightness parameter
    - _Requirements: 2.2, 2.3_
  
  - [ ]* 2.2 Write unit tests for image processing functions
    - Test brightness calculation with various input values
    - Test clamping behavior at boundaries
    - _Requirements: 2.2, 2.3_

- [x] 3. Create ImageUploader component
  - [x] 3.1 Build file upload UI with drag-and-drop support
    - Create component with file input element
    - Implement drag-and-drop event handlers
    - Add visual feedback for drag-over state
    - Style upload area with clear instructions
    - _Requirements: 1.1, 4.3_
  
  - [x] 3.2 Implement file validation and loading
    - Validate file types (JPEG, PNG, WebP) before loading
    - Set 10MB file size limit and validate
    - Load valid image files and create HTMLImageElement
    - Handle and display error messages for invalid files
    - _Requirements: 1.1, 1.3_
  
  - [x] 3.3 Add loading states and error handling
    - Display loading indicator while image loads
    - Show error messages for unsupported formats or load failures
    - Emit loaded image to parent component via callback
    - _Requirements: 1.2, 1.3, 4.2_

- [x] 4. Create ImageCanvas component
  - [x] 4.1 Set up canvas element and rendering
    - Create canvas element with ref for external access
    - Draw uploaded image to canvas maintaining aspect ratio
    - Implement responsive canvas sizing
    - _Requirements: 1.2, 1.4, 4.4_
  
  - [x] 4.2 Implement real-time brightness adjustment
    - Apply brightness changes to canvas pixel data using imageProcessing utilities
    - Use requestAnimationFrame for smooth updates
    - Ensure updates complete within 100ms latency requirement
    - Preserve original image data without modification
    - _Requirements: 2.2, 2.4_
  
  - [x] 4.3 Add performance optimizations
    - Implement debouncing for brightness slider changes (50ms)
    - Optimize pixel processing for large images
    - _Requirements: 2.2, 4.2_

- [x] 5. Create LightingControls component
  - [x] 5.1 Build brightness slider UI
    - Create range input for brightness control (-100 to +100)
    - Display current brightness value
    - Style slider with clear visual design
    - _Requirements: 2.1, 2.3_
  
  - [x] 5.2 Implement slider interaction handling
    - Emit brightness changes to parent component
    - Provide immediate visual feedback on interaction
    - Handle disabled state when no image is loaded
    - _Requirements: 2.1, 4.2_

- [x] 6. Create DownloadButton component
  - [x] 6.1 Implement image export functionality
    - Convert canvas to blob in PNG format
    - Generate filename with pattern "enhanced-[original-filename].png"
    - Trigger browser download with proper filename
    - Ensure export completes within 3 seconds
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [x] 6.2 Add download error handling
    - Handle blob creation failures with retry logic
    - Display error messages if download fails
    - Provide visual feedback during export process
    - Handle disabled state when no image is loaded
    - _Requirements: 3.2, 4.2_

- [x] 7. Create useImageProcessor custom hook
  - Write custom hook to manage image state and processing logic
  - Handle image loading, brightness state, and canvas reference
  - Coordinate between upload, adjustment, and download operations
  - _Requirements: 2.4_

- [x] 8. Build main App component
  - [x] 8.1 Integrate all components
    - Import and compose ImageUploader, ImageCanvas, LightingControls, and DownloadButton
    - Set up state management for image and brightness
    - Wire up component callbacks and props
    - _Requirements: 4.1_
  
  - [x] 8.2 Implement application layout
    - Create single-page layout with all primary functions visible
    - Add responsive styling for viewport widths 320px to 1920px
    - Display instructions when no image is uploaded
    - Ensure all interactive elements provide feedback within 50ms
    - _Requirements: 4.1, 4.2, 4.3, 4.4_
  
  - [x] 8.3 Add global styles and polish
    - Create clean, minimal UI styling
    - Ensure consistent spacing and typography
    - Add hover states and transitions
    - _Requirements: 4.1, 4.2_

- [ ]* 9. Add integration tests
  - Write tests for complete upload → adjust → download flow
  - Test error handling scenarios
  - Verify responsive behavior
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 3.1, 3.2_
