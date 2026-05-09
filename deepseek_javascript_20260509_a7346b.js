import express from 'express';
import TempEmail from '../models/TempEmail.js';
import { createAccount, getMessages, markAsRead, deleteAccount } from '../services/mailtmService.js';

const router = express.Router();

// Generate new email
router.post('/generate', async (req, res) => {
  try {
    const { email, token, password } = await createAccount();
    const tempEmail = new TempEmail({ email, token, password });
    await tempEmail.save();
    res.json({ email, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get inbox with pagination & search
router.get('/inbox', async (req, res) => {
  const { token, page = 1, search = '' } = req.headers;
  if (!token) return res.status(401).json({ error: 'Token required' });
  
  try {
    const messages = await getMessages(token, page, search);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark message as read
router.patch('/messages/:id/read', async (req, res) => {
  const { token } = req.headers;
  const { id } = req.params;
  if (!token) return res.status(401).json({ error: 'Token required' });
  
  try {
    await markAsRead(token, id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete current email account
router.delete('/delete', async (req, res) => {
  const { token, email, password } = req.headers;
  if (!token || !email || !password) return res.status(401).json({ error: 'Missing credentials' });
  
  try {
    await deleteAccount(email, password);
    await TempEmail.findOneAndDelete({ email });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;