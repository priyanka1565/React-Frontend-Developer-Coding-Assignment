import React, { memo } from 'react';
import type{ SortOrder } from '../types/user';
import './SortControls.css';

interface SortControlsProps {
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
}

export const SortControls: React.FC<SortControlsProps> = memo(({ sortOrder, onSortChange }) => {
  return (
    <div className="sort-controls">
      <label className="sort-label">Sort by name:</label>
      <div className="sort-buttons">
        <button
          className={`sort-button ${sortOrder === 'asc' ? 'active' : ''}`}
          onClick={() => onSortChange('asc')}
          aria-label="Sort A to Z"
          aria-pressed={sortOrder === 'asc'}
        >
          A → Z
        </button>
        <button
          className={`sort-button ${sortOrder === 'desc' ? 'active' : ''}`}
          onClick={() => onSortChange('desc')}
          aria-label="Sort Z to A"
          aria-pressed={sortOrder === 'desc'}
        >
          Z → A
        </button>
      </div>
    </div>
  );
});

SortControls.displayName = 'SortControls';
