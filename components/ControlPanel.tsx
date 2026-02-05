
import React from 'react';
import { TOGGLEABLE_LAYERS, BUILDING_LAYER_NAMES, OTHER_FEATURES_LAYER_NAMES } from '../constants';

interface ControlPanelProps {
  hiddenLayers: Set<string>;
  onToggle: (layerName: string) => void;
  isAlternateView: boolean;
  onToggleView: () => void;
  showBackground: boolean;
  onToggleBackground: () => void;
}

const Toggle: React.FC<{
  label: string;
  layerName: string;
  isChecked: boolean;
  onToggle: (layerName: string) => void;
}> = ({ label, layerName, isChecked, onToggle }) => {
  return (
    <label htmlFor={layerName} className="flex items-center cursor-pointer select-none flex-shrink-0">
      <div className="relative">
        <input
          type="checkbox"
          id={layerName}
          className="sr-only"
          checked={isChecked}
          onChange={() => onToggle(layerName)}
        />
        <div className={`block w-7 h-3.5 sm:w-8 sm:h-4 rounded-full transition-colors ${isChecked ? 'bg-emerald-500' : 'bg-gray-600'}`}></div>
        <div className={`dot absolute left-0.5 top-0.5 bg-white w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-transform ${isChecked ? 'transform translate-x-3.5 sm:translate-x-4' : ''}`}></div>
      </div>
      <div
        className="ml-1.5 text-white font-semibold text-[11px] sm:text-xs"
        style={{ fontFamily: 'Orbitron, sans-serif' }}
      >
        {label}
      </div>
    </label>
  );
};

const ControlPanel: React.FC<ControlPanelProps> = ({ hiddenLayers, onToggle, isAlternateView, onToggleView, showBackground, onToggleBackground }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 py-1.5 sm:py-1 bg-black/60 backdrop-blur-sm z-[1000]">
      <div className="container mx-auto flex flex-wrap justify-center items-center gap-x-4 gap-y-2 px-4 sm:flex-nowrap sm:gap-x-4 sm:px-2">
        {Object.entries(TOGGLEABLE_LAYERS).map(([label, layerIdentifier]) => {
          let isChecked;
          if (label === 'Buildings') {
            isChecked = BUILDING_LAYER_NAMES.every(name => !hiddenLayers.has(name));
          } else if (label === 'Features') {
            isChecked = OTHER_FEATURES_LAYER_NAMES.every(name => !hiddenLayers.has(name));
          } else {
            isChecked = !hiddenLayers.has(layerIdentifier);
          }

          return (
            <Toggle
              key={label}
              label={label}
              layerName={layerIdentifier}
              isChecked={isChecked}
              onToggle={onToggle}
            />
          );
        })}
        <Toggle
          key="view"
          label="View"
          layerName="view-toggle"
          isChecked={isAlternateView}
          onToggle={onToggleView}
        />
        <Toggle
          key="background"
          label="Satellite"
          layerName="background-toggle"
          isChecked={showBackground}
          onToggle={onToggleBackground}
        />
      </div>
    </div>
  );
};

export default ControlPanel;
