import plants from "../data/plants";
import PlantCard from "../components/PlantCard";
import Header from "../components/Header";

function ProductListing() {

  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>

      <Header />

      {categories.map(category => (

        <div key={category}>

          <h2>{category}</h2>

          <div style={{ display: "flex", gap: "20px" }}>

            {plants
              .filter(p => p.category === category)
              .map(plant => (
                <PlantCard key={plant.id} plant={plant} />
              ))}

          </div>

        </div>

      ))}

    </div>
  );
}

export default ProductListing;