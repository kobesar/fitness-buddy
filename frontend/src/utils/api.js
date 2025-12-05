const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

export const api = {
  // User endpoints
  login: async (username) => {
    const response = await fetch(`${API_BASE}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
    return response.json();
  },

  // Activity endpoints
  createActivity: async (activityData, photoFile) => {
    const formData = new FormData();
    formData.append('userId', activityData.userId);
    formData.append('username', activityData.username);
    formData.append('activityType', activityData.activityType);
    formData.append('duration', activityData.duration);
    formData.append('notes', activityData.notes || '');
    formData.append('activityDate', activityData.activityDate);

    if (photoFile) {
      formData.append('photo', photoFile);
    }

    const response = await fetch(`${API_BASE}/api/activities`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create activity');
    }
    return response.json();
  },

  getActivities: async (limit = 50, offset = 0) => {
    const response = await fetch(
      `${API_BASE}/api/activities?limit=${limit}&offset=${offset}`
    );
    if (!response.ok) throw new Error('Failed to fetch activities');
    return response.json();
  },

  getUserActivities: async (userId) => {
    const response = await fetch(`${API_BASE}/api/users/${userId}/activities`);
    if (!response.ok) throw new Error('Failed to fetch user activities');
    return response.json();
  },

  getUserSummary: async (userId, year, month) => {
    const response = await fetch(
      `${API_BASE}/api/users/${userId}/summary?year=${year}&month=${month}`
    );
    if (!response.ok) throw new Error('Failed to fetch user summary');
    return response.json();
  },

  getActivitiesByDate: async (userId, date) => {
    const response = await fetch(
      `${API_BASE}/api/users/${userId}/activities/date/${date}`
    );
    if (!response.ok) throw new Error('Failed to fetch activities for date');
    return response.json();
  },
};

export const getPhotoUrl = (photoPath) => {
  if (!photoPath) return null;
  return `${API_BASE}${photoPath}`;
};
