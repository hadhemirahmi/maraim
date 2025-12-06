import React from "react";

export default function Service() {
  return (
    <div className="container py-5">
      {/* Title */}
      <h1 className="text-center mb-4 fw-bold">Nos Services</h1>

      <p className="text-center text-muted mb-5 fs-5">
        Nous proposons une variété de services pour améliorer votre expérience de
        recherche et réservation d'hôtels.
      </p>

      {/* Services Cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">🔎 Recherche avancée</h4>
              <p className="text-muted">
                Trouvez facilement l'hôtel parfait grâce à nos filtres intelligents :
                prix, emplacement, services, avis et plus encore.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">📊 Comparaison de prix</h4>
              <p className="text-muted">
                Comparez les tarifs proposés par différents sites pour obtenir
                l'offre la plus avantageuse.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">🗺️ Guide de voyage</h4>
              <p className="text-muted">
                Découvrez des conseils sur les destinations, les attractions locales,
                et les meilleures périodes pour voyager.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">💬 Support client 24/7</h4>
              <p className="text-muted">
                Notre équipe est disponible à tout moment pour répondre à vos
                questions et vous accompagner.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">⭐ Recommandations</h4>
              <p className="text-muted">
                Recevez des suggestions personnalisées selon vos préférences et
                votre historique.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm p-3">
            <div className="card-body">
              <h4 className="fw-bold mb-3">🔐 Réservation sécurisée</h4>
              <p className="text-muted">
                Réservez en toute confiance grâce à notre technologie de paiement
                sécurisée.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Section */}
      <div className="mt-5 text-center">
        <h5 className="fw-bold">Notre priorité</h5>
        <p className="text-muted">Vous offrir un service fiable, rapide et simple.</p>
      </div>
    </div>
  );
}