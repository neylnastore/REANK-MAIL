'use client';

import { useState, useRef, useCallback } from 'react';
import useEmailStore from '@/store/emailStore';
import MessageCard from './MessageCard';
import { Search, Inbox as InboxIcon } from 'lucide-react';

export default function Inbox() {
  const { messages, searchQuery, setSearchQuery, loadMore, hasMore, loading } = useEmailStore();
  const [search, setSearch] = useState(searchQuery);
  const observer = useRef();

  const lastMessageRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(search);
  };

  if (!messages.length && !loading) {
    return (
      <div className="bg-gray-800 rounded-xl p-12 text-center border border-gray-700">
        <InboxIcon size={48} className="mx-auto text-gray-500 mb-4" />
        <p className="text-gray-400">No messages yet. Share your email to receive messages.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by subject or sender..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-gray-100 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button type="submit" className="bg-blue-600 px-4 rounded-lg hover:bg-blue-700 transition">Search</button>
      </form>

      {messages.map((msg, idx) => (
        <div key={msg.id} ref={idx === messages.length - 1 ? lastMessageRef : null}>
          <MessageCard message={msg} />
        </div>
      ))}
      {loading && <div className="text-center text-gray-400 py-4">Loading...</div>}
    </div>
  );
}