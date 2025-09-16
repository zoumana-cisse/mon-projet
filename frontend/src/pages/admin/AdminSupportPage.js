import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { FiHeadphones, FiMessageSquare, FiClock, FiCheckCircle, FiXCircle, FiEye, FiSend } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import adminService from '../../services/adminService';
import DashboardNavigation from '../../components/navigation/DashboardNavigation';

const AdminSupportPage = () => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('tickets');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');

  const { data: ticketsData, isLoading } = useQuery('supportTickets', () => 
    adminService.getSupportTickets(),
    {
      refetchInterval: 60000, // Rafraîchir toutes les minutes
    }
  );

  const replyMutation = useMutation(
    ({ ticketId, message }) => adminService.replyToTicket(ticketId, message),
    {
      onSuccess: () => {
        toast.success('Réponse envoyée avec succès');
        setReplyMessage('');
        queryClient.invalidateQueries('supportTickets');
      },
      onError: (error) => {
        toast.error('Erreur lors de l\'envoi de la réponse');
        console.error('Reply error:', error);
      }
    }
  );

  const updateStatusMutation = useMutation(
    ({ ticketId, status }) => adminService.updateTicketStatus(ticketId, status),
    {
      onSuccess: () => {
        toast.success('Statut mis à jour');
        queryClient.invalidateQueries('supportTickets');
      },
      onError: (error) => {
        toast.error('Erreur lors de la mise à jour du statut');
        console.error('Status update error:', error);
      }
    }
  );

  const handleReply = (ticketId) => {
    if (!replyMessage.trim()) {
      toast.error('Veuillez saisir un message');
      return;
    }
    replyMutation.mutate({ ticketId, message: replyMessage });
  };

  const handleStatusUpdate = (ticketId, status) => {
    updateStatusMutation.mutate({ ticketId, status });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-blue-100 text-blue-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'open': return 'Ouvert';
      case 'pending': return 'En attente';
      case 'resolved': return 'Résolu';
      case 'closed': return 'Fermé';
      default: return status;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'Élevée';
      case 'medium': return 'Moyenne';
      case 'low': return 'Faible';
      default: return priority;
    }
  };

  const tabs = [
    { id: 'tickets', label: 'Tickets', icon: FiMessageSquare },
    { id: 'stats', label: 'Statistiques', icon: FiHeadphones }
  ];

  const navigationItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: FiHeadphones, color: 'text-red-600' },
    { id: 'support', label: 'Support', icon: FiHeadphones, color: 'text-red-600' }
  ];

  const tickets = ticketsData?.data || [];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <DashboardNavigation 
        user={{ firstName: 'Admin', lastName: 'System' }}
        navigationItems={navigationItems}
        activeSection="support"
        setActiveSection={() => {}}
        userType="admin"
      />

      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Centre de support</h1>
          <p className="text-gray-600 mt-1">Gérez les tickets de support et aidez vos utilisateurs</p>
        </div>

        <div className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-red-500 text-red-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'tickets' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900">Tickets de support</h3>
                    <div className="text-sm text-gray-500">
                      {tickets.length} ticket(s) au total
                    </div>
                  </div>

                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                      <p className="text-gray-500 mt-2">Chargement des tickets...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {tickets.map((ticket) => (
                        <div key={ticket._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h4 className="font-semibold text-gray-900">#{ticket.ticketNumber}</h4>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                                  {getStatusLabel(ticket.status)}
                                </span>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(ticket.priority)}`}>
                                  {getPriorityLabel(ticket.priority)}
                                </span>
                              </div>
                              <h5 className="font-medium text-gray-900 mb-1">{ticket.subject}</h5>
                              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{ticket.message}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-500">
                                <span>Par: {ticket.user?.firstName} {ticket.user?.lastName}</span>
                                <span>•</span>
                                <span>{new Date(ticket.createdAt).toLocaleDateString('fr-FR')}</span>
                                <span>•</span>
                                <span>{ticket.category}</span>
                              </div>
                            </div>
                            <div className="flex space-x-2 ml-4">
                              <button
                                onClick={() => setSelectedTicket(ticket)}
                                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Voir détails"
                              >
                                <FiEye className="w-4 h-4" />
                              </button>
                              {ticket.status === 'open' && (
                                <button
                                  onClick={() => handleStatusUpdate(ticket._id, 'resolved')}
                                  className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                  title="Marquer comme résolu"
                                >
                                  <FiCheckCircle className="w-4 h-4" />
                                </button>
                              )}
                              {ticket.status !== 'closed' && (
                                <button
                                  onClick={() => handleStatusUpdate(ticket._id, 'closed')}
                                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                  title="Fermer le ticket"
                                >
                                  <FiXCircle className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}

                      {tickets.length === 0 && (
                        <div className="text-center py-12">
                          <FiHeadphones className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun ticket de support</h3>
                          <p className="text-gray-500">Il n'y a actuellement aucun ticket de support à traiter.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">Statistiques du support</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FiMessageSquare className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-blue-600">Tickets ouverts</p>
                          <p className="text-2xl font-bold text-blue-900">
                            {tickets.filter(t => t.status === 'open').length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 p-6 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                          <FiClock className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-yellow-600">En attente</p>
                          <p className="text-2xl font-bold text-yellow-900">
                            {tickets.filter(t => t.status === 'pending').length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 p-6 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <FiCheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-green-600">Résolus</p>
                          <p className="text-2xl font-bold text-green-900">
                            {tickets.filter(t => t.status === 'resolved').length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex items-center">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <FiXCircle className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-600">Fermés</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {tickets.filter(t => t.status === 'closed').length}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Tickets par catégorie</h4>
                      <div className="space-y-3">
                        {['technical', 'billing', 'general', 'feature-request'].map((category) => {
                          const count = tickets.filter(t => t.category === category).length;
                          return (
                            <div key={category} className="flex justify-between items-center">
                              <span className="text-sm text-gray-600 capitalize">
                                {category.replace('-', ' ')}
                              </span>
                              <span className="font-semibold text-gray-900">{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Tickets par priorité</h4>
                      <div className="space-y-3">
                        {['high', 'medium', 'low'].map((priority) => {
                          const count = tickets.filter(t => t.priority === priority).length;
                          return (
                            <div key={priority} className="flex justify-between items-center">
                              <span className="text-sm text-gray-600 capitalize">{priority}</span>
                              <span className="font-semibold text-gray-900">{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Ticket Detail Modal */}
          {selectedTicket && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">#{selectedTicket.ticketNumber}</h3>
                      <p className="text-gray-600">{selectedTicket.subject}</p>
                    </div>
                    <button
                      onClick={() => setSelectedTicket(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <FiXCircle className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedTicket.status)}`}>
                        {getStatusLabel(selectedTicket.status)}
                      </span>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedTicket.priority)}`}>
                        {getPriorityLabel(selectedTicket.priority)}
                      </span>
                    </div>
                    <p className="text-gray-700">{selectedTicket.message}</p>
                    <div className="mt-4 text-sm text-gray-500">
                      <p>Par: {selectedTicket.user?.firstName} {selectedTicket.user?.lastName}</p>
                      <p>Email: {selectedTicket.user?.email}</p>
                      <p>Date: {new Date(selectedTicket.createdAt).toLocaleString('fr-FR')}</p>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Répondre au ticket</h4>
                    <textarea
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 mb-4"
                      placeholder="Tapez votre réponse ici..."
                    />
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => setSelectedTicket(null)}
                        className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                      >
                        Annuler
                      </button>
                      <button
                        onClick={() => handleReply(selectedTicket._id)}
                        disabled={replyMutation.isLoading}
                        className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                      >
                        <FiSend className="w-4 h-4 mr-2" />
                        Envoyer la réponse
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSupportPage;









