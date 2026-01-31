import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { UserListPage } from './pages/UserListPage';
import './App.css';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <UserListPage />
    </ErrorBoundary>
  );
};

export default App;
