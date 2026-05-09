'use client';

import { useState } from 'react';
import useEmailStore from '@/store/emailStore';
import { Mail, User, Calendar, Eye } from 'lucide-react';
import moment from 'moment';

export default function MessageCard({ message }) {
  const [expanded, setExpanded] = useState(false);
  const { markAsRead } = useEmailStore();

  const handleClick = () => {
    if (!message.seen) markAsRead(message.id);
    setExpanded(!expanded);
  };

  return (
    <div className={`bg-gray-800 rounded-lg border ${!message.seen ? 'border-blue-500' : 'border-gray-700'} hover:shadow-lg transition cursor-pointer`} onClick={handleClick}>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {!message.seen && <Eye size={14} className="text-blue-400" />}
              <span className="font-semibold text-gray-200">{message.from?.address || 'Unknown'}</span>
              <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} /> {moment(message.createdAt).fromNow()}</span>
            </div>
            <h3 className="text-lg font-medium text-white">{message.subject || '(No subject)'}</h3>
            <p className="text-gray-400 mt-1 line-clamp-2">{message.intro || 'No content preview'}</p>
          </div>
        </div>
        {expanded && (
          <div className="mt-4 pt-3 border-t border-gray-700 text-gray-300 whitespace-pre-wrap">
            {message.text || message.html || 'No content available'}
          </div>
        )}
      </div>
    </div>
  );
}