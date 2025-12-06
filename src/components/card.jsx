import Details from "./Details";

function Card(props) {
  const { build_year, time_period, location } = props.wonder;

  // Préparer l'objet informations à passer à Details
  const informations = { build_year, time_period, location };

  const handleWikipediaClick = () => {
    const url = `https://fr.wikipedia.org/wiki/${encodeURIComponent(props.wonder.name)}`;
    window.open(url, "_blank");
  };

  const handleGoogleMapsClick = () => {
    if (props.wonder.google_map) {
      window.open(props.wonder.google_map, "_blank");
    } else {
      alert("Lien Google Maps non disponible");
    }
  };

  return (
    <div className="col">
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={props.wonder.image}
          className="card-img-top"
          alt={props.wonder.name}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{props.wonder.name}</h5>
          <p className="card-text">{props.wonder.desc}</p>
          <Details informations={informations} />
          <br />
          <button className="btn btn-primary" onClick={handleWikipediaClick}>
            Wikipédia
          </button>
          <br />
          <button className="btn btn-primary mt-2" onClick={handleGoogleMapsClick}>
            Google Maps
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
