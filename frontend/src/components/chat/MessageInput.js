import React, { useState } from 'react';

const MessageInput = ({ onSendMessage }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      onSendMessage(content);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t">
      <div className="flex">
        <input
          type="text"
          className="flex-1 border rounded-l-lg p-2"
          placeholder="Écrivez votre message..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit" className="bg-blue-500 text-white px-4 rounded-r-lg">
          Envoyer
        </button>
      </div>
    </form>
  );
};

export default MessageInput;
