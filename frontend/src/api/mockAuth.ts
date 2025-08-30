import type { UserProfile, AuthResponse } from './auth';

// Mock user data
const mockUser: UserProfile = {
  id: 1,
  email: 'test@example.com',
  full_name: 'Test User',
  role: 'tenant',
  is_active: true,
  created_at: new Date().toISOString()
};

// Mock loyalty data
const mockLoyaltyData = {
  points: 1250,
  tier: 'Gold',
  nextTier: 'Platinum',
  pointsToNextTier: 250,
  progress: 83,
  transactions: [
    { id: 1, description: 'Monthly Rent', points: 100, date: '2025-08-15', type: 'earned' },
    { id: 2, description: 'Referral Bonus', points: 50, date: '2025-08-10', type: 'earned' },
    { id: 3, description: 'Free Coffee', points: -25, date: '2025-08-05', type: 'redeemed' },
  ]
};

// Mock authentication functions
export const mockAuthApi = {
  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (credentials.email === 'test@example.com' && credentials.password === 'password123') {
      const token = 'mock-jwt-token';
      localStorage.setItem('auth_token', token);
      
      return {
        access_token: token,
        token_type: 'bearer',
        user_id: 1
      };
    }
    
    throw new Error('Invalid credentials');
  },
  
  getProfile: async (): Promise<UserProfile> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockUser;
  },
  
  logout: (): void => {
    localStorage.removeItem('auth_token');
  },
  
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('auth_token');
  },
  
  // Mock loyalty data
  getLoyaltyData: async () => mockLoyaltyData
};

export default mockAuthApi;
