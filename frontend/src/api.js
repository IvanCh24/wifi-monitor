import axios from 'axios';

export const getStats = () =>
  axios.get('http://localhost:3001/stats');