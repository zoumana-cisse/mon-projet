import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiMapPin, FiHome, FiCamera, FiSave, FiEdit3, FiLoader } from 'react-icons/fi';
import { setUser } from '../../redux/slices/authSlice';

import useAuth from '../../hooks/useAuth';
import userService from '../../services/userService';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [requestSent, setRequestSent] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { isUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      company: user?.company || '',
      address: {
        street: user?.address?.street || '',
        city: user?.address?.city || '',
        country: user?.address?.country || 'Sénégal',
        postalCode: user?.address?.postalCode || ''
      },
      payoutInfo: {
        mobileMoneyNumber: user?.payoutInfo?.mobileMoneyNumber || ''
      }
    }
  });

  const handleProfileUpdate = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await userService.updateProfile(data);
      dispatch(setUser(response.data.data)); // Mettre à jour l'utilisateur dans Redux avec le bon payload
      toast.success('Profil mis à jour avec succès');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.message || 'Erreur lors de la mise à jour du profil');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Veuillez sélectionner une image');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('L\'image ne doit pas dépasser 5MB');
      return;
    }

    setAvatarFile(file);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const response = await userService.updateAvatar(formData);
      dispatch(setUser(response.data.data));
      toast.success('Avatar mis à jour avec succès !');
    } catch (error) {
      toast.error(error.message || 'Erreur lors de la mise à jour de l\'avatar');
    } finally {
      setIsSubmitting(false);
      setAvatarFile(null);
    }
  };

  const handleRequestSeller = async () => {
    setRequestSent(true); // Pour désactiver le bouton
    setIsSubmitting(true);
    try {
      await userService.requestSellerRole();
      toast.success('Votre demande a été envoyée avec succès ! Elle sera examinée par nos administrateurs.');
      // Idéalement, mettre à jour l'état de l'utilisateur dans Redux pour refléter la demande
    } catch (error) {
      toast.error(error.message || "Erreur lors de l'envoi de la demande.");
      setRequestSent(false); // Réactiver le bouton en cas d'erreur
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    reset();
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Mon Profil
              </h1>
              <p className="mt-2 text-gray-600">
                Gérez vos informations personnelles et vos préférences
              </p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              <FiEdit3 className="h-4 w-4 mr-2" />
              {isEditing ? 'Annuler' : 'Modifier'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="text-center">
                <div className="relative inline-block">
                  <div className="w-32 h-32 mx-auto mb-4">
                    {isSubmitting && avatarFile ? (
                      <div className="w-full h-full rounded-full border-4 border-gray-200 flex items-center justify-center bg-gray-100">
                        <FiLoader className="animate-spin h-8 w-8 text-green-600" />
                      </div>
                    ) : (
                      <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&background=1A4731&color=fff&size=128`} alt="Avatar" className="w-full h-full object-cover rounded-full border-4 border-gray-200"/>
                    )}
                  </div>
                  {isEditing && !isSubmitting && (
                    <label className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700">
                      <FiCamera className="h-4 w-4" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user?.role === 'admin' ? 'bg-red-100 text-red-800' :
                    user?.role === 'seller' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {user?.role === 'admin' ? 'Administrateur' :
                     user?.role === 'seller' ? 'Vendeur' : 'Utilisateur'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Informations personnelles
                </h3>
              </div>
              <form onSubmit={handleSubmit(handleProfileUpdate)} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiUser className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        disabled={!isEditing}
                        className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                          errors.firstName ? 'border-red-300' : 'border-gray-300'
                        } ${!isEditing ? 'bg-gray-50' : ''}`}
                        {...register('firstName', {
                          required: 'Prénom requis',
                          minLength: {
                            value: 2,
                            message: 'Le prénom doit contenir au moins 2 caractères'
                          }
                        })}
                      />
                    </div>
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiUser className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        disabled={!isEditing}
                        className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                          errors.lastName ? 'border-red-300' : 'border-gray-300'
                        } ${!isEditing ? 'bg-gray-50' : ''}`}
                        {...register('lastName', {
                          required: 'Nom requis',
                          minLength: {
                            value: 2,
                            message: 'Le nom doit contenir au moins 2 caractères'
                          }
                        })}
                      />
                    </div>
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiMail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        value={user?.email}
                        disabled
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 sm:text-sm"
                      />
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      L'email ne peut pas être modifié
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiPhone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        disabled={!isEditing}
                        className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                          errors.phone ? 'border-red-300' : 'border-gray-300'
                        } ${!isEditing ? 'bg-gray-50' : ''}`}
                        {...register('phone', {
                          pattern: {
                            value: /^\+[0-9]{1,4}\s[0-9\s]{8,12}$/,
                            message: 'Numéro de téléphone invalide (format: +221 77 123 45 67)'
                          }
                        })}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Company (for sellers) */}
                  {user?.role === 'seller' && (
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom de l'entreprise
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FiHome className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                            errors.company ? 'border-red-300' : 'border-gray-300'
                          } ${!isEditing ? 'bg-gray-50' : ''}`}
                          {...register('company')}
                        />
                      </div>
                      {errors.company && (
                        <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>
                      )}
                    </div>
                  )}

                  {/* Address */}
                  <div className="md:col-span-2">
                    <h4 className="text-md font-medium text-gray-900 mb-4">Adresse</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Rue
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FiMapPin className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            disabled={!isEditing}
                            className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                              errors.address?.street ? 'border-red-300' : 'border-gray-300'
                            } ${!isEditing ? 'bg-gray-50' : ''}`}
                            {...register('address.street')}
                          />
                        </div>
                        {errors.address?.street && (
                          <p className="mt-1 text-sm text-red-600">{errors.address.street.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Ville
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                            errors.address?.city ? 'border-red-300' : 'border-gray-300'
                          } ${!isEditing ? 'bg-gray-50' : ''}`}
                          {...register('address.city')}
                        />
                        {errors.address?.city && (
                          <p className="mt-1 text-sm text-red-600">{errors.address.city.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pays
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                            errors.address?.country ? 'border-red-300' : 'border-gray-300'
                          } ${!isEditing ? 'bg-gray-50' : ''}`}
                          {...register('address.country')}
                        />
                        {errors.address?.country && (
                          <p className="mt-1 text-sm text-red-600">{errors.address.country.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Code postal
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${
                            errors.address?.postalCode ? 'border-red-300' : 'border-gray-300'
                          } ${!isEditing ? 'bg-gray-50' : ''}`}
                          {...register('address.postalCode')}
                        />
                        {errors.address?.postalCode && (
                          <p className="mt-1 text-sm text-red-600">{errors.address.postalCode.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {isEditing && (
                  <div className="mt-6 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      <FiSave className="h-4 w-4 mr-2" />
                      {isSubmitting ? 'Sauvegarde...' : 'Sauvegarder'}
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Payout Info (for sellers) */}
            {user?.role === 'seller' && (
              <div className="bg-white rounded-lg shadow-sm border mt-8">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Informations de Paiement
                  </h3>
                </div>
                <div className="p-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numéro de Mobile Money
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiPhone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        disabled={!isEditing}
                        className={`block w-full pl-10 pr-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm ${!isEditing ? 'bg-gray-50' : ''}`}
                        {...register('payoutInfo.mobileMoneyNumber')}
                      />
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      Le numéro utilisé pour recevoir les paiements de vos ventes.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {isUser && (
          <div className="mt-8">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Devenir Vendeur
                </h3>
                <p className="mt-2 text-gray-600">
                  Vous souhaitez vendre vos propres produits sur notre plateforme ? Cliquez sur le bouton ci-dessous pour envoyer une demande à nos administrateurs. Votre demande sera examinée dans les plus brefs délais.
                </p>
                <div className="mt-4">
                  <button
                    onClick={handleRequestSeller}
                    disabled={requestSent || isSubmitting}
                    className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting && requestSent ? 'Envoi en cours...' : requestSent ? 'Demande envoyée' : 'Envoyer une demande'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage; 