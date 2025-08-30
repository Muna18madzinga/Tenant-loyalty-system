import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { type UserProfile } from '../api/auth';
import mockAuthApi from '../api/mockAuth';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (mockAuthApi.isAuthenticated()) {
          const userProfile = await mockAuthApi.getProfile();
          setUser(userProfile);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Failed to fetch user profile', error);
        mockAuthApi.logout();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      await mockAuthApi.login({ email, password });
      const userProfile = await mockAuthApi.getProfile();
      setUser(userProfile);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const register = async (email: string, password: string, _fullName: string) => {
    try {
      // For mock, just log in directly
      await mockAuthApi.login({ email, password });
      const userProfile = await mockAuthApi.getProfile();
      setUser(userProfile);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Registration failed', error);
      throw error;
    }
  };

  const logout = () => {
    mockAuthApi.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  // Function to fetch the current user's profile
  const fetchUser = async () => {
    try {
      const userProfile = await mockAuthApi.getProfile();
      setUser(userProfile);
      setIsAuthenticated(true);
      return userProfile;
    } catch (error) {
      console.error('Failed to fetch user profile', error);
      logout();
      throw error;
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    checkAuth: fetchUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
