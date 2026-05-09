'use client';

import { Copy, RefreshCw, Trash2, Mail } from 'lucide-react';
import useEmailStore from '@/store/emailStore';
import toast from 'react-hot-toast';

export default function EmailGenerator() {
  const { currentEmail, generateEmail, deleteEmail } = useEmailStore();

  const copyEmail = () => {
    if (currentEmail?.email) {
      navigator.clipboard.writeText(currentEmail.email);
      toast.success('Email copied!');
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-300 mb-2">Your Temporary Email</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentEmail?.email || 'Click Generate Email'}
              readOnly
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none"
            />
            {currentEmail && (
              <button onClick={copyEmail} className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition">
                <Copy size={20} />
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={generateEmail}
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-5 py-2 rounded-lg font-medium transition"
          >
            <RefreshCw size={18} /> Generate Email
          </button>
          {currentEmail && (
            <button
              onClick={deleteEmail}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-medium transition"
            >
              <Trash2 size={18} /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}