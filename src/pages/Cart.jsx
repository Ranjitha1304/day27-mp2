import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../store/cartSlice";

function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {items.length === 0 ? <p>No items in cart.</p> : null}
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} />
          <p>{item.title}</p>
          <button onClick={() => dispatch(removeFromCart(item.id))}>❌</button>
        </div>
      ))}
      {items.length > 0 && (
        <button className="checkout-btn" onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
      )}
    </div>
  );
}

export default Cart;
