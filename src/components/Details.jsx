function Details({ informations }) {
  const { build_year, time_period, location } = informations;

  return (
    <div>
      <p><strong>Année de construction :</strong> {build_year}</p>
      <p><strong>Période :</strong> {time_period}</p>
      <p><strong>Localisation :</strong> {location}</p>
    </div>
  );
}

export default Details;
