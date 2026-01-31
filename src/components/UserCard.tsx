import React, { memo } from 'react';
import type{ User } from '../types/user';
import './UserCard.css';

interface UserCardProps {
  user: User;
  onClick: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = memo(({ user, onClick }) => {
  const handleClick = () => {
    onClick(user);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(user);
    }
  };

  return (
    <div
      className="user-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${user.name}`}
    >
      <div className="user-avatar">
        {user.name.charAt(0).toUpperCase()}
      </div>
      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-email">{user.email}</p>
        <p className="user-company">{user.company.name}</p>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';
