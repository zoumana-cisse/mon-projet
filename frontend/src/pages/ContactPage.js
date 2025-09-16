
import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiMessageCircle } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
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
    
    // Préparer le message pour WhatsApp
    const whatsappMessage = `🌍 *Nouveau message depuis Africa Export Platform*

👤 *Nom:* ${form.name}
📧 *Email:* ${form.email}
📞 *Téléphone:* ${form.phone || 'Non fourni'}

💬 *Message:*
${form.message}

---
*Envoyé depuis le site web Africa Export Platform*`;

    // Encoder le message pour l'URL WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/224620120378?text=${encodedMessage}`;
    
    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Afficher un message de confirmation
    toast.success('Redirection vers WhatsApp...');
    setSubmitted(true);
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
            <div className="text-center">
              <div className="text-green-600 font-medium text-lg mb-4">
                ✅ Message envoyé vers WhatsApp !
              </div>
              <p className="text-gray-600 mb-4">
                Votre message a été préparé et WhatsApp s'est ouvert. 
                Vous pouvez maintenant l'envoyer directement.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Nom complet *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Téléphone (optionnel)</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+224 620120378"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Décrivez votre demande ou question..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              
              {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
              
              <button
                type="submit"
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <FiMessageCircle className="mr-2" />
                Envoyer via WhatsApp
              </button>
              
              <p className="text-sm text-gray-500 text-center">
                Le message sera envoyé directement sur WhatsApp
              </p>
            </form>
          )}
        </div>

        {/* Informations de contact */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Nos coordonnées</h2>
          <div className="space-y-6 text-gray-700">
            <div className="flex items-center space-x-3">
              <FiMail className="text-green-600 text-xl" />
              <div>
                <span className="font-bold text-gray-900">Email :</span>
                <a href="mailto:support@africa-export.com" className="text-green-600 hover:underline ml-2">
                  support@africa-export.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <FiPhone className="text-green-600 text-xl" />
              <div>
                <span className="font-bold text-gray-900">Téléphone :</span>
                <a href="tel:+224620120378" className="text-green-600 hover:underline ml-2">
                  +224 620120378
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <FiMessageCircle className="text-green-600 text-xl" />
              <div>
                <span className="font-bold text-gray-900">WhatsApp :</span>
                <a 
                  href="https://wa.me/224620120378" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-green-600 hover:underline ml-2"
                >
                  +224 620120378
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <FiMapPin className="text-green-600 text-xl" />
              <div>
                <span className="font-bold text-gray-900">Adresse :</span>
                <span className="ml-2">Conakry, Guinée</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <FiClock className="text-green-600 text-xl" />
              <div>
                <span className="font-bold text-gray-900">Horaires :</span>
                <span className="ml-2">Lun-Ven 8h-18h, Sam 9h-13h</span>
              </div>
            </div>
          </div>
          
          {/* Bouton WhatsApp direct */}
          <div className="mt-8">
            <a
              href="https://wa.me/224620120378"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              <FiMessageCircle className="mr-2" />
              Nous contacter sur WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
