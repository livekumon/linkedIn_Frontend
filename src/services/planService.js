import api from './api';

export const planAPI = {
  // Get all available plans
  getAllPlans: () => api.get('/subscription/plans'),
  
  // Get plan by ID
  getPlanById: (id) => api.get(`/subscription/plans/${id}`),
  
  // Get all features
  getAllFeatures: () => api.get('/subscription/features'),
  
  // Get user's current plan and credits
  getUserPlanInfo: () => api.get('/subscription/user/plan-info'),
};

export default planAPI;

