import React from 'react';
import { BUILDING_INFO } from '../constants';

interface BuildingIndexProps {
    onBuildingHover: (name: string | null) => void;
    onBuildingClick: (name: string) => void;
}

const BuildingIndex: React.FC<BuildingIndexProps> = ({ onBuildingHover, onBuildingClick }) => {
    const buildingEntries = Object.entries(BUILDING_INFO).map(([key, value]) => ({
        id: key,
        name: value.displayName
    }));

    return (
        <div className="building-index-wrapper">
            <div className="wood-frame">
                <div className="wood-log horizontal top"></div>
                <div className="wood-log horizontal bottom"></div>
                <div className="wood-log vertical left"></div>
                <div className="wood-log vertical right"></div>
                <div className="rope-knot top-left"></div>
                <div className="rope-knot top-right"></div>
                <div className="rope-knot bottom-left"></div>
                <div className="rope-knot bottom-right"></div>

                <div className="parchment-content">
                    <h2 className="index-title">Buildings</h2>
                    <ul className="index-list">
                        {buildingEntries.map((entry) => (
                            <li
                                key={entry.id}
                                onMouseEnter={() => onBuildingHover(entry.id)}
                                onMouseLeave={() => onBuildingHover(null)}
                                onClick={() => onBuildingClick(entry.id)}
                                className="index-item cursor-pointer"
                            >
                                {entry.name}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default BuildingIndex;
