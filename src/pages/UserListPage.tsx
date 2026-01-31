import React, { useState, useMemo, useCallback } from 'react';
import type{ User, SortOrder } from '../types/user';
import { useUsers } from '../hooks/useUsers';
import { useDebounce } from '../hooks/useDebounce';
import { sortUsers, filterUsers } from '../utils/userUtils';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { SearchBar } from '../components/SearchBar';
import { SortControls } from '../components/SortControls';
import { UserList } from '../components/UserList';
import { UserDetailModal } from '../components/UserDetailModal';
import './UserListPage.css';

export const UserListPage: React.FC = () => {

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);


  const { users, loading, error, refetch } = useUsers();
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

 
  const processedUsers = useMemo(() => {
    const filtered = filterUsers(users, debouncedSearchTerm);
    return sortUsers(filtered, sortOrder);
  }, [users, debouncedSearchTerm, sortOrder]);

  const handleUserClick = useCallback((user: User) => {
    setSelectedUser(user);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedUser(null);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const handleSortChange = useCallback((order: SortOrder) => {
    setSortOrder(order);
  }, []);

  if (loading) {
    return <Loader />;
  }


  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">User Management Dashboard</h1>
        <p className="page-subtitle">
          Manage and view user information
        </p>
      </header>

      <div className="controls-container">
        <SearchBar value={searchTerm} onChange={handleSearchChange} />
        <SortControls sortOrder={sortOrder} onSortChange={handleSortChange} />
      </div>

      <div className="results-info">
        <p>
          Showing {processedUsers.length} of {users.length} users
        </p>
      </div>

      <UserList users={processedUsers} onUserClick={handleUserClick} />

      <UserDetailModal user={selectedUser} onClose={handleCloseModal} />
    </div>
  );
};
