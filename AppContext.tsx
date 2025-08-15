import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from '@/components/ui/use-toast';

interface User {
  id: string;
  email: string;
  name: string;
  level: number;
  totalEarnings: number;
  dailyEarnings: number;
  surveysCompleted: number;
  adsWatched: number;
  joinDate: Date;
  lastActiveDate: Date;
}

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateEarnings: (amount: number) => void;
  canEarnToday: () => boolean;
  getDailyLimit: () => number;
}

const defaultAppContext: AppContextType = {
  sidebarOpen: false,
  toggleSidebar: () => {},
  user: null,
  isAuthenticated: false,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  updateEarnings: () => {},
  canEarnToday: () => false,
  getDailyLimit: () => 0,
};

const AppContext = createContext<AppContextType>(defaultAppContext);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const getDailyLimit = () => {
    if (!user) return 0;
    const limits = [100, 150, 200, 250, 300, 380, 450];
    return limits[user.level - 1] || 100;
  };

  const canEarnToday = () => {
    if (!user) return false;
    const today = new Date().toDateString();
    const lastActive = user.lastActiveDate.toDateString();
    
    if (today !== lastActive) {
      // Reset daily earnings for new day
      setUser(prev => prev ? { ...prev, dailyEarnings: 0, lastActiveDate: new Date() } : null);
      return true;
    }
    
    return user.dailyEarnings < getDailyLimit();
  };

  const updateEarnings = (amount: number) => {
    if (!user || !canEarnToday()) return;
    
    setUser(prev => {
      if (!prev) return null;
      const newDailyEarnings = prev.dailyEarnings + amount;
      const newTotalEarnings = prev.totalEarnings + amount;
      
      // Calculate level based on days since joining (400 days for 7 levels)
      const daysSinceJoining = Math.floor((Date.now() - prev.joinDate.getTime()) / (1000 * 60 * 60 * 24));
      const newLevel = Math.min(7, Math.floor(daysSinceJoining / 57) + 1); // 400/7 ≈ 57 days per level
      
      return {
        ...prev,
        dailyEarnings: newDailyEarnings,
        totalEarnings: newTotalEarnings,
        level: newLevel,
        lastActiveDate: new Date()
      };
    });
    
    toast({
      title: "Earnings Updated!",
      description: `You earned PKR ${amount}`,
    });
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      level: 1,
      totalEarnings: 0,
      dailyEarnings: 0,
      surveysCompleted: 0,
      adsWatched: 0,
      joinDate: new Date(),
      lastActiveDate: new Date()
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    toast({ title: "Login successful!", description: "Welcome to Filler!" });
    return true;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      level: 1,
      totalEarnings: 0,
      dailyEarnings: 0,
      surveysCompleted: 0,
      adsWatched: 0,
      joinDate: new Date(),
      lastActiveDate: new Date()
    };
    
    setUser(newUser);
    setIsAuthenticated(true);
    toast({ title: "Registration successful!", description: "Welcome to Filler!" });
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    toast({ title: "Logged out", description: "See you soon!" });
  };

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        user,
        isAuthenticated,
        login,
        register,
        logout,
        updateEarnings,
        canEarnToday,
        getDailyLimit,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};