import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'farmer' | 'customer';
  phone?: string;
  farmLocation?: string;
  shippingAddress?: string;
  isApproved?: boolean; // for farmers
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  selectedRole: 'farmer' | 'customer';
  login: (user: User) => void;
  logout: () => void;
  setRole: (role: 'farmer' | 'customer') => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  selectedRole: 'customer',
  
  login: (user: User) => set({ user, isAuthenticated: true }),
  
  logout: () => set({ user: null, isAuthenticated: false }),
  
  setRole: (role: 'farmer' | 'customer') => set({ selectedRole: role }),
  
  updateUser: (updates: Partial<User>) => {
    const currentUser = get().user;
    if (currentUser) {
      set({ user: { ...currentUser, ...updates } });
    }
  },
}));