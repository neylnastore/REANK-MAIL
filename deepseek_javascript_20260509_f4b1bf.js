import axios from 'axios';

const API_BASE = process.env.MAILTM_API_BASE || 'https://api.mail.tm';

export const createAccount = async () => {
  const domainRes = await axios.get(`${API_BASE}/domains`);
  const domain = domainRes.data['hydra:member'][0].domain;
  const email = `user_${Math.random().toString(36).substring(7)}@${domain}`;
  const password = Math.random().toString(36).substring(2, 15);
  
  await axios.post(`${API_BASE}/accounts`, { address: email, password });
  const tokenRes = await axios.post(`${API_BASE}/token`, { address: email, password });
  const token = tokenRes.data.token;
  
  return { email, token, password };
};

export const getMessages = async (token, page = 1, search = '') => {
  const res = await axios.get(`${API_BASE}/messages`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { page, search }
  });
  return res.data;
};

export const markAsRead = async (token, messageId) => {
  await axios.patch(`${API_BASE}/messages/${messageId}`, { seen: true }, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const deleteAccount = async (email, password) => {
  // First get account ID
  const accounts = await axios.get(`${API_BASE}/accounts`);
  const account = accounts.data['hydra:member'].find(acc => acc.address === email);
  if (account) {
    await axios.delete(`${API_BASE}/accounts/${account.id}`, {
      auth: { username: email, password }
    });
  }
};