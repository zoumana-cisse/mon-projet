
import React from 'react';

const TermsOfServicePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Conditions Générales d'Utilisation</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Dernière mise à jour : 10 Septembre 2025
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Article 1 : Définitions</h2>
            <p><strong>Plateforme :</strong> Désigne le site web Africa Export Platform.<br/><strong>Utilisateur :</strong> Toute personne (Acheteur ou Vendeur) qui accède et utilise la Plateforme.<br/><strong>Contenu :</strong> Toutes les informations, données, textes, photographies, et autres matériels publiés sur la Plateforme.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 2 : Accès et Utilisation</h2>
            <p>L'accès à la Plateforme est gratuit. L'Utilisateur s'engage à fournir des informations exactes lors de la création de son compte et à utiliser la Plateforme de manière loyale, conformément à sa destination et aux lois en vigueur.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 3 : Rôle de la Plateforme</h2>
            <p>Africa Export Platform est une plateforme d'intermédiation qui facilite la mise en relation entre Vendeurs et Acheteurs. Nous n'intervenons pas dans la transaction, sauf pour fournir les outils technologiques et le support nécessaires. Nous ne sommes pas partie au contrat de vente.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 4 : Obligations des Utilisateurs</h2>
            <p>Les Utilisateurs s'engagent à ne pas utiliser la Plateforme à des fins illégales, à ne pas publier de Contenu contrefait, diffamatoire ou offensant, et à respecter les droits des autres Utilisateurs. Les Vendeurs sont responsables de la légalité et de la qualité de leurs produits.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 5 : Propriété Intellectuelle</h2>
            <p>Tous les éléments de la Plateforme (marques, logos, textes, etc.) sont notre propriété exclusive. Toute reproduction est interdite. Le Contenu publié par les Utilisateurs reste leur propriété, mais ils nous concèdent une licence mondiale et non exclusive pour l'utiliser dans le cadre de la Plateforme.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 6 : Limitation de Responsabilité</h2>
            <p>Nous nous efforçons d'assurer la disponibilité et la sécurité de la Plateforme, mais ne pouvons garantir une absence totale d'erreurs ou d'interruptions. Notre responsabilité ne saurait être engagée pour les dommages indirects ou pour les litiges survenant entre Utilisateurs.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 7 : Protection des Données Personnelles</h2>
            <p>Nous collectons et traitons les données personnelles des Utilisateurs conformément au RGPD et à notre Politique de Confidentialité. Ces données sont utilisées pour le bon fonctionnement de la Plateforme et ne sont pas vendues à des tiers.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 8 : Modifications des CGU</h2>
            <p>Nous nous réservons le droit de modifier ces CGU à tout moment. Les Utilisateurs seront informés de toute modification substantielle. L'utilisation continue de la Plateforme après modification vaut acceptation des nouvelles conditions.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 9 : Droit Applicable et Juridiction</h2>
            <p>Les présentes CGU sont régies par le droit français. En cas de litige, et après une tentative de résolution amiable, compétence exclusive est attribuée aux tribunaux de Paris.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
