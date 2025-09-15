
import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">À propos de Africa Export Platform</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            La marketplace de référence pour l'export des produits agricoles d'Afrique de l'Ouest.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Notre mission</h2>
          <p className="text-gray-700 mb-4">
            Faciliter l'accès des producteurs africains aux marchés internationaux, promouvoir l'agriculture durable et valoriser les produits locaux.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nos valeurs</h2>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><span className="font-bold">Transparence :</span> Des transactions claires et sécurisées pour tous.</li>
            <li><span className="font-bold">Qualité :</span> Des produits certifiés et contrôlés selon les standards internationaux.</li>
            <li><span className="font-bold">Innovation :</span> Une plateforme digitale moderne et évolutive.</li>
            <li><span className="font-bold">Solidarité :</span> Soutien aux petits producteurs et développement local.</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Notre équipe</h2>
          <p className="text-gray-700 mb-4">
            Africa Export Platform est composée d'experts en agriculture, logistique, commerce international et technologies digitales, tous passionnés par le développement du continent africain.
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contactez-nous</h2>
          <p className="text-gray-700 mb-6">
            Pour toute question ou partenariat, notre équipe est à votre disposition.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Nous contacter
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
