import React, { memo } from 'react';
import './SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/**
 * Memoized SearchBar component to prevent unnecessary re-renders
 * Only re-renders when value or onChange reference changes
 */
export const SearchBar: React.FC<SearchBarProps> = memo(({ value, onChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search users by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search users"
      />
      <span className="search-icon">🔍</span>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';
