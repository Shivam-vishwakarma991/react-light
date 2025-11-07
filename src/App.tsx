import './App.css'
import { ImageUploader } from './components/ImageUploader'
import { ImageCanvas } from './components/ImageCanvas'
import LightingControls from './components/LightingControls'
import DownloadButton from './components/DownloadButton'
import { useImageProcessor } from './hooks/useImageProcessor'

function App() {
  const {
    image,
    fileName,
    intensity,
    canvasRef,
    handleImageLoad,
    handleIntensityChange,
    isImageLoaded,
  } = useImageProcessor();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Image Lighting Editor</h1>
        <p className="app-subtitle">Enhance your low-light images with adaptive lighting</p>
      </header>

      <main className="app-main">
        {!isImageLoaded && (
          <div className="instructions">
            <div className="instructions-content">
              <h2>Get Started</h2>
              <ol>
                <li>Upload a low-light image (JPEG, PNG, or WebP)</li>
                <li>Adjust the lighting enhancement to redistribute light evenly</li>
                <li>Download your enhanced image</li>
              </ol>
              <p className="instructions-note">Supported formats: JPEG, PNG, WebP • Max size: 10MB</p>
            </div>
          </div>
        )}

        <ImageUploader 
          onImageLoad={handleImageLoad}
          disabled={false}
        />

        <ImageCanvas 
          image={image}
          intensity={intensity}
          canvasRef={canvasRef}
        />

        <div className="controls-section">
          <LightingControls 
            intensity={intensity}
            onIntensityChange={handleIntensityChange}
            disabled={!isImageLoaded}
          />

          <DownloadButton 
            canvasRef={canvasRef}
            originalFileName={fileName}
            disabled={!isImageLoaded}
          />
        </div>
      </main>
    </div>
  )
}

export default App
