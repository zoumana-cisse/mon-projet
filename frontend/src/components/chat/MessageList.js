import React, { useEffect, useRef } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';

const MessageList = ({ messages, currentUserId, loading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (loading) {
    return <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>;
  }

  return (
    <div className="flex-1 p-4 overflow-y-auto">
      {messages.map((msg) => (
        <div
          key={msg._id}
          className={`flex mb-4 ${msg.sender._id === currentUserId ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`rounded-lg px-4 py-2 ${
              msg.sender._id === currentUserId ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
          >
            <p>{msg.content}</p>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
