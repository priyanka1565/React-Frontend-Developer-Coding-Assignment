import React, { memo } from 'react';
import type{ User } from '../types/user';
import { UserCard } from './UserCard';
import './UserList.css';

interface UserListProps {
  users: User[];
  onUserClick: (user: User) => void;
}


export const UserList: React.FC<UserListProps> = memo(({ users, onUserClick }) => {
  if (users.length === 0) {
    return (
      <div className="no-results">
        <p>No users found matching your search.</p>
      </div>
    );
  }

  return (
    <div className="user-list" role="list">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onClick={onUserClick} />
      ))}
    </div>
  );
});

UserList.displayName = 'UserList';
