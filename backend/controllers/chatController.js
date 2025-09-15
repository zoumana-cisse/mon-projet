const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');

// Obtenir toutes les conversations d'un utilisateur
exports.getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user.id,
    })
      .populate('participants', 'firstName lastName avatar role')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: conversations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des conversations',
    });
  }
};

// Créer ou obtenir une conversation
exports.createConversation = async (req, res) => {
  try {
    const { recipientId } = req.body;

    if (!recipientId) {
      return res.status(400).json({
        success: false,
        message: 'ID du destinataire requis',
      });
    }

    // Vérifier que le destinataire existe
    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: 'Destinataire non trouvé',
      });
    }

    // Chercher une conversation existante
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user.id, recipientId] },
    }).populate('participants', 'firstName lastName avatar role');

    // Créer une nouvelle conversation si elle n'existe pas
    if (!conversation) {
      conversation = new Conversation({
        participants: [req.user.id, recipientId],
      });
      await conversation.save();
      await conversation.populate('participants', 'firstName lastName avatar role');
    }

    res.json({
      success: true,
      data: conversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la conversation',
    });
  }
};

// Obtenir les messages d'une conversation
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    // Vérifier que l'utilisateur fait partie de la conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation non trouvée',
      });
    }

    const messages = await Message.find({ conversation: conversationId })
      .populate('sender', 'firstName lastName avatar')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    res.json({
      success: true,
      data: messages.reverse(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des messages',
    });
  }
};

// Envoyer un message
exports.sendMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Contenu du message requis',
      });
    }

    // Vérifier la conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation non trouvée',
      });
    }

    // Trouver le destinataire
    const recipientId = conversation.participants.find(
      (p) => p.toString() !== req.user.id,
    );

    // Créer le message
    const message = new Message({
      conversation: conversationId,
      sender: req.user.id,
      recipient: recipientId,
      content: content.trim(),
    });

    await message.save();
    await message.populate('sender', 'firstName lastName avatar');

    // Mettre à jour la conversation
    conversation.lastMessage = message._id;
    conversation.updatedAt = new Date();
    await conversation.save();

    res.json({
      success: true,
      data: message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi du message',
    });
  }
};

// Marquer les messages comme lus
exports.markAsRead = async (req, res) => {
  try {
    const { conversationId } = req.params;

    await Message.updateMany(
      {
        conversation: conversationId,
        recipient: req.user.id,
        read: false,
      },
      { read: true },
    );

    res.json({
      success: true,
      message: 'Messages marqués comme lus',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour',
    });
  }
};
