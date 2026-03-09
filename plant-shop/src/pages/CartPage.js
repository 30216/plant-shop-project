import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeItem
} from "../redux/cartSlice";

import Header from "../components/Header";

function CartPage() {

  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const cartItems = Object.values(items);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (

    <div>

      <Header />

      <h2>Shopping Cart</h2>

      <p>Total Items: {totalItems}</p>

      <p>Total Cost: ${totalCost}</p>

      {cartItems.map(item => (

        <div key={item.id}>

          <img src={item.image} width="100" />

          <h3>{item.name}</h3>

          <p>${item.price}</p>

          <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>

          <span>{item.quantity}</span>

          <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>

          <button onClick={() => dispatch(removeItem(item.id))}>
            Delete
          </button>

        </div>

      ))}

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

    </div>
  );
}

export default CartPage;