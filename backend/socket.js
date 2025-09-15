const Message = require('./models/Message');
const Conversation = require('./models/Conversation');

module.exports = function (io) {
  io.on('connection', (socket) => {
    console.log('A user connected with socket ID:', socket.id);

    // Join a room based on userId
    socket.on('join', (userId) => {
      socket.join(userId);
      console.log(`User ${String(userId).replace(/[\r\n]/g, '')} joined their room.`);
    });

    socket.on('sendMessage', async (data) => {
      try {
        const { sender, recipient, content } = data;

        // Find or create a conversation
        const conversation = await Conversation.findOneAndUpdate(
          { participants: { $all: [sender, recipient] } },
          { $setOnInsert: { participants: [sender, recipient] } },
          { new: true, upsert: true },
        );

        // Create a new message
        const message = new Message({
          conversation: conversation._id,
          sender,
          recipient,
          content,
        });

        await message.save();

        // Update the last message in the conversation
        conversation.lastMessage = message._id;
        await conversation.save();

        // Emit the message to the recipient's room
        io.to(recipient).emit('receiveMessage', message);
        // also send to sender for UI update
        io.to(sender).emit('receiveMessage', message);
      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected with socket ID:', socket.id);
    });
  });
};
