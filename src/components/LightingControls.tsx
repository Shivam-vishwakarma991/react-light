import './LightingControls.css';

interface LightingControlsProps {
  intensity: number;
  onIntensityChange: (value: number) => void;
  disabled: boolean;
}

export default function LightingControls({
  intensity,
  onIntensityChange,
  disabled,
}: LightingControlsProps) {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onIntensityChange(Number(e.target.value));
  };

  return (
    <div className="lighting-controls">
      <label htmlFor="intensity-slider" className="control-label">
        Light Enhancement: <span className="intensity-value">{intensity}</span>
      </label>
      <input
        id="intensity-slider"
        type="range"
        min="0"
        max="100"
        value={intensity}
        onChange={handleSliderChange}
        disabled={disabled}
        className="intensity-slider"
      />
      <div className="slider-labels">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
    </div>
  );
}
