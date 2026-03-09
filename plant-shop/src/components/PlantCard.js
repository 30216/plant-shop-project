import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useState } from "react";

function PlantCard({ plant }) {

  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    dispatch(addToCart(plant));
    setAdded(true);
  };

  return (

    <div>

      <img src={plant.image} width="150" />

      <h3>{plant.name}</h3>

      <p>${plant.price}</p>

      <button disabled={added} onClick={handleAdd}>
        {added ? "Added" : "Add to Cart"}
      </button>

    </div>
  );
}

export default PlantCard;