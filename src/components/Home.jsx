import Card from "./Card";
import { Hotels } from "./data";
import { useState, useMemo } from "react";
function Home() {
  const [recherche, setRecherche] = useState("");
const elementsFiltres = useMemo(() => {
return Hotels.filter((p) =>
p.name.toLowerCase().includes(recherche.toLowerCase())
);
}, [recherche]);
  return (
    <div className="container mt-4">
      <h1>Les plus beaux hôtels en Tunisie</h1>
      <div class="form-group">
Search Wonders...
<input className="form-control"
type="text"
value={recherche}
onChange={(e) => setRecherche(e.target.value)}
/>
</div>
      <div className="row">
        {elementsFiltres.map((hotel) => (
          <Card key={hotel.id} wonder={hotel} />
        ))}
      </div>
    </div>
  );
}

export default Home;
