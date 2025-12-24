import { API_ENDPOINTS, TokenManager, apiRequest } from './config.js';

export const AuthService = {
  async register(name, email, password) {
    const response = await apiRequest(API_ENDPOINTS.REGISTER, {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
    return response;
  },

  async login(email, password) {
    const response = await apiRequest(API_ENDPOINTS.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (response.access_token) {
      TokenManager.setToken(response.access_token);
    }
    
    return response;
  },

  async logout() {
    try {
      await apiRequest(API_ENDPOINTS.LOGOUT, {
        method: 'POST'
      });
    } finally {
      TokenManager.removeToken();
    }
  },

  async getCurrentUser() {
    if (!TokenManager.hasToken()) {
      return null;
    }
    
    try {
      const user = await apiRequest(API_ENDPOINTS.ME);
      return user;
    } catch (error) {
      TokenManager.removeToken();
      return null;
    }
  },

  isAuthenticated() {
    return TokenManager.hasToken();
  }
};

// Middleware untuk protect routes
export function requireAuth() {
  if (!TokenManager.hasToken()) {
    window.location.href = './pages/login.html';
    return false;
  }
  return true;
}
