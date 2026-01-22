
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UserContextType {
  user: {
    name: string;
    role: string;
    profilePic: string;
    location: string;
    bio: string;
  };
  updateProfilePic: (newPic: string) => void;
  updateProfile: (updates: Partial<UserContextType['user']>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Laju',
    role: 'Administrator',
    profilePic: '',
    location: 'Tharparkar, Sindh, Pakistan',
    bio: 'Dedicated administrator with over 10 years of experience in system architecture and team management. Passionate about clean UI, efficient workflows, and fostering collaborative environments.'
  });

  const updateProfilePic = (newPic: string) => {
    setUser(prev => ({ ...prev, profilePic: newPic }));
  };

  const updateProfile = (updates: Partial<typeof user>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{ user, updateProfilePic, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
