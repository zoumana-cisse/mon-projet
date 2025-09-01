import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-4">Politique de Confidentialité</h1>
        <p className="text-sm text-gray-500 mb-6">Dernière mise à jour : 29 août 2025</p>

        <div className="prose max-w-none">
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
            <p className="font-bold">Avis Important</p>
            <p>Ce document est un exemple et ne constitue pas un conseil juridique. Vous devez consulter un professionnel du droit pour vous assurer que votre politique de confidentialité est complète et conforme aux lois en vigueur (comme le RGPD, etc.).</p>
          </div>

          <h2>1. Introduction</h2>
          <p>
            Africa Export Platform s'engage à protéger votre vie privée. Cette politique de confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous utilisez notre plateforme.
          </p>

          <h2>2. Informations que nous collectons</h2>
          <p>
            Nous pouvons collecter des informations personnelles vous concernant de plusieurs manières, notamment :
          </p>
          <ul>
            <li><strong>Informations fournies par vous :</strong> Nom, adresse email, mot de passe, adresse postale, numéro de téléphone, informations de paiement, etc., lorsque vous vous inscrivez, passez une commande ou contactez le support.</li>
            <li><strong>Informations collectées automatiquement :</strong> Adresse IP, type de navigateur, système d'exploitation, pages visitées, et dates/heures de vos visites.</li>
            <li><strong>Cookies :</strong> Nous utilisons des cookies pour améliorer votre expérience, comme garder votre session ouverte ou conserver des articles dans votre panier.</li>
          </ul>

          <h2>3. Comment nous utilisons vos informations</h2>
          <p>
            Nous utilisons vos informations pour :
          </p>
          <ul>
            <li>Fournir, exploiter et maintenir notre plateforme.</li>
            <li>Améliorer, personnaliser et développer notre service.</li>
            <li>Traiter vos transactions et gérer vos commandes.</li>
            <li>Communiquer avec vous, y compris pour le service client et pour vous envoyer des mises à jour.</li>
            <li>Prévenir la fraude et sécuriser notre plateforme.</li>
          </ul>

          <h2>4. Partage de vos informations</h2>
          <p>
            Nous ne vendons pas vos informations personnelles. Nous pouvons partager vos informations avec des tiers dans les cas suivants :
          </p>
          <ul>
            <li><strong>Avec les vendeurs :</strong> Pour traiter votre commande, nous partageons votre nom et votre adresse de livraison avec le vendeur.</li>
            <li><strong>Avec les prestataires de services :</strong> Pour le traitement des paiements, l'analyse de données, et d'autres services.</li>
            <li><strong>Pour des raisons légales :</strong> Si la loi l'exige ou pour répondre à une procédure légale valide.</li>
          </ul>

          <h2>5. Sécurité de vos informations</h2>
          <p>
            Nous mettons en œuvre des mesures de sécurité pour protéger vos informations. Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n'est sécurisée à 100 %.
          </p>

          <h2>6. Vos droits</h2>
          <p>
            Selon votre localisation, vous pouvez avoir le droit d'accéder, de corriger ou de supprimer vos informations personnelles. Vous pouvez gérer les informations de votre compte depuis votre tableau de bord ou nous contacter pour exercer vos droits.
          </p>

          <h2>7. Contact</h2>
          <p>
            Pour toute question concernant cette politique de confidentialité, veuillez nous contacter via notre page de contact.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;