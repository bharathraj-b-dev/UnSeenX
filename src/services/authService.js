import api from './api';

/**
 * Authentication Service
 * 
 * Communicates with FastAPI /api/auth endpoints.
 */
export const authService = {
  /**
   * Register a new operator account
   * @param {Object} data { name, email, password }
   */
  async registerUser({ name, email, password }) {
    return await api.post('/api/auth/register', {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password
    });
  },

  /**
   * Authenticate operator with email and password
   * @param {Object} data { email, password }
   */
  async loginUser({ email, password }) {
    const response = await api.post('/api/auth/login', {
      email: email.trim().toLowerCase(),
      password
    });

    if (response.token && typeof window !== 'undefined') {
      sessionStorage.setItem('deepscan_auth_token', response.token);
    }

    return response;
  },

  /**
   * Terminate active session
   */
  async logoutUser() {
    try {
      await api.post('/api/auth/logout');
    } catch (e) {
      console.warn('Logout request completed with warning:', e);
    } finally {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('deepscan_auth_token');
      }
    }
  },

  /**
   * Retrieve current authenticated user profile
   */
  async getCurrentUser() {
    return await api.get('/api/auth/me');
  }
};

export default authService;
