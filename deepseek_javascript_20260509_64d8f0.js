import { create } from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const useEmailStore = create((set, get) => ({
  currentEmail: null,
  messages: [],
  loading: false,
  page: 1,
  hasMore: true,
  searchQuery: '',
  unreadCount: 0,
  refreshInterval: null,

  generateEmail: async () => {
    set({ loading: true });
    try {
      const res = await axios.post(`${API_URL}/email/generate`);
      const { email, token } = res.data;
      localStorage.setItem('tempMail', JSON.stringify({ email, token }));
      set({ currentEmail: { email, token }, messages: [], page: 1, hasMore: true });
      toast.success('Email generated!');
      get().fetchInbox(1);
    } catch (error) {
      toast.error('Failed to generate email');
    } finally {
      set({ loading: false });
    }
  },

  fetchInbox: async (page = 1, append = false) => {
    const { currentEmail, searchQuery } = get();
    if (!currentEmail?.token) return;
    set({ loading: true });
    try {
      const res = await axios.get(`${API_URL}/email/inbox`, {
        headers: { token: currentEmail.token, search: searchQuery, page }
      });
      const newMessages = res.data['hydra:member'] || [];
      const unread = newMessages.filter(m => !m.seen).length;
      set(state => ({
        messages: append ? [...state.messages, ...newMessages] : newMessages,
        unreadCount: unread,
        hasMore: newMessages.length > 0,
        page
      }));
    } catch (error) {
      toast.error('Failed to fetch inbox');
    } finally {
      set({ loading: false });
    }
  },

  markAsRead: async (messageId) => {
    const { currentEmail } = get();
    try {
      await axios.patch(`${API_URL}/email/messages/${messageId}/read`, {}, {
        headers: { token: currentEmail.token }
      });
      set(state => ({
        messages: state.messages.map(m => 
          m.id === messageId ? { ...m, seen: true } : m
        ),
        unreadCount: Math.max(0, state.unreadCount - 1)
      }));
    } catch (error) {
      toast.error('Failed to mark as read');
    }
  },

  deleteEmail: async () => {
    const { currentEmail } = get();
    try {
      await axios.delete(`${API_URL}/email/delete`, {
        headers: { 
          token: currentEmail.token, 
          email: currentEmail.email,
          password: currentEmail.password 
        }
      });
      localStorage.removeItem('tempMail');
      set({ currentEmail: null, messages: [] });
      toast.success('Email deleted');
    } catch (error) {
      toast.error('Delete failed');
    }
  },

  autoRefresh: () => {
    const interval = setInterval(() => {
      get().fetchInbox(1);
    }, 5000);
    set({ refreshInterval: interval });
  },

  stopAutoRefresh: () => {
    const { refreshInterval } = get();
    if (refreshInterval) clearInterval(refreshInterval);
    set({ refreshInterval: null });
  },

  setSearchQuery: (query) => set({ searchQuery: query, page: 1 }, () => get().fetchInbox(1)),
  
  loadMore: () => {
    const { page, hasMore, loading } = get();
    if (!hasMore || loading) return;
    get().fetchInbox(page + 1, true);
  }
}));

export default useEmailStore;