
import React, { useState } from 'react';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Tous les champs sont obligatoires.');
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contactez-nous</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Notre équipe est à votre écoute pour toute question ou demande.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Formulaire de contact */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Formulaire de contact</h2>
          {submitted ? (
            <div className="text-green-600 font-medium text-lg">Merci pour votre message ! Nous vous répondrons rapidement.</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">Nom</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              {error && <div className="text-red-600 text-sm">{error}</div>}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Envoyer
              </button>
            </form>
          )}
        </div>

        {/* Informations de contact */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Nos coordonnées</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <span className="font-bold">Email :</span> support@africa-export.com
            </div>
            <div>
              <span className="font-bold">Téléphone :</span> +221 33 123 45 67
            </div>
            <div>
              <span className="font-bold">WhatsApp :</span> <a href="https://wa.me/221771234567" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">+221 77 123 45 67</a>
            </div>
            <div>
              <span className="font-bold">Adresse :</span> Dakar, Sénégal
            </div>
            <div>
              <span className="font-bold">Horaires :</span> Lun-Ven 8h-18h, Sam 9h-13h
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
