import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getConversations, getMessages, addMessage } from '../redux/slices/messageSlice';
import { connectSocket, onReceiveMessage, sendMessage, disconnectSocket } from '../services/socketService';
import ConversationList from '../components/chat/ConversationList';
import MessageList from '../components/chat/MessageList';
import MessageInput from '../components/chat/MessageInput';

const ChatPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { conversations, messagesByConversation, loading } = useSelector((state) => state.message);
  const [selectedConversation, setSelectedConversation] = useState(null);

  useEffect(() => {
    if (user) {
      dispatch(getConversations());
      connectSocket(user._id);

      onReceiveMessage((message) => {
        dispatch(addMessage({ conversationId: message.conversation, message }));
      });
    }

    return () => {
      disconnectSocket();
    };
  }, [dispatch, user]);

  useEffect(() => {
    if (selectedConversation) {
      dispatch(getMessages(selectedConversation._id));
    }
  }, [dispatch, selectedConversation]);

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
  };

  const handleSendMessage = (content) => {
    if (selectedConversation && user) {
      const recipient = selectedConversation.participants.find(p => p._id !== user._id);
      if (recipient) {
        const message = {
          sender: user._id,
          recipient: recipient._id,
          content,
        };
        sendMessage(message);
      }
    }
  };

  return (
    <div className="container mx-auto mt-10 h-[calc(100vh-200px)] flex">
      <div className="w-1/3 border-r">
        <ConversationList
          conversations={conversations}
          onSelectConversation={handleSelectConversation}
          selectedConversation={selectedConversation}
          loading={loading}
        />
      </div>
      <div className="w-2/3 flex flex-col">
        {selectedConversation ? (
          <>
            <MessageList
              messages={messagesByConversation[selectedConversation._id] || []}
              currentUserId={user?._id}
              loading={loading}
            />
            <MessageInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Sélectionnez une conversation pour commencer à discuter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
