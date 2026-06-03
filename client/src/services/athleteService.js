import axios from 'axios';

// Create a configured axios instance (reusable, clean)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Athlete API methods (CRUD operations)
export const athleteService = { 
  // GET all athletes
  getAll: async () => {
    const response = await api.get('/athletes');
    return response.data;
  },

  // POST create new athlete
  create: async (athleteData) => {
    const response = await api.post('/athletes', athleteData);
    return response.data;
  },

  // GET single athlete by ID (we'll build this next)
  getById: async (id) => {
    const response = await api.get(`/athletes/${id}`);
    return response.data;
  },

  // PUT update athlete (future feature)
  update: async (id, athleteData) => {
    const response = await api.put(`/athletes/${id}`, athleteData);
    return response.data;
  },

  // DELETE athlete (future feature)
  delete: async (id) => {
    const response = await api.delete(`/athletes/${id}`);
    return response.data;
  },
};

export default athleteService;