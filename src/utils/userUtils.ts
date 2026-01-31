import type{ User, SortOrder } from '../types/user';

export const sortUsers = (users: User[], order: SortOrder): User[] => {
  return [...users].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    if (order === 'asc') {
      return nameA.localeCompare(nameB);
    } else {
      return nameB.localeCompare(nameA);
    }
  });
};
export const filterUsers = (users: User[], searchTerm: string): User[] => {
  if (!searchTerm.trim()) {
    return users;
  }

  const lowerSearchTerm = searchTerm.toLowerCase();
  return users.filter((user) =>
    user.name.toLowerCase().includes(lowerSearchTerm)
  );
};
