import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://apiportifolioatualizado-2.onrender.com'
  // timeout: 30000,
});

export const getPerfil = async () => {
  const response = await api.get('/perfil');
  return response.data;
};
