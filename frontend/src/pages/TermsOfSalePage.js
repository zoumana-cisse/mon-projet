
import React from 'react';

const TermsOfSalePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Conditions Générales de Vente</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Dernière mise à jour : 10 Septembre 2025
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-12">
          
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Article 1 : Objet</h2>
            <p>Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre les Vendeurs et les Acheteurs sur la plateforme Africa Export Platform. Elles définissent les droits et obligations des parties dans le cadre de la vente de produits agricoles et artisanaux.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 2 : Produits</h2>
            <p>Les produits proposés à la vente sont décrits et présentés avec la plus grande exactitude possible. Les photographies et descriptions ne sont pas contractuelles. La disponibilité des produits est indiquée en temps réel mais reste indicative.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 3 : Processus de Commande</h2>
            <p>Pour passer commande, l'Acheteur doit créer un compte, sélectionner les produits, valider son panier, choisir son mode de livraison et effectuer le paiement. La confirmation de la commande par la plateforme vaut conclusion du contrat de vente.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 4 : Prix et Paiement</h2>
            <p>Les prix sont affichés dans la devise locale du Vendeur et peuvent être convertis en d'autres devises à titre indicatif. Ils n'incluent pas les frais de livraison, les taxes d'importation ou les droits de douane, qui sont à la charge de l'Acheteur. Le paiement s'effectue en ligne via des prestataires de paiement sécurisés.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 5 : Livraison</h2>
            <p>La livraison est assurée par des transporteurs partenaires. Les délais et coûts varient selon la destination et le mode de livraison choisi. Le Vendeur est responsable de l'expédition de la commande dans les délais convenus. Les risques liés au transport sont transférés à l'Acheteur au moment de la remise des produits au transporteur.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 6 : Droit de Rétractation</h2>
            <p>Conformément à la réglementation, le droit de rétractation peut ne pas s'appliquer à certains produits périssables. Pour les autres produits, l'Acheteur dispose d'un délai de 14 jours à compter de la réception pour retourner un produit, à ses frais, pour échange ou remboursement, à condition que le produit soit en parfait état.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 7 : Garanties et Responsabilité</h2>
            <p>Le Vendeur garantit que les produits sont conformes à la description et exempts de vices cachés. La responsabilité de la plateforme Africa Export Platform est limitée à son rôle d'intermédiaire. En cas de litige, la responsabilité se situe entre l'Acheteur et le Vendeur.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 8 : Protection des Données Personnelles</h2>
            <p>Les informations collectées lors de la commande sont nécessaires à la gestion de la transaction et sont traitées conformément à notre Politique de Confidentialité et aux lois en vigueur sur la protection des données.</p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Article 9 : Litiges et Droit Applicable</h2>
            <p>En cas de réclamation, l'Acheteur peut contacter notre service client. À défaut de résolution amiable, tout litige sera soumis à la compétence des tribunaux du pays du Vendeur, sauf disposition légale contraire. Les présentes CGV sont soumises au droit du pays du Vendeur.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TermsOfSalePage;
