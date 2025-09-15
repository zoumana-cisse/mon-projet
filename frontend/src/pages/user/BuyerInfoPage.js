import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const countries = [
  { code: '+221', name: 'Sénégal', iso: 'SN' },
  { code: '+225', name: 'Côte d\'Ivoire', iso: 'CI' },
  { code: '+223', name: 'Mali', iso: 'ML' },
  { code: '+226', name: 'Burkina Faso', iso: 'BF' },
  { code: '+229', name: 'Bénin', iso: 'BJ' },
  { code: '+228', name: 'Togo', iso: 'TG' },
  { code: '+233', name: 'Ghana', iso: 'GH' },
  { code: '+224', name: 'Guinée', iso: 'GN' },
  { code: '+227', name: 'Niger', iso: 'NE' },
  { code: '+234', name: 'Nigeria', iso: 'NG' },
  // Ajoutez d'autres pays si besoin
];

const BuyerInfoPage = () => {
  const { user } = useAuth();
  const defaultCountry = countries[0];
  const [form, setForm] = useState({
    name: user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : '',
    email: user?.email || '',
    country: user?.countryCode || user?.country || defaultCountry.code,
    phone: user?.phone || user?.mobile || '',
    city: '',
    address: '',
    isoCode: user?.countryCode ? countries.find(c => c.code === user.countryCode)?.iso || defaultCountry.iso : defaultCountry.iso
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'country') {
      // Trouver le pays sélectionné et définir automatiquement le code ISO
      const selectedCountry = countries.find(c => c.code === value);
      setForm({
        ...form,
        country: value,
        isoCode: selectedCountry ? selectedCountry.iso : ''
      });
    } else {
      setForm({ ...form, [name]: value });
    }
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.city || !form.address || !form.isoCode) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    // Stocker les infos dans le localStorage ou le state global
    localStorage.setItem('buyerInfo', JSON.stringify(form));
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Informations de l’acheteur</h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1">
            <label className="block text-gray-700 mb-2">Nom et prénom</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-100"
              disabled
            />
          </div>
          <div className="col-span-1">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-100"
              disabled
            />
          </div>
          <div className="col-span-1 md:col-span-2 flex gap-6">
            <div className="w-1/2">
              <label className="block text-gray-700 mb-2">Pays</label>
              <select
                name="country"
                value={form.country}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>
            <div className="w-1/2">
              <label className="block text-gray-700 mb-2">Numéro de téléphone</label>
              <div className="flex">
                <span className="px-4 py-3 bg-gray-100 border border-gray-300 rounded-l-lg text-gray-700">{form.country}</span>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Votre numéro de téléphone"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Ce numéro sera utilisé pour la confirmation et la livraison. Modifiez-le si besoin.</p>
            </div>
          </div>
          <div className="col-span-1">
            <label className="block text-gray-700 mb-2">Ville *</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <div className="col-span-1">
            <label className="block text-gray-700 mb-2">Adresse *</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-700 mb-2">Code ISO *</label>
            <input
              type="text"
              name="isoCode"
              value={form.isoCode}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-100"
              readOnly
              required
            />
          </div>
          {error && <div className="col-span-1 md:col-span-2 text-red-600 text-sm">{error}</div>}
          <div className="col-span-1 md:col-span-2">
            <button
              type="submit"
              className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Continuer vers le paiement
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyerInfoPage;
