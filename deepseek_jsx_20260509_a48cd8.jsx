'use client';

import { useEffect } from 'react';
import useEmailStore from '@/store/emailStore';
import EmailGenerator from '@/components/EmailGenerator';
import Inbox from '@/components/Inbox';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function Home() {
  const { loading, fetchInbox, autoRefresh, stopAutoRefresh, currentEmail } = useEmailStore();

  useEffect(() => {
    if (currentEmail?.token) {
      fetchInbox(1);
      autoRefresh();
      return () => stopAutoRefresh();
    }
  }, [currentEmail]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-4xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          TempMail Clone
        </h1>
        <EmailGenerator />
        {loading && <LoadingSpinner />}
        <Inbox />
      </div>
    </main>
  );
}