import { useCallback, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import apiClient from '@/lib/api';

export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    setUser,
    setToken,
    setLoading,
    setError,
    logout,
    clearError,
  } = useAuthStore();

  const login = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      clearError();
      
      const response = await apiClient.login(email, password);
      setUser(response.data.user);
      setToken(response.token);
      
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setUser, setToken, setLoading, setError, clearError]);

  const register = useCallback(async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
    dateOfBirth: string;
    address?: any;
  }) => {
    try {
      setLoading(true);
      clearError();
      
      const response = await apiClient.register(userData);
      setUser(response.data.user);
      setToken(response.token);
      
      return response;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setUser, setToken, setLoading, setError, clearError]);

  const logoutUser = useCallback(async () => {
    try {
      await apiClient.logout();
    } catch (err) {
      // Continue with logout even if API call fails
    } finally {
      logout();
    }
  }, [logout]);

  const getCurrentUser = useCallback(async () => {
    try {
      setLoading(true);
      const currentUser = await apiClient.getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setUser, setLoading, setError]);

  const forgotPassword = useCallback(async (email: string) => {
    try {
      setLoading(true);
      clearError();
      await apiClient.forgotPassword(email);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, clearError]);

  const resetPassword = useCallback(async (token: string, password: string) => {
    try {
      setLoading(true);
      clearError();
      await apiClient.resetPassword(token, password);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, clearError]);

  // Check for existing token and validate user on mount
  useEffect(() => {
    const initializeAuth = async () => {
      if (token && !user) {
        try {
          await getCurrentUser();
        } catch (error) {
          // Token is invalid, clear it
          logout();
        }
      }
    };

    initializeAuth();
  }, [token, user, getCurrentUser, logout]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logoutUser,
    getCurrentUser,
    forgotPassword,
    resetPassword,
    clearError,
  };
};
