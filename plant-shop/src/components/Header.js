import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {

  const items = useSelector(state => state.cart.items);

  const total = Object.values(items).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (

    <div style={{ display: "flex", justifyContent: "space-between" }}>

      <Link to="/products">Plants</Link>

      <Link to="/cart">
        🛒 {total}
      </Link>

    </div>
  );
}

export default Header;