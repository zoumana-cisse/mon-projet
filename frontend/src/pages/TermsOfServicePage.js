import React from 'react';

const TermsOfServicePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-4">Conditions d'Utilisation</h1>
        <p className="text-sm text-gray-500 mb-6">Dernière mise à jour : 29 août 2025</p>

        <div className="prose max-w-none">
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
            <p className="font-bold">Avis Important</p>
            <p>Ce document est un exemple et ne constitue pas un conseil juridique. Vous devez consulter un professionnel du droit pour vous assurer que vos conditions d'utilisation sont complètes et conformes aux lois en vigueur.</p>
          </div>

          <h2>1. Introduction</h2>
          <p>
            Bienvenue sur Africa Export Platform. Ces conditions d'utilisation régissent votre utilisation de notre site web et de nos services. En accédant ou en utilisant notre plateforme, vous acceptez d'être lié par ces conditions.
          </p>

          <h2>2. Utilisation de la Plateforme</h2>
          <p>
            Vous devez avoir au moins 18 ans pour utiliser notre plateforme. Vous êtes responsable de la confidentialité de votre compte et de votre mot de passe. Vous acceptez de n'utiliser la plateforme qu'à des fins légales.
          </p>

          <h2>3. Comptes Vendeurs et Acheteurs</h2>
          <p>
            Les vendeurs sont responsables de l'exactitude des informations de leurs produits, des prix et de l'expédition. Les acheteurs s'engagent à fournir des informations de paiement et de livraison valides. Africa Export Platform est une place de marché et n'est pas directement responsable des produits vendus par les vendeurs tiers.
          </p>

          <h2>4. Conduite Interdite</h2>
          <p>
            Il est interdit d'utiliser la plateforme pour toute activité frauduleuse, pour vendre des produits illégaux, pour enfreindre les droits de propriété intellectuelle d'autrui, ou pour harceler d'autres utilisateurs.
          </p>

          <h2>5. Limitation de Responsabilité</h2>
          <p>
            Africa Export Platform est fournie "telle quelle". Nous ne garantissons pas que la plateforme sera toujours sécurisée ou sans erreur. Dans toute la mesure permise par la loi, Africa Export Platform ne sera pas responsable des dommages indirects, accessoires, spéciaux, consécutifs ou punitifs, ou de toute perte de profits ou de revenus.
          </p>

          <h2>6. Modification des Conditions</h2>
          <p>
            Nous nous réservons le droit de modifier ces conditions à tout moment. Nous vous notifierons de tout changement en publiant les nouvelles conditions sur cette page. Votre utilisation continue de la plateforme après de tels changements constitue votre acceptation des nouvelles conditions.
          </p>

          <h2>7. Contact</h2>
          <p>
            Pour toute question concernant ces conditions, veuillez nous contacter via notre page de contact.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;