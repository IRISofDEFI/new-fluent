import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68b71159ca1f54d74dd09c70", 
  requiresAuth: true // Ensure authentication is required for all operations
});
