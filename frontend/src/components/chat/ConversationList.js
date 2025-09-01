import React from 'react';
import LoadingSpinner from '../common/LoadingSpinner';

const ConversationList = ({ conversations, onSelectConversation, selectedConversation, loading }) => {
  if (loading && !conversations.length) {
    return <div className="p-4"><LoadingSpinner /></div>;
  }

  return (
    <div className="h-full overflow-y-auto">
      <h2 className="text-lg font-semibold p-4 border-b">Conversations</h2>
      <ul>
        {conversations.map((conv) => (
          <li
            key={conv._id}
            className={`p-4 cursor-pointer hover:bg-gray-100 ${selectedConversation?._id === conv._id ? 'bg-gray-200' : ''}`}
            onClick={() => onSelectConversation(conv)}
          >
            <div className="flex items-center">
              <img
                src={conv.participants[0].avatar || `https://i.pravatar.cc/150?u=${conv.participants[0]._id}`}
                alt="avatar"
                className="w-10 h-10 rounded-full mr-3"
              />
              <div>
                <p className="font-semibold">{conv.participants[0].firstName} {conv.participants[0].lastName}</p>
                <p className="text-sm text-gray-500 truncate">{conv.lastMessage?.content}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ConversationList;
