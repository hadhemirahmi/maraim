import React from "react";

export default function About() {
  return (
    <div className="container py-5">
      {/* Title */}
      <h1 className="text-center mb-4 fw-bold">À propos de nous</h1>

      {/* Intro Section */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-8">
          <p className="text-muted fs-5 text-center">
            Nous sommes une plateforme dédiée à vous aider à trouver les meilleurs
            hôtels au meilleur prix. Notre mission est de rendre votre expérience
            de recherche simple, rapide et agréable.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h4 className="fw-bold mb-3">Large sélection</h4>
              <p className="text-muted">
                Accédez à des centaines d'hôtels dans plusieurs villes et pays. Nous
                élargissons continuellement notre base de données.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h4 className="fw-bold mb-3"> Les meilleurs prix</h4>
              <p className="text-muted">
                Nous comparons les tarifs pour vous proposer les meilleures offres
                disponibles.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h4 className="fw-bold mb-3"> Avis vérifiés</h4>
              <p className="text-muted">
                Consultez des avis authentiques pour faire un choix éclairé et
                profiter d'un séjour de qualité.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mt-5">
        <h5 className="fw-bold">Notre engagement</h5>
        <p className="text-muted">
          Offrir simplicité, transparence et fiabilité dans la recherche d'hôtels.
        </p>
      </div>
    </div>
  );
}